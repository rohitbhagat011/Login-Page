const mysql = require("mysql2");
const bcrypt = require("bcrypt");

const db = mysql.createConnection({
    host: "localhost",
    user: "appuser",
    password: "password123",
    database: "login_system"
});

async function addUser(email, password) {
    const hashed = await bcrypt.hash(password, 10);

    db.query("INSERT INTO users (email, password) VALUES (?, ?)",
        [email, hashed],
        (err, result) => {
            if (err) throw err;
            console.log("User added!");
            process.exit();
        });
}

addUser("test@example.com", "12345");
