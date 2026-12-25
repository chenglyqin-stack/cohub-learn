# 新增或更换样片（视频）的步骤

1. 原片放进 `media/anim`、`media/class-kit` 或 `media/edit-pack`：H.264，短边 540（最多 720），加 `-movflags +faststart`，码率尽量在 900 kbps 以内。
2. 封面用同名 `.jpg`，尺寸跟原片一样。卡片只显示封面，所以要选最能代表这个风格的一格：标题和主要画面都出来了，不要转场中、空白或遮住脸的画面。
3. 运行 `python3 tools/make_lite.py`（需要 ffmpeg）。它只处理有变化的视频，给码率高的原片在 `media/lite` 做 360p 省流量版，并更新 `learn/media-lite.js`。原片不会被改动。
4. 运行 `python3 tools/make_lite.py --check`，没有输出就是全部最新。
5. 把原片、封面、`media/lite`、`learn/media-lite.js` 放在同一个 PR 里提交。

漏了第 3 步的后果：网速慢的人看到的还是旧视频，或者新视频会卡。

网页里不要手写 `<video src=… autoplay>`：卡片用 `cardV(视频, 封面)`，大窗口用 `bigV(视频, 封面)`（在 `learn/index.html`）。网址后面的 `?v=` 会随视频内容自动变，换片后访客不用手动刷新。

## 声音规则（改网页或换样片后都要检查）

- 默认全部停止：卡片只显示封面和播放按钮，不自动播放，也不载入视频（无声预览也不行）。点视频或「មើលវីដេអូ」才播放。
- 用任何方式关闭（✕、点外面、Esc、返回、换页）后，声音要立刻停，过几秒也不能再响。
- 同一时间只能有一个视频在响。
- 上线前，电脑和手机尺寸都要试过：先在网站根目录开本地服务器，再运行 `node tools/check_sound.cjs http://127.0.0.1:8080/learn/`，最后一行要是 `failed 0`。

## 高棉文 / 英文切换
- 网站以高棉文为准，英文在 `learn/lang-en.js`（Token 页在 `learn/command-skill/token/lang-en.js`），按「高棉文: 英文」一一对应。没有英文的句子会继续显示高棉文。
- 新加或修改高棉文之后，运行 `node tools/check_lang.cjs http://127.0.0.1:8080/learn/`，它会列出还没有英文的句子，并确认学生复制的 Prompt 没有因为切换语言而改变。最后一行要是 `failed 0`。
