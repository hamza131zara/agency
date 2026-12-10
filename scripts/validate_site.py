#!/usr/bin/env python3
"""Dependency-free page metadata and local-link validator."""
from html.parser import HTMLParser
import json
from pathlib import Path
from urllib.parse import urlsplit
import sys
ROOT=Path(__file__).resolve().parents[1]
IGNORE={"http","https","mailto","tel","data","javascript"}
errors=[]
class Parser(HTMLParser):
 def __init__(self):
  super().__init__(convert_charrefs=True); self.ids=set(); self.dupes=set(); self.links=[]; self.title=""; self.in_title=False; self.h1=0; self.lang=False; self.viewport=False; self.description=False; self.missing_alt=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=="html": self.lang=a.get("lang","").strip().lower()=="en"
  if tag=="title": self.in_title=True
  if tag=="h1": self.h1+=1
  if tag=="meta":
   if a.get("name","").lower()=="viewport": self.viewport=True
   if a.get("name","").lower()=="description" and a.get("content","").strip(): self.description=True
  if a.get("id"):
   if a["id"] in self.ids: self.dupes.add(a["id"])
   self.ids.add(a["id"])
  if tag=="img" and "alt" not in a: self.missing_alt.append(a.get("src","unknown"))
  for k in ("href","src","action"):
   if a.get(k): self.links.append((k,a[k].strip()))
 def handle_endtag(self,tag):
  if tag=="title": self.in_title=False
 def handle_data(self,data):
  if self.in_title: self.title+=data.strip()
html_files=sorted([*ROOT.glob("*.html"), *ROOT.glob("services/*.html"), *ROOT.glob("work/*.html"), *ROOT.glob("products/*.html")])
pages={}
seen_titles={}
for file in html_files:
 parser=Parser()
 try: parser.feed(file.read_text(encoding="utf-8")); parser.close()
 except Exception as exc: errors.append(f"{file.name}: parse error {exc}"); continue
 pages[file.resolve()]=parser
 title_key=parser.title.strip().lower()
 if title_key in seen_titles: errors.append(f"{file.name}: duplicate page title also used by {seen_titles[title_key]}")
 else: seen_titles[title_key]=file.name
 if not parser.lang: errors.append(f"{file.name}: html lang is missing")
 if not parser.title.strip(): errors.append(f"{file.name}: page title is missing")
 if not parser.viewport: errors.append(f"{file.name}: viewport metadata is missing")
 if not parser.description: errors.append(f"{file.name}: meta description is missing")
 if parser.h1 != 1: errors.append(f"{file.name}: expected one h1, found {parser.h1}")
 if parser.dupes: errors.append(f"{file.name}: duplicate IDs {sorted(parser.dupes)}")
 if parser.missing_alt: errors.append(f"{file.name}: image alt is missing {parser.missing_alt}")
for source,parser in pages.items():
 source_content=Path(source).read_text(encoding="utf-8")
 if Path(source).relative_to(ROOT).as_posix() == "r5-prototype.html":
  if "assets/js/r5-prototype.js" not in source_content:
   errors.append("r5-prototype.html: isolated prototype script is missing")
  if "assets/js/main.js" in source_content:
   errors.append("r5-prototype.html: isolated preview must not load production shared JavaScript")
 else:
  if "assets/js/main.js" not in source_content:
   errors.append(f"{Path(source).name}: sitewide SDC chatbot loader (assets/js/main.js) is missing")
 if 'src="/assets/brand/sdc-logo.webp"' not in source_content:
  errors.append(f"{Path(source).name}: owner-supplied SDC shield image is missing from the page brand")
 if 'href="/assets/favicon.webp"' not in source_content:
  errors.append(f"{Path(source).name}: owner-supplied SDC favicon is missing from the page head")
 if 'class="brand-mark"' in source_content:
  errors.append(f"{Path(source).name}: superseded placeholder logo remains in public markup")
 if "PHASE 1" in source_content or "PHASE 2" in source_content:
  errors.append(f"{Path(source).name}: internal release phase label must not appear in public website content")
 for kind,raw in parser.links:
  if raw.startswith("#"):
   if len(raw)>1 and raw[1:] not in parser.ids: errors.append(f"{Path(source).name}: broken fragment {raw}")
   continue
  url=urlsplit(raw)
  if url.scheme.lower() in IGNORE or url.netloc: continue
  target=(ROOT/url.path.lstrip("/")) if url.path.startswith("/") else (Path(source).parent/url.path if url.path else Path(source))
  target=target.resolve()
  if not target.exists(): errors.append(f"{Path(source).name}: broken local {kind} {raw}"); continue
  if url.fragment and target in pages and url.fragment not in pages[target].ids: errors.append(f"{Path(source).name}: missing fragment target {raw}")
required=["index.html","services.html","work.html","about.html","approach.html","team.html","products.html","automation.html","contact.html","brief-builder.html","privacy.html","terms.html","disclaimer.html","404.html","services/software-engineering.html","services/ai-automation.html","services/blockchain-web3.html","services/creative-design.html","services/digital-growth.html","services/ecommerce-operations.html","services/website-development.html","services/mobile-app-development.html","services/ai-integration.html","services/ai-agent-development.html","services/llm-mcp-development.html","services/ui-ux-design.html","services/wordpress-development.html","services/shopify-development.html","services/woocommerce-development.html","services/graphic-design.html","services/data-annotation.html","services/content-services.html","services/digital-marketing.html","services/ads-management.html","services/marketplace-virtual-assistant.html","services/personal-brand-operations.html","products/strideto.html","products/regexlab.html","products/jotjson.html","products/siteintel-pulse.html","products/free-ai-mixer.html","contact.php","config.example.php",".htaccess","robots.txt","sitemap.xml","assets/css/styles.css","assets/css/r5-prototype.css","assets/css/home-refresh.css","assets/js/main.js","assets/js/r5-prototype.js","assets/js/home-refresh.js","assets/data/home-content.json","assets/data/page-experience.json","assets/css/page-experience.css","assets/js/page-experience.js","assets/js/sdc-chatbot.js","netlify/functions/sdc-chat.mjs","netlify/functions/knowledge.mjs","assets/favicon.webp","assets/brand/sdc-logo.webp",".github/workflows/quality.yml"]
for rel in required:
 path=ROOT/rel
 if not path.is_file() or not path.stat().st_size: errors.append(f"required file missing or empty: {rel}")
if "contact.php?csrf=1" not in (ROOT/"assets/js/main.js").read_text(encoding="utf-8"): errors.append("browser form is not wired to PHP endpoint")
for non_indexable_page in ("privacy.html","terms.html","disclaimer.html","404.html"):
 content=(ROOT/non_indexable_page).read_text(encoding="utf-8")
 if '<meta name="robots" content="noindex, nofollow">' not in content:
  errors.append(f"{non_indexable_page}: non-indexable page must retain its noindex directive")
sitemap_content=(ROOT/"sitemap.xml").read_text(encoding="utf-8")
for non_indexable_page in ("privacy.html","terms.html","disclaimer.html","404.html"):
 if non_indexable_page in sitemap_content:
  errors.append(f"{non_indexable_page}: non-indexable page must remain outside the sitemap")
prototype_content=(ROOT/"r5-prototype.html").read_text(encoding="utf-8")
if '<meta name="robots" content="noindex, nofollow">' not in prototype_content:
 errors.append("r5-prototype.html: review prototype must remain noindex")
if "r5-prototype.html" in sitemap_content:
 errors.append("r5-prototype.html: review prototype must remain outside the sitemap")
if "hash_equals" not in (ROOT/"contact.php").read_text(encoding="utf-8"): errors.append("CSRF check missing")
if "FUTURE AUTOMATION TOOLS" not in (ROOT/"index.html").read_text(encoding="utf-8"): errors.append("home must identify future automation tools as a roadmap, not a released phase")
if "data-project-filter" not in (ROOT/"work.html").read_text(encoding="utf-8"): errors.append("portfolio category filters missing")
if "brief-form" not in (ROOT/"brief-builder.html").read_text(encoding="utf-8"): errors.append("project brief builder form missing")
if 'id="download-brief-json"' not in (ROOT/"brief-builder.html").read_text(encoding="utf-8"): errors.append("project brief JSON export button missing")
if 'id="print-brief"' not in (ROOT/"brief-builder.html").read_text(encoding="utf-8"): errors.append("project brief print action missing")
if "window.print()" not in (ROOT/"assets/js/main.js").read_text(encoding="utf-8"): errors.append("project brief print behavior missing")
if "buildStructuredBrief" not in (ROOT/"assets/js/main.js").read_text(encoding="utf-8"): errors.append("project brief structured JSON export missing")
if 'id="service-finder-form"' not in (ROOT/"services.html").read_text(encoding="utf-8"): errors.append("service finder form missing")
if "serviceRecommendations" not in (ROOT/"assets/js/main.js").read_text(encoding="utf-8"): errors.append("service finder recommendation logic missing")
if "requestedBriefService" not in (ROOT/"assets/js/main.js").read_text(encoding="utf-8"): errors.append("project brief service prefill is missing")
if "URL.createObjectURL" not in (ROOT/"assets/js/main.js").read_text(encoding="utf-8"): errors.append("brief download behavior missing")
# Validate the owner-managed campaign, homepage section sequence and portfolio configuration.
home_markup=(ROOT/"index.html").read_text(encoding="utf-8")
home_script=(ROOT/"assets/js/home-refresh.js").read_text(encoding="utf-8")
site_script=(ROOT/"assets/js/main.js").read_text(encoding="utf-8")
if 'class="sdc-campaign-hero"' not in home_markup: errors.append("homepage full-screen campaign hero is missing")
if 'class="sdc-campaign-fallback"' not in home_markup: errors.append("homepage branded campaign fallback is missing")
if 'class="sdc-metrics-band"' not in home_markup or "initCounters" not in home_script: errors.append("homepage animated metrics band is missing")
if "fibonacciPoints" in home_script or 'id="sdc-mesh-canvas"' in home_markup: errors.append("superseded homepage mesh animation remains in the campaign hero")
if 'id="service-atlas"' in home_markup or 'class="sdc-disciplines-section"' in home_markup: errors.append("retired six-discipline map section must not appear on the homepage")
if "sdc-topline-control" in site_script or "sdc-topline-control" in home_markup: errors.append("top announcement ticker must not expose playback controls")
if any(control in home_markup for control in ('id="sh-carousel-previous"','id="sh-carousel-next"','id="sh-carousel-pause"')):
 errors.append("hero must not expose previous/next or play/pause controls")
if "\\n" in home_markup: errors.append("homepage markup contains a literal backslash-n text artifact")
home_data_path=ROOT/"assets/data/home-content.json"
try:
 home_data=json.loads(home_data_path.read_text(encoding="utf-8"))
 if home_data.get("schemaVersion") != 2: errors.append("homepage content schemaVersion must be 2")
 campaigns=home_data.get("campaigns")
 if not isinstance(campaigns,list) or not 1 <= len(campaigns) <= 8: errors.append("homepage campaigns must contain 1–8 entries")
 else:
  campaign_ids=[item.get("id") for item in campaigns if isinstance(item,dict)]
  if len(campaign_ids) != len(campaigns) or len(set(campaign_ids)) != len(campaign_ids): errors.append("homepage campaign IDs must be unique")
  for index,item in enumerate(campaigns):
   for field in ("eyebrow","heading","subheading","description"):
    if not isinstance(item.get(field),str) or not item[field].strip(): errors.append(f"homepage campaign {index+1}: {field} is required")
   media=item.get("media",{})
   if not isinstance(media,dict): errors.append(f"homepage campaign {index+1}: media must be an object"); continue
   for field in ("imageUrl","videoUrl"):
    url=media.get(field,"")
    if url:
     is_https=isinstance(url,str) and url.startswith("https://")
     local_path=url.lstrip("/") if isinstance(url,str) else ""
     is_local_image=field=="imageUrl" and local_path.startswith("assets/") and (ROOT/local_path).is_file()
     if not (is_https or is_local_image): errors.append(f"homepage campaign {index+1}: {field} must use HTTPS or an existing local image asset")
   if media.get("videoUrl") and not media.get("imageUrl") and not media.get("posterUrl"):
    errors.append(f"homepage campaign {index+1}: a video must have an imageUrl or posterUrl fallback")
   for field in ("primaryCta","secondaryCta"):
    cta=item.get(field,{})
    if cta and (not isinstance(cta,dict) or not isinstance(cta.get("label"),str) or not isinstance(cta.get("href"),str)):
     errors.append(f"homepage campaign {index+1}: {field} must contain label and href")
    elif cta:
     destination=urlsplit(cta["href"])
     if destination.scheme or destination.netloc or not destination.path:
      errors.append(f"homepage campaign {index+1}: {field} must use a same-site destination")
     elif not (ROOT/destination.path).is_file():
      errors.append(f"homepage campaign {index+1}: {field} destination does not exist ({destination.path})")
 about=home_data.get("about")
 if not isinstance(about,dict): errors.append("homepage about content must be an object")
 else:
  for field in ("eyebrow","heading","highlight","lead","body","ctaLabel","ctaHref"):
   if not isinstance(about.get(field),str) or not about[field].strip(): errors.append(f"homepage about: {field} is required")
  about_cta=urlsplit(about.get("ctaHref",""))
  if about_cta.scheme or about_cta.netloc or not about_cta.path or not (ROOT/about_cta.path).is_file():
   errors.append("homepage about ctaHref must reference an existing local page")
  gallery=about.get("galleryImageUrl","")
  if gallery:
   gallery_path=urlsplit(gallery).path.lstrip("/")
   if urlsplit(gallery).scheme or urlsplit(gallery).netloc or not gallery_path.startswith("assets/") or not (ROOT/gallery_path).is_file():
    errors.append("homepage about galleryImageUrl must reference an existing local asset")
  principles=about.get("principles")
  if not isinstance(principles,list) or not 1 <= len(principles) <= 5: errors.append("homepage about principles must contain 1–5 entries")
  else:
   for principle in principles:
    if not isinstance(principle,dict) or not all(isinstance(principle.get(key),str) and principle[key].strip() for key in ("title","description")):
     errors.append("homepage about principles require title and description")
     break
 services_section=home_data.get("servicesSection")
 if not isinstance(services_section,dict): errors.append("homepage servicesSection must be an object")
 else:
  for field in ("eyebrow","heading","highlight","intro"):
   if not isinstance(services_section.get(field),str) or not services_section[field].strip(): errors.append(f"homepage servicesSection: {field} is required")
 service_cards=home_data.get("serviceCards")
 if not isinstance(service_cards,list) or not 1 <= len(service_cards) <= 12: errors.append("homepage serviceCards must contain 1–12 entries")
 else:
  service_ids=[item.get("id") for item in service_cards if isinstance(item,dict)]
  if len(service_ids) != len(service_cards) or len(set(service_ids)) != len(service_ids): errors.append("homepage service card IDs must be unique")
  for item in service_cards:
   if not isinstance(item.get("title"),str) or not item["title"].strip() or not isinstance(item.get("description"),str) or not item["description"].strip():
    errors.append(f"homepage service card {item.get('id','unknown')}: title and description are required")
   href=item.get("href","")
   if not isinstance(href,str) or not href.endswith(".html") or not (ROOT/href).is_file():
    errors.append(f"homepage service card {item.get('id','unknown')}: href must point to an existing local page")
   image_url=item.get("imageUrl","")
   if image_url:
    image_parts=urlsplit(image_url)
    image_path=image_parts.path.lstrip("/")
    local_image=not image_parts.scheme and not image_parts.netloc and image_path.startswith("assets/") and (ROOT/image_path).is_file()
    service_fallbacks={
     "software":"assets/images/services/software.svg",
     "ai":"assets/images/services/ai.svg",
     "blockchain":"assets/images/services/blockchain.svg",
     "design":"assets/images/services/design.svg",
     "growth":"assets/images/services/growth.svg",
     "commerce":"assets/images/services/ecommerce.svg"
    }
    fallback=service_fallbacks.get(item.get("id",""))
    has_fallback=bool(fallback and (ROOT/fallback).is_file())
    approved_remote=(image_parts.scheme=="https" and image_parts.hostname=="images.pexels.com" and item.get("imageCredit")=="Pexels")
    if not (local_image or (approved_remote and has_fallback)):
     errors.append(f"homepage service card {item.get('id','unknown')}: imageUrl must be local or a credited HTTPS Pexels image with a local fallback")
 ribbon=home_data.get("capabilityRibbon")
 if not isinstance(ribbon,dict): errors.append("homepage capabilityRibbon must be an object")
 else:
  items=ribbon.get("items")
  if not isinstance(items,list) or not 1 <= len(items) <= 16: errors.append("homepage capabilityRibbon items must contain 1–16 entries")
  else:
   for item in items:
    if not isinstance(item,dict) or not isinstance(item.get("label"),str) or not item["label"].strip():
     errors.append("homepage capabilityRibbon items require a label")
     break
  duration=ribbon.get("durationSeconds",44)
  if not isinstance(duration,(int,float)) or not 20 <= duration <= 120:
   errors.append("homepage capabilityRibbon durationSeconds must be between 20 and 120")
 projects=home_data.get("portfolio")
 if not isinstance(projects,list) or not 1 <= len(projects) <= 12: errors.append("homepage portfolio must contain 1–12 entries")
 else:
  project_ids=[item.get("id") for item in projects if isinstance(item,dict)]
  if len(project_ids) != len(projects) or len(set(project_ids)) != len(project_ids): errors.append("homepage portfolio IDs must be unique")
  for item in projects:
   href=item.get("href","")
   if not isinstance(href,str) or not (href.startswith("work/") or href.startswith("products/")) or not href.endswith(".html"):
    errors.append(f"homepage portfolio item {item.get('id','unknown')}: href must be a local Work/Product detail route")
   elif not (ROOT/href).is_file():
    errors.append(f"homepage portfolio item {item.get('id','unknown')}: local detail route does not exist ({href})")
   visual=item.get("visualUrl","")
   if visual:
    visual_parts=urlsplit(visual)
    visual_path=visual_parts.path.lstrip("/")
    local_visual=not visual_parts.scheme and not visual_parts.netloc and visual_path.startswith("assets/") and (ROOT/visual_path).is_file()
    portfolio_fallbacks={
     "strideto":"assets/images/portfolio/strideto.svg",
     "regexlab":"assets/images/portfolio/regexlab.svg",
     "jotjson":"assets/images/portfolio/jotjson.svg",
     "siteintel-pulse":"assets/images/portfolio/siteintel.svg",
     "free-ai-mixer":"assets/images/portfolio/freeaimixer.svg"
    }
    fallback=portfolio_fallbacks.get(item.get("id",""))
    has_fallback=bool(fallback and (ROOT/fallback).is_file())
    approved_remote=(visual_parts.scheme=="https" and visual_parts.hostname=="images.pexels.com" and item.get("visualCredit")=="Pexels")
    clearly_illustrative=isinstance(item.get("visualType"),str) and item["visualType"].startswith("representative stock photograph")
    if not (local_visual or (approved_remote and has_fallback and clearly_illustrative)):
     errors.append(f"homepage portfolio item {item.get('id','unknown')}: visualUrl must be local or a credited HTTPS Pexels image with a local fallback and illustrative disclosure")
except Exception as exc:
 errors.append(f"homepage content JSON could not be validated: {exc}")
# Validate the managed service and project page registry.
page_content_path=ROOT/"assets/data/page-experience.json"
try:
 page_content=json.loads(page_content_path.read_text(encoding="utf-8"))
 services=page_content.get("servicePages")
 if not isinstance(services,list) or not services: errors.append("page-experience.json must contain servicePages")
 else:
  service_slugs=[item.get("slug") for item in services if isinstance(item,dict)]
  if len(service_slugs) != len(services) or len(set(service_slugs)) != len(service_slugs):
   errors.append("page-experience.json service slugs must be unique")
  for item in services:
   slug=item.get("slug","")
   if not isinstance(slug,str) or not slug or not (ROOT/"services"/(slug+".html")).is_file():
    errors.append(f"service page registry route is missing: services/{slug}.html")
   for field in ("heroImageUrl","heroVideoUrl"):
    url=item.get(field,"")
    if url:
     is_https=isinstance(url,str) and url.startswith("https://")
     local_path=url.lstrip("/") if isinstance(url,str) else ""
     is_local_image=field=="heroImageUrl" and local_path.startswith("assets/") and (ROOT/local_path).is_file()
     if not (is_https or is_local_image):
      errors.append(f"service page {slug}: {field} must use HTTPS or an existing local image asset")
   if not isinstance(item.get("category"),str) or not item["category"].strip():
    errors.append(f"service page {slug}: category is required for service filters")
 projects=page_content.get("projects")
 if not isinstance(projects,list) or not projects: errors.append("page-experience.json must contain projects")
 else:
  project_slugs=[item.get("slug") for item in projects if isinstance(item,dict)]
  if len(project_slugs) != len(projects) or len(set(project_slugs)) != len(project_slugs):
   errors.append("page-experience.json project slugs must be unique")
  for item in projects:
   slug=item.get("slug","")
   if not isinstance(slug,str) or not (ROOT/"work"/(slug+".html")).is_file():
    errors.append(f"project page registry route is missing: work/{slug}.html")
   for field in ("heroImageUrl","heroVideoUrl"):
    url=item.get(field,"")
    if url:
     is_https=isinstance(url,str) and url.startswith("https://")
     local_path=url.lstrip("/") if isinstance(url,str) else ""
     is_local_image=field=="heroImageUrl" and local_path.startswith("assets/") and (ROOT/local_path).is_file()
     if not (is_https or is_local_image):
      errors.append(f"project page {slug}: {field} must use HTTPS or an existing local image asset")
   previews=item.get("responsivePreviews",{})
   if not isinstance(previews,dict): errors.append(f"project page {slug}: responsivePreviews must be an object")
   else:
    for device,url in previews.items():
     if device not in {"desktop","tablet","mobile"} or (url and (not isinstance(url,str) or not url.startswith("https://"))):
      errors.append(f"project page {slug}: responsive preview {device} must use an approved HTTPS URL")
   if not isinstance(item.get("technologies",[]),list):
    errors.append(f"project page {slug}: technologies must be a list")
 page_sitemap=(ROOT/"sitemap.xml").read_text(encoding="utf-8")
 new_service_slugs = ["website-development","mobile-app-development","ai-integration","ai-agent-development","llm-mcp-development","ui-ux-design","wordpress-development","shopify-development","woocommerce-development","graphic-design","data-annotation","content-services","digital-marketing","ads-management","marketplace-virtual-assistant","personal-brand-operations"]
 for slug in new_service_slugs:
  if f"/services/{slug}.html" not in page_sitemap:
   errors.append(f"sitemap is missing service route services/{slug}.html")
except Exception as exc:
 errors.append(f"page-experience.json could not be validated: {exc}")
if errors:
 print("Site validation FAILED:")
 for message in errors: print(" - "+message)
 sys.exit(1)
print(f"Site validation passed: {len(html_files)} pages, metadata, local links/fragments and contact wiring.")
