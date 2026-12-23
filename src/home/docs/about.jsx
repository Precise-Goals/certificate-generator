// [id, title, content][]
export default [
  ["privacy", "Privacy", (
    <p>Your templates and names stay on your device. Cerit has no server and no account. The only outside requests are to Google Fonts, for the fonts you see. Google can tell which fonts and characters were requested, never the names themselves.</p>
  )],
  ["limits", "Limits", (
    <ul>
      <li>Work is not saved between visits. Download before you close the tab.</li>
      <li>The ZIP is built in memory. For thousands of large images, use JPG or export in parts.</li>
      <li>Glass that bends the page needs Chrome, Edge or another Chromium browser. Others show blurred glass.</li>
    </ul>
  )],
  ["develop", "Run it yourself", (
    <>
      <p>Cerit is a static site, so any host will do. The build lands in <code>dist/</code>.</p>
      <pre><code>{`git clone https://github.com/Precise-Goals/certificate-generator.git\ncd certificate-generator\nbun install\nbun run dev`}</code></pre>
    </>
  )],
];
