# saddexrnx.github.io

My portfolio, built as a music rack you can play. Every project is a module: plug in a cable, it lights up and joins a lo-fi Algerian beat. There are five secrets in it.

**[Play it at saddexrnx.github.io](https://saddexrnx.github.io)**

![The rack](preview.jpg)

Plain HTML, CSS and JavaScript. No framework, no build step, no tracking. GitHub Pages serves the `main` branch as it is.

| File | What it holds |
| --- | --- |
| `data.js` | Project texts and links. This is the one to edit |
| `app.js` | Cables, lamps and secrets |
| `physics.js` | How the cables and bulbs move |
| `audio.js`, `audio/` | The music |
| `screens.js` | The small animated screens |

Project dates come live from the GitHub API. A new public repo with the topic `portfolio` gets its own module, and the topics `ai`, `web`, `video` and `data` add it to those groups.

To run it on your computer:

```bash
python3 -m http.server 8000
```

Something broken? [Open an issue](https://github.com/SaddexRnx/SaddexRnx.github.io/issues/new) or write to me on [Telegram](https://t.me/Saddex_x).
