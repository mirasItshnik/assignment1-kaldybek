const { sendJson } = require("./utils");
const { readAll } = require("./storage");

function getInfo(req, res) {
    sendJson(res, 200, {
        name: "Miras Kaldybek",
        group: "SE-2533",
        variant: 7,
        resource: "Songs",
        endpoints: [
            "GET /",
            "GET /api/songs",
            "GET /api/songs/:id",
            "POST /api/songs",
            "PUT /api/songs/:id",
            "PATCH /api/songs/:id",
            "DELETE /api/songs/:id"
        ]
    });
}

async function getSongs(req, res, url) {
    let songs = await readAll();

    const artist = url.searchParams.get("artist");

    if (artist !== null) {
        songs = songs.filter(song =>
            song.artist.toLowerCase() === artist.toLowerCase()
        );
    }

    sendJson(res, 200, {
        count: songs.length,
        data: songs
    });
}

module.exports = { getInfo, getSongs };