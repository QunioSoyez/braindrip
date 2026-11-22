# Braindrip

80s synthwave blog at **https://braindrip.xyz** — built with [Astro](https://astro.build), hosted as a static site on a Cloudflare Worker.

## Run it locally

```powershell
# install dependencies (first time, or after package.json changes)
npm install

# dev server with live reload at http://localhost:4321
npm run dev
```

`npm run build` writes the finished site to `dist/`. `npm run preview` serves that build locally.

## Write a post

1. Make a folder under `src/content/posts/`. The folder name becomes the URL:
   `src/content/posts/my-new-post/` → `https://braindrip.xyz/posts/my-new-post/`
   Use lowercase and dashes, no spaces.
2. Create `index.md` inside it:

   ```md
   ---
   title: My New Post
   date: 2026-12-01
   description: One line that shows on the home page and in search results.
   tags: [homelab, linux]
   draft: false
   ---

   Post body in Markdown...
   ```

3. Images for the post go **in the same folder** as `index.md`:

   ```md
   ![What the image shows](./my-photo.jpg)
   ```

   Astro resizes and optimizes them at build time.
   Optional cover image: add `cover: ./cover.jpg` and `coverAlt: description` to the frontmatter.
4. Preview with `npm run dev`, then commit and push. Cloudflare builds and deploys automatically.

### Frontmatter fields

| Field         | Required | Notes                                              |
| ------------- | -------- | -------------------------------------------------- |
| `title`       | yes      |                                                    |
| `date`        | yes      | `YYYY-MM-DD`. Sets post order and tape-deck order. |
| `description` | no       | Shown on cards and in meta tags.                   |
| `tags`        | no       | List, e.g. `[retro, music]`. Creates `/tags/<tag>/` pages automatically. |
| `draft`       | no       | `true` hides the post from the live site.          |
| `cover`       | no       | Path to an image in the post folder.               |
| `coverAlt`    | no       | Alt text for the cover.                            |

## Where things live

| What                         | Where                          |
| ---------------------------- | ------------------------------ |
| Posts (+ their images)       | `src/content/posts/<slug>/`    |
| Site title, tagline, links   | `src/consts.ts`                |
| Colors, fonts, chrome text   | `src/styles/global.css`        |
| Header / logo / nav          | `src/components/Header.astro`  |
| Tape-deck post navigation    | `src/components/TapeDeck.astro`|
| Links page                   | `src/pages/links.astro` (list is in `consts.ts`) |
| Logo + favicon               | `public/logo-neon.svg`, `public/favicon.svg` |
| Sound effects                | `public/sfx/` (see README.txt there) |

The neon logo is a recolored copy of `..\images\braindrip_logo.svg` (white background and fold
paths removed, brain filled with a cyan → magenta → pink gradient).

## Tape deck

Every post page ends with a tape deck:

- ⏪ older post
- ⏏ eject (home)
- ⏩ newer post

The LCD shows `TRACK nnn/nnn` (oldest post = track 001).

## Sound effects

Off by default; visitors turn them on with the **SFX** button in the header (remembered per browser).
Any element with `data-sfx="name"` plays `/sfx/name.mp3`. Missing files are skipped silently.

## Deploying (Cloudflare Workers + GitHub)

`wrangler.jsonc` tells Cloudflare to serve the `dist/` folder as static assets.

One-time setup in the Cloudflare dashboard:

1. **Workers & Pages → Create → Import a repository** and pick `QunioSoyez/braindrip`.
2. Build command: `npm run build`
3. Deploy command: `npx wrangler deploy`
4. After the first deploy: open the Worker → **Settings → Domains & Routes → Add → Custom domain** → `braindrip.xyz`
   (and `www.braindrip.xyz` if wanted). This needs the domain's nameservers on Cloudflare first.

After that, every push to `main` builds and deploys.

## TODO: RSS feed (not built yet)

1. Install the package:

   ```powershell
   npm install @astrojs/rss
   ```

2. Create `src/pages/rss.xml.js`:

   ```js
   import rss from '@astrojs/rss';
   import { getPosts, postSlug } from '../lib/posts';
   import { SITE_TITLE, SITE_DESCRIPTION } from '../consts';

   export async function GET(context) {
     const posts = await getPosts();
     return rss({
       title: SITE_TITLE,
       description: SITE_DESCRIPTION,
       site: context.site,
       items: posts.map((post) => ({
         title: post.data.title,
         pubDate: post.data.date,
         description: post.data.description,
         link: `/posts/${postSlug(post)}/`,
       })),
     });
   }
   ```

3. In `src/layouts/Base.astro`, uncomment the `<link rel="alternate" ... rss.xml>` line.
4. Optionally add an "RSS" link to the nav in `Header.astro`.

The feed will be at `https://braindrip.xyz/rss.xml`.
