// Everything you may want to edit by hand lives in this file.
const OWNER='SaddexRnx';
const TELEGRAM='Saddex_x';
const LIVE=`https://api.github.com/users/${OWNER}/repos?per_page=100&sort=pushed`; // where project dates and new projects come from
const PROJECTS=[
 {
  "repo": "toolt",
  "name": "To_olT",
  "line": "175 file tools, zero uploads",
  "lang": "TypeScript",
  "tags": [
   "web",
   "files"
  ],
  "live": "https://toolt.sdxrnx.xyz",
  "part": "Darbuka",
  "color": "red",
  "span": 4,
  "text": "Every file tool on one page: 175 tools for PDFs, images, video, audio, documents, data and code. All of it runs inside your browser, so your files never leave your device.",
  "facts": [
   "175 tools",
   "21 languages",
   "Nothing is uploaded"
  ],
  "shot": "toolt.webp",
  "pushed": "2026-12-16",
  "audio": "toolt",
  "layers": []
 },
 {
  "repo": "sift",
  "name": "Sift",
  "line": "The job posting, not the repost",
  "lang": "TypeScript",
  "tags": [
   "data"
  ],
  "live": "https://sift.sdxrnx.xyz",
  "part": "Shaker and marimba",
  "color": "green",
  "span": 3,
  "text": "A self-hosted job index. It reads company hiring boards directly, folds proven duplicates together, keeps every source, and shows the rule behind every score.",
  "facts": [
   "35 job sources on by default",
   "No runtime dependencies",
   "Built-in SQLite database"
  ],
  "shot": "",
  "pushed": "2026-12-16",
  "audio": "sift",
  "layers": [
   "marimba"
  ]
 },
 {
  "repo": "kchoupe",
  "name": "KC",
  "line": "AI sales desk for North Africa",
  "lang": "TypeScript",
  "tags": [
   "ai"
  ],
  "live": "",
  "part": "Oud and ney flute",
  "color": "bone",
  "span": 3,
  "text": "A sales and support workspace for shops in Algeria, Morocco and Tunisia. It answers customers in Darija, French and English, with an Algerian delivery module built in.",
  "facts": [
   "WhatsApp, Instagram, Messenger and Telegram",
   "Three languages",
   "Runs on Cloudflare Workers"
  ],
  "shot": "kchoupe.webp",
  "pushed": "2026-12-16",
  "audio": "kchoupe",
  "layers": [
   "ney"
  ]
 },
 {
  "repo": "tabbankruptcy",
  "name": "TabBankruptcy",
  "line": "Close every tab, lose nothing",
  "lang": "JavaScript",
  "tags": [
   "web"
  ],
  "live": "https://tabbankruptcy.sdxrnx.xyz",
  "part": "Bass",
  "color": "mustard",
  "span": 2,
  "text": "It saves all your open tabs as a named session, closes them, and brings them back when you need them. No account and no server.",
  "facts": [
   "A Chrome and Firefox extension",
   "Everything stays local"
  ],
  "shot": "",
  "pushed": "2026-12-16",
  "audio": "tabbankruptcy",
  "layers": []
 },
 {
  "repo": "Plyrxio",
  "name": "Plyrxio",
  "line": "A video player that understands",
  "lang": "TypeScript",
  "tags": [
   "ai",
   "video"
  ],
  "live": "",
  "part": "Electric piano and soft pad",
  "color": "bone",
  "span": 4,
  "text": "An embeddable player that finds subtitles inside a video, translates them and answers questions about it. It looks for free subtitles first and only uses AI when it has to.",
  "facts": [
   "One iframe to install",
   "Free subtitles first, AI second"
  ],
  "shot": "plyrxio.webp",
  "pushed": "2026-12-16",
  "audio": "plyrxio",
  "layers": [
   "pad"
  ]
 },
 {
  "repo": "redditpt",
  "name": "Reddit Power Toolkit",
  "line": "Long threads, made readable",
  "lang": "JavaScript",
  "tags": [
   "web"
  ],
  "live": "https://redditpt.sdxrnx.xyz",
  "part": "Mandole",
  "color": "ink",
  "span": 3,
  "text": "A side panel and quick bar for long Reddit discussions: a comment minimap, filters, saved collections and exports. No tracking and no AI calls.",
  "facts": [
   "An extension for Chrome, Edge, Brave and Firefox",
   "Works on Android with Kiwi"
  ],
  "shot": "",
  "pushed": "2026-12-16",
  "audio": "redditpt",
  "layers": []
 },
 {
  "repo": "sdxrnx-AI-Tools-Directory",
  "name": "AI Tools Directory",
  "line": "3,200 AI tools by what they do",
  "lang": "Markdown",
  "tags": [
   "ai",
   "data"
  ],
  "live": "https://aitools.sdxrnx.xyz",
  "part": "Qanun",
  "color": "steel",
  "span": 3,
  "text": "A list of about 3,200 AI tools in 14 categories, arranged by what they do. I keep it clean with a small script that removes duplicates and dead entries.",
  "facts": [
   "About 3,200 tools",
   "14 categories",
   "Menus in six languages"
  ],
  "shot": "",
  "pushed": "2026-12-16",
  "audio": "sdxrnx-AI-Tools-Directory",
  "layers": []
 },
 {
  "repo": "tooltik",
  "name": "ToolTik",
  "line": "Keep your TikTok videos sharp",
  "lang": "TypeScript",
  "tags": [
   "web",
   "video"
  ],
  "live": "https://tooltik.sdxrnx.xyz",
  "part": "Drums and riq",
  "color": "red",
  "span": 2,
  "text": "Prepares a video so TikTok keeps more of its detail, entirely in your browser. It improves what you upload; it can't switch off TikTok's own compression.",
  "facts": [
   "No server",
   "No account",
   "No analytics"
  ],
  "shot": "",
  "pushed": "2026-12-16",
  "audio": "tooltik",
  "layers": [
   "riq"
  ]
 }
];
