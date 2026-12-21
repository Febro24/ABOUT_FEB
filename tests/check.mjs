import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import sharp from "sharp";
const base = process.env.TEST_URL || "http://localhost:3000";
mkdirSync("test-results", { recursive: true });
const browser = await chromium.launch({
  channel: process.platform === "win32" ? "msedge" : undefined,
  headless: true,
});
const errors = [];
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [768, 1024],
    [320, 690],
    [1366, 768],
  ]) {
    const mobile = width < 760;
    const page = await browser.newPage({
      viewport: { width, height },
      hasTouch: mobile,
      reducedMotion: width === 320 ? "reduce" : "no-preference",
    });
    page.on("pageerror", (e) => {
      console.error(e);
      errors.push(e.message);
    });
    page.on("response", (r) => {
      if (r.status() >= 400 && !r.url().includes("contact"))
        errors.push(r.url());
    });
    await page.goto(base, { timeout: 90000 });
    await page.waitForTimeout(3200);
    await page.evaluate(() => document.fonts.ready);
    const snap = async (name) =>
      sharp(await page.screenshot({ timeout: 15000 }))
        .resize({ width: Math.min(860, width) })
        .png()
        .toFile("test-results/" + name + width + ".png");
    await snap("hero");
    console.log(
      width,
      await page.evaluate(() => [
        document.body.scrollWidth,
        document.querySelector("h1").getBoundingClientRect().width,
        document.querySelector(".portrait").getBoundingClientRect().top,
      ]),
    );
    assert.equal(await page.evaluate(() => document.body.scrollWidth), width);
    if (width === 1440 || width === 390) {
      if (mobile) await page.locator(".menu").click();
      await page.locator("nav a").first().click();
      await page.waitForTimeout(1800);
      await snap("about");
      await page.locator("summary").first().click();
      assert(
        await page
          .locator("details")
          .first()
          .evaluate((el) => el.open),
      );
      const go = async (sel) => {
        await page.evaluate(
          (s) =>
            window.scrollTo(
              0,
              document.querySelector(s).getBoundingClientRect().top + scrollY,
            ),
          sel,
        );
        await page.waitForTimeout(1000);
      };
      await go("#work");
      await snap("work");
      await page.locator(".project").first().click({ timeout: 5000 });
      assert(await page.locator("dialog[open]").isVisible());
      await page.keyboard.press("Escape");
      await go(".archive");
      for (const f of await page.locator(".archive button.pill").all()) {
        await f.click();
        assert((await page.locator(".archive .row").count()) > 0);
      }
      await page.locator(".archive button.pill").first().click();
      assert.equal(await page.locator(".archive .row").count(), 18);
      for (const row of await page.locator("button.row").all()) {
        await row.click();
        console.log(await page.locator("#case").innerText());
        await page.keyboard.press("Escape");
      }
      await go("#playground");
      await page.waitForSelector(".lab canvas");
      await snap("lab");
      await page.locator("input[type=range]").first().fill("0.2");
      assert.equal(await page.locator(".lab h3").innerText(), "Close together");
      await page.locator(".lab button").click();
      assert.equal(await page.locator(".lab h3").innerText(), "Far apart");
      await go(".gallery");
      await page.locator(".gallery button").first().click();
      await page.waitForSelector(".viewer[open]", { timeout: 4000 });
      await page.keyboard.press("Escape");
      await go("#contact");
      await snap("contact");
      await page.locator("form input[type=email]").fill("test@example.org");
      await page.locator("textarea").fill("  ");
      await page.locator(".hello").click();
      await page.waitForFunction(
        () =>
          document
            .querySelector("[role=status]")
            .textContent.includes("Check your email"),
        null,
        { timeout: 5000 },
      );
      await page.evaluate(async () => {
        await Promise.all(
          [...document.images].map((im) => {
            im.loading = "eager";
            return im.decode();
          }),
        );
      });
      await snap("closing");
      console.log(await page.locator("[role=status]").innerText());
      assert.equal(
        (await page.request.get(base + "/Feba-Roy.pdf")).status(),
        200,
      );
      assert.equal(
        (await page.request.post(base + "/api/contact", { data: {} })).status(),
        403,
      );
      await page.locator("footer a").click();
      await page.waitForTimeout(2300);
      await page.keyboard.press("s");
      await page.locator("[aria-label=Pause]").click({ timeout: 5000 });
      await page.locator("[aria-label=Replay]").click();
      await page.keyboard.press("h");
      await page.keyboard.press("h");
      await page.keyboard.press("Escape");
      await page.reload();
      await page.waitForTimeout(600);
      assert(await page.locator(".loader").isHidden());
    }
    await page.close();
  }
  const show = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await show.goto(base + "/?showcase=true");
  await show.waitForSelector(".controls");
  for (let i = 0; i < 5; i++) {
    await show.waitForTimeout(5100);
    console.log(
      "showcase",
      await show.evaluate(() => [
        scrollY,
        document.elementFromPoint(155, 332)?.closest("section")?.id,
      ]),
    );
  }
  assert(
    await show.evaluate(
      () =>
        document.querySelector("#contact").getBoundingClientRect().top < 100,
    ),
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
