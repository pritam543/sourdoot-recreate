
import ffmpeg from "ffmpeg-static";
import ffprobe from "ffprobe-static";
import { execFileSync } from "node:child_process";
import {
    mkdirSync,
    readdirSync,
    rmSync
} from "node:fs";

const SRC = "public/videos";
const OUT = "public/frames";

const FRAMES = 48;
const WIDTH = 960;
const TOTAL_VIDEOS = 8;

const files = readdirSync(SRC)
  .filter(file => /^sollerpump(?:\d+)?(?:\.png)?\.mp4$/i.test(file))
  .sort((a, b) => {
    const getNumber = name =>
      Number(name.match(/^sollerpump(\d*)/i)?.[1] || 0);

    return getNumber(a) - getNumber(b);
  });

if (files.length !== TOTAL_VIDEOS) {
  throw new Error(
    `Expected ${TOTAL_VIDEOS} videos, found ${files.length}:\n${files.join("\n")}`
  );
}

if (!ffmpeg || !ffprobe?.path) {
  throw new Error("FFmpeg or FFprobe not installed");
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

for (let i = 0; i < files.length; i++) {
  const file = `${SRC}/${files[i]}`;

  const duration = Number(
    execFileSync(ffprobe.path, [
      "-v", "error",
      "-show_entries", "format=duration",
      "-of", "csv=p=0",
      file
    ]).toString().trim()
  );

  if (!Number.isFinite(duration) || duration <= 0) {
    throw new Error(`Invalid video: ${file}`);
  }

  console.log(`Processing video ${i + 1}/${TOTAL_VIDEOS}: ${files[i]}`);

  for (let frame = 0; frame < FRAMES; frame++) {
    const timestamp = (frame / (FRAMES - 1)) * duration;
    const output = `${OUT}/v${i}_${String(frame + 1).padStart(3, "0")}.webp`;

    execFileSync(ffmpeg, [
      "-y",
      "-loglevel", "error",
      "-ss", timestamp.toFixed(3),
      "-i", file,
      "-frames:v", "1",
      "-vf", `scale=${WIDTH}:-2:force_original_aspect_ratio=decrease`,
      "-c:v", "libwebp",
      "-quality", "65",
      output
    ]);
  }

  console.log(`Completed: ${files[i]}`);
}

console.log(`SUCCESS: All ${TOTAL_VIDEOS * FRAMES} frames generated!`);