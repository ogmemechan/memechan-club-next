# PATS Game

## Setup and run

Clone repo, then `bun install`. Then set `packages/backend/.env` based on the example.

For Telegram Web App: set HTTPs tunnel to `:3000` via any provider. (idk now cuz 2 servers) Then add your url to `@riprsa_bot`. Then run the app with `bun run dev`. Then open Mini App in the bot. I use `cloudflared tunnel --url "http://localhost:3000"`.

For Solana dApp, just open `http://localhost:3000`

To build frontend, setup `VITE_API_URL` env variable to the url of the backend. Then run `bun run build` in the `packages/frontend` folder.

If you are building frontend with Docker, you can specify API url via `--build-arg API_URL=http://api.example.com` flag:

```bash
$ docker build -f ./packages/frontend/Dockerfile --build-arg API_URL=https://api.example.com .
```

### Phaser Editor

**Need only for development**. Install it to the `~/PhaserEditor` directory, then use the command below in the project folder to run it.

`~/PhaserEditor/PhaserEditor -project .`

## Assets rules

Assets should be in `public`, but not fonts. React-only in `public/assets`, Phaser and React related in `public/phaser`.

## Additional dirs

`phasereditor2d-plugins`: Phaser Core Editor plugins.
`tiled`: files of Tiled.app projects. Used for tile maps creation for Phaser

## Known Issues

### bun run dev

1. DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.

### codebase

#### fonts

Fonts are a bit wacky. To add/remove fonts, use `packages/frontend/src/fonts` folder, then edit `packages/frontend/src/fonts/fonts.module.css` and edit `phasereditor2d-plugins/fontsloader/main.js`, line 23. Also apply font for your React components in `App.tsx`. After that, fonts should work in Editor and in the running game. The plugin specifies fonts CSS file via `phasereditor2d-plugins/fontsloader/styles.css`, line 1.

Sadly, I could not find a way to manage fonts in the most efficient way. For Phaser, fonts are imported using [this project](https://github.com/typekit/webfontloader), which works great, but requires additional code and folders, and it needs `fonts.moduel.css`, which downloads a font second time for Phaser (may be here I am wrong). I dunno if thats a problem.

## Public docs

https://app.gitbook.com/o/ysxh9hwtszygqmY0bjih/s/K7kijI5Pz9RAqjK0JXs3/

## TODO
TODO: think about Expo