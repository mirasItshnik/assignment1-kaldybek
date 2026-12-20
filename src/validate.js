function validateSong(body, partial = false) {
    const details = [];
    const fields = {};
    for (const key of ["title", "artist", "genre"]) {
        const value = body[key];
        if (value === undefined) {
            if (!partial && key !== "genre") details.push(key + " is required");
        } else if (typeof value !== "string" || (key !== "genre" && !value.trim())) {
            details.push(key + (key === "genre" ? " must be a string" : " must be a non-empty string"));
        } else {
            fields[key] = value.trim();
        }
    }
    if (body.durationSec !== undefined) {
        if (!Number.isInteger(body.durationSec) || body.durationSec <= 0) {
            details.push("durationSec must be a positive integer");
        } else {
            fields.durationSec = body.durationSec;
        }
    }
    return { fields, details };
}

module.exports = { validateSong };
