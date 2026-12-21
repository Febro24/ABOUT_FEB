import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
mkdirSync("test-results", { recursive: true });
const browser = await chromium.launch({
  channel: process.platform === "win32" ? "msedge" : undefined,
});
try {
  for (const [width, height] of [[390,844],[1440,900]]) {
    const page = await browser.newPage({viewport:{width,height}});
    await page.goto(process.env.TEST_URL || "http://localhost:3000", {waitUntil:"domcontentloaded"});
    await page.locator(".loader button").click({timeout:8000});
    await page.mouse.move(width - 25, height / 2);
    await page.waitForTimeout(1800);
    const box = await page.locator(".portrait img").boundingBox();
    const face = (box.x + box.width * 0.49) / width;
    console.log(width, "face position", face);
    await page.screenshot({path:"test-results/skip"+width+".png"});
    assert(face > .54 && face < .88);
    await page.close();
  }
} finally {
  await browser.close();
}
