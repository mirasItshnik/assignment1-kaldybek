const http = require("http");
const { router } = require("./router");
const { sendError } = require("./utils");

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
    const start = Date.now();
    res.on("finish", () => {
        const duration = Date.now() - start;
        console.log(
            `[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${duration}ms`
        );
    });

    try {
        await router(req, res);
    } catch (error) {
        console.error(error);
        if (!res.headersSent) {
            sendError(res, 500, "Internal server error");
        } else if (!res.writableEnded) {
            res.end();
        }
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
