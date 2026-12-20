const { getInfo, getSongs, getSongById, createSong, replaceSong, patchSong, deleteSong } = require("./handlers");
const { sendError } = require("./utils");

function notAllowed(res, methods) {
    res.setHeader("Allow", methods);
    sendError(res, 405, "Method not allowed");
}

function router(req, res) {
    const url = new URL(req.url, "http://localhost");
    const path = url.pathname;
    const method = req.method;

    if (path === "/") {
        if (method === "GET") return getInfo(req, res);
        return notAllowed(res, "GET");
    }
    if (path === "/api/songs") {
        if (method === "GET") return getSongs(req, res, url);
        if (method === "POST") return createSong(req, res);
        return notAllowed(res, "GET, POST");
    }
    const match = path.match(/^\/api\/songs\/([^/]+)$/);
    if (match) {
        if (method === "GET") return getSongById(req, res, match[1]);
        if (method === "PUT") return replaceSong(req, res, match[1]);
        if (method === "PATCH") return patchSong(req, res, match[1]);
        if (method === "DELETE") return deleteSong(req, res, match[1]);
        return notAllowed(res, "GET, PUT, PATCH, DELETE");
    }
    return sendError(res, 404, "Route not found");
}

module.exports = { router };
