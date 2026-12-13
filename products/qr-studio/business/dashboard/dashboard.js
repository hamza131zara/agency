(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  const DEMO_KEY = "sdc-qr-business-demo-v1";
  const DEMO_MEMBERS = [
    { id:"owner-demo", name:"You · Business owner", email:"owner@thegreentable.example", role:"owner" },
    { id:"manager-demo", name:"Sara Ahmed", email:"sara@thegreentable.example", role:"manager" },
    { id:"waiter-demo", name:"Ali Raza", email:"ali@thegreentable.example", role:"waiter" },
    { id:"kitchen-demo", name:"Kitchen team", email:"kitchen@thegreentable.example", role:"kitchen" }
  ];
  const DEMO_CATEGORIES = [
    {id:"cat-coffee",name:"Hot drinks",category_type:"product"},
    {id:"cat-food",name:"Food",category_type:"product"},
    {id:"cat-services",name:"Services",category_type:"service"}
  ];
  const DEMO_ITEMS = [
    {id:"item-1",name:"Cappuccino",item_type:"product",price:450,currency:"PKR",description:"Double espresso with steamed milk"},
    {id:"item-2",name:"Chicken sandwich",item_type:"product",price:780,currency:"PKR",description:"Grilled chicken and fresh greens"},
    {id:"item-3",name:"Fresh lime cooler",item_type:"product",price:420,currency:"PKR",description:"Fresh lime and mint"}
  ];
  const state = { client:null, config:null, business:null, subscription:null, user:null, demo:false, logoData:"", categories:[], items:[], members:[] };

  function notice(id,message,kind="") {
    const node=$("#"+id); if(!node)return;
    node.textContent=message;
    node.classList.toggle("is-error",kind==="error");
    node.classList.toggle("is-success",kind==="success");
  }
  function loadDemoData() {
    try {
      const saved=JSON.parse(localStorage.getItem(DEMO_KEY)||"null");
      return saved && typeof saved==="object" ? saved : {
        business:{id:"demo-business",name:"The Green Table",business_type:"cafe",contact_email:"hello@thegreentable.example",phone:"+92 300 1234567",address_text:"Gulberg, Lahore",currency:"PKR",brand_color:"#0f8778",tagline:"Fresh food. Thoughtfully made.",preferred_billing_interval:"monthly"},
        members:DEMO_MEMBERS,categories:DEMO_CATEGORIES,items:DEMO_ITEMS,subscription:{status:"trialing",billing_interval:"monthly",trial_ends_at:new Date(Date.now()+7*86400000).toISOString()}
      };
    } catch { return {business:{name:"The Green Table",business_type:"cafe",currency:"PKR"},members:DEMO_MEMBERS,categories:DEMO_CATEGORIES,items:DEMO_ITEMS,subscription:{status:"trialing",billing_interval:"monthly"}}; }
  }
  function saveDemoData() {
    try { localStorage.setItem(DEMO_KEY,JSON.stringify({business:state.business,members:state.members,categories:state.categories,items:state.items,subscription:state.subscription})); }
    catch { toast("This browser could not save the demo changes."); }
  }
  function toast(message) {
    let node=$("#dashboard-toast");
    if(!node){node=document.createElement("div");node.id="dashboard-toast";node.className="dashboard-toast";node.setAttribute("role","status");document.body.appendChild(node);}
    node.textContent=message;node.classList.add("is-visible");
    window.clearTimeout(toast.timer);toast.timer=window.setTimeout(()=>node.classList.remove("is-visible"),2400);
  }
  function initials(name) { return String(name||"Business").split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase(); }
  function businessLabel(type) {
    return ({restaurant:"Restaurant",cafe:"Cafe / coffee shop",hotel:"Hotel / guest house",food_truck:"Food truck",pub_bar:"Pub / bar",food_store:"Food store",drink_corner:"Drink / shake corner",retail_shop:"Retail shop / store",service_business:"Service business",other:"Other"})[type]||"Business";
  }
  function setPanel(name) {
    $$("[data-panel-section]").forEach(section=>section.classList.toggle("is-visible",section.dataset.panelSection===name));
    $$(".workspace-nav-item").forEach(button=>button.classList.toggle("is-active",button.dataset.panel===name));
    $("#sidebar")?.classList.remove("is-open");
    $("#sidebar-toggle")?.setAttribute("aria-expanded","false");
    window.scrollTo({top:0,behavior:"smooth"});
  }
  function updateBusinessHeader() {
    const business=state.business||{};
    $("#sidebar-business-name").textContent=business.name||"Your business";
    $("#sidebar-business-type").textContent=businessLabel(business.business_type);
    $("#business-avatar").textContent=initials(business.name);
    $("#brand-preview-name").textContent=business.name||"Your business";
    $("#brand-preview-logo").textContent=initials(business.name);
    $("#brand-color").value=business.brand_color||"#0f8778";
    $("#brand-tagline").value=business.tagline||"";
    $("#profile-name").value=business.name||"";
    $("#profile-type").value=business.business_type||"other";
    $("#profile-email").value=business.contact_email||"";
    $("#profile-phone").value=business.phone||"";
    $("#profile-location").value=business.address_text||"";
    $("#profile-currency").value=business.currency||"PKR";
    $("#owner-greeting").textContent=state.user?.user_metadata?.display_name||"Business Owner";
  }
  function renderStats() {
    $("#stat-team").textContent=state.members.length;
    $("#stat-products").textContent=state.items.length;
    const end=state.subscription?.trial_ends_at?new Date(state.subscription.trial_ends_at):null;
    const days=end?Math.max(0,Math.ceil((end.getTime()-Date.now())/86400000)):7;
    $("#stat-trial").textContent=state.subscription?.status==="trialing"?days+" days":"—";
    $("#stat-trial-detail").textContent=state.subscription?.status==="trialing"?"Remaining in your free trial":"Trial is not active";
    $("#stat-plan").textContent=state.subscription?.billing_interval==="annual"?"Yearly":state.subscription?.billing_interval==="monthly"?"Monthly":"Trial";
    $("#stat-plan-detail").textContent=state.subscription?.status==="trialing"?"No payment due in this preview":state.subscription?.status||"Not configured";
    $("#subscription-status").textContent=state.subscription?.status==="trialing"?"Seven-day free trial":state.subscription?.status||"Subscription setup";
    $("#subscription-detail").textContent=end?"Trial ends "+end.toLocaleDateString():"Your subscription status will appear here once connected.";
    $("#subscription-pill").textContent=(state.subscription?.status||"PREVIEW").toUpperCase();
    $("#setup-progress").textContent="4 / 5";
    $("#setup-progress-bar").classList.add("progress-four-fifths");
  }
  function renderMembers() {
    const list=$("#member-list");list.replaceChildren();
    state.members.forEach(member=>{
      const row=document.createElement("div");row.className="member-row";
      const avatar=document.createElement("span");avatar.className="member-avatar";avatar.textContent=initials(member.name||member.email||"Staff");
      const info=document.createElement("span");info.className="member-info";
      const name=document.createElement("strong");name.textContent=member.name||member.email||"Team member";
      const email=document.createElement("small");email.textContent=member.email||member.user_id||"Workspace member";
      info.append(name,email);
      const role=document.createElement("span");role.className="role-tag";role.textContent=member.role;
      row.append(avatar,info,role);list.appendChild(row);
    });
    $("#member-count").textContent=state.members.length+" members";
  }
  function renderCategories() {
    const list=$("#category-list"),select=$("#item-category");list.replaceChildren();
    const previous=select.value;select.replaceChildren();
    const uncategorized=document.createElement("option");uncategorized.value="";uncategorized.textContent="Uncategorized";select.appendChild(uncategorized);
    state.categories.forEach(category=>{
      const row=document.createElement("div");row.className="category-row";
      const name=document.createElement("strong");name.textContent=category.name;
      const type=document.createElement("small");type.textContent=category.category_type;
      row.append(name,type);list.appendChild(row);
      const option=document.createElement("option");option.value=category.id;option.textContent=category.name;select.appendChild(option);
    });
    select.value=previous;
  }
  function renderItems() {
    const list=$("#catalog-list");list.replaceChildren();
    state.items.forEach(item=>{
      const row=document.createElement("div");row.className="catalog-row";
      const info=document.createElement("span");info.className="catalog-info";
      const name=document.createElement("strong");name.textContent=item.name;
      const detail=document.createElement("small");detail.textContent=(item.item_type||"product")+" · "+(item.description||"No description");
      info.append(name,detail);
      const price=document.createElement("span");price.className="catalog-price";price.textContent=Number(item.price||0).toLocaleString()+" "+(item.currency||state.business.currency||"PKR");
      row.append(info,price);list.appendChild(row);
    });
    $("#catalog-count").textContent=state.items.length+" items";
  }
  function refreshDemoUi() {
    updateBusinessHeader();renderStats();renderMembers();renderCategories();renderItems();
    $("#demo-banner").hidden=!state.demo;
    $("#backend-banner").hidden=state.demo;
    $("#environment-label").textContent=state.demo?"DEMO WORKSPACE":"PREVIEW · NOT CONNECTED";
  }
  async function loadConfig() {
    try {
      const response=await fetch("/.netlify/functions/qr-studio-config",{headers:{Accept:"application/json"},cache:"no-store"});
      if(!response.ok)throw new Error("Config endpoint unavailable");
      state.config=await response.json();
    } catch { state.config={configured:false}; }
  }
  async function initializeLive() {
    if(!state.config?.configured||!window.supabase?.createClient)return false;
    state.client=window.supabase.createClient(state.config.supabaseUrl,state.config.publishableKey,{auth:{autoRefreshToken:true,persistSession:true,detectSessionInUrl:true}});
    const {data,error}=await state.client.auth.getSession();
    if(error)throw error;
    if(!data.session){window.location.href="../";return false;}
    state.user=data.session.user;
    const {data:memberships,error:membershipError}=await state.client.from("business_memberships")
      .select("business_id,role,membership_status").eq("user_id",state.user.id).eq("membership_status","active").limit(10);
    if(membershipError)throw membershipError;
    if(!memberships?.length){notice("invite-status","This account is not assigned to an active business workspace.","error");window.location.href="../";return false;}
    const businessId=memberships[0].business_id;
    const [businessResult,subscriptionResult,membersResult,categoriesResult,itemsResult]=await Promise.all([
      state.client.from("businesses").select("*").eq("id",businessId).single(),
      state.client.from("business_subscriptions").select("*").eq("business_id",businessId).maybeSingle(),
      state.client.from("business_memberships").select("user_id,role,membership_status,created_at").eq("business_id",businessId).eq("membership_status","active"),
      state.client.from("business_categories").select("*").eq("business_id",businessId).order("created_at"),
      state.client.from("business_items").select("*").eq("business_id",businessId).order("created_at")
    ]);
    for(const result of [businessResult,subscriptionResult,membersResult,categoriesResult,itemsResult])if(result.error)throw result.error;
    state.business=businessResult.data;state.subscription=subscriptionResult.data;
    state.members=(membersResult.data||[]).map(row=>({user_id:row.user_id,name:row.user_id===state.user.id?(state.user.user_metadata?.display_name||"You · Business owner"):null,email:row.user_id===state.user.id?state.user.email:null,role:row.role}));
    state.categories=categoriesResult.data||[];state.items=itemsResult.data||[];
    state.demo=false;refreshDemoUi();
    return true;
  }
  async function updateProfile(event) {
    event.preventDefault();
    const values={name:$("#profile-name").value.trim(),business_type:$("#profile-type").value,contact_email:$("#profile-email").value.trim(),phone:$("#profile-phone").value.trim(),address_text:$("#profile-location").value.trim(),currency:$("#profile-currency").value};
    if(state.demo){Object.assign(state.business,values);saveDemoData();updateBusinessHeader();notice("profile-status","Profile updated in this browser's demo workspace.","success");return;}
    const {error}=await state.client.from("businesses").update(values).eq("id",state.business.id);
    if(error){notice("profile-status",error.message,"error");return;}
    Object.assign(state.business,values);updateBusinessHeader();notice("profile-status","Business profile saved.","success");
  }
  async function createCategory(event) {
    event.preventDefault();const name=$("#category-name").value.trim(),type=$("#category-kind").value;
    if(!name)return;
    const category={id:"cat-"+crypto.randomUUID(),name,category_type:type};
    if(state.demo){state.categories.push(category);saveDemoData();renderCategories();$("#category-name").value="";toast("Demo category added.");return;}
    const {data,error}=await state.client.from("business_categories").insert({business_id:state.business.id,name,category_type:type}).select().single();
    if(error){toast(error.message);return;}
    state.categories.push(data);renderCategories();$("#category-name").value="";toast("Category added.");
  }
  async function createItem(event) {
    event.preventDefault();
    const item={id:"item-"+crypto.randomUUID(),name:$("#item-name").value.trim(),item_type:$("#item-type").value,price:Number($("#item-price").value||0),currency:state.business.currency||"PKR",description:$("#item-description").value.trim(),category_id:$("#item-category").value||null};
    if(!item.name)return;
    if(state.demo){state.items.push(item);saveDemoData();renderItems();$("#item-form").reset();renderCategories();toast("Demo catalogue item added.");return;}
    const {data,error}=await state.client.from("business_items").insert({...item,business_id:state.business.id}).select().single();
    if(error){toast(error.message);return;}
    state.items.push(data);renderItems();$("#item-form").reset();renderCategories();toast("Catalogue item added.");
  }
  async function inviteMember(event) {
    event.preventDefault();
    const email=$("#invite-email").value.trim().toLowerCase(),role=$("#invite-role").value;
    if(!email)return;
    if(state.demo){state.members.push({id:"demo-"+crypto.randomUUID(),name:email.split("@")[0],email,role});saveDemoData();renderMembers();$("#invite-form").reset();notice("invite-status","Demo invitation recorded locally. No email was sent.","success");return;}
    notice("invite-status","Sending secure invitation…");
    try{
      const {data,error}=await state.client.functions.invoke("invite-business-member",{body:{business_id:state.business.id,email,role}});
      if(error)throw error;
      $("#invite-form").reset();notice("invite-status",data?.message||"Invitation sent.","success");
    }catch(error){notice("invite-status",error.message||"Invitation service is not deployed.","error");}
  }
  async function saveBranding(event) {
    event.preventDefault();
    const values={brand_color:$("#brand-color").value,tagline:$("#brand-tagline").value.trim()};
    if(state.demo){Object.assign(state.business,values);saveDemoData();updateBusinessHeader();notice("branding-status","Branding saved in this browser's demo workspace.","success");return;}
    const {error}=await state.client.from("businesses").update(values).eq("id",state.business.id);
    if(error){notice("branding-status",error.message,"error");return;}
    Object.assign(state.business,values);updateBusinessHeader();notice("branding-status","Brand colors and tagline saved. Logo storage is not connected yet.","success");
  }
  function showLogo(file) {
    if(!file)return;
    if(!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>1024*1024){notice("branding-status","Choose a PNG, JPG or WebP image smaller than 1 MB.","error");return;}
    const reader=new FileReader();reader.onload=()=>{
      const target=$("#brand-preview-logo");target.replaceChildren();
      const img=document.createElement("img");img.src=String(reader.result);img.alt="Business logo preview";target.appendChild(img);
      state.logoData=String(reader.result);
    };reader.readAsDataURL(file);
  }
  async function choosePlan(plan) {
    if(!["monthly","annual"].includes(plan))return;
    if(state.demo){
      state.subscription.billing_interval=plan;state.business.preferred_billing_interval=plan;saveDemoData();renderStats();
      $("#billing-notice").textContent="Demo preference saved. No payment was processed or subscription activated.";toast("Demo billing preference updated.");return;
    }
    const {error}=await state.client.from("businesses").update({preferred_billing_interval:plan}).eq("id",state.business.id);
    if(error){toast(error.message);return;}
    state.business.preferred_billing_interval=plan;
    $("#billing-notice").textContent="Your preferred renewal interval was saved. Payments and subscription activation are not configured, so no charge was taken.";
    toast("Billing preference saved.");
  }
  function bindUi() {
    $$(".workspace-nav-item").forEach(button=>button.addEventListener("click",()=>setPanel(button.dataset.panel)));
    $$("[data-open-panel]").forEach(button=>button.addEventListener("click",()=>setPanel(button.dataset.openPanel)));
    $("#profile-form").addEventListener("submit",updateProfile);
    $("#category-form").addEventListener("submit",createCategory);
    $("#item-form").addEventListener("submit",createItem);
    $("#invite-form").addEventListener("submit",inviteMember);
    $("#branding-form").addEventListener("submit",saveBranding);
    $("#brand-logo-file").addEventListener("change",event=>showLogo(event.target.files?.[0]));
    $$("[data-plan]").forEach(button=>button.addEventListener("click",()=>choosePlan(button.dataset.plan)));
    $("#sidebar-toggle").addEventListener("click",()=>{
      const opened=$("#sidebar").classList.toggle("is-open");
      $("#sidebar-toggle").setAttribute("aria-expanded",String(opened));
      $("#sidebar-toggle").setAttribute("aria-label",opened?"Close workspace menu":"Open workspace menu");
    });
    $("#sign-out").addEventListener("click",async()=>{
      if(state.client)await state.client.auth.signOut();
      localStorage.removeItem("sdc-qr-demo-mode");window.location.href="../";
    });
  }
  function registerPwa() {
    if("serviceWorker" in navigator)navigator.serviceWorker.register("../sw.js",{scope:"../"}).catch(()=>{});
    let installPrompt=null;
    window.addEventListener("beforeinstallprompt",event=>{
      event.preventDefault();installPrompt=event;$("#install-app").hidden=false;
    });
    $("#install-app")?.addEventListener("click",async()=>{
      if(!installPrompt){toast("On iPhone or iPad, open Share and choose Add to Home Screen.");return;}
      installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("#install-app").hidden=true;
    });
  }
  async function initialize() {
    bindUi();
    const params=new URLSearchParams(window.location.search);
    state.demo=params.get("demo")==="1"||localStorage.getItem("sdc-qr-demo-mode")==="true";
    if(state.demo){
      localStorage.setItem("sdc-qr-demo-mode","true");
      const demo=loadDemoData();state.business=demo.business;state.members=demo.members;state.categories=demo.categories;state.items=demo.items;state.subscription=demo.subscription;
      refreshDemoUi();registerPwa();return;
    }
    await loadConfig();
    if(state.config?.configured){
      try{await initializeLive();}
      catch(error){$("#backend-banner").hidden=false;$("#backend-banner span").textContent="Connected account data could not be loaded: "+error.message;state.demo=true;const demo=loadDemoData();state.business=demo.business;state.members=demo.members;state.categories=demo.categories;state.items=demo.items;state.subscription=demo.subscription;refreshDemoUi();}
    }else{
      state.demo=true;$("#demo-banner").hidden=true;$("#backend-banner").hidden=false;
      $("#backend-banner span").textContent="Live accounts, cloud records and staff invitations are not active yet. This is sample data for layout review only.";
      const demo=loadDemoData();state.business=demo.business;state.members=demo.members;state.categories=demo.categories;state.items=demo.items;state.subscription=demo.subscription;refreshDemoUi();
      $("#demo-banner").hidden=true;$("#backend-banner").hidden=false;
    }
    registerPwa();
  }
  document.addEventListener("DOMContentLoaded",initialize);
})();