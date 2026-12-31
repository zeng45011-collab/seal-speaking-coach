# 🦭 海豹口语陪练 (SealSpeak PWA)

专为目标**海外求职英文面试**与**出国日常生活交流**打造的移动端优先英语文字口语陪练 PWA 应用。  
采用**「英文打字模拟真实口语对话 + AI 浏览器语音朗读 + 每答精准纠错卡 + 结束深度复盘报告」**全闭环训练模式，无需开口录音，手机随时打开即练。

---

## 🌐 在线直接使用（手机 / 电脑免安装秒开）

- **在线应用地址（HTTPS）**：**<https://zeng45011-collab.github.io/seal-speaking-coach/>**
- **GitHub 仓库地址**：<https://github.com/zeng45011-collab/seal-speaking-coach>

> 打开在线地址即可立即使用**内置演示模式**体验全部 18 个场景的多轮对话、语法纠错与结束复盘；在底部「⚙️ 设置」页填入你自己的 **DeepSeek**（国内直连默认推荐）或通义千问 / Gemini / OpenAI API Key，即可解锁无限自由 AI 角色追问！

---

## 📱 手机怎么打开与添加到主屏幕（像原生 App 一样使用）

1. 用手机浏览器直接打开在线地址：**`https://zeng45011-collab.github.io/seal-speaking-coach/`**
2. **添加到手机主屏幕（全屏无地址栏 + 支持离线打开已缓存页面）**：
   - **🍎 iPhone / iPad（Safari 浏览器）**：打开网址 → 点击屏幕底部中间的 **「分享」图标**（方框向上箭头）→ 上滑菜单点击 **「添加到主屏幕」** → 点击右上角「添加」。
   - **🤖 Android 手机（Chrome / Edge 浏览器）**：打开网址 → 点击右上角 **「⋮」菜单**（或点击页面右上角 `📲 安装` 按钮）→ 选择 **「安装应用」** 或 **「添加到主屏幕」**。

---

## 🔑 如何配置 AI 引擎（默认预置 DeepSeek，国内直连）

应用采用**「用户自带 API Key」**设计，Key **仅保存在你当前手机/电脑浏览器本地 (`localStorage`)**，直连大模型官方接口，绝不上传第三方服务器。

在应用底部进入 **「⚙️ 设置」** 页，已内置 5 种一键预置（**只需粘贴 API Key，接口地址与默认模型均已自动带出**）：

| 预置选项 | 国内直连 | 默认接口地址 (Base URL) | 默认模型 | 获取 API Key 入口 |
| :--- | :---: | :--- | :--- | :--- |
| **DeepSeek（推荐默认）** | ✅ 直连 | `https://api.deepseek.com/v1` | `deepseek-chat` | [platform.deepseek.com](https://platform.deepseek.com/) |
| **通义千问（阿里云百炼）** | ✅ 直连 | `https://dashscope.aliyuncs.com/compatible-mode/v1` | `qwen-plus` | [bailian.console.aliyun.com](https://bailian.console.aliyun.com/) |
| **Google Gemini** | 需代理 | `https://generativelanguage.googleapis.com/v1beta` | `gemini-2.5-flash` | [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey) |
| **OpenAI 官方** | 需代理 | `https://api.openai.com/v1` | `gpt-4o-mini` | [platform.openai.com](https://platform.openai.com/) |
| **自定义 OpenAI 兼容** | 视平台 | 支持硅基流动 / Moonshot / OpenRouter 等一键快填 | 可自由编辑 | 对应兼容平台控制台 |

填写 Key 后点击 **「⚡ 测试连接」**，系统会实时验证连通性，若失败会以清晰的中文提示具体原因（Key 无效 / 账户余额不足 / 模型不存在 / 网络连接问题）。

---

## ✨ 核心功能一览

- **两大类 18 个实战场景 + 自定义场景**：
  - **💼 英文面试（8 个）**：自我介绍、为什么想出国工作、介绍专业与项目经历、优缺点剖析、职业规划、薪资期望、反问面试官、签证/入职相关问答。
  - **✈️ 出国生活（10 个）**：机场海关、租房看房、银行开户、超市购物、餐厅点餐、看医生、和同事 Small Talk、和房东/邻居沟通、打电话预约、求助问路。
- **每答即时纠错卡（可折叠）**：亮点肯定表扬 + 语法/时态/介词/单复数/冠词/中式英语逐条纠错 + 更地道的母语改写与中文解析 + 流利/准确/词汇三维小分。
- **结束练习深度复盘**：综合圆环得分与四维能力条、本场高频错误统计与错句对照、地道表达一键收藏、**关键回答的 90+ 分优化版口语范文**、下一步串联场景推荐与完整对话记录回看。
- **学习记录与错题自测**：历次练习列表、SVG 分数趋势折线图、收藏表达本、自动错题本（支持**遮罩改错自测**与掌握标记）、本地 JSON 备份导出/导入。
- **辅助工具**：AI 回复浏览器 TTS 语音朗读（4 档语速）、英文单词即点即查词义、「💡 我想不出来」开口句型脚手架提示、中英对照开关。

---

## 💻 本地启动与自测方法（可选）

如果希望在电脑本地离线启动开发服务器（需安装 Node.js v18+，零第三方依赖）：

```bash
# 1. 启动本地与局域网静态服务器（默认监听 http://localhost:5173）
node server.mjs
# Windows 用户也可直接双击 start.bat 一键启动

# 2. 运行核心逻辑自动化测试
node tests/run-tests.mjs
```
