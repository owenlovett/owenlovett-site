// Turns a variable font into a plain (static) one, in memory, for the
// Open Graph image.
//
// Why: the site's JetBrains Mono file is a *variable* font (one file covering
// weights 100–800). The image renderer behind next/og can't read the extra
// variable-font tables and crashes the build. Dropping those tables leaves a
// normal font at the file's default weight (400, Regular), which is what the
// image uses. The font file on disk is not changed.
//
// A font file (TrueType/"sfnt" format) is a 12-byte header, then a 16-byte
// directory entry per table (tag, checksum, offset, length), then the tables.
// We rebuild it with only the tables we keep.

const VARIATION_TABLES = new Set(["fvar", "gvar", "avar", "HVAR", "MVAR", "STAT"]);

export function toStaticFont(font: Buffer): Buffer {
  const numTables = font.readUInt16BE(4);

  const tables: { tag: string; checksum: number; data: Buffer }[] = [];
  for (let i = 0; i < numTables; i++) {
    const entry = 12 + i * 16;
    const tag = font.toString("latin1", entry, entry + 4);
    if (VARIATION_TABLES.has(tag)) continue;
    const offset = font.readUInt32BE(entry + 8);
    const length = font.readUInt32BE(entry + 12);
    tables.push({
      tag,
      checksum: font.readUInt32BE(entry + 4),
      data: font.subarray(offset, offset + length),
    });
  }

  // Header: copy the version, then recompute the binary-search fields the
  // format requires for the new table count.
  const header = Buffer.alloc(12 + tables.length * 16);
  font.copy(header, 0, 0, 4);
  const pow2 = 2 ** Math.floor(Math.log2(tables.length));
  header.writeUInt16BE(tables.length, 4);
  header.writeUInt16BE(pow2 * 16, 6); // searchRange
  header.writeUInt16BE(Math.log2(pow2), 8); // entrySelector
  header.writeUInt16BE(tables.length * 16 - pow2 * 16, 10); // rangeShift

  // Table data, each padded to a 4-byte boundary as the format requires.
  const chunks: Buffer[] = [header];
  let offset = header.length;
  tables.forEach((table, i) => {
    const entry = 12 + i * 16;
    header.write(table.tag, entry, 4, "latin1");
    header.writeUInt32BE(table.checksum, entry + 4);
    header.writeUInt32BE(offset, entry + 8);
    header.writeUInt32BE(table.data.length, entry + 12);
    const padding = (4 - (table.data.length % 4)) % 4;
    chunks.push(table.data, Buffer.alloc(padding));
    offset += table.data.length + padding;
  });

  return Buffer.concat(chunks);
}
