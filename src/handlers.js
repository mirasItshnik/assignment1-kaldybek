const { sendJson } = require("./utils");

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

module.exports = { getInfo };