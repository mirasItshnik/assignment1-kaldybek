const fs = require("fs/promises");
const path = require("path");
const file = path.join(__dirname, "..", "data", "songs.json");

async function readAll() {
    try {
        return JSON.parse(await fs.readFile(file, "utf8"));
    } catch (error) {
        if (error.code !== "ENOENT") throw error;
        await fs.mkdir(path.dirname(file), { recursive: true });
        try {
            await fs.writeFile(file, "[]", { flag: "wx" });
        } catch (creationError) {
            if (creationError.code !== "EEXIST") throw creationError;
        }
        return JSON.parse(await fs.readFile(file, "utf8"));
    }
}

async function writeAll(songs) {
    const temp = file + ".tmp";
    await fs.writeFile(temp, JSON.stringify(songs, null, 2), "utf8");
    await fs.rename(temp, file);
}

// Run read-modify-write operations one at a time.
let pending = Promise.resolve();
function withSongs(operation) {
    const result = pending.then(async () => operation(await readAll()));
    pending = result.catch(() => {}); // Later operations can still run after a failure.
    return result;
}

module.exports = { readAll, writeAll, withSongs };
