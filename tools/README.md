# 新增或更换样片（视频）的步骤

1. 原片放进 `media/anim`、`media/class-kit` 或 `media/edit-pack`：H.264，短边 540（最多 720），加 `-movflags +faststart`，码率尽量在 900 kbps 以内。封面用同名 `.jpg`。
2. 运行 `python3 tools/make_lite.py`（需要 ffmpeg）。它只处理有变化的视频，在 `media/lite` 生成预览版（10 秒、540p、无声）和省流量版（360p、有声），并更新 `learn/media-lite.js`。原片不会被改动。
3. 运行 `python3 tools/make_lite.py --check`，没有输出就是全部最新。
4. 把原片、`media/lite`、`learn/media-lite.js` 放在同一个 PR 里提交。

漏了第 2 步的后果：换掉的样片，卡片上还是旧预览；新增的样片会直接用原片，慢网速下会卡。

网页里不要手写 `<video src=… autoplay>`：卡片用 `cardV(视频, 封面)`，大窗口用 `bigV(视频, 封面)`（在 `learn/index.html`）。网址后面的 `?v=` 会随视频内容自动变，换片后访客不用手动刷新。
