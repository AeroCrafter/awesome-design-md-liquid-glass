# Awesome DESIGN.md · Liquid Glass

[English](README.md) · [在线体验](https://aerocrafter.github.io/awesome-design-md-liquid-glass/) · [完整规范](DESIGN.md) · [Agent 技能](SKILL.md)

基于 [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) 开发的独立增强版。一份设计规范，统一 AI 生成的界面、标志、文稿和影像。默认明亮、通透、克制，标志缩到 16 像素也要认得出来。

[![切换玻璃、单色和图标实际尺寸](assets/preview-zh.jpg)](https://aerocrafter.github.io/awesome-design-md-liquid-glass/)

## 怎么用

**聊天或生图**　把 [DESIGN.md](DESIGN.md) 和需求一起发给 AI。只支持文本时，打开[演示页](https://aerocrafter.github.io/awesome-design-md-liquid-glass/)，点「复制提示词」，补上主体、受众和尺寸。

**当前项目**　把 [DESIGN.md](DESIGN.md) 放在项目根目录，将 [AGENTS.md](AGENTS.md) 的视觉规则合并到现有项目指令里，保留原有要求。

**所有项目**　用 [skills CLI](https://skills.sh/docs/cli) 安装，在安装界面选择要接入的工具。

```sh
npx skills add AeroCrafter/awesome-design-md-liquid-glass -g
```

安装后，在工具的[个人指令](README.md#try-it-in-one-minute)里加上下面这段，再新开会话。无法读取本地文件的工具需要直接粘贴提示词。

> 凡是涉及视觉呈现，默认使用 awesome-design-md-liquid-glass 技能。优先遵循本次明确要求、现有品牌和无障碍设置。把必要的风格与验收标准直接写入交给其他模型的提示词，按成品实际尺寸检查。

## 想看到什么样的结果

| 场景 | 生成要求 | 怎么验收 |
| --- | --- | --- |
| App 和网页 | 主体占据主要空间。系统原生控件优先，只有悬浮导航与操作使用一层玻璃，保留细高光和背景细节。 | 滚过亮图和复杂背景，文字都清楚。关掉透明度后仍看得出选中状态。 |
| Logo、头像、图标 | 黑白先行，轮廓有个性，留一个有意义的负形。头像默认用非人物图形。 | 去掉材质，比较反白、圆形裁切和 16、32、64 像素。小尺寸的切口仍然开放。 |
| 色调与排版 | 浅色留白、深色文字。强调色只给少量动作或状态。保留照片原色。 | 没有大块纯蓝、糖果渐变或发白的玻璃。长标题、横竖屏和大字号不遮挡。 |
| 文稿、图表、幻灯片 | 结论靠近证据，标清单位。用对齐与留白组织内容。 | 缩成缩略图能看出重点，打印仍能分清关键数据。 |
| 图片、三维、视频 | 保留真实比例、细节、材质和接触阴影。动效交代操作与结果。 | 近看结构合理。视频静音后仍能看懂发生了什么。 |

## 直接试三条需求

- **界面**　设计一个手机相册。照片铺满画面，保留原色。把收藏、裁切、分享收进一条悬浮工具栏。分别展示浅色照片、复杂照片与降低透明度时的状态。
- **标志**　为声学工具设计一个单色标志，用一道负形表现声音被截断的瞬间。先给黑白母版、反白和 16 像素预览，再判断是否值得加材质。
- **演示**　用一页讲清照片压缩前后的差别。让两张照片的裁切和比例一致，直接标出文件大小与画质变化。没有实测数据就保留待测位置。

## 增强了什么

上游收录不同网站的设计分析。本版从 [Apple 分析稿](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/apple/DESIGN.md) 提取内容优先的层级、墨色文字、浅色背景和小面积链接色，改为默认明亮的统一规范。新增玻璃材质的使用边界、无障碍回退、标志缩放测试、跨媒介示例和 Agent 技能。

[黑白 SVG](assets/mark.svg) 和 [玻璃渲染](assets/glass.webp) 使用同一道斜切。浏览器里的切换控件用 CSS 模拟，Apple 平台优先使用[系统原生材质](https://developer.apple.com/design/human-interface-guidelines/materials)。直接打开 `index.html` 可离线预览，复现和验证见[开发说明](README.md#run-and-verify)。

由 AeroCrafter 独立维护，沿用 [MIT 许可](LICENSE) 并保留 VoltAgent 署名。与 Apple 和 VoltAgent 无隶属关系。
