type CsvCell = string | number;

function encodeCell(value: CsvCell): string {
  const text = String(value);
  // Spreadsheet apps may interpret quoted text as a formula.
  const safe = typeof value === "string" && /^(?:\s*[=+\-@]|[\t\r\n])/.test(text)
    ? "'" + text
    : text;
  return '"' + safe.replace(/"/g, '""') + '"';
}

export function serializeCsv(rows: readonly (readonly CsvCell[])[]): string {
  return rows.map((row) => row.map(encodeCell).join(",")).join("\r\n");
}
