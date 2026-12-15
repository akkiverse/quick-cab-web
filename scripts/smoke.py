"""Post-deployment smoke check for the prototype.

Usage:  python3 scripts/smoke.py https://<deployment-url> [--chrome /path/to/chrome]
Needs:  pip install playwright  (uses an installed Chrome/Chromium)

Checks every page type for status 200, the prototype banner, noindex, console errors and
horizontal scroll at 375/768/1440 px, then exercises the booking, review, call, partner,
sheet and filter demos.
"""
import asyncio
import sys

from playwright.async_api import async_playwright

BASE = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "http://localhost:3000"
CHROME = sys.argv[sys.argv.index("--chrome") + 1] if "--chrome" in sys.argv else None
PAGES = [
    "/", "/cabs", "/cabs/deoghar", "/cabs/ranchi", "/routes", "/routes/deoghar-airport-to-baba-baidyanath-dham",
    "/routes/deoghar-to-patna", "/tours", "/tours/deoghar-local-darshan", "/tours/shravani-mela-special", "/fleet",
    "/reviews", "/about", "/booking-policy", "/partner-with-us", "/about-this-prototype", "/contact", "/privacy",
]
failures: list[str] = []


def check(cond: bool, msg: str):
    print(("  ok   " if cond else "  FAIL ") + msg)
    if not cond:
        failures.append(msg)


async def main():
    async with async_playwright() as p:
        kw = {"args": ["--no-sandbox"]}
        if CHROME:
            kw["executable_path"] = CHROME
        browser = await p.chromium.launch(**kw)

        for width in (375, 768, 1440):
            ctx = await browser.new_context(viewport={"width": width, "height": 860})
            page = await ctx.new_page()
            errors: list[str] = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            print(f"\n== Pages at {width}px")
            for path in PAGES:
                errors.clear()
                resp = await page.goto(BASE + path, wait_until="networkidle")
                status = resp.status if resp else 0
                html = await page.content()
                sw = await page.evaluate("document.documentElement.scrollWidth")
                check(status == 200, f"{path} status {status}")
                check("Prototype preview · sample content · not taking bookings yet" in html, f"{path} banner")
                check('name="robots" content="noindex, nofollow"' in html, f"{path} noindex")
                check(sw <= width, f"{path} no horizontal scroll ({sw}px)")
                check(not errors, f"{path} console clean {errors[:2]}")
                if width == 1440 and path == "/":
                    await page.wait_for_timeout(800)
                    cls = await page.evaluate("[...document.querySelectorAll('button')].find(b => b.className.includes('fixed bottom-6'))?.className || ''")
                    check("opacity-0" in cls, "floating button hides while the booking form is on screen")
                if width == 375:
                    pad = await page.evaluate("parseFloat(getComputedStyle(document.body).paddingBottom)")
                    bar = await page.evaluate("document.querySelector('[data-sticky-bar]')?.getBoundingClientRect().height || 0")
                    check(pad >= bar - 1, f"{path} sticky bar never covers content (pad {pad} ≥ bar {bar:.0f})")
            await ctx.close()

        ctx = await browser.new_context(viewport={"width": 390, "height": 844})
        await ctx.grant_permissions(["clipboard-read", "clipboard-write"], origin=BASE)
        page = await ctx.new_page()
        print("\n== Booking demo")
        await page.goto(BASE + "/", wait_until="networkidle")
        book = page.locator("#book")
        await book.get_by_role("button", name="Book on WhatsApp").click()
        check(await book.get_by_text("Choose where we pick you up.").is_visible(), "validation message shows")
        await book.locator("select").nth(0).select_option("Deoghar Airport (DGH)")
        await book.locator("select").nth(1).select_option("Hotel near Baba Baidyanath Dham")
        await book.get_by_label("Flight or train number").fill("6E 1234")
        await book.get_by_role("button", name="Book on WhatsApp").click()
        dlg = page.get_by_role("dialog", name="Your booking request (demo)")
        await dlg.wait_for(state="visible", timeout=5000)
        msg = await dlg.get_by_test_id("message-preview").inner_text()
        check("Ref: QC-" in msg and "Pickup: Deoghar Airport (DGH)" in msg and "Flight/Train: 6E 1234" in msg, "message built")
        await dlg.get_by_role("button", name="Copy details").click()
        try:
            await dlg.get_by_role("button", name="Copied").wait_for(state="visible", timeout=3000)
            copied = True
        except Exception:
            copied = False
        check(copied, "copy details works")
        await dlg.get_by_role("button", name="Close").click()

        print("\n== Fresh form after Home, kept after Back")
        await page.goto(BASE + "/", wait_until="networkidle")
        await page.locator("#book select").nth(0).select_option("Jasidih Junction (JSME)")
        await page.wait_for_timeout(300)
        await page.get_by_role("link", name="Home").first.click()  # logo on the same page
        await page.wait_for_timeout(500)
        check(await page.locator("#book select").nth(0).input_value() == "", "Home on the home page resets the form")
        await page.locator("#book select").nth(0).select_option("Jasidih Junction (JSME)")
        await page.wait_for_timeout(300)
        await page.get_by_role("link", name="All routes").first.click()
        await page.wait_for_url("**/routes")
        await page.go_back()
        await page.wait_for_timeout(800)
        check(await page.locator("#book select").nth(0).input_value() == "Jasidih Junction (JSME)", "Back keeps the half-filled form")
        await page.goto(BASE + "/fleet", wait_until="networkidle")
        await page.get_by_role("link", name="Home").first.click()
        await page.wait_for_url(BASE + "/")
        await page.wait_for_timeout(800)
        check(await page.locator("#book select").nth(0).input_value() == "", "Home from another page shows a fresh form")

        print("\n== Query prefill and Book this car")
        await page.goto(BASE + "/?trip=outstation&pickup=Ranchi%20Airport%20(IXR)&drop=Patna&car=suv-premium", wait_until="networkidle")
        vals = await page.locator("#book select").evaluate_all("els => els.map(e => e.value)")
        check("Ranchi Airport (IXR)" in vals and "Patna" in vals and "suv-premium" in vals, f"query prefill {vals}")
        await page.goto(BASE + "/", wait_until="networkidle")
        await page.get_by_role("button", name="Book this car").nth(1).click()
        await page.wait_for_timeout(600)
        vals = await page.locator("#book select").evaluate_all("els => els.map(e => e.value)")
        check("mpv" in vals, "Book this car prefills the widget")

        print("\n== Sheet on a page without a widget")
        await page.goto(BASE + "/fleet", wait_until="networkidle")
        await page.locator("[data-sticky-bar]").get_by_role("button", name="Book on WhatsApp").click()
        check(await page.get_by_role("dialog", name="Book a ride").is_visible(), "sticky bar opens booking sheet")

        print("\n== Call button")
        await page.goto(BASE + "/contact", wait_until="networkidle")
        await page.locator("main").get_by_role("button", name="Call").click()
        check(await page.locator("main [role=status]").filter(has_text="Calling opens at launch").is_visible(), "call popover")

        print("\n== Review demo")
        await page.goto(BASE + "/reviews", wait_until="networkidle")
        form = page.locator("form").filter(has_text="Post review (demo)")
        await form.get_by_label("Your name").fill("Test U.")
        await form.get_by_label("Trip type").select_option("Local darshan")
        await form.locator("label", has_text="5 stars").click()
        await form.get_by_label("Your review").fill("Driver was on time and very polite with my parents.")
        await form.get_by_role("button", name="Post review (demo)").click()
        check(await page.get_by_text("Thank you! On the live site, reviews are checked before they appear.").is_visible(), "review toast")
        check(await page.get_by_text("Your review · demo · saved only on this device").is_visible(), "demo review shows")
        await page.reload(wait_until="networkidle")
        check(await page.get_by_text("Your review · demo · saved only on this device").is_visible(), "demo review persists in browser")
        await page.get_by_role("button", name="Remove my demo reviews").click()
        check(await page.get_by_text("Your review · demo").count() == 0, "remove demo reviews")

        print("\n== Partner, tours filter, 404")
        await page.goto(BASE + "/partner-with-us", wait_until="networkidle")
        await page.get_by_role("button", name="Express interest").first.click()
        pd = page.get_by_role("dialog", name="Express interest (demo)")
        check("Partner interest –" in await pd.get_by_test_id("message-preview").inner_text(), "partner message")
        await page.goto(BASE + "/tours", wait_until="networkidle")
        await page.get_by_role("button", name="Heritage").click()
        check(await page.locator("[data-category]").count() == 1, "tour filter")
        r = await page.goto(BASE + "/routes/not-a-real-route")
        check(r is not None and r.status == 404, "unknown slug returns 404")
        robots = await (await page.goto(BASE + "/robots.txt")).text()
        check("Disallow: /" in robots, "robots.txt disallows all")

        await browser.close()
    print(f"\n{len(failures)} failure(s)")
    sys.exit(1 if failures else 0)


asyncio.run(main())
