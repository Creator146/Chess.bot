# Silent Mittens ULTIMATE

Full Stockfish 19 (the complete 99MB neural network) running on **all your CPU cores**, inside the Silent Mittens chess game.

The engine runs in the player's browser, so the server only hands out files. A free hosting plan is enough.

## Run it on your PC

1. Install Node.js (version 18 or newer) from nodejs.org
2. Open a terminal in this folder and run:
   ```
   npm install
   npm start
   ```
3. Open http://localhost:3000

## Put it online for friends (Render)

1. Push this folder to a new GitHub repo (`node_modules` is ignored, so it is small)
2. On render.com: **New → Web Service** → pick the repo
3. Build command: `npm install`
   Start command: `npm start`
4. Deploy. Send your friends the `onrender.com` link.

## Why it needs a server

Browsers only let a page use more than one CPU core when the server sends two security headers (`Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy`). `server.js` sends them. If you open `index.html` directly, it will not load the engine.

The top-right corner shows how many threads Mittens is using. "single-core mode" means the headers did not arrive.

## Credits

- Engine: Stockfish 19 (GPLv3, the Stockfish developers), via the `stockfish` npm package by Nathan Rugg
- Pieces: Colin M.L. Burnett (cburnett)
- Rules: chess.js
