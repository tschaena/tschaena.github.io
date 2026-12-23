# tschaena.github.io

The start page for my open source projects: <https://tschaena.github.io/>

Plain HTML and CSS, plus a small script for the video and the GIF. No framework,
no build step, no external fonts, no tracking.

| File | What it is |
|------|------------|
| `index.html` | All texts and links |
| `style.css` | Design; the project colours are at the top |
| `script.js` | Loads YouTube after a click, pauses the GIF |
| `media/` | Pictures, GIF, icon, share picture |
| `tools/share.html` | Source of the share picture |

## Look at it locally

```
python -m http.server 8000 --bind 127.0.0.1
```

Then open <http://localhost:8000/>. Opening `index.html` directly works too,
except for the YouTube player.

## Add a project

The example uses the name `my-project`.

1. **Picture:** put it in `media/`, about 1280 pixels wide.
2. **Band:** in `index.html`, copy one whole `<section class="project ...">` and
   replace every `cynefin-run` or `unruh-time` in it with `my-project`. Change
   the texts, links, picture, `width`, `height` and `alt`.
3. **List at the top:** copy one `<li>` in `<ul class="index">`, change its
   class, link and text.
4. **Colours:** at the top of `style.css`, copy one colour block and name it
   `.my-project`. Take the colours from the project's own picture. Text needs
   enough contrast (at least 4.5:1). `--band` is also the colour of the name on
   the dark top.
5. **Shared links:** update the two descriptions in the `<head>`, and the share
   picture (see below).

The blocks and the ruler at the upper edge of the two bands are extras at the end
of `style.css`. A new project works without one.

### Media: three kinds

Video. `data-youtube` is the ID from the YouTube address:

```html
<a class="video" href="https://www.youtube.com/watch?v=VIDEO_ID" data-youtube="VIDEO_ID" data-title="My Project video">
  <img src="media/my-project.jpg" width="1280" height="720" alt="What the picture shows">
  <span class="play">Watch the video <small>(loads from YouTube)</small></span>
</a>
```

GIF: copy the `<div class="anim">` of Unruh Time. It needs a still picture as well,
for visitors who prefer less motion. Convert a GIF over 2 MB to a short silent video.

Picture: just an `<img>` with `width`, `height` and `alt`.

### Add the video for Unruh Time

Save the preview picture as `media/unruh-time.jpg`. In the Unruh Time section, replace
the `<div class="anim">` with the video block above and fill in the ID.

## Update the share picture

Edit `tools/share.html`, then take a picture of it at 1200x630, for example with Chrome
in PowerShell:

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless --hide-scrollbars --window-size=1200,630 --screenshot="$PWD\media\share.png" "$PWD\tools\share.html"
```
