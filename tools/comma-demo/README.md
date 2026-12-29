# Comma web demo

These files run the real Comma app in a browser with sample data. Comma's own code isn't changed: `appwrite.js` stands in for the `react-native-appwrite` package and keeps everything in memory.

To rebuild after changing Comma, work in a **copy** of the Comma repo:

1. Put `appwrite.js`, `alert.js`, `camera.js` and `entry.js` in a folder called `demo`, and `metro.config.js` in the main folder.
2. Copy `.env.example` to `.env` and add `EXPO_PUBLIC_APPWRITE_REPORTS_COLLECTION_ID=reports` and `EXPO_PUBLIC_APPWRITE_BLOCKS_COLLECTION_ID=blocks`. The placeholder values are fine. Never put real keys here, because they would end up in the public build.
3. In `package.json`, set `"main"` to `"demo/entry.js"`. In `app.json`, add `"experiments": { "baseUrl": "/demos/comma" }` inside `"expo"`.
4. Run `npx expo install react-dom react-native-web`, then `npx expo export -p web`.
5. In `dist`, rename `assets/node_modules` to `assets/vendor`, and replace `assets/node_modules/` with `assets/vendor/` in the file inside `_expo/static/js/web`. Git skips folders called `node_modules`.
6. Copy the contents of `dist` into `public/demos/comma`.
7. In `public/demos/comma/index.html`, add `<style>html,body{overflow:hidden;width:100%}</style>` before `</head>`, so the page cannot slide sideways on phones.
