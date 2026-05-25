const express = require("express");
const bodyParser = require("body-parser");
const app = express();

app.set("view engine", "ejs");

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static HTML (optional)
app.use(express.static("public"));

// Route to show form
app.get("/", (req, res) => {
    res.render("form"); // form.ejs
});

// Handle form submission
app.post("/submit", (req, res) => {
    const { name, email } = req.body;

    // Basic validation (don’t skip this in real apps)
    if (!name || !email) {
        return res.send("Invalid input");
    }

    res.render("result", { name, email });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});