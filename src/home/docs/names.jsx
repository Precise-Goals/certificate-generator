// [id, title, content][]
export default [
  ["names", "Names and CSV files", (
    <>
      <p>Typed names are used exactly as written, one per line, commas included. For a CSV, Cerit looks at the first row to find the names:</p>
      <div className="table-scroll">
        <table>
          <thead><tr><th>Your first row has</th><th>Cerit prints</th></tr></thead>
          <tbody>
            <tr><td>Name, or Full Name</td><td>That column</td></tr>
            <tr><td>Recipient, Student or Participant Name</td><td>That column</td></tr>
            <tr><td>First Name and Last Name</td><td>Both, joined</td></tr>
            <tr><td>None of these</td><td>The first column, every row</td></tr>
          </tbody>
        </table>
      </div>
      <pre><code>{`Email,Full Name\nada@example.com,Ada Lovelace\nalan@example.com,"Turing, Alan"`}</code></pre>
      <p>Commas, semicolons and tabs all work. Two people with the same name each get their own file.</p>
    </>
  )],
];
