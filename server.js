const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve HTML file
app.use(express.static(__dirname));

// MongoDB Connection
const url = "mongodb://admin:password@localhost:27017/?authSource=admin";

const client = new MongoClient(url);

let collection;

// Connect to MongoDB
async function connectDB() {
    try {
        await client.connect();

        console.log("Connected to MongoDB");

        const db = client.db("user-accounts");
        collection = db.collection("user");

        console.log("Database Connected");
    }
    catch (err) {
        console.log("MongoDB Connection Error:");
        console.log(err);
    }
}

connectDB();

// Submit Route
app.post("/submit", async (req, res) => {

    console.log("========== FORM SUBMITTED ==========");
    console.log("Received Data:", req.body);

    try {

        const result = await collection.insertOne({
            name: req.body.name,
            email: req.body.email,
            interest: req.body.interest
        });

        console.log("Inserted Successfully");
        console.log(result);

        res.send(`
            <h2>User Saved Successfully</h2>
            <p>The data has been inserted into MongoDB.</p>
            <a href="/">Go Back</a>
        `);

    }
    catch (err) {

        console.log("Insert Error:");
        console.log(err);

        res.status(500).send("Error Saving Data");

    }

});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});