#!/usr/bin/env python3
"""Generate TTS narration mp3s for story chapters from lib/content/stories.ts."""
import io, json, os, re, subprocess, sys, time

ROOT = os.path.expanduser("~/projects/nexora")
SRC = os.path.join(ROOT, "lib/content/stories.ts")
OUT = os.path.join(ROOT, "public/audio/stories")
EDGE = "/home/sandbox/.local/bin/edge-tts"

VOICES = {
    "al-ayyam": {"ar": "ar-EG-ShakirNeural"},
    "monte-cristo": {"ar": "ar-EG-ShakirNeural", "en": "en-US-GuyNeural"},
}

def parse_stories():
    txt = io.open(SRC, encoding="utf-8").read()
    stories = []
    starts = [(m.start(), m.group(1)) for m in re.finditer(r'\n  \{\n    id: "(al-ayyam|monte-cristo)",', txt)]
    for i, (pos, sid) in enumerate(starts):
        end = starts[i + 1][0] if i + 1 < len(starts) else txt.index("\n];", pos)
        body = txt[pos:end]
        chapters = []
        for cm in re.finditer(r'\{\s*\n\s*id: "([^"]+)",\s*\n\s*title: "(.*?)",(.*?)\n      \},', body, re.S):
            cid, title, cbody = cm.group(1), cm.group(2), cm.group(3)
            def arr(name):
                m = re.search(name + r': \[(.*?)\]', cbody, re.S)
                if not m: return None
                return json.loads("[" + m.group(1).rstrip().rstrip(",") + "]")
            chapters.append({"id": cid, "title": title, "ar": arr("ar"), "en": arr("en")})
        stories.append({"id": sid, "chapters": chapters})
    return stories

def gen(voice, text, path):
    if os.path.exists(path) and os.path.getsize(path) > 1000:
        return True
    tmp = path + ".tmp"
    for attempt in range(4):
        if os.path.exists(tmp): os.remove(tmp)
        r = subprocess.run([EDGE, "--voice", voice, "--rate=-5%", "--text", text,
                            "--write-media", tmp], capture_output=True, text=True)
        if os.path.exists(tmp) and os.path.getsize(tmp) > 1000:
            os.replace(tmp, path)
            return True
        time.sleep(2 + attempt * 2)
    print("FAILED:", path, r.stderr[-200:], file=sys.stderr)
    return False

def main():
    only = sys.argv[1] if len(sys.argv) > 1 else None
    lang = sys.argv[2] if len(sys.argv) > 2 else None
    ok, fail = 0, 0
    for s in parse_stories():
        if only and s["id"] != only: continue
        outdir = os.path.join(OUT, s["id"])
        os.makedirs(outdir, exist_ok=True)
        for ch in s["chapters"]:
            for lg, paras in (("ar", ch["ar"]), ("en", ch["en"])):
                if not paras: continue
                if lang and lg != lang: continue
                voice = VOICES[s["id"]][lg]
                text = ch["title"] + ".\n\n" + "\n\n".join(paras)
                path = os.path.join(outdir, f"{ch['id']}-{lg}.mp3")
                if gen(voice, text, path):
                    ok += 1
                    print("OK", path, os.path.getsize(path))
                else:
                    fail += 1
    print(f"done ok={ok} fail={fail}")

if __name__ == "__main__":
    main()
