function sendJson(res, status, body) {
    res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(body));
}

function sendError(res, status, message, details) {
    const error = { status, message };
    if (details) error.details = details;
    sendJson(res, status, { error });
}

async function parseBody(req) {
    req.setEncoding("utf8");
    let text = "";
    for await (const chunk of req) text += chunk;
    return JSON.parse(text);
}

module.exports = { sendJson, sendError, parseBody };
