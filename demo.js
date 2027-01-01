const en = {
  captions: {
    glass: "A design brief for AI agents, from a floating toolbar to a 16 px icon.",
    mono: "The same mark in one ink. A diagonal cut gives the letter its shape.",
    sizes: "Three actual sizes. Look for the open gap between the two shapes."
  },
  modes: ["Glass", "Ink", "Sizes"],
  legend: "Logo preview",
  alt: ["A split lowercase a in fluted and clear glass", "A solid black a with a diagonal cut"],
  copy: "Copy brief", copied: "Copied", manual: "Copy the selected brief", close: "Done",
  brief: "Give the subject room and make the next action obvious. Use a bright neutral canvas, dark type, a single small functional accent and faithful image colors. Prefer native controls. Use one clear Liquid Glass layer for floating navigation or tools only. No white backing, stacked blur, large blue fills, dark default theme or decorative card grid. Keep text readable on changing backgrounds and provide solid and reduced-motion alternatives. Build logos from one strong black silhouette and meaningful negative space. Verify the inverse and the 16, 32 and 64 px versions before adding finishes. For slides, documents, images and video, preserve the evidence, natural materials and a single focal point. Animate only to explain changes. Follow the current brief, brand and language. Inspect the result at its delivery size."
}
const zh = {
  captions: {
    glass: "从悬浮工具栏到 16 像素图标，给 AI 一份看得懂的设计规范。",
    mono: "把材质拿掉，只用一道斜切，让字母 a 在黑白里也能被认出来。",
    sizes: "按实际尺寸显示。看看最小的图标里，斜切留下的空隙是否依然清楚。"
  },
  modes: ["玻璃", "单色", "尺寸"],
  legend: "标志预览",
  alt: ["由竖纹玻璃和通透玻璃拼成的小写字母 a", "带有一道斜切的纯黑字母 a"],
  copy: "复制提示词", copied: "已复制", manual: "请复制下面选中的提示词", close: "完成",
  brief: "主体先看清，下一步一眼能找到。默认明亮留白、深色文字、黑白灰为主，少量强调色只提示操作或状态，保留照片原色。优先系统原生控件，悬浮导航和工具仅用一层通透的 Liquid Glass，不垫白、不叠模糊，不铺大面积纯蓝或暗底，不堆装饰卡片。复杂背景上保证文字清晰，提供不透明和减弱动态效果的方案。Logo 先做有辨识度的黑白剪影，用有意义的负形或切口，检查反白和 16、32、64 像素后再加材质。文稿、图表、图片和视频突出一个重点，保留真实内容、材质和证据。动效只解释状态变化。遵循当次要求、现有品牌和语言，交付前按真实尺寸检查。"
}
const find = selector => document.querySelector(selector)
// Local files have distinct origins in some browsers. Open the adjacent guide directly.
if (location.protocol === "file:") {
  const guide = find("a[download]")
  guide.removeAttribute("download")
  guide.querySelector("svg").remove()
}
const language = find("#language")
const copy = find("#copy")
let chinese = navigator.language.startsWith("zh")
let text, timer

function updateCaption() {
  find("#caption").textContent = text.captions[find("input:checked").value]
}

function localize() {
  text = chinese ? zh : en
  document.documentElement.lang = chinese ? "zh-CN" : "en"
  language.lang = chinese ? "en" : "zh-CN"
  language.textContent = chinese ? "English" : "中文"
  copy.textContent = text.copy
  find("#manual").textContent = text.manual
  find("#close").textContent = text.close
  find("legend").textContent = text.legend
  document.querySelectorAll("fieldset span").forEach((node, i) => node.textContent = text.modes[i])
  document.querySelectorAll(".art > img").forEach((node, i) => node.alt = text.alt[i])
  updateCaption()
}
language.onclick = () => {
  chinese = !chinese
  localize()
}
find("fieldset").onchange = updateCaption
copy.onclick = async () => {
  const brief = text.brief
  try {
    await navigator.clipboard.writeText(brief)
    clearTimeout(timer)
    copy.textContent = text.copied
    timer = setTimeout(() => copy.textContent = text.copy, 1800)
  } catch {
    find("#brief").value = brief
    find("dialog").showModal()
    find("#brief").select()
  }
}
localize()
