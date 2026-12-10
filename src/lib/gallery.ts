import "server-only";
import fs from "node:fs";
import path from "node:path";

export type GalleryItem = { type: "image" | "video"; src: string; name: string };

const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"]);
const VIDEO_EXT = new Set([".mp4", ".webm", ".mov", ".m4v"]);

/**
 * Reads files from public/gallery at build time.
 * To add photos/videos: put files into public/gallery and rebuild the site.
 * Files are shown sorted by name (e.g. 01.jpg, 02.jpg, 03.mp4 …).
 */
export function getGalleryItems(): GalleryItem[] {
  const dir = path.join(process.cwd(), "public", "gallery");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => !f.startsWith("."))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .flatMap<GalleryItem>((f) => {
      const ext = path.extname(f).toLowerCase();
      const src = `/gallery/${encodeURIComponent(f)}`;
      if (IMAGE_EXT.has(ext)) return [{ type: "image", src, name: f }];
      if (VIDEO_EXT.has(ext)) return [{ type: "video", src, name: f }];
      return [];
    });
}
