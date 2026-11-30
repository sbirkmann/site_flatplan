#!/usr/bin/env python3
"""Generiert Bilder mit der lokalen Codex-CLI (VS-Code-Plugin).

Eingabe: JSON-Datei mit [{"out": "pfad/zur/datei.webp", "prompt": "..."}]
Bereits vorhandene Ziele werden übersprungen. Läuft mit N parallelen Jobs.
Aufruf: scripts/gen-images.py jobs.json [parallel=4]
"""
import glob, json, os, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor

CODEX = (glob.glob(os.path.expanduser("~/.vscode/extensions/openai.chatgpt-*/bin/linux-x86_64/codex")) or [None])[-1]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STYLE = ("Photorealistic editorial photograph, natural daylight, calm muted palette with subtle petrol-teal accents, "
         "German residential new-build context, high detail, 3:2 landscape. Absolutely no text, letters, numbers, logos, "
         "watermarks or readable screen UI.")

def run(job):
    out = os.path.join(ROOT, job["out"])
    if os.path.exists(out):
        return f"skip {job['out']}"
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with tempfile.TemporaryDirectory(dir=os.path.join(ROOT, ".gen-tmp") if os.path.isdir(os.path.join(ROOT, ".gen-tmp")) else None) as tmp:
        png = os.path.join(tmp, "img.png")
        prompt = (f"Use your image generation tool to create one image and save it as PNG at exactly this path: {png} "
                  f"(landscape 3:2, about 1536x1024). Motif: {job['prompt']} {STYLE} Create only that single file, nothing else.")
        r = subprocess.run([CODEX, "exec", "--skip-git-repo-check", "--sandbox", "workspace-write", "-C", tmp, prompt],
                           capture_output=True, text=True, timeout=900)
        if not os.path.exists(png):
            return f"FAIL {job['out']}: {r.stdout[-300:]}"
        subprocess.run(["magick", png, "-resize", "1600x", "-quality", "80", out], check=True)
    return f"ok {job['out']}"

if __name__ == "__main__":
    jobs = json.load(open(sys.argv[1]))
    par = int(sys.argv[2]) if len(sys.argv) > 2 else 4
    os.makedirs(os.path.join(ROOT, ".gen-tmp"), exist_ok=True)
    with ThreadPoolExecutor(par) as ex:
        for res in ex.map(run, jobs):
            print(res, flush=True)
