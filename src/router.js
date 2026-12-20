const { getInfo } = require("./handlers");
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
            error: "Method not allowed"
        });
    }

    return sendJson(res, 404, {
        error: "Route not found"
    });
}

module.exports = { router };