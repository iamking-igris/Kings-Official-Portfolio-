const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
  });
  try {
    const p = await browser.newPage({ reducedMotion: "reduce" });
    p.setDefaultTimeout(25000);
    const btn = (name) => p.getByRole("button", { name, exact: true });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message.slice(0, 200)));
    let sent = 0;
    await p.route("https://api.web3forms.com/**", async (route) => {
      if (route.request().method() === "POST") {
        assert.ok(route.request().postDataJSON().access_key);
        sent++;
      }
      await route.fulfill({
        status: 200,
        json: { success: true },
        headers: { "access-control-allow-origin": "*" },
      });
    });
    const go = async (path, w = 1200) => {
      await p.setViewportSize({ width: w, height: 860 });
      let r = await p.goto("http://127.0.0.1:3000" + path, {
        waitUntil: "domcontentloaded",
      });
      assert.equal(r.status(), path === "/lost" ? 404 : 200, path);
      await p.waitForFunction(
        () => document.documentElement.dataset.night !== undefined,
      );
      await p.evaluate(() => document.fonts.ready);
      const width = await p.evaluate(
        () => document.documentElement.scrollWidth,
      );
      assert.ok(width <= w, path + " overflowed at " + w + "px");
    };
    await go("/", 390);
    await btn("Open menu").click();
    await p.locator('dialog[open] a[href="/about"]').click();
    await p.waitForURL("**/about");
    console.log("mobile menu OK");
    await p.keyboard.press("Control+k");
    await p.locator("dialog[open] input").fill("Richmirabel");
    await p.keyboard.press("Enter");
    await p.waitForURL("**/work/richmirabel");
    await btn("4 m/s").click();
    await p.getByText(/Correct!/).waitFor();
    console.log("palette and quiz OK");
    await go("/room", 1280);
    await p.locator(".pin").nth(1).click();
    await p.waitForFunction(
      () => document.documentElement.dataset.night === "true",
    );
    await p.locator(".pin").nth(6).click();
    await p.locator(".pin").nth(3).click();
    await p.waitForURL("**/contact");
    await p.locator(".postcard button[type=submit]").click();
    assert.equal(await p.locator("[aria-invalid=true]").count(), 3);
    await p.fill("#contact-name", "Local test");
    await p.fill("#contact-email", "example@example.com");
    await p.fill("#contact-message", "Testing with a mock only.");
    await p.locator(".postcard button[type=submit]").click();
    await p.getByText(/Your note is on its way/).waitFor();
    await go("/guestbook", 375);
    await p.fill("input[name=nickname]", "Local");
    await p.fill("textarea", "Checking a mock submission.");
    await p.check("input[type=checkbox]");
    await btn("Send for review").click();
    await p.getByText(/waiting for review/).waitFor();
    assert.equal(sent, 2);
    console.log("room controls, contact and guestbook mocked submissions OK");
    await go("/work", 390);
    await p.locator(".dameen button").first().click();
    assert.equal(
      await p.locator(".dameen button").first().getAttribute("aria-pressed"),
      "true",
    );
    await btn("Reply").click();
    await p.fill("input[name=reply]", "Demo reply");
    await btn("Try").click();
    await p.locator(".reply").waitFor();
    await btn("Quick view").click();
    assert.equal(await p.locator(".directory a").count(), 6);
    const links = await p
      .locator(".directory a")
      .evaluateAll((els) => els.map((x) => x.getAttribute("href")));
    for (let path of links) {
      await go(path, 375);
      await btn("Collect this crown").click();
      await p.locator('.case-end a[href*="passport"]').waitFor();
      await p.waitForFunction(
        (s) => localStorage.getItem("ma-passport").includes(s),
        path.slice(6),
      );
    }
    await go("/playground", 320);
    assert.equal(await p.locator(".earned").count(), 6);
    await btn("Gold hoodie").click();
    const save = p.waitForEvent("download");
    await btn("Save sticker").click();
    const sticker = await save;
    const file = await sticker.path();
    assert.ok(require("fs").readFileSync(file, "utf8").includes("#ffc527"));
    await btn("Start game").click();
    // Deal a predictable deck and solve it using the same controls as a visitor.
    await p.evaluate(() => {
      window.originalRandom = Math.random;
      Math.random = () => 0.999;
    });
    await btn("Play again").click();
    await p.evaluate(() => {
      Math.random = window.originalRandom;
    });
    const cards = p.locator(".memory button");
    for (let i = 0; i < 6; i++) {
      await cards.nth(i).click();
      await cards.nth(i + 6).click();
    }
    await p.getByText(/All six in 6 moves/).waitFor();
    console.log("6 stories, likes/replies, passport, game, avatar export OK");
    await go("/", 1440);
    assert.equal(
      await p.evaluate(() => document.documentElement.dataset.night),
      "true",
    );
    await btn("Switch to day").click();
    await btn("Move the crown").click();
    await p.locator(".hero-king .king").click();
    await p.locator(".hero-king .bubble").waitFor();
    await btn("Switch to night").waitFor();
    await go("/lost", 320);
    for (const path of [
      "/",
      "/about",
      "/room",
      "/work",
      "/contact",
      "/guestbook",
      "/playground",
      "/work/richmirabel",
    ]) {
      for (const w of [320, 768, 865, 1366]) await go(path, w);
    }
    console.log("all layouts checked", errors);
    assert.equal(errors.length, 0);
  } finally {
    await browser.close();
  }
})();
