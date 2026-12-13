(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  const DEMO_KEY = "sdc-qr-business-demo-v1";
  const DEMO_MEMBERS = [
    { id:"owner-demo", name:"You · Business owner", email:"owner@thegreentable.example", role:"owner", membership_status:"active" },
    { id:"manager-demo", name:"Sara Ahmed", email:"sara@thegreentable.example", role:"manager", membership_status:"active" },
    { id:"waiter-demo", name:"Ali Raza", email:"ali@thegreentable.example", role:"waiter", membership_status:"active" },
    { id:"kitchen-demo", name:"Kitchen team", email:"kitchen@thegreentable.example", role:"kitchen", membership_status:"active" }
  ];
  const DEMO_CATEGORIES = [
    {id:"cat-coffee",name:"Hot drinks",category_type:"product"},
    {id:"cat-food",name:"Food",category_type:"product"},
    {id:"cat-services",name:"Services",category_type:"service"}
  ];
  const DEMO_ITEMS = [
    {id:"item-1",name:"Cappuccino",item_type:"product",price:450,currency:"PKR",description:"Double espresso with steamed milk",is_active:true},
    {id:"item-2",name:"Chicken sandwich",item_type:"product",price:780,currency:"PKR",description:"Grilled chicken and fresh greens",is_active:true},
    {id:"item-3",name:"Fresh lime cooler",item_type:"product",price:420,currency:"PKR",description:"Fresh lime and mint",is_active:true}
  ];
  const DEMO_TABLES = [
    {id:"table-1",table_code:"table-01-a1b2c3",label:"Table 01",area:"Main hall",capacity:4,is_active:true},
    {id:"table-2",table_code:"table-02-d4e5f6",label:"Table 02",area:"Main hall",capacity:2,is_active:true},
    {id:"table-3",table_code:"terrace-01-a7b8c9",label:"Terrace 01",area:"Terrace",capacity:4,is_active:true},
    {id:"table-4",table_code:"private-01-d0e1f2",label:"Private 01",area:"Private room",capacity:8,is_active:false}
  ];
  const state = { client:null, config:null, business:null, subscription:null, user:null, role:null, demo:false, logoData:"", logoFile:null, categories:[], items:[], tables:[], members:[] };

  function notice(id,message,kind="") {
    const node=$("#"+id); if(!node)return;
    node.textContent=message;
    node.classList.toggle("is-error",kind==="error");
    node.classList.toggle("is-success",kind==="success");
  }
  function loadDemoData() {
    try {
      const saved=JSON.parse(localStorage.getItem(DEMO_KEY)||"null");
      if(saved && typeof saved==="object"){
        return {
          ...saved,
          business:saved.business||{id:"demo-business",name:"The Green Table",business_type:"cafe",currency:"PKR"},
          members:Array.isArray(saved.members)?saved.members.map(member=>({...member,membership_status:member.membership_status||"active"})):DEMO_MEMBERS,
          categories:Array.isArray(saved.categories)?saved.categories:DEMO_CATEGORIES,
          items:Array.isArray(saved.items)?saved.items:DEMO_ITEMS,
          tables:Array.isArray(saved.tables)?saved.tables:DEMO_TABLES,
          subscription:saved.subscription||{status:"trialing",billing_interval:"monthly",trial_ends_at:new Date(Date.now()+7*86400000).toISOString()}
        };
      }
      return {
        business:{id:"demo-business",name:"The Green Table",business_type:"cafe",contact_email:"hello@thegreentable.example",phone:"+92 300 1234567",address_text:"Gulberg, Lahore",currency:"PKR",brand_color:"#0f8778",tagline:"Fresh food. Thoughtfully made.",preferred_billing_interval:"monthly"},
        members:DEMO_MEMBERS,categories:DEMO_CATEGORIES,items:DEMO_ITEMS,tables:DEMO_TABLES,
        subscription:{status:"trialing",billing_interval:"monthly",trial_ends_at:new Date(Date.now()+7*86400000).toISOString()}
      };
    } catch {
      return {business:{id:"demo-business",name:"The Green Table",business_type:"cafe",currency:"PKR"},members:DEMO_MEMBERS,categories:DEMO_CATEGORIES,items:DEMO_ITEMS,tables:DEMO_TABLES,subscription:{status:"trialing",billing_interval:"monthly"}};
    }
  }
  function saveDemoData() {
    try { localStorage.setItem(DEMO_KEY,JSON.stringify({business:state.business,members:state.members,categories:state.categories,items:state.items,tables:state.tables,subscription:state.subscription})); }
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
    if(business.logo_data_url)showLogoUrl(business.logo_data_url);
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
    $("#stat-team").textContent=state.members.filter(member=>member.membership_status==="active").length;
    $("#stat-products").textContent=state.items.filter(item=>item.is_active!==false).length;
    $("#stat-tables").textContent=state.tables.filter(table=>table.is_active!==false).length;
    const end=state.subscription?.trial_ends_at?new Date(state.subscription.trial_ends_at):null;
    const days=end?Math.max(0,Math.ceil((end.getTime()-Date.now())/86400000)):7;
    $("#stat-trial").textContent=state.subscription?.status==="trialing"?days+" days":"—";
    $("#stat-trial-detail").textContent=state.subscription?.status==="trialing"?"Remaining in your free trial":"Trial is not active";
    const preferredInterval=state.business?.preferred_billing_interval||state.subscription?.billing_interval;
    $("#stat-plan").textContent=preferredInterval==="annual"?"Yearly":preferredInterval==="monthly"?"Monthly":"Trial";
    $("#stat-plan-detail").textContent=state.subscription?.status==="trialing"?"No payment due in this preview":state.subscription?.status||"Not configured";
    $("#subscription-status").textContent=state.subscription?.status==="trialing"?"Seven-day free trial":state.subscription?.status||"Subscription setup";
    $("#subscription-detail").textContent=end?"Trial ends "+end.toLocaleDateString():"Your subscription status will appear here once connected.";
    $("#subscription-pill").textContent=(state.subscription?.status||"PREVIEW").toUpperCase();
    $("#setup-progress").textContent="1 / 5";
    $("#setup-progress-bar").classList.add("progress-one-fifth");
  }
  function renderMembers() {
    const list=$("#member-list");list.replaceChildren();
    const activeCount=state.members.filter(member=>member.membership_status==="active").length;
    const suspendedCount=state.members.filter(member=>member.membership_status==="suspended").length;
    const pendingCount=state.members.filter(member=>member.membership_status==="invited").length;
    state.members.forEach(member=>{
      const status=member.membership_status||"active";
      const isInvitation=status==="invited";
      const row=document.createElement("div");row.className="member-row";
      row.classList.toggle("is-suspended",status==="suspended");
      row.classList.toggle("is-invited",isInvitation);
      const avatar=document.createElement("span");avatar.className="member-avatar";avatar.textContent=initials(member.name||member.email||"Staff");
      const info=document.createElement("span");info.className="member-info";
      const name=document.createElement("strong");name.textContent=member.name||member.email||"Team member";
      const email=document.createElement("small");email.textContent=member.email||member.user_id||"Workspace member";
      const statusText=document.createElement("small");statusText.className="member-status";
      statusText.textContent=isInvitation
        ?(member.delivery_status==="failed"?"Invitation pending · email not sent — retry required":member.delivery_status==="sent"?"Invitation emailed · awaiting acceptance":"Invitation pending · awaiting acceptance")
        :status==="suspended"?"Suspended · no workspace access"
        :member.demo_invite?"Demo entry · no email was sent":"Active member";
      info.append(name,email,statusText);
      const role=document.createElement("span");role.className="role-tag";role.textContent=member.role;
      row.append(avatar,info,role);

      if(isInvitation && ["owner","manager"].includes(state.role)){
        const controls=document.createElement("div");controls.className="member-controls";
        controls.appendChild(makeAction("Resend email","",()=>resendInvitation(member)));
        row.appendChild(controls);
      }else{
        const isSelf=(Boolean(member.user_id)&&member.user_id===state.user?.id) || member.id==="owner-demo";
        const canManage=["owner","manager"].includes(state.role)
          && status!=="invited" && !isSelf && member.role!=="owner"
          && !(state.role==="manager" && member.role==="manager");
        if(canManage){
          const controls=document.createElement("div");controls.className="member-controls";
          const roleSelect=document.createElement("select");roleSelect.className="member-role-select";
          roleSelect.setAttribute("aria-label","Role for "+(member.email||member.name||"team member"));
          const allowedRoles=state.role==="owner"?["manager","waiter","kitchen","counter"]:["waiter","kitchen","counter"];
          const currentRole=allowedRoles.includes(member.role)?member.role:allowedRoles[0];
          allowedRoles.forEach(value=>{
            const option=document.createElement("option");option.value=value;
            option.textContent=value==="manager"?"Manager":value==="waiter"?"Waiter":value==="kitchen"?"Kitchen / chef":"Counter staff";
            roleSelect.appendChild(option);
          });
          roleSelect.value=currentRole;
          controls.appendChild(roleSelect);
          controls.appendChild(makeAction("Save role","",()=>manageMember(member,"change_role",roleSelect.value)));
          controls.appendChild(status==="suspended"
            ?makeAction("Reactivate","",()=>manageMember(member,"reactivate"))
            :makeAction("Suspend","danger",()=>manageMember(member,"suspend")));
          row.appendChild(controls);
        }
      }
      list.appendChild(row);
    });
    $("#member-count").textContent=pendingCount
      ?activeCount+" active · "+pendingCount+" invited"
      :suspendedCount
        ?activeCount+" active · "+suspendedCount+" suspended"
        :activeCount+" members";
  }
  async function manageMember(member,action,role) {
    const userId=member.user_id||member.id;
    if(!userId||member.role==="owner"||userId===state.user?.id){toast("The business owner cannot be changed or suspended.");return;}
    if(state.demo){
      if(action==="change_role")member.role=role;
      else if(action==="suspend")member.membership_status="suspended";
      else if(action==="reactivate")member.membership_status="active";
      else return;
      saveDemoData();renderMembers();renderStats();
      toast(action==="change_role"?"Demo staff role updated.":action==="suspend"?"Demo staff access suspended.":"Demo staff access restored.");
      return;
    }
    const {error}=await state.client.functions.invoke("manage-business-member",{
      body:{
        business_id:state.business.id,
        user_id:userId,
        action,
        role:action==="change_role"?role:null
      }
    });
    if(error){toast(error.message||"Could not update this team member.");return;}
    if(action==="change_role")member.role=role;
    else if(action==="suspend")member.membership_status="suspended";
    else if(action==="reactivate")member.membership_status="active";
    renderMembers();renderStats();
    toast(action==="change_role"?"Staff role updated.":action==="suspend"?"Staff access suspended.":"Staff access reactivated.");
  }
  function makeAction(label,kind,handler) {
    const button=document.createElement("button");
    button.type="button";button.className="row-action "+(kind||"");
    button.textContent=label;button.addEventListener("click",handler);
    return button;
  }
  function renderCategories() {
    const list=$("#category-list"),select=$("#item-category");list.replaceChildren();
    const previous=select.value;select.replaceChildren();
    const uncategorized=document.createElement("option");uncategorized.value="";uncategorized.textContent="Uncategorized";select.appendChild(uncategorized);
    state.categories.forEach(category=>{
      const row=document.createElement("div");row.className="category-row managed-row";
      const name=document.createElement("input");name.className="inline-input";name.type="text";name.maxLength=80;name.value=category.name;name.setAttribute("aria-label","Category name");
      const detail=document.createElement("small");detail.className="managed-meta";detail.textContent=(category.category_type||"product")+" · "+(category.is_active===false?"Paused":"Active");
      const actions=document.createElement("div");actions.className="row-actions";
      actions.append(
        makeAction("Save","",()=>saveCategory(category.id,name.value)),
        makeAction(category.is_active===false?"Activate":"Pause","",()=>toggleCategory(category.id,category.is_active===false)),
        makeAction("Delete","danger",()=>deleteCategory(category.id))
      );
      row.append(name,detail,actions);list.appendChild(row);
      if(category.is_active!==false){
        const option=document.createElement("option");option.value=category.id;option.textContent=category.name+" · "+category.category_type;select.appendChild(option);
      }
    });
    select.value=previous;
  }
  function renderItems() {
    const list=$("#catalog-list");list.replaceChildren();
    state.items.forEach(item=>{
      const row=document.createElement("div");row.className="catalog-row managed-row";
      const fields=document.createElement("div");fields.className="managed-fields";
      const name=document.createElement("input");name.className="inline-input";name.type="text";name.maxLength=120;name.value=item.name;name.setAttribute("aria-label","Item name");
      const price=document.createElement("input");price.className="inline-input price-input";price.type="number";price.min="0";price.step="0.01";price.value=Number(item.price||0);price.setAttribute("aria-label","Item price");
      const detail=document.createElement("small");detail.className="managed-meta";detail.textContent=(item.item_type||"product")+" · "+(item.description||"No description")+" · "+(item.is_active===false?"Paused":"Active");
      fields.append(name,price,detail);
      const actions=document.createElement("div");actions.className="row-actions";
      actions.append(
        makeAction("Save","",()=>saveItem(item.id,name.value,price.value)),
        makeAction(item.is_active===false?"Activate":"Pause","",()=>toggleItem(item.id,item.is_active===false)),
        makeAction("Delete","danger",()=>deleteItem(item.id))
      );
      row.append(fields,actions);list.appendChild(row);
    });
    $("#catalog-count").textContent=state.items.length+" items";
  }
  function renderTables() {
    const list=$("#table-list");list.replaceChildren();
    state.tables.forEach(table=>{
      const row=document.createElement("div");row.className="table-admin-row";
      const fields=document.createElement("div");fields.className="table-admin-fields";
      const label=document.createElement("input");label.className="inline-input";label.type="text";label.maxLength=60;label.value=table.label;label.setAttribute("aria-label","Table name");
      const area=document.createElement("input");area.className="inline-input";area.type="text";area.maxLength=60;area.value=table.area||"";area.placeholder="Area / section";area.setAttribute("aria-label","Table area");
      const capacity=document.createElement("input");capacity.className="inline-input capacity-input";capacity.type="number";capacity.min="1";capacity.max="50";capacity.value=Number(table.capacity||2);capacity.setAttribute("aria-label","Guest capacity");
      const status=document.createElement("small");status.className="managed-meta";status.textContent=(table.is_active===false?"Paused":"Active")+" · "+table.table_code;
      fields.append(label,area,capacity,status);
      const actions=document.createElement("div");actions.className="row-actions";
      actions.append(
        makeAction("Save","",()=>saveTable(table.id,label.value,area.value,capacity.value)),
        makeAction(table.is_active===false?"Activate":"Pause","",()=>toggleTable(table.id,table.is_active===false)),
        makeAction("Delete","danger",()=>deleteTable(table.id))
      );
      row.append(fields,actions);list.appendChild(row);
    });
    if(!state.tables.length){
      const empty=document.createElement("p");empty.className="field-help";empty.textContent="No tables yet. Add your first table to start building your seating plan.";list.appendChild(empty);
    }
  }
  async function saveCategory(id,nameValue) {
    const name=String(nameValue||"").trim();if(!name||name.length>80){toast("Enter a category name between 1 and 80 characters.");return;}
    if(state.demo){
      const row=state.categories.find(item=>item.id===id);if(row)row.name=name;saveDemoData();renderCategories();toast("Demo category updated.");return;
    }
    const {data,error}=await state.client.from("business_categories").update({name}).eq("id",id).eq("business_id",state.business.id).select().single();
    if(error){toast(error.message);return;}
    state.categories=state.categories.map(item=>item.id===id?data:item);renderCategories();toast("Category updated.");
  }
  async function toggleCategory(id,active) {
    if(state.demo){
      const row=state.categories.find(item=>item.id===id);if(row)row.is_active=active;saveDemoData();renderCategories();toast(active?"Category activated.":"Category paused.");return;
    }
    const {data,error}=await state.client.from("business_categories").update({is_active:active}).eq("id",id).eq("business_id",state.business.id).select().single();
    if(error){toast(error.message);return;}
    state.categories=state.categories.map(item=>item.id===id?data:item);renderCategories();toast(active?"Category activated.":"Category paused.");
  }
  async function deleteCategory(id) {
    if(!window.confirm("Delete this category? Items assigned to it will become uncategorized."))return;
    if(state.demo){state.categories=state.categories.filter(item=>item.id!==id);state.items=state.items.map(item=>item.category_id===id?{...item,category_id:null}:item);saveDemoData();renderCategories();toast("Demo category deleted.");return;}
    const {error}=await state.client.from("business_categories").delete().eq("id",id).eq("business_id",state.business.id);
    if(error){toast(error.message);return;}
    state.categories=state.categories.filter(item=>item.id!==id);state.items=state.items.map(item=>item.category_id===id?{...item,category_id:null}:item);renderCategories();toast("Category deleted.");
  }
  async function saveItem(id,nameValue,priceValue) {
    const name=String(nameValue||"").trim(),price=Number(priceValue);
    if(!name||name.length>120||!Number.isFinite(price)||price<0){toast("Enter a valid item name and price.");return;}
    if(state.demo){
      const row=state.items.find(item=>item.id===id);if(row){row.name=name;row.price=price;}saveDemoData();renderItems();renderStats();toast("Demo menu item updated.");return;
    }
    const {data,error}=await state.client.from("business_items").update({name,price}).eq("id",id).eq("business_id",state.business.id).select().single();
    if(error){toast(error.message);return;}
    state.items=state.items.map(item=>item.id===id?data:item);renderItems();renderStats();toast("Menu item updated.");
  }
  async function toggleItem(id,active) {
    if(state.demo){
      const row=state.items.find(item=>item.id===id);if(row)row.is_active=active;saveDemoData();renderItems();renderStats();toast(active?"Menu item activated.":"Menu item paused.");return;
    }
    const {data,error}=await state.client.from("business_items").update({is_active:active}).eq("id",id).eq("business_id",state.business.id).select().single();
    if(error){toast(error.message);return;}
    state.items=state.items.map(item=>item.id===id?data:item);renderItems();renderStats();toast(active?"Menu item activated.":"Menu item paused.");
  }
  async function deleteItem(id) {
    if(!window.confirm("Delete this menu item? This cannot be undone."))return;
    if(state.demo){state.items=state.items.filter(item=>item.id!==id);saveDemoData();renderItems();renderStats();toast("Demo menu item deleted.");return;}
    const {error}=await state.client.from("business_items").delete().eq("id",id).eq("business_id",state.business.id);
    if(error){toast(error.message);return;}
    state.items=state.items.filter(item=>item.id!==id);renderItems();renderStats();toast("Menu item deleted.");
  }
  function makeTableCode(label) {
    const base=String(label||"table").normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40)||"table";
    return base+"-"+crypto.randomUUID().slice(0,6);
  }
  async function createTable(event) {
    event.preventDefault();
    const label=$("#table-label").value.trim(),area=$("#table-area").value.trim(),capacity=Number($("#table-capacity").value||2);
    if(!label||label.length>60||!Number.isInteger(capacity)||capacity<1||capacity>50){notice("table-status","Enter a table name and a capacity between 1 and 50.","error");return;}
    const payload={table_code:makeTableCode(label),label,area:area||null,capacity,is_active:true,sort_order:state.tables.length};
    if(state.demo){
      state.tables.push({id:"demo-"+crypto.randomUUID(),...payload});saveDemoData();renderTables();renderStats();$("#table-form").reset();$("#table-capacity").value="4";notice("table-status","Table added to this browser's demo workspace.","success");return;
    }
    const {data,error}=await state.client.from("business_tables").insert({...payload,business_id:state.business.id}).select().single();
    if(error){notice("table-status",error.message,"error");return;}
    state.tables.push(data);renderTables();renderStats();$("#table-form").reset();$("#table-capacity").value="4";notice("table-status","Table saved to your business workspace.","success");
  }
  async function saveTable(id,labelValue,areaValue,capacityValue) {
    const label=String(labelValue||"").trim(),area=String(areaValue||"").trim(),capacity=Number(capacityValue);
    if(!label||label.length>60||area.length>60||!Number.isInteger(capacity)||capacity<1||capacity>50){toast("Check the table name, area and capacity.");return;}
    const values={label,area:area||null,capacity};
    if(state.demo){
      const row=state.tables.find(item=>item.id===id);if(row)Object.assign(row,values);saveDemoData();renderTables();toast("Demo table updated.");return;
    }
    const {data,error}=await state.client.from("business_tables").update(values).eq("id",id).eq("business_id",state.business.id).select().single();
    if(error){toast(error.message);return;}
    state.tables=state.tables.map(item=>item.id===id?data:item);renderTables();toast("Table updated.");
  }
  async function toggleTable(id,active) {
    if(state.demo){
      const row=state.tables.find(item=>item.id===id);if(row)row.is_active=active;saveDemoData();renderTables();renderStats();toast(active?"Table activated.":"Table paused.");return;
    }
    const {data,error}=await state.client.from("business_tables").update({is_active:active}).eq("id",id).eq("business_id",state.business.id).select().single();
    if(error){toast(error.message);return;}
    state.tables=state.tables.map(item=>item.id===id?data:item);renderTables();renderStats();toast(active?"Table activated.":"Table paused.");
  }
  async function deleteTable(id) {
    if(!window.confirm("Delete this table from the seating plan?"))return;
    if(state.demo){state.tables=state.tables.filter(item=>item.id!==id);saveDemoData();renderTables();renderStats();toast("Demo table deleted.");return;}
    const {error}=await state.client.from("business_tables").delete().eq("id",id).eq("business_id",state.business.id);
    if(error){toast(error.message);return;}
    state.tables=state.tables.filter(item=>item.id!==id);renderTables();renderStats();toast("Table deleted.");
  }
  function refreshDemoUi() {
    updateBusinessHeader();renderStats();renderMembers();renderCategories();renderItems();renderTables();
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

    const requestedBusinessId=new URLSearchParams(window.location.search).get("business");
    const selectedMembership=memberships.find(row=>row.business_id===requestedBusinessId)||memberships[0];
    state.role=selectedMembership.role;
    configureInviteRole();
    if(!["owner","manager"].includes(state.role)){
      $("#backend-banner").hidden=false;
      $("#backend-banner span").textContent="Your staff account is active as "+state.role+". Waiter, counter and kitchen workspaces are part of the Restaurant Operations phase; this owner/manager console is restricted to business management roles.";
      $("#demo-banner").hidden=true;
      $("#sidebar").hidden=true;
      $("#main").innerHTML='<section class="content-card"><span class="eyebrow">STAFF WORKSPACE</span><h1>Welcome to your team workspace</h1><p class="field-help">Your account is active as a '+state.role+'. The staff operations console is scheduled for the Restaurant Operations phase.</p><button class="secondary-button" id="staff-sign-out" type="button">Sign out</button></section>';
      $("#staff-sign-out").addEventListener("click",async()=>{await state.client.auth.signOut();window.location.href="../";});
      return true;
    }

    const businessId=selectedMembership.business_id;
    const [businessResult,subscriptionResult,membersResult,invitationsResult,categoriesResult,itemsResult,tablesResult]=await Promise.all([
      state.client.from("businesses").select("*").eq("id",businessId).single(),
      state.client.from("business_subscriptions").select("*").eq("business_id",businessId).maybeSingle(),
      state.client.from("business_memberships").select("user_id,role,membership_status,created_at").eq("business_id",businessId).in("membership_status",["active","suspended"]),
      state.client.from("business_invitations").select("id,invited_email,role,invited_user_id,status,expires_at,created_at").eq("business_id",businessId).eq("status","pending").gt("expires_at",new Date().toISOString()).order("created_at"),
      state.client.from("business_categories").select("*").eq("business_id",businessId).order("created_at"),
      state.client.from("business_items").select("*").eq("business_id",businessId).order("created_at"),
      state.client.from("business_tables").select("*").eq("business_id",businessId).order("sort_order").order("created_at")
    ]);
    for(const result of [businessResult,subscriptionResult,membersResult,invitationsResult,categoriesResult,itemsResult,tablesResult])if(result.error)throw result.error;
    state.business=businessResult.data;state.subscription=subscriptionResult.data;
    const memberIds=(membersResult.data||[]).map(row=>row.user_id);
    const {data:profiles,error:profileError}=await state.client.from("qr_studio_profiles")
      .select("id,display_name,email").in("id",memberIds);
    if(profileError)throw profileError;
    const profileMap=new Map((profiles||[]).map(profile=>[profile.id,profile]));
    state.members=(membersResult.data||[]).map(row=>{
      const profile=profileMap.get(row.user_id)||{};
      return {user_id:row.user_id,name:row.user_id===state.user.id?(profile.display_name||"You · Business owner"):(profile.display_name||"Team member"),email:profile.email||null,role:row.role,membership_status:row.membership_status};
    });
    (invitationsResult.data||[]).forEach(invitation=>{
      state.members.push({
        id:"invite-"+invitation.id,
        invitation_id:invitation.id,
        invited_user_id:invitation.invited_user_id,
        email:invitation.invited_email,
        name:invitation.invited_email.split("@")[0],
        role:invitation.role,
        membership_status:"invited"
      });
    });
    state.categories=categoriesResult.data||[];state.items=itemsResult.data||[];state.tables=tablesResult.data||[];
    state.demo=false;refreshDemoUi();
    if(state.business.logo_path){
      try{
        const {data:logo,error:logoError}=await state.client.storage.from("qr-studio-assets").createSignedUrl(state.business.logo_path,3600);
        if(!logoError&&logo?.signedUrl)showLogoUrl(logo.signedUrl);
      }catch(error){console.warn("Private business logo preview unavailable:",error);}
    }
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
    const category={id:"cat-"+crypto.randomUUID(),name,category_type:type,is_active:true};
    if(state.demo){state.categories.push(category);saveDemoData();renderCategories();$("#category-name").value="";toast("Demo category added.");return;}
    const {data,error}=await state.client.from("business_categories").insert({business_id:state.business.id,name,category_type:type}).select().single();
    if(error){toast(error.message);return;}
    state.categories.push(data);renderCategories();$("#category-name").value="";toast("Category added.");
  }
  async function createItem(event) {
    event.preventDefault();
    const item={id:"item-"+crypto.randomUUID(),name:$("#item-name").value.trim(),item_type:$("#item-type").value,price:Number($("#item-price").value||0),currency:state.business.currency||"PKR",description:$("#item-description").value.trim(),category_id:$("#item-category").value||null};
    if(!item.name)return;
    if(state.demo){item.is_active=true;state.items.push(item);saveDemoData();renderItems();renderStats();$("#item-form").reset();renderCategories();toast("Demo menu item added.");return;}
    const {data,error}=await state.client.from("business_items").insert({...item,business_id:state.business.id}).select().single();
    if(error){toast(error.message);return;}
    state.items.push(data);renderItems();renderStats();$("#item-form").reset();renderCategories();toast("Menu item added.");
  }
  function configureInviteRole() {
    const managerOption=$("#invite-role")?.querySelector('option[value="manager"]');
    if(managerOption){
      managerOption.disabled=state.role!=="owner";
      managerOption.hidden=state.role!=="owner";
      if(state.role!=="owner"&&$("#invite-role").value==="manager")$("#invite-role").value="waiter";
    }
  }
  function upsertPendingInvitation(invitationId,email,role,deliveryStatus) {
    if(!invitationId)return;
    const existing=state.members.find(member=>member.invitation_id===invitationId);
    if(existing){
      existing.delivery_status=deliveryStatus;
      existing.role=role;
      existing.membership_status="invited";
    }else{
      state.members.push({
        id:"invite-"+invitationId,
        invitation_id:invitationId,
        email,
        name:email.split("@")[0],
        role,
        membership_status:"invited",
        delivery_status:deliveryStatus
      });
    }
    renderMembers();
    renderStats();
  }
  async function functionErrorDetails(error) {
    let payload=null;
    try{
      if(error?.context && typeof error.context.clone==="function"){
        payload=await error.context.clone().json();
      }
    }catch{/* The host error message below remains available. */}
    return {
      message:payload?.message||error?.message||"The invitation request failed.",
      invitationPending:payload?.invitationPending===true,
      emailSent:payload?.emailSent===true,
      invitationId:payload?.invitationId||null
    };
  }
  async function sendInvitation(email,role,existingInvitationId=null) {
    const {data,error}=await state.client.functions.invoke("invite-business-member",{
      body:{business_id:state.business.id,email,role}
    });
    if(error){
      const details=await functionErrorDetails(error);
      if(details.invitationPending&&details.invitationId){
        upsertPendingInvitation(details.invitationId,email,role,details.emailSent?"sent":"failed");
      }
      throw new Error(details.message);
    }
    if(!data?.ok||!data?.invitationId)throw new Error(data?.message||"The invitation response was incomplete.");
    upsertPendingInvitation(data.invitationId,email,role,data.emailSent?"sent":"failed");
    return data;
  }
  async function resendInvitation(member) {
    if(state.demo){
      toast("Demo invitation only. No email was sent.");
      return;
    }
    notice("invite-status","Resending invitation email to "+member.email+"…");
    try{
      const data=await sendInvitation(member.email,member.role,member.invitation_id);
      notice("invite-status",data.message||"Invitation email sent.","success");
    }catch(error){
      notice("invite-status",error.message||"The invitation email could not be sent.","error");
    }
  }
  async function inviteMember(event) {
    event.preventDefault();
    const email=$("#invite-email").value.trim().toLowerCase(),role=$("#invite-role").value;
    if(!email)return;
    if(state.demo){
      state.members.push({id:"demo-"+crypto.randomUUID(),name:email.split("@")[0],email,role,membership_status:"active",demo_invite:true});
      saveDemoData();renderMembers();renderStats();$("#invite-form").reset();
      notice("invite-status","Demo invitation recorded locally. No email was sent.","success");return;
    }
    notice("invite-status","Sending secure invitation…");
    try{
      const data=await sendInvitation(email,role);
      $("#invite-form").reset();
      notice("invite-status",data.message||"Invitation email sent.","success");
    }catch(error){
      notice("invite-status",error.message||"Invitation service is not configured.","error");
    }
  }
  async function saveBranding(event) {
    event.preventDefault();
    const values={brand_color:$("#brand-color").value,tagline:$("#brand-tagline").value.trim()};
    if(state.demo){
      Object.assign(state.business,values);
      if(state.logoData)state.business.logo_data_url=state.logoData;
      saveDemoData();updateBusinessHeader();
      notice("branding-status","Branding saved in this browser's demo workspace.","success");return;
    }

    let logoPath=state.business.logo_path||null;
    if(state.logoFile){
      const extension=state.logoFile.type==="image/png"?"png":state.logoFile.type==="image/webp"?"webp":"jpg";
      logoPath="business/"+state.business.id+"/branding/"+crypto.randomUUID()+"."+extension;
      const {error:uploadError}=await state.client.storage.from("qr-studio-assets").upload(logoPath,state.logoFile,{
        contentType:state.logoFile.type,upsert:false,cacheControl:"3600"
      });
      if(uploadError){notice("branding-status",uploadError.message,"error");return;}
      values.logo_path=logoPath;
    }
    const {error}=await state.client.from("businesses").update(values).eq("id",state.business.id);
    if(error){notice("branding-status",error.message,"error");return;}
    Object.assign(state.business,values);
    state.logoFile=null;
    if(logoPath){
      const {data:logo}=await state.client.storage.from("qr-studio-assets").createSignedUrl(logoPath,3600);
      if(logo?.signedUrl)showLogoUrl(logo.signedUrl);
    }
    updateBusinessHeader();
    notice("branding-status","Business branding saved to its private workspace storage.","success");
  }
  function showLogoUrl(url) {
    const target=$("#brand-preview-logo");target.replaceChildren();
    const img=document.createElement("img");img.src=url;img.alt="Business logo preview";target.appendChild(img);
  }
  function showLogo(file) {
    if(!file)return;
    if(!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>1024*1024){
      notice("branding-status","Choose a PNG, JPG or WebP image smaller than 1 MB.","error");return;
    }
    state.logoFile=file;
    const reader=new FileReader();
    reader.onload=()=>{
      const url=String(reader.result);
      if(state.demo)state.logoData=url;
      showLogoUrl(url);
      notice("branding-status","Logo selected. Save branding to store it with your business.","success");
    };
    reader.onerror=()=>notice("branding-status","Could not read the selected image.","error");
    reader.readAsDataURL(file);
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
    $("#table-form").addEventListener("submit",createTable);
    $("#invite-form").addEventListener("submit",inviteMember);
    $("#branding-form").addEventListener("submit",saveBranding);
    $("#brand-logo-file").addEventListener("change",event=>showLogo(event.target.files?.[0]));
    $$("[data-plan]").forEach(button=>button.addEventListener("click",()=>choosePlan(button.dataset.plan)));
    $("#sidebar-toggle").addEventListener("click",()=>{
      const opened=$("#sidebar").classList.toggle("is-open");
      $("#sidebar-toggle").setAttribute("aria-expanded",String(opened));
      $("#sidebar-toggle").setAttribute("aria-label",opened?"Close workspace menu":"Open workspace menu");
    });
    $("#account-button").addEventListener("click",()=>setPanel("profile"));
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
      state.role="owner";
      configureInviteRole();
      localStorage.setItem("sdc-qr-demo-mode","true");
      const demo=loadDemoData();state.business=demo.business;state.members=demo.members;state.categories=demo.categories;state.items=demo.items;state.tables=demo.tables;state.subscription=demo.subscription;
      refreshDemoUi();registerPwa();return;
    }
    await loadConfig();
    if(state.config?.configured){
      try{await initializeLive();}
      catch(error){
        state.demo=true;
        const demo=loadDemoData();state.business=demo.business;state.members=demo.members;state.categories=demo.categories;state.items=demo.items;state.tables=demo.tables;state.subscription=demo.subscription;
        refreshDemoUi();
        $("#demo-banner").hidden=true;$("#backend-banner").hidden=false;
        $("#backend-banner span").textContent="Live business data could not be loaded ("+error.message+"). You are seeing clearly labelled sample data only; no live changes are being saved.";
        $("#environment-label").textContent="BACKEND ERROR · DEMO DATA";
      }
    }else{
      state.demo=true;state.role="owner";configureInviteRole();$("#demo-banner").hidden=true;$("#backend-banner").hidden=false;
      $("#backend-banner span").textContent="Live accounts, cloud records and staff invitations are not active yet. This is sample data for layout review only.";
      $("#environment-label").textContent="PREVIEW · NOT CONNECTED";
      const demo=loadDemoData();state.business=demo.business;state.members=demo.members;state.categories=demo.categories;state.items=demo.items;state.tables=demo.tables;state.subscription=demo.subscription;refreshDemoUi();
      $("#demo-banner").hidden=true;$("#backend-banner").hidden=false;
    }
    registerPwa();
  }
  document.addEventListener("DOMContentLoaded",initialize);
})();