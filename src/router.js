const { getInfo, getSongs } = require("./handlers");
const { sendJson } = require("./utils");

function router(req, res) {
    const url = new URL(req.url, "http://localhost");
    const path = url.pathname;
    const method = req.method;

    if (path === "/") {
        if (method === "GET") {
            return getInfo(req, res);
        }

        res.setHeader("Allow", "GET");

        return sendJson(res, 405, {
            error: {
                status: 405,
                message: "Method not allowed"
            }
        });
    }

    if (path === "/api/songs") {
        if (method === "GET") {
            return getSongs(req, res, url);
        }

        res.setHeader("Allow", "GET");

        return sendJson(res, 405, {
            error: {
                status: 405,
                message: "Method not allowed"
            }
        });
    }

    return sendJson(res, 404, {
        error: {
            status: 404,
            message: "Route not found"
        }
    });
}

module.exports = { router };