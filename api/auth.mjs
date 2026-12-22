import { createHash, timingSafeEqual } from "node:crypto";
import { errors, jwtVerify, SignJWT } from "jose";

const cookieName = "__Host-primasoft-jobs";
const sessionSeconds = 8 * 60 * 60;

function response(body, status = 200, headers = {}) {
    return Response.json(body, {
        status,
        headers: { "Cache-Control": "no-store", ...headers },
    });
}

function matches(left, right) {
    const digest = (value) => createHash("sha256").update(value).digest();
    return timingSafeEqual(digest(left), digest(right));
}

function cookieValue(request) {
    const cookies = request.headers.get("cookie")?.split(";") ?? [];
    return cookies.map((cookie) => cookie.trim())
        .find((cookie) => cookie.startsWith(`${cookieName}=`))
        ?.slice(cookieName.length + 1);
}

export default {
    async fetch(request) {
        const username = process.env.JOBS_LOGIN_USERNAME;
        const password = process.env.JOBS_LOGIN_PASSWORD;
        const secret = process.env.JOBS_SESSION_SECRET;
        if (!username || !password || !secret || Buffer.byteLength(secret) < 32) {
            console.error("Jobs login is not configured: set the server-side credentials and a session secret of at least 32 bytes.");
            return response({ error: "Login is not configured." }, 503);
        }

        const key = new TextEncoder().encode(secret);
        if (request.method === "GET") {
            const token = cookieValue(request);
            if (!token) return response({ authenticated: false });
            try {
                await jwtVerify(token, key, {
                    algorithms: ["HS256"],
                    issuer: "primasoft-jobs",
                    audience: "primasoft-jobs",
                });
                return response({ authenticated: true });
            } catch (error) {
                if (error instanceof errors.JOSEError) {
                    return response({ authenticated: false });
                }
                console.error("Jobs session verification failed.", error);
                return response({ error: "Could not verify the session." }, 500);
            }
        }

        if (request.method !== "POST" && request.method !== "DELETE") {
            return response({ error: "Method not allowed." }, 405, { Allow: "GET, POST, DELETE" });
        }
        if (request.headers.get("origin") !== new URL(request.url).origin) {
            return response({ error: "Invalid request origin." }, 403);
        }
        const cookieOptions = "Path=/; HttpOnly; Secure; SameSite=Strict";
        if (request.method === "DELETE") {
            return response({ authenticated: false }, 200, {
                "Set-Cookie": `${cookieName}=; ${cookieOptions}; Max-Age=0`,
            });
        }
        if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
            return response({ error: "Expected JSON." }, 415);
        }

        let credentials;
        try {
            credentials = await request.json();
        } catch {
            return response({ error: "Invalid JSON." }, 400);
        }
        if (typeof credentials?.username !== "string" || typeof credentials?.password !== "string") {
            return response({ error: "Username and password are required." }, 400);
        }
        const usernameMatches = matches(credentials.username, username);
        const passwordMatches = matches(credentials.password, password);
        if (!usernameMatches || !passwordMatches) {
            return response({ error: "Invalid username or password." }, 401);
        }

        const token = await new SignJWT({})
            .setProtectedHeader({ alg: "HS256" })
            .setIssuer("primasoft-jobs")
            .setAudience("primasoft-jobs")
            .setIssuedAt()
            .setExpirationTime(`${sessionSeconds}s`)
            .sign(key);
        return response({ authenticated: true }, 200, {
            "Set-Cookie": `${cookieName}=${token}; ${cookieOptions}; Max-Age=${sessionSeconds}`,
        });
    },
};
