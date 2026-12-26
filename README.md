# Lunar Nova

A responsive indie gaming site built with React, Vite, Tailwind CSS and Material UI icons.

## Run locally

```sh
npm install
npm run dev
```

## Update the content

Add games and genres in [`src/data/games.js`](src/data/games.js). Each game entry has a slug, title, genre, short card note, detail description, and an `images` array with three image paths. Game cards open individual detail pages at `/games/<slug>`.

Add videos in [`src/data/videos.js`](src/data/videos.js). Each entry has an image path, a YouTube URL, and a title. The image labels on the video cards mark thumbnails to replace with final video thumbnails.

Replace the image files in `public/images/` to update the matching artwork. Keep each filename the same, or update its image path in `src/data.js`.

The suggestion form currently provides a local confirmation in the browser. Connect a form endpoint in `src/main.jsx` to receive suggestions.
