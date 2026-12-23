// [id, title, content][]
export default [
  ["export", "Export", (
    <>
      <p>The bar at the bottom of the studio is a sentence. Change its underlined parts to say what you want:</p>
      <div className="table-scroll">
        <table>
          <thead><tr><th>To export</th><th>The sentence says</th></tr></thead>
          <tbody>
            <tr><td>One certificate</td><td>Make <em>Ada Lovelace</em> on <em>Nocturne</em></td></tr>
            <tr><td>By name</td><td>Make <em>Ada Lovelace</em> on <em>every template</em></td></tr>
            <tr><td>By template</td><td>Make <em>every name</em> on <em>Nocturne</em></td></tr>
            <tr><td>Full batch</td><td>Make <em>every name</em> on <em>every template</em></td></tr>
          </tbody>
        </table>
      </div>
      <p>One certificate downloads as an image. Several arrive together in a ZIP, and a full batch has one folder per template.</p>
      <pre><code>{`cerit-certificates.zip\n├─ Nocturne/\n│  ├─ Ada Lovelace.png\n│  └─ Alan Turing.png\n└─ Banknote/\n   ├─ Ada Lovelace.png\n   └─ Alan Turing.png`}</code></pre>
      <p>PNG keeps every detail. JPG files are much smaller, which helps with large batches.</p>
    </>
  )],
];
