import { LuFileSpreadsheet } from "react-icons/lu";

export default function NamesPanel({ value, names, error, inputRef, onChange, onUpload }) {
  const repeats = names.length - new Set(names).size;
  return (
    <section aria-labelledby="names-title">
      <h2 id="names-title">Names</h2>
      <label htmlFor="names">One name per line</label>
      <textarea
        id="names"
        ref={inputRef}
        rows={7}
        value={value}
        placeholder={"Ada Lovelace\nAlan Turing"}
        aria-invalid={error ? true : undefined}
        aria-describedby="names-note"
        onChange={(e) => onChange(e.target.value)}
      />
      <p id="names-note" className={error ? "error" : "note"} role={error ? "alert" : undefined}>
        {error ||
          (names.length === 0
            ? "Names stay on this device."
            : `${names.length} ${names.length === 1 ? "name" : "names"}${repeats ? `, ${repeats} repeated. Each still gets its own file.` : ""}`)}
      </p>
      <label className="file-button">
        <LuFileSpreadsheet aria-hidden="true" />
        Import a CSV
        <input
          type="file"
          accept=".csv,.tsv,.txt,text/csv,text/plain"
          onChange={(e) => {
            if (e.target.files[0]) onUpload(e.target.files[0]);
            e.target.value = "";
          }}
        />
      </label>
    </section>
  );
}
