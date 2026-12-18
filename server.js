const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    throw new Error("Set the MONGODB_URI environment variable before starting the server.");
}

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(__dirname));

const client = new MongoClient(MONGODB_URI);
let collection;

async function startServer() {
    try {
        await client.connect();
        collection = client.db("user-accounts").collection("user");
        console.log("Connected to MongoDB");

        app.post("/submit", async (req, res) => {
            try {
                await collection.insertOne({
                    name: req.body.name,
                    email: req.body.email,
                    interest: req.body.interest
                });
                res.send('<h2>User saved successfully</h2><p>The data was inserted into MongoDB.</p><a href="/">Go back</a>');
            } catch (err) {
                console.error("Insert error:", err);
                res.status(500).send("Error saving data");
            }
        });

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error("Could not connect to MongoDB:", err);
        process.exitCode = 1;
    }
}

startServer();
