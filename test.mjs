import fetch from "node-fetch";

async function run() {
    console.log("Starting test...");
    try {
        const login = await fetch("http://localhost:3001/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: "mama@negocio.com", password: "Password123" })
        });
        const data = await login.json();
        const token = data.token;
        console.log("Token:", token.substring(0, 15) + "...");

        const usersRes = await fetch("http://localhost:3001/api/auth/users", {
            headers: { Authorization: `Bearer ${token}` }
        });
        const users = await usersRes.json();
        const target = users.find(u => u.email === "test1@google.com");

        if (!target) return console.log("User not found");
        console.log("Target user:", target.id);

        const deleteRes = await fetch(`http://localhost:3001/api/auth/users/${target.id}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` }
        });

        console.log("Delete Status:", deleteRes.status);
        console.log("Delete Body:", await deleteRes.text());
    } catch (e) {
        console.error("Script error:", e);
    }
}

run();
