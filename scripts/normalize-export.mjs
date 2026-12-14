import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("out");

function walkAndFix(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;

    if (entry.name.startsWith("__next.")) {
      // On Windows, Next.js static export creates nested directories inside __next.*
      // instead of dot-separated filenames expected by the client router.
      const collectFiles = (subDir, relParts = []) => {
        for (const sub of fs.readdirSync(subDir, { withFileTypes: true })) {
          const subPath = path.join(subDir, sub.name);
          if (sub.isDirectory()) {
            collectFiles(subPath, [...relParts, sub.name]);
          } else {
            const targetName = [entry.name, ...relParts, sub.name].join(".");
            const targetPath = path.join(dir, targetName);
            if (!fs.existsSync(targetPath)) {
              fs.copyFileSync(subPath, targetPath);
            }
          }
        }
      };
      collectFiles(fullPath);
    } else {
      walkAndFix(fullPath);
    }
  }
}

walkAndFix(outDir);
