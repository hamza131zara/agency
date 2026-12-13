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
const STICKERS = {
  heart:{symbol:"❤️",size:82},star:{symbol:"⭐",size:82},smile:{symbol:"😊",size:82},coffee:{symbol:"☕",size:82},
  burger:{symbol:"🍔",size:82},icecream:{symbol:"🍦",size:82},instagram:{symbol:"IG",size:62,fill:"#d62976"},
  facebook:{symbol:"f",size:92,fill:"#1877f2"},tiktok:{symbol:"♪",size:92,fill:"#111111"},linkedin:{symbol:"in",size:66,fill:"#0a66c2"},
  whatsapp:{symbol:"WA",size:48,fill:"#25d366"},telegram:{symbol:"➤",size:84,fill:"#229ed9"},x:{symbol:"X",size:82,fill:"#111111"},
  snapchat:{symbol:"👻",size:82},sparkles:{symbol:"✨",size:82},gift:{symbol:"🎁",size:82}
};
const STYLE_PRESETS = {
  classic:{pattern:"square",mode:"single",start:"#17221d",end:"#17221d",background:"#ffffff",outer:"#17221d",inner:"#17221d",frame:"square",dot:"square"},
  violet:{pattern:"dots",mode:"gradient",start:"#5e0bf0",end:"#f30580",background:"#ffffff",outer:"#5e0bf0",inner:"#f30580",frame:"extra-rounded",dot:"dot"},
  ocean:{pattern:"classy",mode:"gradient",start:"#054080",end:"#00b8a9",background:"#ffffff",outer:"#054080",inner:"#00b8a9",frame:"dot",dot:"square"},
  sunset:{pattern:"rounded",mode:"gradient",start:"#ff9a24",end:"#e51b45",background:"#fffaf5",outer:"#d83b35",inner:"#ff9a24",frame:"rounded",dot:"dot"},
  forest:{pattern:"classy-rounded",mode:"gradient",start:"#145b43",end:"#b8df5c",background:"#f7fbf4",outer:"#145b43",inner:"#b8df5c",frame:"extra-rounded",dot:"dot"},
  candy:{pattern:"dots",mode:"gradient",start:"#ed2c93",end:"#673be8",background:"#fffaff",outer:"#673be8",inner:"#ed2c93",frame:"extra-rounded",dot:"dot"},
  mono:{pattern:"square",mode:"single",start:"#111111",end:"#111111",background:"#ffffff",outer:"#111111",inner:"#111111",frame:"square",dot:"square"},
  berry:{pattern:"extra-rounded",mode:"gradient",start:"#ed2c93",end:"#673be8",background:"#fff7fc",outer:"#673be8",inner:"#ed2c93",frame:"rounded",dot:"dot"},
  gold:{pattern:"classy",mode:"gradient",start:"#d8ad54",end:"#744626",background:"#fffaf0",outer:"#744626",inner:"#d8ad54",frame:"extra-rounded",dot:"dot"},
  mint:{pattern:"rounded",mode:"gradient",start:"#138b78",end:"#b8dfc4",background:"#f6fffa",outer:"#138b78",inner:"#b8dfc4",frame:"rounded",dot:"dot"},
  fire:{pattern:"extra-rounded",mode:"gradient",start:"#ff9a24",end:"#e33b23",background:"#fff8f2",outer:"#e33b23",inner:"#ff9a24",frame:"extra-rounded",dot:"dot"},
  ice:{pattern:"dots",mode:"gradient",start:"#2448d8",end:"#21d5e8",background:"#f5fbff",outer:"#2448d8",inner:"#21d5e8",frame:"dot",dot:"dot"}
};
const PALETTES = {
  violet:["#5e0bf0","#f30580"],ocean:["#054080","#00b8a9"],sunset:["#ff9a24","#e51b45"],
  forest:["#145b43","#b8df5c"],berry:["#ed2c93","#673be8"],gold:["#d8ad54","#744626"],
  ice:["#2448d8","#21d5e8"],mono:["#111111","#777777"]
};
let qrKind="url",qrInstance=null,designQrInstance=null,logoDataUrl="",selectedSticker="",currentPattern="square",renderTimer=0,designType="card",designTheme="editorial",designLogoDataUrl="";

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
  if(logoDataUrl)return logoDataUrl;
  const item=STICKERS[selectedSticker];
  if(!item)return "";
  const fill=item.fill||"#ffffff",stroke=item.fill?"#ffffff":"#e4e8df";
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><circle cx="80" cy="80" r="76" fill="'+fill+'" stroke="'+stroke+'" stroke-width="5"/><text x="80" y="105" text-anchor="middle" font-family="Arial, sans-serif" font-size="'+item.size+'" font-weight="800" fill="'+(item.fill?"#ffffff":"#17221d")+'">'+item.symbol+'</text></svg>';
  return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
}
function patternMode(){
  return document.querySelector('input[name="pattern-mode"]:checked')?.value||"single";
}
function gradientOptions(){
  const mode=patternMode();
  if(mode==="single")return null;
  const degrees=Number($("#gradient-direction")?.value||45);
  return {
    type:mode==="radial"?"radial":"linear",
    rotation:degrees*Math.PI/180,
    colorStops:[
      {offset:0,color:$("#gradient-start")?.value||"#5e0bf0"},
      {offset:1,color:$("#gradient-end")?.value||"#f30580"}
    ]
  };
}
function qrOptions(size){
  const data=getQrPayload(),patternColor=$("#pattern-color")?.value||"#17221d";
  const customEyes=$("#custom-eye-colors")?.checked;
  const outerColor=customEyes?($("#eye-outer-color")?.value||patternColor):patternColor;
  const innerColor=customEyes?($("#eye-inner-color")?.value||outerColor):outerColor;
  const dots={type:currentPattern,color:patternColor};
  const corners={type:$("#eye-square")?.value||"square",color:outerColor};
  const cornerDots={type:$("#eye-dot")?.value||"dot",color:innerColor};
  const gradient=gradientOptions();
  if(gradient){dots.gradient=gradient;corners.gradient=gradient;cornerDots.gradient=gradient;}
  const image=centerImage();
  return {
    width:size,height:size,type:"svg",shape:"square",data:data,margin:Number($("#qr-margin")?.value||14),
    qrOptions:{errorCorrectionLevel:$("#qr-correction")?.value||"H"},
    dotsOptions:dots,cornersSquareOptions:corners,cornersDotOptions:cornerDots,
    backgroundOptions:{color:$("#bg-color")?.value||"#ffffff"},
    image:image||undefined,
    imageOptions:{hideBackgroundDots:true,imageSize:Number($("#logo-size")?.value||23)/100,margin:5,crossOrigin:"anonymous",saveAsBlob:true}
  };
}
function updateColorControls(){
  const mode=patternMode();
  $("#gradient-colors").hidden=mode==="single";
  $("#single-color-options").hidden=mode!=="single";
  $("#eye-color-options").hidden=!$("#custom-eye-colors")?.checked;
}
function applyStylePreset(name){
  const preset=STYLE_PRESETS[name];if(!preset)return;
  currentPattern=preset.pattern;
  $("#pattern-color").value=preset.start;
  $("#gradient-start").value=preset.start;$("#gradient-end").value=preset.end;
  $("#bg-color").value=preset.background;
  $("#eye-outer-color").value=preset.outer;$("#eye-inner-color").value=preset.inner;
  $("#eye-square").value=preset.frame;$("#eye-dot").value=preset.dot;
  $("#custom-eye-colors").checked=true;
  const mode=document.querySelector('input[name="pattern-mode"][value="'+preset.mode+'"]');
  if(mode)mode.checked=true;
  $$(".pattern-pick").forEach(button=>{
    const selected=button.dataset.pattern===currentPattern;
    button.classList.toggle("is-selected",selected);button.setAttribute("aria-pressed",String(selected));
  });
  $$(".style-preset").forEach(button=>button.classList.toggle("is-selected",button.dataset.stylePreset===name));
  updateColorControls();renderQr();
}
function applyPalette(name){
  const colors=PALETTES[name];if(!colors)return;
  $("#gradient-start").value=colors[0];$("#gradient-end").value=colors[1];
  const mode=document.querySelector('input[name="pattern-mode"][value="gradient"]');
  if(mode)mode.checked=true;
  $$(".palette-swatch").forEach(button=>button.classList.toggle("is-selected",button.dataset.palette===name));
  updateColorControls();renderQr();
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
    font:$("#design-font")?.value||"Manrope,Arial,sans-serif",fontSize:Number($("#design-font-size")?.value||28),
    headerColor:$("#design-header-color")?.value||"#222a23",accentColor:$("#design-accent-color")?.value||"#c7f36b",
    backgroundColor:$("#design-background-color")?.value||"#f1eee7",logoDataUrl:designLogoDataUrl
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
  preview.style.setProperty("--design-header",fields.headerColor);
  preview.style.setProperty("--design-accent",fields.accentColor);
  preview.style.setProperty("--design-bg",fields.backgroundColor);
  const logo=$("#design-preview-logo");
  if(fields.logoDataUrl){logo.src=fields.logoDataUrl;logo.hidden=false;}else{logo.removeAttribute("src");logo.hidden=true;}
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
async function buildDesignSvg(){
  const fields=designFields();
  if(!designQrInstance)renderDesignQr(fields.qrDestination);
  const qrBlob=await designQrInstance.getRawData("svg"),qrMarkup=await qrBlob.text();
  const qrUri=svgDataUri(qrMarkup),background=fields.backgroundColor,header=fields.headerColor,accent=fields.accentColor;
  const items=fields.items.split(/\r?\n/).map(line=>line.trim()).filter(Boolean).slice(0,10);
  const rows=items.map((line,index)=>{
    const parts=line.split("|"),y=720+index*52;
    return '<text x="110" y="'+y+'" fill="#28302b" font-size="25">'+svgEscape(parts[0].trim())+'</text>'+
      (parts[1]?'<text x="890" y="'+y+'" text-anchor="end" fill="#28302b" font-size="24" font-weight="700">'+svgEscape(parts.slice(1).join("|").trim())+'</text>':'')+
      '<line x1="110" y1="'+(y+16)+'" x2="890" y2="'+(y+16)+'" stroke="#d9d7d0" stroke-width="2"/>';
  }).join("");
  const logo=fields.logoDataUrl?'<image x="110" y="75" width="100" height="100" preserveAspectRatio="xMidYMid meet" href="'+fields.logoDataUrl+'"/>':"";
  return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1000" height="1400" viewBox="0 0 1000 1400">'+
    '<rect width="1000" height="1400" fill="'+background+'"/><rect width="1000" height="430" fill="'+header+'"/>'+logo+
    '<text x="110" y="'+(fields.logoDataUrl?245:115)+'" fill="'+accent+'" font-family="'+svgEscape(fields.font)+'" font-size="20" letter-spacing="5">'+svgEscape(fields.type.toUpperCase()+" · SDC QR STUDIO")+'</text>'+
    '<text x="110" y="'+(fields.logoDataUrl?315:260)+'" fill="#ffffff" font-family="'+svgEscape(fields.font)+'" font-size="'+(fields.fontSize*2)+'" font-weight="800">'+svgEscape(fields.businessName||"YOUR BUSINESS")+'</text>'+
    '<text x="110" y="'+(fields.logoDataUrl?365:320)+'" fill="#e7e7df" font-family="'+svgEscape(fields.font)+'" font-size="26">'+svgEscape(fields.tagline)+'</text>'+
    '<text x="110" y="545" fill="#1f2923" font-family="'+svgEscape(fields.font)+'" font-size="40" font-weight="700">'+svgEscape(fields.headline)+'</text>'+
    '<text x="110" y="600" fill="#5f6862" font-family="'+svgEscape(fields.font)+'" font-size="23">'+svgEscape(fields.description)+'</text>'+
    rows+
    '<image x="730" y="1100" width="160" height="160" href="'+qrUri+'" xlink:href="'+qrUri+'"/>'+
    '<text x="110" y="1160" fill="#28302b" font-family="'+svgEscape(fields.font)+'" font-size="25">'+svgEscape(fields.contact)+'</text>'+
    '<text x="110" y="1205" fill="#626c65" font-family="'+svgEscape(fields.font)+'" font-size="22">'+svgEscape(fields.location)+'</text>'+
    '<text x="110" y="1280" fill="#626c65" font-family="Arial,sans-serif" font-size="17" letter-spacing="4">'+svgEscape(fields.type==="voucher"?"SCAN TO REDEEM":fields.type==="menu"?"SCAN TO VIEW MENU":"SCAN TO EXPLORE")+'</text></svg>';
}
async function downloadDesign(format){
  try{
    const svg=await buildDesignSvg(),blob=new Blob([svg],{type:"image/svg+xml;charset=utf-8"});
    if(format==="svg"){downloadBlob(blob,"sdc-design-studio.svg");toast("Design SVG downloaded.");return;}
    const bitmap=await createImageBitmap(blob),canvas=document.createElement("canvas");
    canvas.width=bitmap.width;canvas.height=bitmap.height;canvas.getContext("2d").drawImage(bitmap,0,0);bitmap.close?.();
    const png=await new Promise((resolve,reject)=>canvas.toBlob(data=>data?resolve(data):reject(new Error("PNG export failed.")),"image/png"));
    downloadBlob(png,"sdc-design-studio.png");toast("Design PNG downloaded.");
  }catch(error){console.error("Design export error:",error);toast("Could not export this design. Check the QR destination and try again.");}
}
async function downloadDesignQr(){
  try{
    const fields=designFields();renderDesignQr(fields.qrDestination);
    const blob=await designQrInstance.getRawData("png");downloadBlob(blob,"sdc-design-qr.png");toast("Design QR downloaded separately.");
  }catch(error){console.error("Design QR download:",error);toast("Could not download the design QR.");}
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
    "design-font-size":String(fields.fontSize||28),"design-header-color":fields.headerColor||"#222a23",
    "design-accent-color":fields.accentColor||"#c7f36b","design-background-color":fields.backgroundColor||"#f1eee7"
  };
  Object.entries(values).forEach(([id,value])=>{if(value!==undefined&&$("#"+id))$("#"+id).value=value;});
  designLogoDataUrl=fields.logoDataUrl||"";
  renderDesignPreview();$("#design-logo-note").textContent=designLogoDataUrl?"Saved logo restored from this browser.":"No logo in this design.";
  $("#design-save-status").textContent="Opened: "+item.title+". Changes are not saved until you select Save design again.";
  toast("Saved design opened.");
}
function duplicateDesign(){
  const id=$("#saved-design-select")?.value;
  const source=savedDesigns().find(item=>item.id===id);
  if(!source){toast("Choose a saved design to duplicate.");return;}
  const copy={
    id:"design-"+Date.now()+"-"+Math.random().toString(36).slice(2,8),
    title:source.title+" · Copy",
    updatedAt:new Date().toISOString(),
    fields:JSON.parse(JSON.stringify(source.fields||{}))
  };
  try{
    const list=savedDesigns();list.unshift(copy);
    localStorage.setItem(STORAGE_KEY,JSON.stringify(list.slice(0,50)));
    refreshSavedDesignList(copy.id);
    $("#design-save-status").textContent="Duplicate saved in this browser. Edit it independently and save your changes.";
    toast("Design duplicated.");
  }catch(error){
    console.error("Duplicate design failed:",error);
    toast("Could not duplicate this design; browser storage may be full.");
  }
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
  $("#qr-types")?.addEventListener("click",event=>{
    const button=event.target.closest("[data-kind]");if(button)selectQrKind(button.dataset.kind);
  });
  $("#pattern-picks")?.addEventListener("click",event=>{
    const button=event.target.closest("[data-pattern]");if(button)selectPattern(button.dataset.pattern);
  });
  $("#style-presets")?.addEventListener("click",event=>{
    const button=event.target.closest("[data-style-preset]");if(button)applyStylePreset(button.dataset.stylePreset);
  });
  $("#palette-grid")?.addEventListener("click",event=>{
    const button=event.target.closest("[data-palette]");if(button)applyPalette(button.dataset.palette);
  });
  $("#sticker-grid")?.addEventListener("click",event=>{
    const button=event.target.closest("[data-sticker]");if(!button)return;
    selectedSticker=button.dataset.sticker;logoDataUrl="";$("#qr-logo-file").value="";
    $("#logo-file-note").textContent="Sticker selected: "+selectedSticker+". Upload a logo to replace it.";
    $$(".sticker-pick").forEach(item=>{
      const selected=item===button;item.classList.toggle("is-selected",selected);item.setAttribute("aria-pressed",String(selected));
    });
    renderQr();
  });
  $("#qr-logo-file")?.addEventListener("change",event=>{
    const file=event.target.files?.[0];if(!file)return;
    if(!file.type.startsWith("image/")||file.size>2*1024*1024){
      $("#logo-file-note").textContent="Choose an image under 2 MB.";event.target.value="";return;
    }
    const reader=new FileReader();
    reader.onload=()=>{
      logoDataUrl=String(reader.result||"");selectedSticker="";
      $$(".sticker-pick").forEach(item=>{item.classList.remove("is-selected");item.setAttribute("aria-pressed","false");});
      $("#logo-file-note").textContent="Logo loaded locally: "+file.name;renderQr();
    };
    reader.onerror=()=>{$("#logo-file-note").textContent="Could not read this image. Try another file.";};
    reader.readAsDataURL(file);
  });
  $("#clear-center-image")?.addEventListener("click",()=>{
    logoDataUrl="";selectedSticker="";$("#qr-logo-file").value="";
    $("#logo-file-note").textContent="No logo or sticker selected.";
    $$(".sticker-pick").forEach(item=>{item.classList.remove("is-selected");item.setAttribute("aria-pressed","false");});
    renderQr();toast("Center image removed.");
  });
  ["payload","pattern-color","gradient-start","gradient-end","gradient-direction","bg-color","eye-square","eye-dot",
    "eye-outer-color","eye-inner-color","qr-correction","qr-size","qr-margin","logo-size","frame-enabled","frame-top",
    "frame-bottom","frame-left","frame-right","frame-label","frame-color","frame-text-color","frame-font","frame-font-size"].forEach(id=>{
    const node=$("#"+id);if(!node)return;
    ["input","change"].forEach(eventName=>node.addEventListener(eventName,()=>{
      updateColorControls();updateFramePreview();scheduleQrRender();
    }));
  });
  $$('input[name="pattern-mode"]').forEach(node=>node.addEventListener("change",()=>{
    updateColorControls();scheduleQrRender();
  }));
  $("#custom-eye-colors")?.addEventListener("change",()=>{
    updateColorControls();scheduleQrRender();
  });
  $("#generate")?.addEventListener("click",()=>{renderQr();toast("QR design updated.");});
  $("#download-png")?.addEventListener("click",()=>exportQr("png"));
  $("#download-svg")?.addEventListener("click",()=>exportQr("svg"));
  $("#print-qr")?.addEventListener("click",()=>{renderQr();window.print();});
  $("#validate-qr")?.addEventListener("click",validateGeneratedQr);
  $("#qr-scan-file")?.addEventListener("change",event=>validateUploadedQr(event.target.files?.[0]));
  updateColorControls();
}
function initializeDesignStudio(){
  $("#design-type-picks")?.addEventListener("click",event=>{
    const button=event.target.closest("[data-design-type]");if(button)updateDesignType(button.dataset.designType);
  });
  $$(".template[data-design-theme]").forEach(button=>button.addEventListener("click",()=>{
    designTheme=button.dataset.designTheme;
    $$(".template[data-design-theme]").forEach(item=>{
      const selected=item===button;item.classList.toggle("active",selected);item.setAttribute("aria-pressed",String(selected));
    });
    renderDesignPreview();
  }));
  ["design-business-name","design-tagline","design-contact","design-location","design-headline","design-description",
    "design-list","design-qr-destination","design-font","design-font-size","design-header-color","design-accent-color","design-background-color"].forEach(id=>{
    $("#"+id)?.addEventListener("input",renderDesignPreview);$("#"+id)?.addEventListener("change",renderDesignPreview);
  });
  $("#design-logo-file")?.addEventListener("change",event=>{
    const file=event.target.files?.[0];if(!file)return;
    if(!file.type.startsWith("image/")||file.size>1024*1024){
      $("#design-logo-note").textContent="Choose an image under 1 MB.";event.target.value="";return;
    }
    const reader=new FileReader();reader.onload=()=>{
      designLogoDataUrl=String(reader.result||"");$("#design-logo-note").textContent="Logo added to this design: "+file.name;renderDesignPreview();
    };
    reader.onerror=()=>{$("#design-logo-note").textContent="Could not read this image.";};
    reader.readAsDataURL(file);
  });
  $("#save-design")?.addEventListener("click",saveDesign);
  $("#load-design")?.addEventListener("click",loadDesign);
  $("#duplicate-design")?.addEventListener("click",duplicateDesign);
  $("#delete-design")?.addEventListener("click",deleteDesign);
  $("#print-design")?.addEventListener("click",()=>{renderDesignPreview();window.print();});
  $("#download-design-svg")?.addEventListener("click",()=>downloadDesign("svg"));
  $("#download-design-png")?.addEventListener("click",()=>downloadDesign("png"));
  $("#download-design-qr")?.addEventListener("click",downloadDesignQr);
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