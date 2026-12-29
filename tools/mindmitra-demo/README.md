# MindMitra web demo

`entry.js` opens MindMitra's screens in a browser without the Expo template's menu bar. `alert.js` shows pop-ups, which React Native skips on the web.

To rebuild after changing MindMitra, work in a **copy** of the `mindmitra-frontend` repo:

1. Put `entry.js` and `alert.js` in a folder called `demo`, and set `"main"` to `"demo/entry.js"` in `package.json`.
2. In `app.json`, set `web.output` to `"single"`, `plugins` to `[]`, `userInterfaceStyle` to `"light"`, and `experiments` to `{ "baseUrl": "/demos/mindmitra", "reactCompiler": true }`.
3. Make sure these fixes are in the code (the demo already has them):
   - `screens/TalkToMitraScreen.tsx`: add `import FloatingMitra from "../components/FloatingMitra";`
   - `screens/CaregiverHome.tsx`: import `FloatingMitra` from `"../components/CaregiverFloatingMitra"`
   - `screens/VitalsScreen.tsx`: `gap: 12` in `vitalsGrid`, so two cards fit side by side
   - `components/FloatingMitra.tsx`: replace `...StyleSheet.absoluteFillObject` with `position: "absolute", top: 0, right: 0, bottom: 0, left: 0`
4. Run `npx expo export -p web`, then follow steps 5 to 7 in `tools/comma-demo/README.md`, using `public/demos/mindmitra`.
