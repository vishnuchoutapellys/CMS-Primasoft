import assert from "node:assert/strict";
import { test } from "node:test";
import contact from "../api/contact.mjs";
import home from "../src/data/content/home.json" with { type: "json" };

const origin = "https://example.test";
const validPayload = { name: "Test Visitor", email: "visitor@example.test", message: "Please contact me.\nThank you." };

function request(options = {}) {
    return new Request(`${origin}/api/contact`, {
        method: options.method ?? "POST",
        headers: {
            origin,
            "content-type": "application/json",
            ...options.headers,
        },
        body: options.body === undefined ? JSON.stringify(validPayload) : options.body,
    });
}

test("contact endpoint validates requests and sends inquiries through Resend", async () => {
    const previousKey = process.env.RESEND_API_KEY;
    const previousFrom = process.env.CONTACT_FROM_EMAIL;
    const previousRecipient = home.contactInfo.email;
    const previousFetch = globalThis.fetch;
    const calls = [];
    try {
        process.env.RESEND_API_KEY = "test-api-key";
        process.env.CONTACT_FROM_EMAIL = "Website <website@example.test>";
        globalThis.fetch = async (url, options) => {
            calls.push({ url, options });
            return Response.json({ id: "test-message-id" });
        };

        const sent = await contact.fetch(request());
        assert.equal(sent.status, 200);
        assert.equal(sent.headers.get("cache-control"), "no-store");
        assert.deepEqual(await sent.json(), { sent: true });
        assert.equal(calls.length, 1);
        assert.equal(calls[0].url, "https://api.resend.com/emails");
        assert.equal(calls[0].options.headers.Authorization, "Bearer test-api-key");
        assert.ok(calls[0].options.headers["User-Agent"]);
        assert.deepEqual(JSON.parse(calls[0].options.body), {
            from: "Website <website@example.test>",
            to: [previousRecipient],
            reply_to: validPayload.email,
            subject: "New website inquiry",
            text: "Name: Test Visitor\nEmail: visitor@example.test\n\nMessage:\nPlease contact me.\nThank you.",
        });

        home.contactInfo.email = "edited@example.test";
        assert.equal((await contact.fetch(request())).status, 200);
        assert.deepEqual(JSON.parse(calls.at(-1).options.body).to, ["edited@example.test"]);
        const callsBeforeInvalid = calls.length;
        for (const payload of [
            { ...validPayload, name: " " },
            { ...validPayload, name: "name\ninjected" },
            { ...validPayload, email: "visitor@example.test\nBcc: other@example.test" },
            { ...validPayload, email: "not-an-email" },
            { ...validPayload, message: "x".repeat(5001) },
            { ...validPayload, message: null },
        ]) {
            assert.equal((await contact.fetch(request({ body: JSON.stringify(payload) }))).status, 400);
        }
        assert.equal((await contact.fetch(request({ body: "{" }))).status, 400);
        assert.equal((await contact.fetch(request({ body: "x".repeat(40001) }))).status, 413);
        assert.equal((await contact.fetch(request({ headers: { origin: "https://foreign.example" } }))).status, 403);
        assert.equal((await contact.fetch(request({ headers: { "content-type": "text/plain" } }))).status, 415);
        assert.equal((await contact.fetch(request({ method: "PUT" }))).status, 405);
        assert.equal(calls.length, callsBeforeInvalid);

        delete process.env.RESEND_API_KEY;
        assert.equal((await contact.fetch(request())).status, 503);
        process.env.RESEND_API_KEY = "test-api-key";
        delete process.env.CONTACT_FROM_EMAIL;
        assert.equal((await contact.fetch(request())).status, 503);
        process.env.CONTACT_FROM_EMAIL = "website@example.test";
        home.contactInfo.email = "invalid";
        assert.equal((await contact.fetch(request())).status, 503);
        assert.equal(calls.length, callsBeforeInvalid);
        home.contactInfo.email = previousRecipient;

        globalThis.fetch = async () => Response.json({ error: "quota" }, { status: 429 });
        assert.equal((await contact.fetch(request())).status, 502);
        globalThis.fetch = async () => Response.json({});
        assert.equal((await contact.fetch(request())).status, 502);
        globalThis.fetch = async () => { throw new Error("network error"); };
        assert.equal((await contact.fetch(request())).status, 502);
    } finally {
        if (previousKey === undefined) delete process.env.RESEND_API_KEY;
        else process.env.RESEND_API_KEY = previousKey;
        if (previousFrom === undefined) delete process.env.CONTACT_FROM_EMAIL;
        else process.env.CONTACT_FROM_EMAIL = previousFrom;
        home.contactInfo.email = previousRecipient;
        globalThis.fetch = previousFetch;
    }
});
