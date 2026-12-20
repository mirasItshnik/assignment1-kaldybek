const { randomUUID } = require("crypto");
const { readAll, writeAll, withSongs } = require("./storage");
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

async function readFields(req, res, partial = false) {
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
    const { fields, details } = validateSong(body, partial);
    if (details.length) return sendError(res, 400, "Validation failed", details);
    return fields;
}

async function createSong(req, res) {
    const fields = await readFields(req, res);
    if (!fields) return;
    const now = new Date().toISOString();
    const song = { id: randomUUID(), ...fields, createdAt: now, updatedAt: now };
    await withSongs(async songs => {
        songs.push(song);
        await writeAll(songs);
    });
    res.setHeader("Location", "/api/songs/" + song.id);
    sendJson(res, 201, { data: song });
}

function replaceSong(req, res, id) {
    return updateSong(req, res, id, false);
}

function patchSong(req, res, id) {
    return updateSong(req, res, id, true);
}

async function updateSong(req, res, id, partial) {
    // Check existence before parsing the body, as required for PUT and PATCH.
    const current = await readAll();
    if (!current.some(song => song.id === id)) {
        return sendError(res, 404, "Song not found");
    }
    const fields = await readFields(req, res, partial);
    if (!fields) return;

    return withSongs(async songs => {
        // A DELETE may have completed while the body was arriving.
        const index = songs.findIndex(song => song.id === id);
        if (index === -1) return sendError(res, 404, "Song not found");
        const old = songs[index];
        const base = partial ? old : { id, createdAt: old.createdAt };
        songs[index] = { ...base, ...fields, updatedAt: new Date().toISOString() };
        await writeAll(songs);
        sendJson(res, 200, { data: songs[index] });
    });
}

function deleteSong(req, res, id) {
    return withSongs(async songs => {
        const index = songs.findIndex(song => song.id === id);
        if (index === -1) return sendError(res, 404, "Song not found");
        songs.splice(index, 1);
        await writeAll(songs);
        res.writeHead(204);
        res.end();
    });
}

module.exports = { getInfo, getSongs, getSongById, createSong, replaceSong, patchSong, deleteSong };
