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
    const sent = [];
    await p.route("**/api/inbox", async (route) => {
      sent.push(route.request().postDataJSON());
      await route.fulfill({ status: 201, json: { ok: true } });
    });
    let approved = [];
    await p.route("**/api/guestbook", async (route) => {
      await route.fulfill({ status: 200, json: approved });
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
    const homepageLine = () => p.locator(".king-menu .hand").innerText();
    await p.locator(".hero-king .king").click();
    assert.match(await homepageLine(), /Little King/);
    await btn("Say something else").click();
    assert.match(await homepageLine(), /Michael/);
    await p.keyboard.press("Escape");
    await btn("Open menu").click();
    await p.locator('dialog[open] a[href="/about"]').click();
    await p.waitForURL("**/about");
    console.log("mobile menu OK");
    await p.keyboard.press("Control+k");
    await p.locator("dialog[open] input").fill("Richmirabel");
    await p.keyboard.press("Enter");
    await p.waitForURL("**/work/richmirabel");
    const note = () => p.locator(".page-king .new-line").innerText();
    const intro = await note();
    await btn("4 m/s").click();
    assert.notEqual(await note(), intro);
    await p.getByText(/Correct!/).waitFor();
    console.log("palette and quiz OK");
    await go("/room", 1280);
    const actor = p.locator(".room-king");
    const floor = p.locator(".room-floor");
    await floor.press("Enter");
    assert.equal(await actor.getAttribute("data-walking"), "false");
    assert.equal(await actor.evaluate((el) => el.style.left), "20%");
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await go("/room", 375);
    await p.locator('.room-king[data-walking="true"]').waitFor();
    await btn("Pause walking").click();
    await p.locator('.room-king[data-walking="false"]').waitFor();
    const position = () => actor.evaluate((el) => el.style.left);
    const stopped = await position();
    await p.waitForTimeout(250);
    assert.equal(await position(), stopped);
    await btn("Resume walking").click();
    await btn("Tell me a joke").click();
    const start = await position();
    await floor.press("Enter");
    await p.locator('.room-king[data-walking="true"]').waitFor();
    await p.locator('.room-king[data-walking="false"]').waitFor();
    assert.notEqual(await position(), start);
    await btn("Go on…").click();
    await p.emulateMedia({ reducedMotion: "reduce" });
    await go("/room", 1280);
    console.log(
      "Automatic walks, pause, keyboard, reduced motion and uninterrupted jokes OK",
    );
    const speech = () => p.locator(".room-speech p").innerText();
    await btn("Tell me a joke").click();
    const setup = await speech();
    await btn("Go on…").click();
    assert.notEqual(await speech(), setup);
    await btn("Ask a question").click();
    await btn("What’s Fanecto?").click();
    const answer = await speech();
    await btn("What’s Fanecto?").click();
    assert.notEqual(await speech(), answer);
    assert.equal(
      await p.locator(".room-speech a").getAttribute("href"),
      "/work/fanecto",
    );
    await btn("Back to the room").click();
    await btn("Crown Pixel").click();
    await btn("Take back the crown from Pixel").click();
    await btn("Let Pixel code").click();
    await btn("What did he type?").click();
    await p.getByText("meow();", { exact: true }).waitFor();
    await btn("Pet Pixel").click();
    const purr = await speech();
    await btn("Pet him again").click();
    assert.notEqual(await speech(), purr);
    console.log("Room dialogue, Pixel, crown and keyboard OK");
    await p.locator(".pin").nth(1).click();
    await p.waitForFunction(
      () => document.documentElement.dataset.night === "true",
    );
    await p.locator(".pin").nth(6).click();
    await p.locator(".pin").nth(3).click();
    await p.waitForURL("**/contact");
    assert.match(await note(), /finally get Michael a job/);
    await btn("Another line from Little King").click();
    assert.doesNotMatch(await note(), /finally get Michael a job/);
    await p
      .locator('.channels a[href="https://wa.me/2348147648714"]')
      .waitFor();
    await p
      .locator('.channels a[href="https://x.com/michaelanyanwu_"]')
      .waitFor();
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
    assert.deepEqual(
      sent.map((e) => e.kind),
      ["contact", "guest"],
    );
    assert.equal(sent[0].email, "example@example.com");
    assert.equal(sent[1].consent, true);
    assert.equal(await p.locator(".wall blockquote").count(), 1);
    approved = [
      {
        id: 1,
        name: sent[1].name,
        message: sent[1].message,
        sticker: sent[1].sticker,
      },
    ];
    await btn("Refresh guestbook").click();
    await p.locator(".wall").getByText("Checking a mock submission.").waitFor();
    approved = [];
    await btn("Refresh guestbook").click();
    await p
      .locator(".wall")
      .getByText("Checking a mock submission.")
      .waitFor({ state: "detached" });

    console.log("room controls, contact and guestbook mocked submissions OK");
    await go("/work", 390);
    await btn("View inspection").click();
    await btn("Open report").click();
    await p.getByText("Inspection complete").waitFor();
    await btn("Start again").click();
    await p.locator(".dameen button").first().click();
    assert.equal(
      await p.locator(".dameen button").first().getAttribute("aria-pressed"),
      "true",
    );
    await btn("Reply").click();
    await p.fill("input[name=reply]", "Demo reply");
    await btn("Try").click();
    await p.locator(".reply").waitFor();
    await btn("Pick a project for me").click();
    const pick = () => p.locator(".king-pick a").getAttribute("href");
    const first = await pick();
    await btn("Pick another").click();
    assert.notEqual(await pick(), first);
    await btn("Quick view").click();
    assert.equal(await p.locator(".directory a").count(), 6);
    const links = await p
      .locator(".directory a")
      .evaluateAll((els) => els.map((x) => x.getAttribute("href")));
    for (let path of links) {
      await go(path, 375);
      const before = await note();
      await btn("Talk to Little King about this page").click();
      assert.notEqual(await note(), before, path);
      await btn("Collect this crown").click();
      await p.locator('.case-end a[href*="passport"]').waitFor();
      await p.waitForFunction(
        (s) => localStorage.getItem("ma-passport").includes(s),
        path.slice(6),
      );
    }
    await go("/playground", 320);
    assert.equal(await p.locator(".earned").count(), 6);
    const accessory = (name) => p.getByRole("checkbox", { name, exact: true });
    const reply = () => p.locator(".look-preview p").innerText();
    await btn("Surprise me").click();
    assert.equal(
      await btn("Blue hoodie").getAttribute("aria-pressed"),
      "false",
    );
    await btn("Reset look").click();
    assert.equal(await btn("Blue hoodie").getAttribute("aria-pressed"), "true");
    for (const name of [
      "Beanie",
      "Cap",
      "Headphones",
      "Scarf",
      "Bow tie",
      "Glasses",
      "Star pin",
      "Trainers",
    ]) {
      const before = await reply();
      await accessory(name).check();
      assert.notEqual(await reply(), before);
    }
    assert.ok(!(await accessory("Scarf").isChecked()));
    assert.ok(!(await accessory("Cap").isChecked()));
    assert.ok(!(await accessory("Crown").isChecked()));
    await btn("Gold hoodie").click();
    async function checkSticker(crowned) {
      // Face and fringe each use two outlines, as do the crown and any raised hands.
      const hands = await p.locator(".booth .arm").count();
      const save = p.waitForEvent("download");
      await btn("Save sticker").click();
      const svg = require("fs").readFileSync(await (await save).path(), "utf8");
      assert.ok(svg.includes("#ffc527"));
      assert.equal(svg.includes('class="floating-crown"'), crowned);
      const stickerFrames = await p.evaluate((source) => {
        const doc = new DOMParser().parseFromString(source, "image/svg+xml");
        return [...doc.querySelectorAll(".pen-a, .pen-b")].map(
          (el) => el.getAttribute("opacity") ?? "1",
        );
      }, svg);
      assert.equal(stickerFrames.length, 2 * (2 + hands + Number(crowned)));
      assert.ok(
        stickerFrames.every((alpha, i) => alpha === (i % 2 ? "0" : "1")),
      );
      return svg;
    }
    const svg = await checkSticker(false);
    for (const mark of ["headphones", "bow-tie", "star-pin", "trainer"])
      assert.ok(svg.includes('class="' + mark + '"'), mark);
    await go("/room", 375);
    await p.locator(".room-king .headphones").waitFor();
    assert.equal(await btn("Crown Pixel").count(), 0);
    await go("/playground", 320);
    await p.locator(".booth .headphones").waitFor();
    await p.locator(".xo .star-pin").first().waitFor();
    await accessory("Glasses").uncheck();
    await accessory("Crown").check();
    assert.equal(await p.locator(".booth .headphones").count(), 0);
    console.log(
      "Accessories, dressing dialogue, saved outfit, room, game and sticker OK",
    );
    await checkSticker(true);
    await p.getByLabel("Crown", { exact: true }).uncheck();
    assert.equal(await p.locator(".booth .floating-crown").count(), 0);
    await p.getByLabel("Crown", { exact: true }).check();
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
    const king = p.locator(".hero-king .king");
    const animations = () =>
      king.evaluate((el) =>
        el.getAnimations({ subtree: true }).map((a) => a.animationName),
      );
    assert.deepEqual(await animations(), []);
    assert.equal(await king.locator(".arm").count(), 1);
    await p.locator(".hero-king .king").click();
    await p.locator(".hero-king .bubble").waitFor();
    assert.equal(await king.locator(".arm").count(), 2);
    assert.match(await homepageLine(), /Little King/);
    const replies = new Set();
    for (let i = 0; i < 12; i++) {
      await btn("Say something else").click();
      const message = await homepageLine();
      if (i === 0) assert.match(message, /Michael/);
      replies.add(message);
    }
    assert.equal(replies.size, 12);
    for (let i = 0; i < 5; i++) await king.click();
    assert.ok(await king.evaluate((el) => el.classList.contains("peeking")));
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await btn("Do a little dance").click();
    const dancing = await animations();
    assert.ok(dancing.includes("groove") && dancing.includes("leap-shadow"));
    assert.ok(dancing.includes("redraw") && dancing.includes("high-five"));
    await p.emulateMedia({ reducedMotion: "reduce" });
    assert.deepEqual(await animations(), []);
    await btn("Try on glasses").click();
    await p.keyboard.press("Escape");
    await king.click();
    await p.getByRole("link", { name: "Play X and O" }).click();
    await p.waitForURL("**/playground#xo");
    const xo = p.locator("#xo");
    const square = (i) => xo.locator(".xo-cells button").nth(i);

    const waitForTurn = () =>
      xo.getByText("Your turn", { exact: true }).waitFor();
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await square(0).click();
    await xo.locator(".xo-drawing .puppet").waitFor();
    assert.equal(await square(1).getAttribute("aria-disabled"), "true");
    await btn("Restart round").click();
    await p.waitForTimeout(1250);
    assert.equal(await xo.locator(".xo-o,.xo-x").count(), 0);
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.setViewportSize({ width: 375, height: 830 });
    await square(0).focus();
    await p.keyboard.press("ArrowRight");
    assert.equal(
      await square(1).evaluate((el) => el === document.activeElement),
      true,
    );
    const play = async (i) => {
      await square(i).click();
      await waitForTurn();
    };
    await play(0);
    assert.equal(await square(4).getAttribute("aria-label"), "Centre, O");
    await play(8);
    const topRightIsO = (await square(2).getAttribute("aria-label")).endsWith(
      ", O",
    );
    await play(topRightIsO ? 6 : 2);
    const winAt = topRightIsO ? [3, 7] : [1, 5];
    for (const i of winAt) {
      if ((await square(i).getAttribute("aria-disabled")) === "false") {
        await square(i).click();
        break;
      }
    }
    await xo.getByText("You win!").waitFor();
    await p.getByText("★ Beat Little King").waitFor();
    await btn("Rematch").click();
    await play(0);
    await play(1);
    await square(5).click();
    await xo.getByText("Little King wins!").waitFor();
    await btn("Rematch").click();
    for (const i of [0, 1, 6, 5]) await play(i);
    await square(7).click();
    await xo.getByText("It’s a draw!").waitFor();
    assert.deepEqual(await xo.locator("strong").allTextContents(), [
      "1",
      "1",
      "1",
    ]);
    console.log(
      "X and O animation, cancellation, keyboard, win, loss, draw and rematches OK",
    );
    await go("/about", 375);
    await btn("In a chat").click();
    await p.getByText("How much can two ticks say?").waitFor();
    await go("/playground", 375);
    await btn("Clear").click();
    await p.locator(".pixel-grid button").first().click();
    const exportImage = p.waitForEvent("download");
    await btn("Save icon").click();
    assert.equal((await exportImage).suggestedFilename(), "my-pixel-icon.png");
    await btn("Undo").click();
    assert.equal(await btn("Save icon").isDisabled(), true);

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
