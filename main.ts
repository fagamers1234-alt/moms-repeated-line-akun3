// Your Mom's Most Repeated Line — entry for
// make.fun competition u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7
//
// Writes ONE line (<= 200 characters): the sentence my mom repeats most
// often, word for word the way she says it, to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v3: added her exact every-phone-call closer — "ibu tunggu di rumah" —
// so the line now carries both recurring moments at once: the dinner
// table (warm rice, your favourite fried chicken) and the end of every
// call, in her own rhythm. This is the final line.
const LINE =
  "Sudah makan belum? Nasinya masih hangat, lauknya ayam goreng kesukaanmu — makan dulu ya, jangan telat pulang, ibu tunggu di rumah.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. Refuse to write an entry that
// would fail it instead of submitting a dead line.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-200`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}
if (LINE.trim().split(/\s+/).length < 5) {
  throw new Error("entry must be a full line, not a fragment");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
