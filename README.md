# GARAGE 73 PUB — digital menu (v2)

Rebuilt from the supplied `G73PUB v2.zip` source package. The application UI is English-only.

## Included
- Original `splash.MP4` and `section.MP4` as looping fullscreen video screens.
- Tap zones over the BAR and KITCHEN areas on the section screen.
- KITCHEN: all 9 categories and all menu entries/prices transcribed from the supplied README.
- Static category hero photos extracted from the supplied category videos; original category videos are retained in `public/media/kitchen/`.
- BAR: original category selection artwork and all 10 supplied category menu images.
- Mobile-first layout with pinned header, horizontally scrolling category tabs, and vertically scrolling dish list.

## Run locally
Requires Node.js 20.19+ (Node 24 recommended).

```bash
npm install
npm run dev -- --host 0.0.0.0
```

## Production build

```bash
npm run build
npm run preview -- --host 0.0.0.0
```

Build output: `dist/client`.

## Deploy to Netlify
Connect the Git repository and use the settings already declared in `netlify.toml`:
- Build command: `npm run build`
- Publish directory: `dist/client`
- Node: `24`

## Source fidelity notes
- The Kitchen dish names, category names, prices, and hamburger add-ons follow the supplied README without substitutions.
- Kitchen hero stills are single frames extracted from the matching supplied `.mov` files to satisfy the README requirement for static photos. Original videos are preserved separately.
- The supplied BAR images are full-screen menu artwork; the category overview uses transparent tap zones aligned to its 10 category panels. Individual category images are shown full-screen.
