/**
 * صوت عربي بشري شبه طبيعي من غير مفتاح ولا فلوس: بيستخدم محرك القراءة بصوت
 * عالي بتاع Edge (نفس الأصوات العصبية ar-EG-SalmaNeural / ar-EG-ShakirNeural)
 * عبر نفس الـ WebSocket اللي المتصفح بيستخدمه في «القراءة بصوت عالي».
 *
 * الراوت بيكاش الملف الناتج لكل درس في Supabase Storage، فالدرس بيتحول لصوت مرة
 * واحدة بس. ولو المحرك رفض أو الشبكة قطعت، الراوت بيرجع خطأ والمتصفح بيرجع
 * للصوت المدمج في الجهاز — مش بنسيب الطالب من غير حل.
 */

import { createHash, randomUUID } from "node:crypto";

const TRUSTED_TOKEN = "6A5AA1D4EAFF4E9FB37E23D68491D6F4";
const VOICE = process.env.EDGE_TTS_VOICE || "ar-EG-SalmaNeural";
const OUTPUT_FORMAT = "audio-24khz-48kbitrate-mono-mp3";

export class TtsError extends Error {
  readonly code: string;
  constructor(code: string) {
    super(code);
    this.code = code;
    this.name = "TtsError";
  }
}

/** التوكن اللي Edge بيطلبه: بصمة وقت مقرّب لـ ٥ دقايق + توكن العميل المعروف. */
function gecToken(): string {
  // مفيش BigInt هنا: tsconfig على ES2017، فبنعمل الحساب على جزئين رقميين
  // (الثواني والكسور) من غير ما نفقد دقة الـ100 نانوثانية.
  const WIN_EPOCH = 11644473600;
  const secs = Math.floor(Date.now() / 1000) + WIN_EPOCH;
  const rounded = secs - (secs % 300);
  const ticks = `${rounded}0000000`;
  return createHash("sha256").update(`${ticks}${TRUSTED_TOKEN}`, "utf8").digest("hex").toUpperCase();
}

function escapeSsml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** النص اللي بيتقرا: نشيل علامات المعادلات والماركداون عشان النطق يطلع سليم. */
export function speechText(raw: string): string {
  return raw
    .replace(/\$+/g, " ")
    .replace(/[*_#`>|]/g, " ")
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 6000);
}

type WsLike = {
  send(data: string | Uint8Array): void;
  close(): void;
  addEventListener(type: string, cb: (ev: unknown) => void): void;
  binaryType?: string;
};

export async function synthesize(text: string): Promise<Buffer> {
  const clean = speechText(text);
  if (!clean) throw new TtsError("empty_text");

  const WS = (globalThis as unknown as { WebSocket?: new (url: string) => WsLike }).WebSocket;
  if (!WS) throw new TtsError("no_websocket");

  const url =
    "wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1" +
    `?TrustedClientToken=${TRUSTED_TOKEN}&Sec-MS-GEC=${gecToken()}&Sec-MS-GEC-Version=1-130.0.2849.68`;

  const audio = await new Promise<Buffer>((resolve, reject) => {
    const chunks: Buffer[] = [];
    let settled = false;
    const done = (err?: Error) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try {
        ws.close();
      } catch {
        // القفل بعد الرد مش مشكلة
      }
      if (err) reject(err);
      else resolve(Buffer.concat(chunks));
    };
    const timer = setTimeout(() => done(new TtsError("timeout")), 45000);

    let ws: WsLike;
    try {
      ws = new WS(url);
    } catch {
      settled = true;
      clearTimeout(timer);
      reject(new TtsError("connect"));
      return;
    }
    ws.binaryType = "arraybuffer";

    ws.addEventListener("open", () => {
      const stamp = new Date().toISOString();
      ws.send(
        `X-Timestamp:${stamp}\r\nContent-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n` +
          JSON.stringify({
            context: {
              synthesis: {
                audio: {
                  metadataoptions: { sentenceBoundaryEnabled: "false", wordBoundaryEnabled: "false" },
                  outputFormat: OUTPUT_FORMAT,
                },
              },
            },
          })
      );
      const ssml =
        `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='ar-EG'>` +
        `<voice name='${VOICE}'><prosody rate='0%' pitch='0Hz'>${escapeSsml(clean)}</prosody></voice></speak>`;
      ws.send(
        `X-RequestId:${randomUUID().replace(/-/g, "")}\r\nContent-Type:application/ssml+xml\r\n` +
          `X-Timestamp:${stamp}Z\r\nPath:ssml\r\n\r\n${ssml}`
      );
    });

    ws.addEventListener("message", (ev: unknown) => {
      const e = ev as { data?: unknown };
      if (typeof e.data === "string") {
        if (e.data.includes("Path:turn.end")) done();
        return;
      }
      if (e.data instanceof ArrayBuffer) {
        const buf = Buffer.from(e.data);
        // كل رسالة صوت بتبدأ بـ 2 بايت طول الهيدر، وبعدها الهيدر، وبعدها الصوت
        if (buf.length > 2) {
          const headerLen = buf.readUInt16BE(0);
          const start = 2 + headerLen;
          if (start < buf.length) chunks.push(buf.subarray(start));
        }
      }
    });

    ws.addEventListener("error", () => done(new TtsError("socket")));
    ws.addEventListener("close", () => {
      if (!settled) done(chunks.length ? undefined : new TtsError("closed"));
    });
  });

  if (!audio.length) throw new TtsError("empty_audio");
  return audio;
}

export const TTS_VOICE = VOICE;
