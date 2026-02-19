import { mkdir, readFile, unlink } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import process from "node:process";
import { chromium } from "playwright";
import sharp from "sharp";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

function parseEnvFile(content) {
  const result = {};
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    const value = line.slice(eqIndex + 1).trim().replace(/^['\"]|['\"]$/g, "");
    if (key) result[key] = value;
  }
  return result;
}

async function loadLocalEnv() {
  const envPath = path.join(rootDir, ".env.local");
  try {
    const content = await readFile(envPath, "utf8");
    const parsed = parseEnvFile(content);
    for (const [key, value] of Object.entries(parsed)) {
      if (!process.env[key]) process.env[key] = value;
    }
  } catch {}
}

function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

async function tryFill(page, selectors, value) {
  for (const selector of selectors) {
    const element = page.locator(selector).first();
    if ((await element.count()) > 0 && (await element.isVisible().catch(() => false))) {
      await element.fill(value);
      return true;
    }
  }
  return false;
}

async function clickFirst(page, selectors) {
  for (const selector of selectors) {
    const element = page.locator(selector).first();
    if ((await element.count()) > 0 && (await element.isVisible().catch(() => false))) {
      await element.click();
      return true;
    }
  }
  return false;
}

async function maskSensitiveData(page) {
  await page.addStyleTag({
    content: `
      [data-sensitive],
      [data-private],
      [data-pii],
      [data-testid*="email" i],
      [data-testid*="phone" i],
      [data-testid*="cpf" i],
      [data-testid*="cnpj" i],
      [class*="email" i],
      [class*="phone" i],
      [class*="cpf" i],
      [class*="cnpj" i],
      a[href^="mailto:"],
      input[type="email"],
      input[type="tel"],
      input[name*="email" i],
      input[name*="phone" i],
      input[name*="cpf" i],
      input[name*="cnpj" i] {
        filter: blur(8px) saturate(0.6);
      }
    `,
  });

  await page.evaluate(() => {
    const textPatterns = [
      /@/,
      /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/,
      /\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/,
      /\b\+?\d{2,3}\s?\(?\d{2}\)?\s?\d{4,5}-?\d{4}\b/,
    ];

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    for (const node of nodes) {
      const value = node.textContent?.trim();
      if (!value) continue;
      if (!textPatterns.some((pattern) => pattern.test(value))) continue;
      const parent = node.parentElement;
      if (!parent) continue;
      parent.style.filter = "blur(8px) saturate(0.6)";
    }
  });
}

async function run() {
  await loadLocalEnv();

  const baseUrl = process.env.CAPTURE_BASE_URL || "https://staging.integra-erp.app.br";
  const user = requireEnv("CAPTURE_USER");
  const password = requireEnv("CAPTURE_PASSWORD");
  const timeoutMs = Number(process.env.CAPTURE_TIMEOUT_MS || "45000");

  const outputDir = path.join(rootDir, "public", "images", "product");
  const outputPath = path.join(outputDir, "dashboard-main@2x.webp");
  const tempPngPath = path.join(outputDir, "dashboard-main@2x.tmp.png");

  await mkdir(outputDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 2560, height: 1440 },
    deviceScaleFactor: 1,
  });

  const page = await context.newPage();
  page.setDefaultTimeout(timeoutMs);

  try {
    await page.goto(baseUrl, { waitUntil: "domcontentloaded" });

    const loginDetected = await page
      .locator('input[placeholder*="usuário" i], input[placeholder*="email" i], input[name*="user" i], input[name*="email" i]')
      .first()
      .isVisible()
      .catch(() => false);

    if (loginDetected) {
      const filledUser = await tryFill(page, [
        'input[placeholder*="usuário" i]',
        'input[placeholder*="email" i]',
        'input[name*="user" i]',
        'input[name*="email" i]',
        'input[type="text"]',
      ], user);

      const filledPass = await tryFill(page, [
        'input[type="password"]',
        'input[placeholder*="senha" i]',
        'input[name*="pass" i]',
      ], password);

      if (!filledUser || !filledPass) {
        throw new Error("Could not fill login form fields.");
      }

      const clicked = await clickFirst(page, [
        'button:has-text("Entrar")',
        'button[type="submit"]',
        'input[type="submit"]',
      ]);

      if (!clicked) {
        throw new Error("Could not find login submit action.");
      }
    }

    await page.waitForURL((url) => !url.pathname.includes("/auth"), { timeout: timeoutMs }).catch(() => {});
    await page.waitForLoadState("networkidle", { timeout: timeoutMs }).catch(() => {});

    const isDashboardLoaded = await page
      .locator('h1:has-text("Boa tarde"), h1:has-text("Bom dia"), h1:has-text("Boa noite"), text=Home')
      .first()
      .isVisible()
      .catch(() => false);

    if (!isDashboardLoaded) {
      throw new Error("Dashboard screen was not detected after login.");
    }

    await page.waitForTimeout(1200);
    await maskSensitiveData(page);

    await page.screenshot({
      path: tempPngPath,
      type: "png",
      fullPage: false,
      animations: "disabled",
    });

    await sharp(tempPngPath)
      .resize({ width: 2560, height: 1440, fit: "cover" })
      .webp({ quality: 88 })
      .toFile(outputPath);

    await unlink(tempPngPath).catch(() => {});
    console.log(`Screenshot generated: ${outputPath}`);
  } finally {
    await context.close();
    await browser.close();
  }
}

run().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
