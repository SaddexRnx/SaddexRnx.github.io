# saddexrnx.github.io

My portfolio. Live at [saddexrnx.github.io](https://saddexrnx.github.io).

A static page served by GitHub Pages from the `main` branch. There is no build step and no tracking.

| File | What it is |
| --- | --- |
| `index.html` | The page shell |
| `assets/index.js` | The content and layout, already compiled from React |
| `assets/index.css` | The styles |
| `assets/*.webp` | The pictures |

The project cards are near the end of `assets/index.js`, in the list that starts with `number:"01",name:"Plyrxio"`. The "public lab" list loads from the GitHub API, so new public repos show up there without any edit.

To look at it locally:

```bash
python3 -m http.server 8000
```

If something is broken, [open an issue](https://github.com/SaddexRnx/SaddexRnx.github.io/issues/new) or message me on [Telegram](https://t.me/Saddex_x).
