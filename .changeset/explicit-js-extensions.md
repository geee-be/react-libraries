---
'@geee-be/react-twui': patch
---

Add explicit `.js` extensions to relative imports so published `.js` and `.d.ts` files resolve under `node16`/`nodenext` module resolution (fixes exports silently becoming `any`).
