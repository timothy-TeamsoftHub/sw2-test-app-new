import { API_BASE_URL } from "./config.js";

// Example: login request
async function login(email, password) {
    const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });
    if (!res.ok) {
        alert("Login failed");
        return null;
    }
    const data = await res.json();
    localStorage.setItem("token", data.token);
    return data;
}

// Example: fetch lessons with auth
async function fetchLessons() {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_BASE_URL}/api/lessons`, {
        headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) throw new Error("Failed to load lessons");
    return res.json();
}

window.addEventListener("DOMContentLoaded", () => {
    console.log("Frontend wired to API at", API_BASE_URL);
});
