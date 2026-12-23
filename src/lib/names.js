function parseRows(text) {
  const firstLine = text.split(/\r?\n/, 1)[0];
  const delimiter = [",", ";", "\t"].reduce((best, d) =>
    firstLine.split(d).length > firstLine.split(best).length ? d : best,
  );
  const rows = [[""]];
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    const row = rows.at(-1);
    if (quoted) {
      if (c !== '"') row[row.length - 1] += c;
      else if (text[i + 1] === '"') row[row.length - 1] += text[++i];
      else quoted = false;
    } else if (c === '"' && !row.at(-1).trim()) {
      row[row.length - 1] = "";
      quoted = true;
    } else if (c === delimiter) row.push("");
    else if (c === "\n") rows.push([""]);
    else row[row.length - 1] += c;
  }
  // Names are shown one per line, so a line break inside a cell becomes a space.
  return rows.map((row) => row.map((cell) => cell.replace(/\s+/g, " ").trim()));
}

/** Names from a CSV: the "name" column, first + last columns, or the first column. */
export function namesFromCsv(text) {
  const rows = parseRows(text).filter((row) => row.some(Boolean));
  if (!rows.length) return [];
  const find = (pattern) => rows[0].findIndex((cell) => pattern.test(cell));
  const full = find(/^((full|recipient|student|participant)[ _]?)?names?$/i);
  const first = find(/^first[ _]?name$/i);
  const last = find(/^(last[ _]?name|surname)$/i);

  let read = (row) => row[0];
  if (full >= 0) read = (row) => row[full];
  else if (first >= 0) read = (row) => [row[first], row[last]].filter(Boolean).join(" ");

  return (full >= 0 || first >= 0 ? rows.slice(1) : rows).map(read).filter(Boolean);
}

/** Typed names: every line is one whole name, commas included. */
export const namesFromLines = (text) =>
  text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
