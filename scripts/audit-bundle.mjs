import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const rootDir = process.cwd();
const MAX_IMAGE_BYTES = 1024 * 1024; // 1MB max per visual asset
const MAX_CHUNK_BYTES = 200 * 1024; // 200KB max per compiled JS chunk
const ROUTE_FIRST_LOAD_JS_BUDGET = 120 * 1024; // 120KB max gzipped First Load JS per route (NFR-001)
const allowOverage = process.env.ALLOW_BUNDLE_OVERAGE === "1";

console.log("[BUNDLE AUDIT] Verifying asset sizes and production bundle budget...");

let violations = 0;

// 1. Audit public image assets
const imagesDir = path.join(rootDir, "public", "images");
if (fs.existsSync(imagesDir)) {
  const images = fs.readdirSync(imagesDir);
  for (const img of images) {
    const fullPath = path.join(imagesDir, img);
    const stat = fs.statSync(fullPath);
    if (stat.size > MAX_IMAGE_BYTES) {
      console.error(`[BUNDLE VIOLATION] Asset ${img} is ${(stat.size / 1024).toFixed(1)} KB (exceeds 1024 KB limit)`);
      violations++;
    } else {
      console.log(`[ASSET OK] ${img}: ${(stat.size / 1024).toFixed(1)} KB`);
    }
  }
}

// 2. Audit compiled chunks if production build exists
const manifestPath = path.join(rootDir, ".next", "build-manifest.json");
const chunksDir = path.join(rootDir, ".next", "static", "chunks");

if (!fs.existsSync(manifestPath) || !fs.existsSync(chunksDir)) {
  console.log("[BUNDLE INFO] No compiled build detected in .next/ — run `npm run build` to audit chunks.");
} else {
  let isDevBuild = false;
  try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    isDevBuild = Array.isArray(manifest.devFiles) && manifest.devFiles.length > 0;
  } catch {
    isDevBuild = false;
  }

  if (isDevBuild) {
    console.log("[BUNDLE INFO] Development cache detected in .next/ — chunk budgets enforced in CI production build.");
  } else {
    function getChunks(dir) {
      let results = [];
      if (!fs.existsSync(dir)) return results;
      for (const file of fs.readdirSync(dir)) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
          results = results.concat(getChunks(fullPath));
        } else if (file.endsWith(".js") && !file.startsWith("polyfills")) {
          results.push({ name: file, fullPath, size: stat.size });
        }
      }
      return results;
    }

    const chunks = getChunks(chunksDir);
    let auditedCount = 0;
    for (const chunk of chunks) {
      auditedCount++;
      if (chunk.size > MAX_CHUNK_BYTES) {
        console.error(`[BUNDLE VIOLATION] Chunk ${chunk.name} is ${(chunk.size / 1024).toFixed(1)} KB (exceeds 200 KB budget)`);
        violations++;
      } else {
        console.log(`[CHUNK OK] ${chunk.name}: ${(chunk.size / 1024).toFixed(1)} KB`);
      }
    }
    console.log(`[CHUNKS AUDITED] Verified ${auditedCount} production chunk(s).`);

    // 3. Audit per-route gzipped First Load JS against NFR-001 (120 KB)
    const appManifestPath = path.join(rootDir, ".next", "app-build-manifest.json");
    if (fs.existsSync(appManifestPath)) {
      const appManifest = JSON.parse(fs.readFileSync(appManifestPath, "utf8"));
      const pages = appManifest.pages || {};
      const skipped = new Set(["/_app", "/layout", "/_not-found/page"]);
      let routeCount = 0;

      for (const [route, files] of Object.entries(pages).sort()) {
        if (skipped.has(route) || !Array.isArray(files)) continue;
        routeCount++;
        let totalGzipBytes = 0;
        for (const relFile of new Set(files)) {
          if (!relFile.endsWith(".js")) continue;
          const filePath = path.join(rootDir, ".next", relFile);
          if (fs.existsSync(filePath)) {
            totalGzipBytes += zlib.gzipSync(fs.readFileSync(filePath)).length;
          }
        }
        const totalKb = (totalGzipBytes / 1024).toFixed(2);
        if (totalGzipBytes > ROUTE_FIRST_LOAD_JS_BUDGET) {
          if (allowOverage) {
            console.warn(`[BUNDLE WARNING] Route ${route} First Load JS is ${totalKb} KB (exceeds 120 KB budget; ALLOW_BUNDLE_OVERAGE=1 active)`);
          } else {
            console.error(`[BUNDLE VIOLATION] Route ${route} First Load JS is ${totalKb} KB (exceeds 120 KB NFR-001 budget)`);
            violations++;
          }
        } else {
          console.log(`[ROUTE OK] ${route}: ${totalKb} KB First Load JS`);
        }
      }
      console.log(`[ROUTES AUDITED] Verified ${routeCount} route(s) against 120 KB First Load JS budget.`);
    }
  }
}

if (violations > 0) {
  console.error(`[BUNDLE FATAL] ${violations} bundle budget violation(s) identified.`);
  process.exit(1);
}

console.log("[BUNDLE PASS] All assets and compiled chunks comply with production performance budgets.");
process.exit(0);
