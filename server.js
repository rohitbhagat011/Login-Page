const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// DATABASE CONNECTION
const db = mysql.createConnection({
    host: "localhost",
    user: "appuser",
    password: "password123",
    database: "login_system"
});

// LOGIN ROUTE
app.post("/login", (req, res) => {
    const email = req.body.email;
    const password = req.body.password;

    db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
        if (err) throw err;

        if (result.length === 0) {
            return res.send("❌ Invalid Email or Password");
        }

        const match = await bcrypt.compare(password, result[0].password);

        if (match) {
            res.send("✅ Login Successful!");
        } else {
            res.send("❌ Invalid Email or Password");
        }
    });
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));
