import { fonts } from "../../lib/fonts";

// [id, title, content][]
export default [
  ["lettering", "Lettering", (
    <>
      <p>Click the font’s name to search all {fonts.length.toLocaleString()} Google Fonts families, and point at one to try it on your certificate. Weight and italic only list styles the font really includes, so nothing is faked. A name too long for the certificate shrinks to fit.</p>
      <p>Drag the name on the preview to move it. It snaps to the middle when it gets close. With the keyboard, focus the preview and use:</p>
      <dl>
        <div><dt><kbd>←</kbd> <kbd>→</kbd> <kbd>↑</kbd> <kbd>↓</kbd></dt><dd>Move the name a little</dd></div>
        <div><dt><kbd>Shift</kbd> + arrow</dt><dd>Move it in bigger steps</dd></div>
      </dl>
    </>
  )],
];
