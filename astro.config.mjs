// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://braindrip.xyz',
  // Plain static site: `astro build` writes everything to ./dist,
  // and the Cloudflare Worker serves that folder (see wrangler.jsonc).
  output: 'static',
});
