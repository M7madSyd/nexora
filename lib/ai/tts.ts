/**
 * صوت عربي من غير مفتاح: Google Translate TTS (client=tw-ob) بيرجّع mp3 لكل
 * مقطع نصي قصير (حد أقصى حوالي ٢٠٠ حرف). بنقسّم الشرح لمقاطع، بنجيب كل مقطع،
 * وبنلزقهم ورا بعض في ملف mp3 واحد — إطارات mp3 مستقلة فالتلزيق سليم.
 *
 * الراوت بيكاش الملف الناتج لكل درس في Supabase Storage، فالدرس بيتحول لصوت مرة
 * واحدة بس. ولو الخدمة رفضت، الراوت بيرجع خطأ والمتصفح بيرجع لصوت الجهاز.
 */

export class TtsError extends Error {
  readonly code: string;
  constructor(code: string) {
    super(code);
    this.code = code;
    this.name = "TtsError";
  }
}

const MAX_CHUNK = 180;
const MAX_CHUNKS = 60;
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

export const TTS_VOICE = "ar (Google Translate TTS)";

/** النص اللي بيتقرا: نشيل رموز المعادلات والماركداون، والأرقام العربية تتحول لاتينية. */
export function speechText(raw: string): string {
  return raw
    .replace(/\$+/g, " ")
    .replace(/[*_#`>|]/g, " ")
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_CHUNK * MAX_CHUNKS);
}

/** تقسيم على حدود الجُمل، وكل مقطع أقل من حد الخدمة. */
export function chunkText(text: string): string[] {
  const parts = text
    .split(/(?<=[.!؟،:؛])\s+|\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  const out: string[] = [];
  let cur = "";
  for (const part of parts) {
    const piece = part.length > MAX_CHUNK ? part.slice(0, MAX_CHUNK) : part;
    if (!cur) {
      cur = piece;
    } else if (cur.length + 1 + piece.length <= MAX_CHUNK) {
      cur = `${cur} ${piece}`;
    } else {
      out.push(cur);
      cur = piece;
    }
  }
  if (cur) out.push(cur);
  return out.slice(0, MAX_CHUNKS);
}

async function fetchChunk(chunk: string): Promise<Buffer> {
  const url =
    "https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ar&q=" +
    encodeURIComponent(chunk);
  let res: Response;
  try {
    res = await fetch(url, { headers: { "user-agent": UA, accept: "audio/mpeg" }, cache: "no-store" });
  } catch {
    throw new TtsError("network");
  }
  if (!res.ok) throw new TtsError(`upstream_${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 500) throw new TtsError("empty_audio");
  return buf;
}

export async function synthesize(text: string): Promise<Buffer> {
  const clean = speechText(text);
  if (!clean) throw new TtsError("empty_text");
  const chunks = chunkText(clean);
  if (!chunks.length) throw new TtsError("empty_text");

  const files: Buffer[] = [];
  for (const chunk of chunks) {
    files.push(await fetchChunk(chunk));
    // فاصل صغير بين الطلبات عشان الخدمة ما تعتبرهاش ضغط
    await new Promise((r) => setTimeout(r, 120));
  }
  const mp3 = Buffer.concat(files);
  if (mp3.length < 1000) throw new TtsError("empty_audio");
  return mp3;
}
