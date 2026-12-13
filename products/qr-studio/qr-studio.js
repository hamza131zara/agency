(() => {
"use strict";
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const STORAGE_KEY = "sdc-qr-studio-designs-v1";
const QR_SIZE_PREVIEW = 360;
const PATTERNS = {square:"Classic square",dots:"Bubble dots",rounded:"Soft rounded","extra-rounded":"Playful extra-rounded",classy:"Artistic classy","classy-rounded":"Cartoon classy-rounded"};
const KINDS = {
  url:["Website address","https://example.com"],text:["Text to encode","Write your text"],
  phone:["Phone number","+923001234567"],email:["Email address","hello@example.com"],
  wifi:["Wi-Fi network | password","CafeGuest | password123"],social:["Social profile URL","https://instagram.com/yourbrand"]
};
const STICKERS = {heart:"❤️",star:"⭐",smile:"😊",coffee:"☕",burger:"🍔",icecream:"🍦",sparkles:"✨",rocket:"🚀",gift:"🎁",crown:"👑"};
let qrKind="url",qrInstance=null,designQrInstance=null,logoDataUrl="",currentPattern="square",renderTimer=0,designType="card",designTheme="editorial";

function toast(message){
  const node=$("#toast"); if(!node)return;
  node.textContent=message;node.classList.add("show");
  window.clearTimeout(toast.timer);toast.timer=window.setTimeout(()=>node.classList.remove("show"),2600);
}
function text(value){return String(value??"").trim();}
function escapeWifi(value){return String(value??"").replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/:/g,"\\:");}
function getQrPayload(){
  const value=text($("#payload")?.value);if(!value)return "";
  if(qrKind==="phone")return "tel:"+value.replace(/\s+/g,"");
  if(qrKind==="email")return "mailto:"+value;
  if(qrKind==="wifi"){
    const parts=value.split("|").map(part=>part.trim());
    const ssid=parts[0]||"",password=parts[1]||"";
    return ssid?"WIFI:T:WPA;S:"+escapeWifi(ssid)+";P:"+escapeWifi(password)+";;":"";
  }
  return value;
}
function centerImage(){
  const key=$("#qr-sticker")?.value||"none";
  if(logoDataUrl)return logoDataUrl;
  if(key==="none"||!STICKERS[key])return "";
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><circle cx="80" cy="80" r="76" fill="#ffffff" stroke="#e4e8df" stroke-width="5"/><text x="80" y="105" text-anchor="middle" font-size="82">'+STICKERS[key]+'</text></svg>';
  return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
}
function qrOptions(size){
  const data=getQrPayload(),patternColor=$("#pattern-color")?.value||"#17221d",eyeColor=$("#eye-color")?.value||patternColor;
  const dots={type:currentPattern,color:patternColor};
  const corners={type:$("#eye-square")?.value||"square",color:eyeColor};
  const cornerDots={type:$("#eye-dot")?.value||"dot",color:eyeColor};
  if($("#pattern-gradient")?.checked){
    const gradient={type:"linear",rotation:Math.PI/4,colorStops:[
      {offset:0,color:$("#gradient-start")?.value||patternColor},
      {offset:1,color:$("#gradient-end")?.value||"#b8df5c"}
    ]};
    dots.gradient=gradient;corners.gradient=gradient;cornerDots.gradient=gradient;
  }
  const image=centerImage();
  return {
    width:size,height:size,type:"svg",shape:"square",data:data,margin:14,
    qrOptions:{errorCorrectionLevel:$("#qr-correction")?.value||"H"},
    dotsOptions:dots,cornersSquareOptions:corners,cornersDotOptions:cornerDots,
    backgroundOptions:{color:$("#bg-color")?.value||"#ffffff"},
    image:image||undefined,
    imageOptions:{hideBackgroundDots:true,imageSize:logoDataUrl?0.23:0.25,margin:5,crossOrigin:"anonymous",saveAsBlob:true}
  };
}
function updateFramePreview(){
  const frame=$("#qr-frame-preview");if(!frame)return;
  const enabled=$("#frame-enabled")?.checked;
  ["top","bottom","left","right"].forEach(side=>{
    const active=Boolean(enabled&&$("#frame-"+side)?.checked);
    frame.classList.toggle("has-"+side,active);
    const label=$("#frame-"+side+"-preview");
    if(label){
      label.textContent=text($("#frame-label")?.value)||" ";
      label.style.fontFamily=$("#frame-font")?.value||"Manrope,Arial,sans-serif";
      label.style.fontSize=($("#frame-font-size")?.value||"15")+"px";
    }
  });
  frame.style.setProperty("--frame-bg",$("#frame-color")?.value||"#c7f36b");
  frame.style.setProperty("--frame-text",$("#frame-text-color")?.value||"#10150a");
  $("#frame-options").hidden=!enabled;
}
function setValidation(message,state){
  const status=$("#qr-validate-status");if(!status)return;
  status.textContent=message;
  status.classList.toggle("is-good",state==="good");
  status.classList.toggle("is-bad",state==="bad");
}
function updateCaption(){
  const payload=getQrPayload(),caption=$("#qr-caption");
  if(caption)caption.textContent=payload.length>54?payload.slice(0,51)+"…":payload||"Enter QR content";
  const size=$("#qr-size")?.value||"1024";
  const correction=$("#qr-correction")?.selectedOptions?.[0]?.textContent||"High";
  if($("#qr-meta"))$("#qr-meta").textContent=size+" × "+size+" px · "+correction+" correction · "+(PATTERNS[currentPattern]||currentPattern);
}
function renderQr(){
  const holder=$("#qr-renderer");if(!holder)return;
  if(typeof window.QRCodeStyling!=="function"){
    setValidation("QR styling library did not load. Check the network connection and refresh.","bad");
    holder.innerHTML='<div class="qr-library-error">QR preview library unavailable</div>';return;
  }
  const data=getQrPayload();if(!data){setValidation("Enter valid content to generate your QR.","bad");updateCaption();return;}
  try{
    const options=qrOptions(QR_SIZE_PREVIEW);
    if(!qrInstance){qrInstance=new window.QRCodeStyling(options);holder.replaceChildren();qrInstance.append(holder);}
    else qrInstance.update(options);
    updateFramePreview();updateCaption();
    setValidation("Design updated. Run scan validation before printing.","");
  }catch(error){console.error("QR generation error:",error);setValidation("Could not render this QR configuration. Try a simpler pattern or shorter content.","bad");}
}
function scheduleQrRender(){window.clearTimeout(renderTimer);renderTimer=window.setTimeout(renderQr,140);}
function selectPattern(pattern){
  if(!PATTERNS[pattern])return;currentPattern=pattern;
  $$(".pattern-pick").forEach(button=>{
    const selected=button.dataset.pattern===pattern;
    button.classList.toggle("is-selected",selected);button.setAttribute("aria-pressed",String(selected));
  });
  renderQr();
}
function selectQrKind(kind){
  if(!KINDS[kind])return;qrKind=kind;
  $$("#qr-types [data-kind]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.kind===kind)));
  $("#payload-label").textContent=KINDS[kind][0];
  $("#payload").type="text";$("#payload").placeholder=KINDS[kind][1];
  $("#payload").value=kind==="url"?"https://example.com/your-business":kind==="phone"?"+923001234567":
    kind==="email"?"hello@example.com":kind==="wifi"?"CafeGuest | password123":
    kind==="social"?"https://instagram.com/yourbrand":"";
  renderQr();
}
function svgEscape(value){
  return String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[ch]));
}
function svgDataUri(svg){return "data:image/svg+xml;base64,"+btoa(unescape(encodeURIComponent(svg)));}
async function composedSvg(size){
  if(!qrInstance)renderQr();if(!qrInstance)throw new Error("QR code is not ready.");
  qrInstance.update(qrOptions(size));
  const qrBlob=await qrInstance.getRawData("svg"),qrMarkup=await qrBlob.text();
  const enabled=$("#frame-enabled")?.checked;
  const active=side=>Boolean(enabled&&$("#frame-"+side)?.checked);
  const top=active("top")?54:0,bottom=active("bottom")?54:0,left=active("left")?54:0,right=active("right")?54:0;
  const width=size+left+right,height=size+top+bottom;
  const frameColor=$("#frame-color")?.value||"#c7f36b",frameText=$("#frame-text-color")?.value||"#10150a";
  const label=svgEscape(text($("#frame-label")?.value)||"SCAN ME"),font=svgEscape($("#frame-font")?.value||"Arial,sans-serif");
  const fontSize=Number($("#frame-font-size")?.value||15)*size/360,parts=[];
  if(top){
    parts.push('<rect x="'+left+'" y="0" width="'+size+'" height="'+top+'" fill="'+frameColor+'"/>');
    parts.push('<text x="'+(left+size/2)+'" y="'+(top/2+fontSize/3)+'" text-anchor="middle" fill="'+frameText+'" font-family="'+font+'" font-size="'+fontSize+'" font-weight="700" letter-spacing="2">'+label+'</text>');
  }
  if(bottom){
    parts.push('<rect x="'+left+'" y="'+(top+size)+'" width="'+size+'" height="'+bottom+'" fill="'+frameColor+'"/>');
    parts.push('<text x="'+(left+size/2)+'" y="'+(top+size+bottom/2+fontSize/3)+'" text-anchor="middle" fill="'+frameText+'" font-family="'+font+'" font-size="'+fontSize+'" font-weight="700" letter-spacing="2">'+label+'</text>');
  }
  if(left){
    const x=left/2,y=top+size/2;
    parts.push('<rect x="0" y="'+top+'" width="'+left+'" height="'+size+'" fill="'+frameColor+'"/>');
    parts.push('<text x="'+x+'" y="'+y+'" transform="rotate(-90 '+x+' '+y+')" text-anchor="middle" fill="'+frameText+'" font-family="'+font+'" font-size="'+fontSize+'" font-weight="700" letter-spacing="2">'+label+'</text>');
  }
  if(right){
    const x=left+size+right/2,y=top+size/2;
    parts.push('<rect x="'+(left+size)+'" y="'+top+'" width="'+right+'" height="'+size+'" fill="'+frameColor+'"/>');
    parts.push('<text x="'+x+'" y="'+y+'" transform="rotate(90 '+x+' '+y+')" text-anchor="middle" fill="'+frameText+'" font-family="'+font+'" font-size="'+fontSize+'" font-weight="700" letter-spacing="2">'+label+'</text>');
  }
  const bg=$("#bg-color")?.value||"#ffffff",uri=svgDataUri(qrMarkup);
  return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'"><rect width="100%" height="100%" fill="'+bg+'"/><image x="'+left+'" y="'+top+'" width="'+size+'" height="'+size+'" href="'+uri+'" xlink:href="'+uri+'"/>'+parts.join("")+'</svg>';
}
function downloadBlob(blob,filename){
  const url=URL.createObjectURL(blob),anchor=document.createElement("a");
  anchor.href=url;anchor.download=filename;document.body.appendChild(anchor);anchor.click();anchor.remove();
  window.setTimeout(()=>URL.revokeObjectURL(url),1800);
}
async function exportQr(format){
  if(!getQrPayload()){toast("Add QR content first.");return;}
  try{
    const size=Number($("#qr-size")?.value||1024),svg=await composedSvg(size);
    const svgBlob=new Blob([svg],{type:"image/svg+xml;charset=utf-8"});
    if(format==="svg"){downloadBlob(svgBlob,"sdc-qr-studio.svg");toast("Vector SVG download started.");renderQr();return;}
    const bitmap=await createImageBitmap(svgBlob),canvas=document.createElement("canvas");
    canvas.width=bitmap.width;canvas.height=bitmap.height;
    canvas.getContext("2d").drawImage(bitmap,0,0);bitmap.close?.();
    const png=await new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error("PNG export failed.")),"image/png"));
    downloadBlob(png,"sdc-qr-studio-"+size+"px.png");toast("High-resolution PNG download started.");renderQr();
  }catch(error){console.error("QR export error:",error);toast("Export failed. Try a smaller size or remove the center image.");renderQr();}
}
async function decodeImageBlob(blob){
  if(typeof window.jsQR!=="function")throw new Error("QR scanner library did not load.");
  const bitmap=await createImageBitmap(blob),canvas=document.createElement("canvas");
  canvas.width=bitmap.width;canvas.height=bitmap.height;
  const context=canvas.getContext("2d",{willReadFrequently:true});context.drawImage(bitmap,0,0);bitmap.close?.();
  const imageData=context.getImageData(0,0,canvas.width,canvas.height);
  return window.jsQR(imageData.data,imageData.width,imageData.height,{inversionAttempts:"attemptBoth"});
}
async function validateGeneratedQr(){
  const expected=getQrPayload();if(!expected){setValidation("Enter QR content before validating.","bad");return;}
  const button=$("#validate-qr");button.disabled=true;button.textContent="Checking…";
  setValidation("Rendering a test copy and decoding it locally…","");
  try{
    const svg=await composedSvg(720),result=await decodeImageBlob(new Blob([svg],{type:"image/svg+xml;charset=utf-8"}));
    if(result?.data===expected){setValidation("Verified: the generated QR decodes to the exact content you entered.","good");toast("QR scan validation passed.");}
    else if(result?.data)setValidation("A QR was detected, but the decoded content differs. Regenerate and test again.","bad");
    else setValidation("No QR was detected. Try a simpler pattern, remove the sticker/logo or increase error correction.","bad");
  }catch(error){console.error("QR validation error:",error);setValidation(error.message||"Could not validate the QR image.","bad");}
  finally{button.disabled=false;button.textContent="Validate QR";renderQr();}
}
async function validateUploadedQr(file){
  if(!file)return;const resultNode=$("#scan-upload-result");resultNode.textContent="Decoding image locally…";
  try{
    const result=await decodeImageBlob(file);
    resultNode.textContent=result?.data?"QR detected. Content: "+result.data:"No QR code found in this image.";
    if(result?.data)toast("QR image decoded successfully.");
  }catch(error){resultNode.textContent=error.message||"Could not read the selected image.";}
}

function updateDesignType(type){
  if(!["card","voucher","catalogue","menu"].includes(type))return;designType=type;
  $$(".design-type").forEach(button=>{
    const selected=button.dataset.designType===type;button.classList.toggle("is-selected",selected);button.setAttribute("aria-pressed",String(selected));
  });
  const titles={card:"Business card preview",voucher:"Voucher preview",catalogue:"Catalogue preview",menu:"Menu card preview"};
  $("#design-preview-title").textContent=titles[type];$("#design-preview").dataset.designType=type;
  $("#design-preview-headline").textContent=type==="card"?"A place to eat well":type==="voucher"?"20% OFF":type==="catalogue"?"Featured collection":"Today's menu";
  $("#design-overline").textContent=type==="voucher"?"A LITTLE SOMETHING FOR YOU":type==="catalogue"?"DISCOVER OUR COLLECTION":type==="menu"?"FRESHLY PREPARED":"A PLACE TO EAT WELL";
  $("#design-preview-qr-label").textContent=type==="voucher"?"SCAN TO REDEEM":type==="menu"?"SCAN TO VIEW MENU":"SCAN TO EXPLORE";
  renderDesignPreview();
}
function designFields(){
  return {
    type:designType,theme:designTheme,businessName:text($("#design-business-name")?.value),tagline:text($("#design-tagline")?.value),
    contact:text($("#design-contact")?.value),location:text($("#design-location")?.value),headline:text($("#design-headline")?.value),
    description:text($("#design-description")?.value),items:$("#design-list")?.value||"",qrDestination:text($("#design-qr-destination")?.value),
    font:$("#design-font")?.value||"Manrope,Arial,sans-serif",fontSize:Number($("#design-font-size")?.value||28)
  };
}
function renderDesignQr(data){
  const holder=$("#design-qr-holder");if(!holder||typeof window.QRCodeStyling!=="function")return;
  const options={width:92,height:92,type:"svg",data:data||"https://example.com",margin:2,qrOptions:{errorCorrectionLevel:"H"},
    dotsOptions:{color:"#17221d",type:"rounded"},cornersSquareOptions:{color:"#17221d",type:"extra-rounded"},
    cornersDotOptions:{color:"#17221d",type:"dot"},backgroundOptions:{color:"#ffffff"}};
  if(!designQrInstance){designQrInstance=new window.QRCodeStyling(options);holder.replaceChildren();designQrInstance.append(holder);}
  else designQrInstance.update(options);
}
function renderDesignPreview(){
  const fields=designFields(),preview=$("#design-preview");if(!preview)return;
  preview.classList.remove("theme-editorial","theme-modern","theme-bold","theme-fresh");
  preview.classList.add("theme-"+fields.theme);preview.style.fontFamily=fields.font;
  $("#design-preview-name").textContent=fields.businessName||"YOUR BUSINESS";
  $("#design-preview-tagline").textContent=fields.tagline;
  $("#design-preview-contact").textContent=fields.contact;
  $("#design-preview-location").textContent=fields.location;
  $("#design-preview-headline").textContent=fields.headline||"Your headline";
  $("#design-preview-description").textContent=fields.description;
  $("#design-preview-name").style.fontSize=(fields.fontSize+2)+"px";
  const itemsNode=$("#design-preview-items");itemsNode.replaceChildren();
  fields.items.split(/\r?\n/).map(line=>line.trim()).filter(Boolean).slice(0,16).forEach(line=>{
    const parts=line.split("|"),row=document.createElement("div"),name=document.createElement("span");
    row.className="design-item";name.textContent=parts[0].trim();row.appendChild(name);
    if(parts[1]){const value=document.createElement("strong");value.textContent=parts.slice(1).join("|").trim();row.appendChild(value);}
    itemsNode.appendChild(row);
  });
  renderDesignQr(fields.qrDestination);
}
function savedDesigns(){
  try{const data=JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]");return Array.isArray(data)?data:[];}
  catch(error){console.warn("Saved designs could not be read:",error);return [];}
}
function refreshSavedDesignList(selectedId){
  const select=$("#saved-design-select");if(!select)return;
  const list=savedDesigns();select.replaceChildren();
  if(!list.length){const option=document.createElement("option");option.value="";option.textContent="No saved designs yet";select.appendChild(option);return;}
  const placeholder=document.createElement("option");placeholder.value="";placeholder.textContent="Select a saved design";select.appendChild(placeholder);
  list.forEach(item=>{const option=document.createElement("option");option.value=item.id;option.textContent=item.title+" · "+new Date(item.updatedAt).toLocaleDateString();select.appendChild(option);});
  if(selectedId)select.value=selectedId;
}
function saveDesign(){
  const fields=designFields();if(!fields.businessName){toast("Add a business name before saving.");return;}
  const list=savedDesigns(),item={id:"design-"+Date.now()+"-"+Math.random().toString(36).slice(2,8),
    title:fields.businessName+" · "+fields.type,updatedAt:new Date().toISOString(),fields:fields};
  try{
    list.unshift(item);localStorage.setItem(STORAGE_KEY,JSON.stringify(list.slice(0,50)));refreshSavedDesignList(item.id);
    $("#design-save-status").textContent="Saved in this browser. Select it above to reopen or delete it. Cloud sync is not active yet.";
    toast("Design saved in this browser.");
  }catch(error){console.error("Saving design failed:",error);$("#design-save-status").textContent="Could not save. Browser storage may be full; shorten the text or delete old saved drafts.";toast("Could not save this design.");}
}
function loadDesign(){
  const id=$("#saved-design-select")?.value,item=savedDesigns().find(saved=>saved.id===id);
  if(!item){toast("Choose a saved design first.");return;}
  const fields=item.fields||{};updateDesignType(fields.type||"card");designTheme=fields.theme||"editorial";
  $$(".template[data-design-theme]").forEach(button=>{
    const selected=button.dataset.designTheme===designTheme;button.classList.toggle("active",selected);button.setAttribute("aria-pressed",String(selected));
  });
  const values={
    "design-business-name":fields.businessName,"design-tagline":fields.tagline,"design-contact":fields.contact,
    "design-location":fields.location,"design-headline":fields.headline,"design-description":fields.description,
    "design-list":fields.items,"design-qr-destination":fields.qrDestination,"design-font":fields.font,
    "design-font-size":String(fields.fontSize||28)
  };
  Object.entries(values).forEach(([id,value])=>{if(value!==undefined&&$("#"+id))$("#"+id).value=value;});
  renderDesignPreview();$("#design-save-status").textContent="Opened: "+item.title+". Changes are not saved until you select Save design again.";
  toast("Saved design opened.");
}
function deleteDesign(){
  const id=$("#saved-design-select")?.value;if(!id){toast("Choose a saved design to delete.");return;}
  localStorage.setItem(STORAGE_KEY,JSON.stringify(savedDesigns().filter(item=>item.id!==id)));
  refreshSavedDesignList();$("#design-save-status").textContent="Saved draft deleted from this browser.";toast("Saved draft deleted.");
}
function updateMenuPreview(){
  $("#menu-title").textContent=text($("#menu-business").value)||"Your restaurant";
  $("#menu-table-label").textContent=$("#menu-table").value;toast("Customer menu preview updated.");
}
function initializeTabs(){
  $$("[data-tab]").forEach(button=>button.addEventListener("click",()=>{
    $$("[data-tab]").forEach(tab=>tab.setAttribute("aria-selected",String(tab===button)));
    $("#qr-view").hidden=button.dataset.tab!=="qr";$("#design-view").hidden=button.dataset.tab!=="design";$("#menu-view").hidden=button.dataset.tab!=="menu";
    if(button.dataset.tab==="design")renderDesignPreview();
  }));
}
function initializeQrControls(){
  $("#qr-types")?.addEventListener("click",event=>{const button=event.target.closest("[data-kind]");if(button)selectQrKind(button.dataset.kind);});
  $("#pattern-picks")?.addEventListener("click",event=>{const button=event.target.closest("[data-pattern]");if(button)selectPattern(button.dataset.pattern);});
  $("#qr-logo-file")?.addEventListener("change",event=>{
    const file=event.target.files?.[0];if(!file)return;
    if(!file.type.startsWith("image/")||file.size>2*1024*1024){$("#logo-file-note").textContent="Choose an image under 2 MB.";event.target.value="";return;}
    const reader=new FileReader();reader.onload=()=>{logoDataUrl=String(reader.result||"");$("#qr-sticker").value="none";$("#logo-file-note").textContent="Logo loaded locally: "+file.name;renderQr();};
    reader.onerror=()=>{$("#logo-file-note").textContent="Could not read this image. Try another file.";};reader.readAsDataURL(file);
  });
  $("#qr-sticker")?.addEventListener("change",()=>{
    if($("#qr-sticker").value!=="none"){logoDataUrl="";$("#qr-logo-file").value="";$("#logo-file-note").textContent="Sticker selected. Upload a logo to replace it.";}
    renderQr();
  });
  $("#clear-center-image")?.addEventListener("click",()=>{
    logoDataUrl="";$("#qr-logo-file").value="";$("#qr-sticker").value="none";$("#logo-file-note").textContent="No logo or sticker selected.";renderQr();toast("Center image removed.");
  });
  ["payload","pattern-color","pattern-gradient","gradient-start","gradient-end","bg-color","eye-color","eye-square","eye-dot",
   "qr-correction","qr-size","frame-enabled","frame-top","frame-bottom","frame-left","frame-right","frame-label",
   "frame-color","frame-text-color","frame-font","frame-font-size"].forEach(id=>{
    const node=$("#"+id);if(!node)return;
    ["input","change"].forEach(eventName=>node.addEventListener(eventName,()=>{
      $("#gradient-colors").hidden=!$("#pattern-gradient").checked;updateFramePreview();scheduleQrRender();
    }));
  });
  $("#generate")?.addEventListener("click",()=>{renderQr();toast("QR design updated.");});
  $("#download-png")?.addEventListener("click",()=>exportQr("png"));
  $("#download-svg")?.addEventListener("click",()=>exportQr("svg"));
  $("#print-qr")?.addEventListener("click",()=>{renderQr();window.print();});
  $("#validate-qr")?.addEventListener("click",validateGeneratedQr);
  $("#qr-scan-file")?.addEventListener("change",event=>validateUploadedQr(event.target.files?.[0]));
  $("#gradient-colors").hidden=!$("#pattern-gradient").checked;
}
function initializeDesignStudio(){
  $("#design-type-picks")?.addEventListener("click",event=>{const button=event.target.closest("[data-design-type]");if(button)updateDesignType(button.dataset.designType);});
  $$(".template[data-design-theme]").forEach(button=>button.addEventListener("click",()=>{
    designTheme=button.dataset.designTheme;
    $$(".template[data-design-theme]").forEach(item=>{
      const selected=item===button;item.classList.toggle("active",selected);item.setAttribute("aria-pressed",String(selected));
    });
    renderDesignPreview();
  }));
  ["design-business-name","design-tagline","design-contact","design-location","design-headline","design-description",
   "design-list","design-qr-destination","design-font","design-font-size"].forEach(id=>{
    $("#"+id)?.addEventListener("input",renderDesignPreview);$("#"+id)?.addEventListener("change",renderDesignPreview);
  });
  $("#save-design")?.addEventListener("click",saveDesign);
  $("#load-design")?.addEventListener("click",loadDesign);
  $("#delete-design")?.addEventListener("click",deleteDesign);
  $("#print-design")?.addEventListener("click",()=>{renderDesignPreview();window.print();});
  refreshSavedDesignList();renderDesignPreview();
}
function initializeMenuPreview(){
  $("#update-menu")?.addEventListener("click",updateMenuPreview);
  $("#menu-business")?.addEventListener("input",updateMenuPreview);
  $("#menu-table")?.addEventListener("change",updateMenuPreview);
  $("#demo-order")?.addEventListener("click",()=>{
    $("#order-message").textContent="Sample item added to a local demo cart. No order was sent to staff.";toast("Demo cart updated — no live order created.");
  });
}
function initialize(){
  initializeTabs();initializeQrControls();initializeDesignStudio();initializeMenuPreview();updateFramePreview();renderQr();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initialize,{once:true});else initialize();
})();