import { describe, it, expect, beforeAll, afterAll } from "vitest";
import fs from "fs";
import path from "path";
import os from "os";
import convertToHLS from "../utils/convertToHLS.js";

describe("🎬 Phase 7: FFmpeg Video Processing Tests", () => {
  let tmpDir;

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "hls-test-"));
  });

  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("should reject with error when input file does not exist", async () => {
    await expect(
      convertToHLS(
        path.join(tmpDir, "nonexistent.mp4"),
        path.join(tmpDir, "out1")
      )
    ).rejects.toThrow();
  });

  it("should reject with error on corrupted/invalid video file", async () => {
    const corruptFile = path.join(tmpDir, "corrupt.mp4");
    fs.writeFileSync(corruptFile, "this is not a video file at all");
    fs.mkdirSync(path.join(tmpDir, "out2"), { recursive: true });

    await expect(
      convertToHLS(corruptFile, path.join(tmpDir, "out2"))
    ).rejects.toThrow();
  });
});
