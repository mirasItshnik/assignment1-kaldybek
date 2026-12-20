# Songs REST API

Miras Kaldybek · SE-2533 · Student ID last digit 7 · Variant 7 (Songs)

## Run locally

Use Node.js LTS 22 or newer with npm. From the project root run:

```sh
npm install
npm start
```

For automatic restarts, stop the server with Ctrl+C and run `npm run dev`.
The default port is 3000. Set PORT to override it. The API uses built-in Node.js modules and stores records in `data/songs.json`. A missing file is initialized with an empty array.

## Endpoints

Run these examples in Bash or Git Bash. After POST, set `id` to the returned data.id with `id='your-uuid'`. Use that test ID for the remaining requests.

| Method and path | Result | Example |
|---|---|---|
| GET / | 200 API info | `curl -i http://localhost:3000/` |
| GET /api/songs | 200 count and data | `curl -i "http://localhost:3000/api/songs?artist=eminem"` |
| POST /api/songs | 201 created record and Location | `curl -i -H 'Content-Type: application/json' -d '{"title":"Demo","artist":"Miras","genre":"Pop","durationSec":90}' http://localhost:3000/api/songs` |
| GET /api/songs/:id | 200 one record | `curl -i "http://localhost:3000/api/songs/$id"` |
| PUT /api/songs/:id | 200 full replacement | `curl -i -X PUT -H 'Content-Type: application/json' -d '{"title":"Demo 2","artist":"Miras"}' "http://localhost:3000/api/songs/$id"` |
| PATCH /api/songs/:id | 200 partial update | `curl -i -X PATCH -H 'Content-Type: application/json' -d '{"durationSec":150}' "http://localhost:3000/api/songs/$id"` |
| DELETE /api/songs/:id | 204 empty response | `curl -i -X DELETE "http://localhost:3000/api/songs/$id"` |

POST and PUT require non-empty title and artist strings. Optional fields are genre (string) and durationSec (positive integer). PATCH validates only submitted fields. The server manages id, createdAt and updatedAt and ignores unknown fields. The artist filter uses a case-insensitive exact match. Omit the query to list all songs.

## Postman

Import `postman/assignment1.postman_collection.json`. Run requests 01–11 in order on port 3000. Request 03 saves the test ID. Request 07 deletes that test song. The last four requests expect 400 (invalid JSON), 400 (validation), 404 (deleted record) and 405 (unsupported method).

## AI usage statement

I used ChatGPT as a learning and development assistant to understand Node.js concepts, help implement API functionality, resolve errors, and prepare tests and documentation. I reviewed the suggested code and tested the API independently using Postman.
