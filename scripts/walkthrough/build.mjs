// Cuts captured stills into the walkthrough video, timed to the voiceover.
// Usage: node scripts/walkthrough/build.mjs <stills dir> <voiceover> <out.mp4> <WxH>
// Stills can be any size with the output's width-to-height ratio (or taller, for pans).
import { execFileSync } from "node:child_process";
const [dir, audio, outFile, size = "1920x1080"] = process.argv.slice(2);
const [OW, OH] = size.split("x").map(Number);
const T = 0.4, FPS = 30;
// [still, start, end, motion, pan distance in still pixels]
const S = [
  ["title", 0, 3.0, "zoom"],
  ["hero", 3.0, 6.8, "zoom"],
  ["about", 6.8, 14.2, "pan", OH < OW ? 1500 : undefined],
  ["ff_hero", 14.2, 17.6, "zoom"],
  ["ff_est_a", 17.6, 19.0, "still"],
  ["ff_est_b", 19.0, 20.5, "still"],
  ["hub_t_a", 20.5, 22.2, "still"],
  ["hub_t_b", 22.2, 24.4, "still"],
  ["work", 24.4, 29.6, "pan"],
  ["survey", 29.6, 30.8, "zoom"],
  ["hub_a", 30.8, 33.5, "zoom"],
  ["contact", 33.5, 38.3, "zoom"],
  ["end", 38.3, 40.72, "zoom"],
];
const run = (args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });
S.forEach(([img, a, b, m, dist], i) => {
  const L = (b - a + (i < S.length - 1 ? T : 0)).toFixed(3), N = Math.round(L * FPS);
  // Smoothstep ease from 0.4s in to 0.6s before the end.
  const ease = `(st(0,clip((t-0.4)/(${L}-1.0),0,1))*0+ld(0)*ld(0)*(3-2*ld(0)))`;
  const vf = m === "pan"
    ? `crop=iw:iw*${OH}/${OW}:0:'${dist ?? "(ih-oh)"}*${ease}',scale=${OW}:${OH}:flags=lanczos`
    : m === "zoom"
      ? `scale=${OW * 2}:-2:flags=lanczos,zoompan=z='1+0.035*on/${N}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=${N}:s=${OW}x${OH}:fps=${FPS}`
      : `scale=${OW}:${OH}:flags=lanczos`;
  const input = m === "zoom" ? ["-i", `${dir}/${img}.png`] : ["-loop", "1", "-framerate", `${FPS}`, "-t", L, "-i", `${dir}/${img}.png`];
  run([...input, "-vf", `${vf},format=yuv420p`, "-r", `${FPS}`, "-frames:v", `${N}`, "-c:v", "libx264", "-crf", "10", "-preset", "fast", `${dir}/c${i}.mp4`]);
});
let f = "", prev = "[0:v]", acc = 0;
for (let i = 1; i < S.length; i++) {
  acc += S[i - 1][2] - S[i - 1][1];
  const o = i === S.length - 1 ? "[v]" : `[x${i}]`;
  f += `${prev}[${i}:v]xfade=transition=fade:duration=${T}:offset=${acc.toFixed(3)}${o};`;
  prev = o;
}
run([...S.flatMap((_, i) => ["-i", `${dir}/c${i}.mp4`]), "-i", audio, "-filter_complex", f.slice(0, -1),
  "-map", "[v]", "-map", `${S.length}:a`, "-c:v", "libx264", "-crf", "27", "-preset", "slow", "-tune", "stillimage",
  "-pix_fmt", "yuv420p", "-r", `${FPS}`, "-c:a", "aac", "-b:a", "128k", "-shortest", "-movflags", "+faststart", outFile]);
