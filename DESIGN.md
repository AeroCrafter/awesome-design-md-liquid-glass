---
version: alpha
name: Liquid Glass
description: Bright, content-first interfaces, restrained color and a monochrome identity that works at thumbnail size.
colors:
  primary: "#1D1D1F"
  on-primary: "#FFFFFF"
  surface: "#FFFFFF"
  canvas: "#F5F5F7"
  secondary: "#595E65"
  accent: "#0066CC"
  divider: "#D8DBDF"
  mark: "#000000"
typography:
  display:
    fontFamily: "system-ui, sans-serif"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.07
  title:
    fontFamily: "system-ui, sans-serif"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "system-ui, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.35
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  section: 64px
rounded:
  control: 12px
  panel: 20px
  pill: 999px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.control}"
  reading-surface:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
  caption:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.secondary}"
  link:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.accent}"
  separator:
    backgroundColor: "{colors.divider}"
  logo:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.mark}"
---

## Overview

Start with the thing someone came to see or do. In a photo editor, show the photograph at its real colors, with a short floating tool strip. In a report, lead with the finding and its evidence. In an icon, let one cut in a solid shape carry the idea.

Apply these defaults to new work and the part being edited. Respect the current brief, existing brand, accessibility settings, content, platform and language. Preserve working interactions, approved imagery and user-supplied marks. Pass the relevant decisions to any downstream tool or agent, especially if it cannot read this file.

**中文速读**　先让人看清主体和下一步。浅色留白，深色文字，原图保留本色。优先用系统原生 Liquid Glass，只给悬浮操作和导航用，不垫白、不叠玻璃。标志先做黑白剪影，用一个有意义的留白或切口建立辨识度。动效说明状态变化。交付前按真实尺寸检查，当次明确要求优先。

## Colors

Use white for reading, cool off-white for the surrounding canvas and ink for the main action. Use secondary gray for supporting text and the light divider only for decorative separation. Start in monochrome. Reserve one small accent for a link, focus or selection. Use the brand hue if one exists. Blue is optional.

Keep photos, materials and data colors faithful. Give errors and warnings a label or symbol as well as color. Avoid large pure-blue fills, default dark backdrops, candy gradients, glowing edges and a separate tint for every section. When dark appearance is required, use adaptive system surfaces and recheck contrast.

## Typography

Prefer the platform's text styles, dynamic sizing and native language fallbacks. The tokens give web starting values. Use a simple weight change before adding another size. Keep Chinese and Japanese at their natural spacing. Wrap long labels or change the layout. Never shrink essential text to fit.

Write the action as a verb with an object, such as “Export photo” or “导出照片”. Remove instructions that only repeat the button. Keep consequences, units, privacy choices, recovery and error details visible where they matter.

## Layout

Use one obvious starting point per task. Place related controls close to the object they change. Let space and alignment group related rows. Reserve containers for real boundaries. Move occasional settings into a native menu while keeping essential actions discoverable.

On a narrow screen, stack the main content before secondary tools. Keep the focused object in view above the keyboard and safe areas. On a wide screen, spend extra width on the work itself. Keep prose near 65 characters per line.

## Elevation & Depth

1. **Content stays clear.** Text, photos, charts and tables sit directly on a stable surface. Keep the subject in focus. Do not place an entire screen behind a frosted sheet.
2. **Controls float when useful.** On Apple platforms start with standard navigation, toolbars, menus and sheets. Use a custom native glass effect only when the system has not supplied one. Group related controls in one plane. Keep a narrow highlight and a visible relationship with the scene below. Do not add white backing, stacked blur or a second glass shell.
3. **Choose for the background.** Prefer regular material around text or changing content. Try clear glass for compact controls over rich media only when every state remains legible. Move the control to quieter space or use a solid semantic surface if contrast fails.
4. **Degrade cleanly.** For a web approximation, start opaque. Enable one lightly tinted backdrop filter where supported. Restore the opaque surface for reduced transparency, high contrast or unsupported effects. On other platforms, respect their native conventions.

## Shapes

Make a logo from one recognizable silhouette. Sketch it in solid black on white. Use one deliberate negative space, cut or proportion tied to the subject. Check the inverse on black, a circular crop, and actual 16, 32 and 64 px output. Widen a gap or simplify the small-size variant if a feature closes up. Center by visual weight.

Keep the master flat and reproducible in one ink. For an app icon, let the platform supply the mask and finish. For an avatar, prefer a simple nonhuman symbol unless the brief calls for a person. A restrained tint or a glass render may illustrate the mark once the silhouette works. Avoid dependence on tiny lettering, mock shine, wispy outlines or a mascot added for decoration.

## Components

- **Controls.** Match platform hit targets. Use a capsule for a related group or an action that needs it. Align nested curves with their insets. Give each control a clear name, focus, pressed, selected, busy and disabled states as applicable.
- **Motion.** Keep the object still while its selection moves. Give immediate press feedback. Start near 160–240 ms for short transitions, allow reversal and interruption, and remove travel under reduced motion. Stop motion when the state settles.
- **Documents, slides and charts.** Put a conclusion beside its evidence. Prefer direct labels, real units and an aligned type scale. Keep print backgrounds solid. Let one series stand out without losing the others.
- **Images and 3D.** Choose a specific subject and a believable light source. Match scale, construction, reflections and contact shadows. Preserve texture and accurate color. Inspect close up and from more than one angle when the model permits it.
- **Video.** Show the situation, the action and the visible result. Preserve orientation and continuity. Use a real interface for product claims. Label illustrative mockups and verify that the sequence makes sense muted.

## Do's and Don'ts

| When you see | Change to try | Check |
| --- | --- | --- |
| A milky toolbar over a map | Remove the backing fill and keep one system material | Roads remain visible and controls stay readable |
| Six equally loud actions | Keep the next action visible and group occasional tools | A first-time user can start without guessing |
| A logo that only works with gloss | Turn off effects, open the counter and test in one ink | The cut survives at favicon size |
| A caption that repeats a chart | Label the relevant point with its value and unit | The claim is supported without a legend hunt |

## Delivery check

Inspect what was actually generated. For interfaces, check the smallest supported width, a wide view, long localized text, zoom, keyboard focus and relevant loading, error and empty states. Test both orientations when supported. Aim for at least 4.5:1 for normal text and 3:1 for large text and essential graphics against the actual composited background. Check busy and quiet frames. A token check alone cannot certify glass.

For static work, inspect the thumbnail and final size. For motion, check the first frame, the transition and the settled result. Fix a failed check by removing distractions or changing placement before adding effects. State any significant untested condition.
