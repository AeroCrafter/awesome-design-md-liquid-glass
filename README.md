# Awesome DESIGN.md · Liquid Glass

[中文](README.zh-CN.md) · [Try the demo](https://aerocrafter.github.io/awesome-design-md-liquid-glass/) · [Get DESIGN.md](DESIGN.md) · [Agent skill](SKILL.md)

An independent, enhanced edition based on [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md). Give your AI a single visual brief for bright interfaces, restrained color and logos that still work at 16 px.

[![Try the same split letter a in glass, black ink and three icon sizes](assets/preview.jpg)](https://aerocrafter.github.io/awesome-design-md-liquid-glass/)

## Try it in one minute

**In a chat**, attach [DESIGN.md](DESIGN.md) with your request. If the tool only accepts text, open the [demo](https://aerocrafter.github.io/awesome-design-md-liquid-glass/) and select **Copy brief**. Add the subject, audience and output size.

> Design a photo viewer for a phone. Keep the photo edge to edge in its original colors. Place one floating strip for favorite, crop and share. Show it on a bright photo and a busy photo, then show the reduced-transparency state.

**In a project**, place [DESIGN.md](DESIGN.md) at the root. Merge the short [AGENTS.md](AGENTS.md) instruction into the rules your assistant reads. Keep existing project rules and explicit brand requirements.

**Across projects**, install the [Agent Skill](SKILL.md) for your preferred tools with the [skills CLI](https://skills.sh/docs/cli).

```sh
npx skills add AeroCrafter/awesome-design-md-liquid-glass -g
```

Installation makes the skill available. For a persistent default, add this line to your agent's personal instructions and start a new session.

> For visual work, use the awesome-design-md-liquid-glass skill. Follow the current brief, brand and accessibility requirements. Pass the relevant visual rules to any tool that cannot read the file, then check the result at its actual size.

| Tool | Personal instructions |
| --- | --- |
| [Codex](https://developers.openai.com/codex/guides/agents-md/) | `~/.codex/AGENTS.md` |
| [Claude Code](https://code.claude.com/docs/en/memory) | `~/.claude/CLAUDE.md` |
| [GitHub Copilot CLI](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-config-dir-reference) | `~/.copilot/copilot-instructions.md` |
| [Antigravity](https://antigravity.google/docs/rules-workflows) | `~/.gemini/GEMINI.md` |
| [OpenCode](https://opencode.ai/docs/rules/) | `~/.config/opencode/AGENTS.md` or its existing Claude Code fallback |

## What changed from upstream

The original collection provides a choice of website styles. This edition adapts the [Apple analysis at 990a5dc](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/apple/DESIGN.md) into one reusable system. We kept the content-led hierarchy, ink and paper palette, type scale and small link accent. We replaced alternating dark product sections with a light default and added these decisions.

| Design question | How to check the result |
| --- | --- |
| Where does glass help? | Float related controls over real content. Check the brightest and busiest backgrounds and offer a solid fallback. |
| Can the mark stand alone? | Remove lighting and color. Compare [the master SVG](assets/mark.svg) at 16, 32 and 64 px and on the inverse background. |
| What carries across media? | For a slide, keep the finding next to its evidence. For a clip, show a real action and its outcome. Keep meaningful colors and units. |
| What can an agent verify? | Parse the tokens, inspect the rendered result and disclose the states it could not check. |

The same diagonal cut runs through the [one-ink mark](assets/mark.svg) and [glass sculpture](assets/glass.webp). The website uses CSS for the floating selector. Apple apps should use [native materials](https://developer.apple.com/design/human-interface-guidelines/materials). Check [text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) on the final background.

## Run and verify

Open `index.html` directly to use the bilingual demo offline. It has no runtime dependencies. Use the arrow keys to switch views. The copy button falls back to selectable text if the clipboard is unavailable.

- Check the [DESIGN.md format](https://github.com/google-labs-code/design.md) with `npx @google/design.md@0.5.0 lint DESIGN.md`.
- Run the browser test with Chrome installed, `npm install --no-save --no-package-lock playwright-core` and `node --test tests/demo.cjs`. The test covers local files, a loopback download, both languages, keyboard control and clipboard fallback.
- To reproduce the optional render with Blender 5.1, supply a new output filename. The last two arguments set the square image size and sample count.

```sh
blender --background --factory-startup --python-exit-code 1 --python examples/render.py -- split-a.webp 1600 72
```

## Credits

[MIT](LICENSE). Based on [VoltAgent’s MIT-licensed project](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/LICENSE). Independent work by AeroCrafter. No affiliation with Apple or VoltAgent.
