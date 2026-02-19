import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const inputPath = process.argv[2];
const outputDir = path.join(rootDir, "public", "images", "product");
const outputPath = path.join(outputDir, "dashboard-main@2x.webp");

await mkdir(outputDir, { recursive: true });

await sharp(inputPath)
    .resize({ width: 2560, height: 1440, fit: "cover" })
    .webp({ quality: 88 })
    .toFile(outputPath);

console.log(`Saved: ${outputPath}`);
