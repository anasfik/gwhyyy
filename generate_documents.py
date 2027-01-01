#!/usr/bin/env python3
"""Generate local review PDFs with the installed Playwright and system Chromium."""
from pathlib import Path
from shutil import copyfile
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "public" / "documents"
OUT.mkdir(parents=True, exist_ok=True)

STYLE = """
@page { size: A4; margin: 16mm 18mm; }
* { box-sizing: border-box; }
body { font-family: DejaVu Sans, sans-serif; color: #202427; font-size: 9.5pt; line-height: 1.42; }
h1 { font-size: 24pt; line-height: 1.08; letter-spacing: -.5pt; margin: 0 0 3mm; }
h2 { color: #1d4a2a; font-size: 10pt; text-transform: uppercase; letter-spacing: 1pt;
     border-bottom: .5pt solid #b7c8c3; padding-bottom: 1.5mm; margin: 5mm 0 2mm; }
p { margin: 0 0 2.5mm; } ul { padding-left: 5mm; margin: 1mm 0 2mm; }
li { margin: 0 0 1mm; } a { color: #1d4a2a; text-decoration: underline; }
.role { font-size: 12pt; font-weight: bold; margin-bottom: 2mm; }
.contact { font-size: 8.5pt; margin-bottom: 4mm; }
.item { margin-bottom: 2.5mm; } .item p { margin: .5mm 0 0; }
.pagebreak { break-before: page; }
.eyebrow { color: #1d4a2a; font-size: 9pt; font-weight: bold; letter-spacing: 1.4pt; text-transform: uppercase; }
.brochure h1 { font-size: 27pt; max-width: 155mm; }
.brochure { font-size: 10pt; line-height: 1.46; }
.brochure h2 { margin-top: 5mm; }
.lead { font-size: 12pt; line-height: 1.45; max-width: 160mm; }
.tagline { font-size: 14pt; font-weight: bold; margin: 5mm 0; }
.note { color: #45514e; font-size: 9pt; }
"""

CONTACT = ('Casablanca, Morocco / Remote · <a href="mailto:work@gwhyyy.com">work@gwhyyy.com</a> · '
           '<a href="https://gwhyyy.com">gwhyyy.com</a> · '
           '<a href="https://github.com/anasfik">github.com/anasfik</a> · '
           '<a href="https://linkedin.com/in/mohamed-anas-fikhi">LinkedIn</a>')

EXPERIENCE = """
<h2>Experience</h2>
<div class="item"><strong>Gathr — Software Engineer / Flutter Developer</strong> | Remote | 12/2023–09/2025
<p>Built and shipped the iOS and Android Flutter application; designed event-driven state and connected Nostr, Node.js and Firebase services.</p></div>
<div class="item"><strong>Rollee — Flutter SDK Engineer</strong> | Remote | 07/2023–08/2023
<p>Worked on the Rollee Connect Flutter SDK, its typed integration API and developer documentation.</p></div>
"""

MOBILE = """
<h2>Summary</h2>
<p>Flutter and Dart engineer focused on production mobile products, SDKs, API integrations, testing and release quality. Independent product and AI execution partner working directly with teams.</p>
<h2>Skills</h2>
<p>Flutter, Dart, Kotlin, Jetpack Compose, Android, iOS, REST APIs, SDK design, state management, testing, CI/CD, Node.js, Firebase, Nostr.</p>
""" + EXPERIENCE + """
<h2>Selected projects</h2>
<div class="item"><strong><a href="https://pub.dev/packages/dart_openai">Dart OpenAI</a> — Creator and maintainer.</strong> Typed Dart and Flutter API client with streaming, tool calling and compatible-provider support.</div>
<div class="item"><strong><a href="https://flutterguard.dev">FlutterGuard</a> — Product owner and engineer.</strong> Android APK inspection app and source-built CLI sharing a JVM engine; redacted JSON and SARIF for CI.</div>
<div class="item"><strong><a href="https://reqistry.dev">Reqistry</a> — Product owner and engineer.</strong> API discovery and evidence platform with web, Android and MCP interfaces.</div>
<div class="item"><strong><a href="https://pub.dev/packages/dart_nostr">Dart Nostr</a> — Creator and maintainer.</strong> Dart protocol SDK with relay transport and typed subscriptions.</div>
"""

AI = """
<h2>Summary</h2>
<p>Product engineer building AI-enabled applications, integrations and workflows, grounded in typed APIs, MCP, structured outputs and production software. Independent product and AI execution partner.</p>
<h2>Skills</h2>
<p>TypeScript, Node.js, Dart, Flutter, REST APIs, MCP, LLM APIs, tool calling, structured outputs, validation, permissions, PostgreSQL, Redis, Docker.</p>
""" + EXPERIENCE + """
<h2>Selected projects</h2>
<div class="item"><strong><a href="https://reqistry.dev">Reqistry</a> — Product owner and engineer.</strong> Built an API catalog and evidence pipeline with Next.js, Fastify, PostgreSQL, Redis and MCP tools.</div>
<div class="item"><strong><a href="https://pub.dev/packages/dart_openai">Dart OpenAI</a> — Creator and maintainer.</strong> Designed a typed client with streaming, tool calling and compatible-provider support.</div>
<div class="item"><strong><a href="https://flutterguard.dev">FlutterGuard</a> — Product owner and engineer.</strong> Built local Android and CLI inspection workflows with confidence, redaction and machine-readable reports.</div>
<div class="item"><strong><a href="https://pub.dev/packages/dart_nostr">Dart Nostr</a> — Creator and maintainer.</strong> Built typed relay and subscription interfaces for application developers.</div>
"""

BROCHURE = """
<div class="brochure">
<p class="eyebrow">GWHYYY / Independent Product &amp; AI Execution Partner</p>
<h1>Bring me a problem.<br>I'll build the solution.</h1>
<p class="lead">Direct, hands-on delivery for founders, businesses and agencies: build products, automate operations, fix unfinished software and turn information into useful decisions.</p>
<p class="tagline">Build / Automate / Fix / Discover</p>
<h2>Where I can help</h2>
<p><strong>Fix &amp; launch.</strong> Diagnose an existing application, prioritize blockers and implement agreed repairs.</p>
<p><strong>Business automation &amp; AI.</strong> Connect tools and improve a bounded workflow with validation, logs and fallback.</p>
<p><strong>AI, API &amp; SDK integrations.</strong> Build documented integrations, including Flutter and Dart SDKs, with clear permissions and tests.</p>
<p><strong>Idea to product.</strong> Deliver a defined web or mobile customer journey, from scope through handover.</p>
<p><strong>Business intelligence.</strong> Prepare sourced research or structured data around a specific decision.</p>
<p><strong>Delivery partner.</strong> Add direct engineering capacity for an agreed backlog, including Flutter and mobile work.</p>
<p><strong>Freedom Tech.</strong> Scope Nostr integrations, interoperability and payment-related prototypes in a test environment. No custody or cryptographic certification.</p>
<h2>Illustrative engagements</h2>
<p class="note">Examples, not claims of past client delivery: investigate a failing release; connect inquiry intake to a reviewed CRM workflow; deliver a missing SDK; build a first user journey; prepare a sourced competitor report.</p>
<div class="pagebreak"></div>
<p class="eyebrow">GWHYYY / Evidence &amp; working together</p>
<h1>Practical work.<br>Clear handover.</h1>
<h2>Selected public work</h2>
<p><strong><a href="https://reqistry.dev">Reqistry</a></strong> — API discovery and evidence platform; product owner and engineer across the catalog, API, worker and MCP tools.</p>
<p><strong><a href="https://pub.dev/packages/dart_openai">Dart OpenAI</a></strong> — Created and maintain a typed Dart and Flutter API client with streaming and tool calling.</p>
<p><strong><a href="https://flutterguard.dev">FlutterGuard</a></strong> — Built an Android app and source-built CLI for local APK inspection and evidence-backed reporting.</p>
<p><strong><a href="https://pub.dev/packages/dart_nostr">Dart Nostr</a></strong> — Created and maintain a Dart SDK for relay transport and typed subscriptions.</p>
<p><strong><a href="https://pub.dev/packages/replicate/versions/2.0.0">Replicate for Dart</a></strong> — Unofficial community SDK with typed predictions and event streaming.</p>
<p><strong><a href="https://gwhyyy.com/work/gathr">Gathr</a> and <a href="https://gwhyyy.com/work/rollee-connect">Rollee Connect</a></strong> — Contributed to a production Flutter mobile product and a published Flutter SDK, respectively.</p>
<h2>How we work</h2>
<p><strong>Fit → written scope → delivery → verification → handover.</strong> Agree the outcome, inputs, boundaries and acceptance checks before work starts. Choose an assessment, implementation sprint, product delivery or agreed ongoing capacity. Fees and support are agreed per engagement.</p>
<h2>Start a conversation</h2>
<p>Share the problem, constraints and what done looks like. Work directly with Mohamed Anas Fikhi, based in Casablanca and working remotely.</p>
<p><a href="mailto:work@gwhyyy.com">work@gwhyyy.com</a> · <a href="https://gwhyyy.com">gwhyyy.com</a> · <a href="https://github.com/anasfik">github.com/anasfik</a></p>
</div>
"""

def render(name, body, title):
    html = f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{title}</title><style>{STYLE}</style></head><body>{body}</body></html>'
    page.set_content(html, wait_until="load")
    page.pdf(path=str(OUT / name), format="A4", print_background=True, prefer_css_page_size=True)

def cv(title, body):
    return f'<h1>Mohamed Anas Fikhi</h1><p class="role">{title}</p><p class="contact">{CONTACT}</p>{body}'

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path="/usr/bin/chromium", headless=True)
    page = browser.new_page()
    render("mohamed-anas-fikhi-mobile-sdk.pdf", cv("Mobile &amp; SDK Engineer", MOBILE), "Mohamed Anas Fikhi — Mobile & SDK Engineer")
    render("mohamed-anas-fikhi-ai-automation.pdf", cv("AI Product &amp; Automation Engineer", AI), "Mohamed Anas Fikhi — AI Product & Automation Engineer")
    render("gwhyyy-capabilities.pdf", BROCHURE, "GWHYYY — Capabilities")
    browser.close()
copyfile(OUT / "mohamed-anas-fikhi-mobile-sdk.pdf", ROOT / "Mohamed-Anas-Fikhi-CV.pdf")
