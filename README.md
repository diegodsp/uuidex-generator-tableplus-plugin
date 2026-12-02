# What is this

This is a TablePlus Plugin, [forked](https://github.com/TablePlus/uuid-generator). Install it and you will have these items in the cell context menu:

| Menu | Output | Column type |
|---|---|---|
| `Generate UUID4 Binary (MySQL)` | `x'4EE34C6CC2074668879EFCABADB332DD'` (UUID v4) | MySQL `binary(16)` |
| `Generate UUIDv7 Binary (MySQL)` | `x'01A23769AB3B7B0AAC5305238F1AE7F3'` (UUID v7) | MySQL `binary(16)` |
| `Generate UUIDv7 (PostgreSQL)` | `01a23769-ad5b-752f-aa99-11864cca0ce3` (UUID v7) | PostgreSQL `uuid` |

And these in the main menu `Plugin`, to use while writing SQL in the query editor. The value is inserted at the cursor, or replaces the selected text:

| Menu | Shortcut | Inserts |
|---|---|---|
| `Insert UUIDv7` | `⌃ U` | `x'01A2...'` on MySQL/MariaDB, `'01a2...-...'` on any other driver |
| `Insert UUIDv7 Binary (MySQL)` | | `x'01A23769AB3B7B0AAC5305238F1AE7F3'` |
| `Insert UUIDv7 (PostgreSQL)` | | `'01a23769-ad5b-752f-aa99-11864cca0ce3'` |
| `Insert UUID4 Binary (MySQL)` | | `x'4EE34C6CC2074668879EFCABADB332DD'` |

UUID v7 ([RFC 9562](https://www.rfc-editor.org/rfc/rfc9562)) starts with a 48-bit Unix timestamp in milliseconds, so values sort by creation time, which keeps B-tree indexes compact.

The binary literal keeps the natural byte order. Do **not** read it back with MySQL `BIN_TO_UUID(col, 1)`: the swap flag is meant for UUID v1 and scrambles v7. Use `BIN_TO_UUID(col)`.

# Support

TablePlus build 272 and above.

# How to use

1. Open a connection.
2. Open a table.
3. Click on a cell.
4. Click on one of the `Generate ...` items in the menu.

In the query editor, put the cursor where the UUID goes and press `⌃ U` (or pick an `Insert ...` item in the `Plugin` menu).

# Build

```
cd UUIDExGenerator.tableplusplugin
npm ci
npm run build
```

Sources live in `src/`: `uuid.js` (generators and formatters), `applyToCell.js` (writes the value into the clicked cell), `insertInEditor.js` (inserts at the editor cursor) and `main.js`, which exposes one global handler per menu item. Everything is bundled into a single `uuidEx.js`. The build script sets `--openssl-legacy-provider` because webpack 4 fails on Node 17+ without it.
