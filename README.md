# AI 课堂笔记本

一个可以直接发布到 GitHub Pages 的静态课堂笔记本，记录三节 AI 实践课的核心概念、操作步骤与掌握检查。

## 在线预览

GitHub Pages 发布后访问：

`https://lisy-01.github.io/ai-class-notebook/`

## 课程内容

1. **认识人工智能**：AI、机器学习、生成式 AI、大语言模型、模型家族与使用边界。
2. **接通工具链**：DeepSeek API 接入 Codex、环境变量与配置、创建 GitHub 仓库、制作静态网站。
3. **发布与复用**：用 Codex 完成网站、发布到 GitHub Pages、编写 README、理解并使用 AI Skill。

## 农业科研复现专题

科研分析页位于 `research/`，在线访问：

`https://lisy-01.github.io/ai-class-notebook/research/`

专题复现孙学成等（2006）《低温胁迫下钼对冬小麦抗氧化酶活性的影响》，包含论文实验设计整理、O₂⁻ 时间曲线数字化复绘、SOD 报告值复核、方向与显著性证据矩阵，以及自建的 `skills/molybdenum-cold-wheat/SKILL.md` 工作流。

重新运行分析：

```powershell
node skills/molybdenum-cold-wheat/scripts/analyze_molybdenum.mjs --data research/data --output research/results --web-data research/report/data.js
```

## 功能

- 三章课程切换与章节目录
- 全文关键词搜索（`Ctrl + K`）
- 代码块一键复制
- 学习进度保存在浏览器本地
- 打印当前章节
- 桌面、平板和手机响应式布局
- 无后端、无构建步骤、无第三方运行时依赖

## 本地打开

直接双击 `index.html` 即可浏览。也可以在项目目录运行：

```powershell
python -m http.server 4173
```

然后访问 `http://localhost:4173`。

## 发布到 GitHub Pages

先选择一种方式把文件放进 GitHub 仓库的 `main` 分支。

### 方式一：GitHub 网页上传

1. 打开 `https://github.com/lisy-01/ai-class-notebook`。
2. 点击 **Add file → Upload files**。
3. 上传 `index.html`、`README.md`、`.nojekyll` 和整个 `assets` 文件夹。
4. 在下方填写提交说明，点击 **Commit changes**。

### 方式二：使用本地 Git

```powershell
git init
git add .
git commit -m "Create AI class notebook"
git branch -M main
git remote add origin https://github.com/lisy-01/ai-class-notebook.git
git push -u origin main
```

如果 Git 提示还没有设置身份，先执行：

```powershell
git config user.name "lisy-01"
git config user.email "你的 GitHub 邮箱"
```

### 开启 Pages

1. 确认文件已经出现在 GitHub 仓库的 `main` 分支。
2. 打开仓库的 **Settings → Pages**。
3. 在 **Build and deployment** 中选择 **Deploy from a branch**。
4. 选择 `main` 分支和 `/ (root)` 目录，点击 **Save**。
5. 等待发布完成后访问 `https://lisy-01.github.io/ai-class-notebook/`。

## 文件结构

```text
.
├── index.html
├── assets/
│   ├── app.js
│   ├── favicon.svg
│   └── styles.css
└── README.md
```

## 安全提醒

本项目不需要 API Key 才能浏览。不要把 `DEEPSEEK_API_KEY`、密码或其他隐私信息写进 HTML、JavaScript、README 或 Git 提交记录。

## 更新记录

- 2026-12-09：建立三课课程笔记、交互式静态网站与发布说明。
