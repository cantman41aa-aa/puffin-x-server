
const express = require("express");
const path = require("path");
const { chromium } = require("playwright");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(__dirname));

let browser;

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/browser", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/health", (req, res) => {
  res.json({
    name: "Puffin X",
    status: browser ? "online" : "starting"
  });
});

app.get("/start", async (req, res) => {
  try {
    if (!browser) {
      browser = await chromium.launch({
        headless: true,
        args: ["--no-sandbox"]
      });
    }

    const page = await browser.newPage();
    await page.goto("https://www.wikipedia.org", {
      waitUntil: "domcontentloaded",
      timeout: 30000
    });

    const title = await page.title();
    await page.close();

    res.json({
      status: "success",
      message: "Chromium is working",
      page: title
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Puffin X running on port ${PORT}`);
});
