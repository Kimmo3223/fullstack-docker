const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const port = 3000;

const db = new sqlite3.Database(":memory:");

const path = require("path");
app.use(express.static(path.join(__dirname, "public")));

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS locations
    (id INTEGER PRIMARY KEY, name TEXT, lat REAL, lng REAL)`);

    db.run("INSERT INTO locations (name, lat, lng) VALUES (?, ?, ?)", [
        "Helsinki",
        60.1699,
        24.9384,
    ]);
});

app.get("/api/locations", (req, res) => {
    db.all("SELECT * FROM locations", [], (err, rows) => {
        if (err) {
            throw err;
        }
        console.log(rows);
    });
});

const server = app.listen(port, () => {
    console.log("Server running");
});

process.on("SIGINT", () => {
    db.close();
    process.exit(0);
});
