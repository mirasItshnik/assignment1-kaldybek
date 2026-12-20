const { randomUUID } = require("crypto");
const { readAll, writeAll } = require("./storage");
const { sendJson, sendError, parseBody } = require("./utils");
const { validateSong } = require("./validate");

function getInfo(req, res) {
    sendJson(res, 200, {
        name: "Miras Kaldybek", group: "SE-2533", variant: 7, resource: "Songs",
        endpoints: [
            "GET /", "GET /api/songs", "GET /api/songs/:id",
            "POST /api/songs", "PUT /api/songs/:id",
            "PATCH /api/songs/:id", "DELETE /api/songs/:id"
        ]
    });
}

async function getSongs(req, res, url) {
    let songs = await readAll();
    const artist = url.searchParams.get("artist");
    if (artist !== null) {
        songs = songs.filter(song => song.artist.toLowerCase() === artist.toLowerCase());
    }
    sendJson(res, 200, { count: songs.length, data: songs });
}

async function getSongById(req, res, id) {
    const songs = await readAll();
    const song = songs.find(item => item.id === id);
    if (!song) return sendError(res, 404, "Song not found");
    sendJson(res, 200, { data: song });
}

// Serialize file updates so simultaneous POST requests keep both songs.
let pending = Promise.resolve();

async function createSong(req, res) {
    let body;
    try {
        body = await parseBody(req);
    } catch (error) {
        if (error instanceof SyntaxError) return sendError(res, 400, "Invalid JSON");
        throw error;
    }
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return sendError(res, 400, "Body must be a JSON object");
    }
    const { fields, details } = validateSong(body);
    if (details.length) return sendError(res, 400, "Validation failed", details);

    const now = new Date().toISOString();
    const song = { id: randomUUID(), ...fields, createdAt: now, updatedAt: now };
    const save = pending.then(async () => {
        const songs = await readAll();
        songs.push(song);
        await writeAll(songs);
    });
    pending = save.catch(() => {}); // Keep the queue usable after a failed write.
    await save;
    res.setHeader("Location", "/api/songs/" + song.id);
    sendJson(res, 201, { data: song });
}

module.exports = { getInfo, getSongs, getSongById, createSong };
