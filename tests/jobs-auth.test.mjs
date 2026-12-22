import assert from "node:assert/strict";
import { test } from "node:test";
import { SignJWT } from "jose";
import auth from "../api/auth.mjs";

const origin = "https://example.test";
const username = "test-user";
const password = "test-password-not-used-in-production";
const secret = "test-session-secret-at-least-32-bytes";
const variableNames = ["JOBS_LOGIN_USERNAME", "JOBS_LOGIN_PASSWORD", "JOBS_SESSION_SECRET"];

function request(method, options = {}) {
    return new Request(`${origin}/api/auth`, {
        method,
        headers: {
            origin,
            ...(options.body ? { "content-type": "application/json" } : {}),
            ...options.headers,
        },
        body: options.body,
    });
}

test("jobs login validates configuration, credentials, sessions and sign-out", async () => {
    const previous = variableNames.map((name) => process.env[name]);
    try {
        delete process.env.JOBS_LOGIN_USERNAME;
        delete process.env.JOBS_LOGIN_PASSWORD;
        delete process.env.JOBS_SESSION_SECRET;
        assert.equal((await auth.fetch(request("GET"))).status, 503);

        process.env.JOBS_LOGIN_USERNAME = username;
        process.env.JOBS_LOGIN_PASSWORD = password;
        process.env.JOBS_SESSION_SECRET = secret;
        const signedOut = await auth.fetch(request("GET"));
        assert.deepEqual(await signedOut.json(), { authenticated: false });

        const invalid = await auth.fetch(request("POST", {
            body: JSON.stringify({ username, password: "wrong" }),
        }));
        assert.equal(invalid.status, 401);
        assert.equal(invalid.headers.get("set-cookie"), null);

        const login = await auth.fetch(request("POST", {
            body: JSON.stringify({ username, password }),
        }));
        assert.equal(login.status, 200);
        assert.deepEqual(await login.json(), { authenticated: true });
        const cookie = login.headers.get("set-cookie");
        assert.match(cookie, /HttpOnly; Secure; SameSite=Strict/);
        assert.match(cookie, /Max-Age=28800/);
        assert.equal(login.headers.get("cache-control"), "no-store");

        const session = await auth.fetch(request("GET", { headers: { cookie } }));
        assert.deepEqual(await session.json(), { authenticated: true });

        const expired = await new SignJWT({})
            .setProtectedHeader({ alg: "HS256" })
            .setIssuer("primasoft-jobs")
            .setAudience("primasoft-jobs")
            .setExpirationTime("1 second ago")
            .sign(new TextEncoder().encode(secret));
        const expiredSession = await auth.fetch(request("GET", {
            headers: { cookie: `__Host-primasoft-jobs=${expired}` },
        }));
        assert.deepEqual(await expiredSession.json(), { authenticated: false });
        const forged = await auth.fetch(request("GET", {
            headers: { cookie: "__Host-primasoft-jobs=invalid" },
        }));
        assert.deepEqual(await forged.json(), { authenticated: false });

        const foreignRequest = await auth.fetch(request("POST", {
            headers: { origin: "https://other.example" },
            body: JSON.stringify({ username, password }),
        }));
        assert.equal(foreignRequest.status, 403);
        assert.equal((await auth.fetch(request("POST", { body: "{" }))).status, 400);
        assert.equal((await auth.fetch(request("PUT"))).status, 405);

        const logout = await auth.fetch(request("DELETE"));
        assert.equal(logout.status, 200);
        assert.match(logout.headers.get("set-cookie"), /Max-Age=0/);
        assert.deepEqual(await logout.json(), { authenticated: false });
    } finally {
        variableNames.forEach((name, index) => {
            if (previous[index] === undefined) delete process.env[name];
            else process.env[name] = previous[index];
        });
    }
});
