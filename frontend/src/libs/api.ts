// src/libs/api.ts

const BASE_URL = process.env.REACT_APP_API_BASE_URL || "http://localhost:5000/api";

export function authHeaders(extra: Record<string, string> = {}) {
    return {
        "Content-Type": "application/json",
        ...extra,
    };
}

export async function apiGet(path: string) {
    const res = await fetch(`${BASE_URL}${path}`, {
        method: "GET",
        headers: authHeaders(),
    });
    return res.json();
}

export async function apiPost(path: string, body: any) {
    const res = await fetch(`${BASE_URL}${path}`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify(body),
    });
    return res.json();
}
const REACT_APP_API_BASE_URL = "http://localhost:5000/api";