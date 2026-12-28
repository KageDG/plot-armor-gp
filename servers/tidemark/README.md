# Tidemark server

Runs on the free plan of Cloudflare Workers. No card, no paid plan. When the daily limit is used up, new requests fail until midnight UTC and nothing is billed.

```bash
npm install
npx wrangler login      # opens the browser, allow access once
npx wrangler deploy     # prints the address, e.g. https://tidemark.<name>.workers.dev
```

Then put that address into `games/tidemark/js/config.js` and push.

`npm run dev` starts it locally. To use it, run `localStorage['tidemark.server'] = '"http://127.0.0.1:8787"'` in the browser console of the game and reload.

`ORIGINS` in `wrangler.jsonc` lists the pages that may connect. The server runs the match itself, checks every command and hands a seat to a bot when somebody leaves. Coming back with the same browser takes the seat over again.
