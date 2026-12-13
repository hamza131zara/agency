import { createClient } from "npm:@supabase/supabase-js@2.120.0";
const allowedOrigins = ["https://softwaredamagecontrol.com","https://www.softwaredamagecontrol.com","https://deploy-preview-68--software-damage-control.netlify.app"];
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const staffRoles = new Set(["manager","waiter","kitchen","counter"]);
const actions = new Set(["change_role","suspend","reactivate"]);
function respond(status,body,origin){
 const headers=new Headers({"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff","vary":"Origin"});
 if(origin){headers.set("access-control-allow-origin",origin);headers.set("access-control-allow-headers","authorization, apikey, content-type");headers.set("access-control-allow-methods","POST, OPTIONS");}
 return new Response(status===204?null:JSON.stringify(body),{status,headers});
}
function getPublishableKey(){
 const map=Deno.env.get("SUPABASE_PUBLISHABLE_KEYS");
 if(map){try{const parsed=JSON.parse(map);if(typeof parsed.default==="string"&&parsed.default)return parsed.default;}catch{}}
 return Deno.env.get("SUPABASE_PUBLISHABLE_KEY")||Deno.env.get("SUPABASE_ANON_KEY")||"";
}
Deno.serve(async request=>{
 const origin=request.headers.get("origin");
 if(request.method==="OPTIONS"){if(!origin||!allowedOrigins.includes(origin))return respond(403,{error:"origin_not_allowed"},null);return respond(204,{},origin);}
 if(request.method!=="POST")return respond(405,{error:"method_not_allowed"},null);
 if(!origin||!allowedOrigins.includes(origin))return respond(403,{error:"origin_not_allowed"},null);
 const token=(request.headers.get("authorization")||"").match(/^Bearer\s+(.+)$/i)?.[1];
 if(!token)return respond(401,{error:"missing_access_token"},origin);
 let body;try{body=await request.json();}catch{return respond(400,{error:"invalid_json"},origin);}
 const businessId=String(body.business_id||""),userId=String(body.user_id||""),action=String(body.action||""),role=body.role==null?null:String(body.role);
 if(!uuidPattern.test(businessId)||!uuidPattern.test(userId)||!actions.has(action)||(action==="change_role"&&!staffRoles.has(role))||(action!=="change_role"&&role!==null))return respond(400,{error:"invalid_team_change"},origin);
 const url=Deno.env.get("SUPABASE_URL")||"https://cqczgdrcgxwvfxlbrhze.supabase.co",publishableKey=getPublishableKey(),serviceRoleKey=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")||"";
 if(!url||!publishableKey||!serviceRoleKey)return respond(503,{error:"team_management_not_configured"},origin);
 const userClient=createClient(url,publishableKey,{global:{headers:{Authorization:"Bearer "+token}},auth:{autoRefreshToken:false,persistSession:false}});
 const {data:userData,error:userError}=await userClient.auth.getUser(token);
 if(userError||!userData.user)return respond(401,{error:"invalid_session"},origin);
 const admin=createClient(url,serviceRoleKey,{auth:{autoRefreshToken:false,persistSession:false}});
 const {error}=await admin.rpc("manage_business_member",{p_business_id:businessId,p_user_id:userId,p_actor_user_id:userData.user.id,p_action:action,p_role:role});
 if(error){const status=error.code==="42501"?403:error.code==="P0002"?404:error.code==="22023"?400:500;return respond(status,{error:status===403?"team_management_forbidden":status===404?"team_member_not_found":status===400?"invalid_team_change":"team_management_failed"},origin);}
 return respond(200,{ok:true,message:action==="change_role"?"Staff role updated.":action==="suspend"?"Staff access suspended.":"Staff access reactivated."},origin);
});
