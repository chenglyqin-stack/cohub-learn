#!/usr/bin/env python3
"""给网站的样片生成轻量版，让慢网速也能顺畅播放。

  python3 tools/make_lite.py           新增或换掉样片后运行，只处理有变化的视频
  python3 tools/make_lite.py --check   只检查，有没更新的就报错（退出码 1）

每个 media/{anim,class-kit,edit-pack}/*.mp4 会得到：
  media/lite/<文件夹>/<名字>.pv.mp4   卡片预览：前 10 秒、540p、无声
  media/lite/<文件夹>/<名字>.lo.mp4   省流量完整版：360p、有声，网速跟不上时自动改用（只给码率高的原片做）
原片不会被改动。清单写进 learn/media-lite.js，网页靠它找轻量版；清单里没有的视频直接用原片。
"""
import hashlib, json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIRS = ["anim", "class-kit", "edit-pack"]
LITE = ROOT / "media" / "lite"
MANIFEST = ROOT / "learn" / "media-lite.js"
HEAD = "/* 由 tools/make_lite.py 自动生成，不要手改。v = 原片内容指纹，pv = 有预览版，lo = 有省流量版 */\nwindow.MEDIALITE = "
LO_FROM = 600   # 原片低于这个码率（kbps）就已经够轻，不另做省流量版
X264 = ["-c:v", "libx264", "-preset", "slow", "-pix_fmt", "yuv420p", "-threads", "2"]


def fingerprint(p):
    return hashlib.sha1(p.read_bytes()).hexdigest()[:8]


def kbps(p):
    d = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)],
                       check=True, capture_output=True, text=True).stdout
    return p.stat().st_size * 8 / 1000 / float(d)


def load():
    if not MANIFEST.exists():
        return {}
    return json.loads(MANIFEST.read_text("utf-8").split("window.MEDIALITE = ", 1)[1].rstrip().rstrip(";"))


def encode(src, dst, short, args):
    """短边缩到 short（不放大）。先写临时文件，成功才替换。"""
    vf = f"scale='if(lt(iw,ih),min({short},iw),-2)':'if(lt(iw,ih),-2,min({short},ih))':flags=lanczos"
    tmp = dst.with_suffix(".tmp.mp4")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-vf", vf, *X264, *args,
                    "-movflags", "+faststart", str(tmp)], check=True)
    os.replace(tmp, dst)


def build(key, v):
    src = ROOT / "media" / f"{key}.mp4"
    size, out = src.stat().st_size, {"v": v}
    (LITE / key).parent.mkdir(parents=True, exist_ok=True)
    jobs = [("pv", 540, ["-t", "10", "-an", "-crf", "26", "-maxrate", "650k", "-bufsize", "1300k", "-g", "60"]),
            ("lo", 360, ["-crf", "28", "-maxrate", "320k", "-bufsize", "960k", "-g", "60", "-c:a", "aac", "-b:a", "48k", "-ac", "1"])]
    for tag, short, args in jobs:
        dst = LITE / f"{key}.{tag}.mp4"
        if size > 300_000 and (tag == "pv" or kbps(src) >= LO_FROM):
            encode(src, dst, short, args)
            if dst.stat().st_size < size * 0.75:
                out[tag] = 1
                continue
        dst.unlink(missing_ok=True)   # 省不了多少就直接用原片
    print(f"{key}: " + ", ".join(f"{t} {(LITE / f'{key}.{t}.mp4').stat().st_size // 1024} KB" for t in ("pv", "lo") if t in out), flush=True)
    return key, out


def complete(key, e):
    return all((LITE / f"{key}.{t}.mp4").exists() for t in ("pv", "lo") if t in e)


def main():
    old = load()
    now = {f"{d}/{p.stem}": fingerprint(p) for d in DIRS for p in sorted((ROOT / "media" / d).glob("*.mp4"))}
    todo = {k: v for k, v in now.items() if old.get(k, {}).get("v") != v or not complete(k, old[k])}
    gone = [k for k in old if k not in now]
    if "--check" in sys.argv:
        for k in [*todo, *gone]:
            print("需要更新:", k)
        sys.exit(1 if todo or gone else 0)
    for k in gone:
        for t in ("pv", "lo"):
            (LITE / f"{k}.{t}.mp4").unlink(missing_ok=True)
    new = {k: old[k] for k in now if k in old and k not in todo}
    with ThreadPoolExecutor(max(1, (os.cpu_count() or 2) // 2)) as ex:
        new.update(ex.map(lambda kv: build(*kv), todo.items()))
    MANIFEST.write_text(HEAD + json.dumps({k: new[k] for k in sorted(new)}, separators=(",", ":")).replace("},", "},\n") + ";\n", "utf-8")
    print(f"更新 {len(todo)} 个，删除 {len(gone)} 个，共 {len(new)} 个")
    mb = sum(p.stat().st_size for p in ROOT.rglob("*") if p.is_file() and ".git" not in p.relative_to(ROOT).parts) / 1e6
    print(f"网站总大小 {mb:.0f} MB（GitHub Pages 上限 1000 MB）" + ("，快满了，请先清理旧文件" if mb > 850 else ""))


main()
