#!/usr/bin/env python3
import sys
import os
from playwright.sync_api import sync_playwright

OUT_DIR = os.path.join(os.getcwd(), "mcp-out")
os.makedirs(OUT_DIR, exist_ok=True)

URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000"
PREFIX = sys.argv[2] if len(sys.argv) > 2 else "final"

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path="/usr/bin/google-chrome",
            headless=True,
            args=["--no-sandbox", "--disable-gpu"]
        )
        console_errors = []
        failed_requests = []

        # 1. Desktop 1440x900 LTR
        ctx_d = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        page = ctx_d.new_page()
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: console_errors.append(str(e)))
        page.on("response", lambda r: failed_requests.append((r.status, r.url)) if r.status >= 400 else None)

        page.goto(URL, wait_until="networkidle", timeout=30000)
        page.wait_for_timeout(700)

        # Force lazy images to load across page by quick scroll pass then return top
        page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
        page.wait_for_timeout(400)
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(400)

        diag_d = page.evaluate("""() => {
            const h1s = document.querySelectorAll('h1');
            const imgs = Array.from(document.querySelectorAll('img'));
            const brokenImgs = imgs.filter(img => !img.complete || img.naturalWidth === 0).map(i => i.src);
            return {
                scrollWidth: document.documentElement.scrollWidth,
                innerWidth: window.innerWidth,
                overflow: document.documentElement.scrollWidth > window.innerWidth,
                h1Count: h1s.length,
                imgCount: imgs.length,
                brokenImgs,
                dir: document.documentElement.dir
            };
        }""")
        print("DESKTOP_LTR:", diag_d)

        # Section-focused desktop captures
        page.screenshot(path=os.path.join(OUT_DIR, f"{PREFIX}-hero-1440.png"))

        # Chapters (click PLAY tab to test red flood)
        page.locator("#rituals").scroll_into_view_if_needed()
        page.wait_for_timeout(300)
        page.locator("#rituals button[role='tab']").nth(1).click()
        page.wait_for_timeout(450)
        page.screenshot(path=os.path.join(OUT_DIR, f"{PREFIX}-chapters-play-1440.png"))

        # Catalog
        page.locator("#catalog").scroll_into_view_if_needed()
        page.wait_for_timeout(350)
        page.screenshot(path=os.path.join(OUT_DIR, f"{PREFIX}-catalog-1440.png"))

        # Kits + test adding kit to cart
        page.locator("#kits").scroll_into_view_if_needed()
        page.wait_for_timeout(350)
        page.locator("#kits button[role='tab']").nth(2).click()
        page.wait_for_timeout(350)
        page.screenshot(path=os.path.join(OUT_DIR, f"{PREFIX}-kits-1440.png"))

        # Proof + Footer (wake cat!)
        page.locator("#proof").scroll_into_view_if_needed()
        page.wait_for_timeout(300)
        page.screenshot(path=os.path.join(OUT_DIR, f"{PREFIX}-proof-1440.png"))

        page.locator("footer").scroll_into_view_if_needed()
        page.wait_for_timeout(300)
        page.locator("footer button[aria-label*='sleeping cat']").click()
        page.wait_for_timeout(350)
        page.screenshot(path=os.path.join(OUT_DIR, f"{PREFIX}-footer-awake-1440.png"))

        # Add kit and capture Cart Drawer open
        page.locator("#kits").scroll_into_view_if_needed()
        page.wait_for_timeout(200)
        page.locator("#kits button:has-text('Add Configured Kit')").click()
        page.wait_for_timeout(450)
        page.screenshot(path=os.path.join(OUT_DIR, f"{PREFIX}-cart-1440.png"))
        page.keyboard.press("Escape")
        page.wait_for_timeout(300)

        # Toggle Arabic RTL and capture Kits + Hero RTL
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(250)
        page.locator("header button[aria-label*='Arabic']").first.click()
        page.wait_for_timeout(500)
        diag_d_rtl = page.evaluate("""() => ({
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            overflow: document.documentElement.scrollWidth > window.innerWidth,
            dir: document.documentElement.dir
        })""")
        print("DESKTOP_RTL:", diag_d_rtl)
        page.screenshot(path=os.path.join(OUT_DIR, f"{PREFIX}-hero-1440-rtl.png"))
        page.locator("#kits").scroll_into_view_if_needed()
        page.wait_for_timeout(300)
        page.screenshot(path=os.path.join(OUT_DIR, f"{PREFIX}-kits-1440-rtl.png"))
        ctx_d.close()

        # 2. Mobile 390x844 LTR & RTL
        ctx_m = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2)
        mpage = ctx_m.new_page()
        mpage.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        mpage.goto(URL, wait_until="networkidle", timeout=30000)
        mpage.wait_for_timeout(600)

        diag_m = mpage.evaluate("""() => ({
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            overflow: document.documentElement.scrollWidth > window.innerWidth,
            dir: document.documentElement.dir
        })""")
        print("MOBILE_LTR:", diag_m)
        mpage.screenshot(path=os.path.join(OUT_DIR, f"{PREFIX}-mobile-390-ltr.png"))

        mpage.locator("#catalog").scroll_into_view_if_needed()
        mpage.wait_for_timeout(300)
        mpage.screenshot(path=os.path.join(OUT_DIR, f"{PREFIX}-mobile-390-catalog.png"))

        mpage.locator("footer").scroll_into_view_if_needed()
        mpage.wait_for_timeout(300)
        mpage.screenshot(path=os.path.join(OUT_DIR, f"{PREFIX}-mobile-390-footer.png"))

        mpage.evaluate("window.scrollTo(0, 0)")
        mpage.wait_for_timeout(200)
        mpage.locator("header button[aria-label*='Arabic']").first.click()
        mpage.wait_for_timeout(500)
        diag_m_rtl = mpage.evaluate("""() => ({
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            overflow: document.documentElement.scrollWidth > window.innerWidth,
            dir: document.documentElement.dir
        })""")
        print("MOBILE_RTL:", diag_m_rtl)
        mpage.screenshot(path=os.path.join(OUT_DIR, f"{PREFIX}-mobile-390-rtl.png"))
        ctx_m.close()

        print("FAILED_REQUESTS:", failed_requests)
        print("CONSOLE_ERRORS:", len(console_errors), console_errors[:5])
        browser.close()

if __name__ == "__main__":
    run()
