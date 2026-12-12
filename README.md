# Peace and Life

## Make it yours
- **Text:** replace the placeholder words in `index.html`, `characters.html` and `links.html`. "Your Name" is in each page's sidebar.
- **Characters:** every "Name me!" and "Add a short note here." in `characters.html` is waiting for your words.
- **Images:** drop new images in `images/` (WebP, PNG or JPG, around 1000px wide keeps the site fast) and point the `src` at them. `icon.png` is the round picture in the sidebar and the tab icon.
- **Colors:** the palette is at the top of `style.css`.
- **Font:** NomnomNami2 is loaded from `fonts/`. To change it, replace the file and the name in the `@font-face` block in `style.css`.
- **New pages:** copy `links.html`, rename it, and add it to the sidebar `<nav>` on every page.

## Put it on GitHub Pages
1. Create a repo named `yourusername.github.io`.
2. Upload everything in this folder so `index.html` is at the top level.
3. Go to Settings, then Pages, and pick Deploy from a branch: `main`, `/ (root)`.
4. Visit `https://yourusername.github.io` after a minute or two.

## Music
- The player is in the sidebar. Browsers block music that starts by itself, so visitors press **Play music**; after that it keeps going when they move between pages (some browsers still need one click per page).
- `audio/music.mp3` is a simple tune I generated as a placeholder. To use your own song, replace that file (keep the name, or change `src="audio/music.mp3"` on each page). Only use music you have the rights to, since anyone can download it from a public site.

## Character tabs
- `characters.html` has tabs: OCs, Commissioned, Adopts, Gifted and My drawings. Each tab is a `<section class="tab-panel">` holding a `<div class="gallery">`.
- **OCs holds everything.** Every picture lives in OCs, and also in its own tab (Commissioned, Adopts, Gifted or My drawings). Add new art to both.
- **Add a picture:** copy any `<figure>` line into the gallery, then change the `src`, `alt`, name and note.
- **New tab:** copy one `<button role="tab">` and one `tab-panel` section, and give them a matching new id (for example `tab-trades` and `panel-trades`).
- Without JavaScript, all the sections just show one after another, so nothing is hidden.

## Stamps and blinkies
- The stamps in the sidebar are linked straight from adriansblinkiecollection.neocities.org, so they vanish if that site moves them. To keep them safe, save each image into `images/stamps/` and change the `src` on every page (the block is `<div class="stamps">` in each sidebar).
- To add another, copy an `<img>` line inside that block into every page.

## Page doll
- Cayden's animated GIF follows you down the empty space to the right of the page on wide screens (and sits under the content on narrower ones). It is `<img class="page-doll">` at the end of the `.wrap` on every page, saved as `images/cayden-page-doll.gif` with a transparent background.
- To swap it, replace that file or change the `src` on every page.

## Blog
- `blog.html` is the list of posts. Each post is its own page (see `post-welcome.html`).
- **New post:** copy `post-welcome.html`, rename it (for example `post-my-title.html`), edit the title, date and text, then add a matching `<a class="path">` line at the top of the list in `blog.html`.
- **Images in posts:** upload them to catbox.moe (not Litterbox, which deletes files) and paste the direct `https://files.catbox.moe/...` link into an `<img src="...">`.

## Chat
- `chat.html` embeds a Cbox chat box. To change which box it shows, replace the `src` address of the `<iframe>` with the embed code from your Cbox account.
- Colors, moderation and banning are controlled from your Cbox admin page, not this site. Try matching the site colors there (background `#363659`, text `#b3d59e`).
