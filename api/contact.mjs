import home from "../src/data/content/home.json" with { type: "json" };

const emailPattern = /^[^\s@<>(),;:"\\[\]]+@[^\s@<>(),;:"\\[\]]+\.[^\s@<>(),;:"\\[\]]+$/;
const maxBodyBytes = 40000;

function response(body, status = 200, headers = {}) {
    return Response.json(body, {
        status,
        headers: { "Cache-Control": "no-store", ...headers },
    });
}

export default {
    async fetch(request) {
        if (request.method !== "POST") {
            return response({ error: "Method not allowed." }, 405, { Allow: "POST" });
        }
        if (request.headers.get("origin") !== new URL(request.url).origin) {
            return response({ error: "Invalid request origin." }, 403);
        }
        if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
            return response({ error: "Expected JSON." }, 415);
        }
        const contentLength = request.headers.get("content-length");
        if (contentLength && Number(contentLength) > maxBodyBytes) {
            return response({ error: "Request is too large." }, 413);
        }

        let payload;
        try {
            const body = await request.text();
            if (Buffer.byteLength(body, "utf8") > maxBodyBytes) {
                return response({ error: "Request is too large." }, 413);
            }
            payload = JSON.parse(body);
        } catch {
            return response({ error: "Invalid JSON." }, 400);
        }

        if (typeof payload?.name !== "string" || typeof payload?.email !== "string" ||
            typeof payload?.message !== "string") {
            return response({ error: "Name, email, and message are required." }, 400);
        }
        const name = payload.name.trim();
        const email = payload.email.trim();
        const message = payload.message.trim();
        if (!name || name.length > 100 || /[\r\n]/.test(name) ||
            email.length > 254 || !emailPattern.test(email) ||
            !message || message.length > 5000) {
            return response({ error: "Please enter a valid name, email, and message." }, 400);
        }

        const apiKey = process.env.RESEND_API_KEY?.trim();
        const from = process.env.CONTACT_FROM_EMAIL?.trim();
        const to = typeof home.contactInfo?.email === "string" ? home.contactInfo.email.trim() : "";
        if (!apiKey || /[\r\n]/.test(apiKey) || !from || /[\r\n]/.test(from) ||
            to.length > 254 || !emailPattern.test(to)) {
            console.error("Contact email is not configured: check RESEND_API_KEY, CONTACT_FROM_EMAIL, and the CMS contact email.");
            return response({ error: "Contact email is not configured." }, 503);
        }

        let providerResponse;
        try {
            providerResponse = await fetch("https://api.resend.com/emails", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${apiKey}`,
                    "Content-Type": "application/json",
                    "User-Agent": "PrimaSoft-Contact/1.0",
                },
                body: JSON.stringify({
                    from,
                    to: [to],
                    reply_to: email,
                    subject: "New website inquiry",
                    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
                }),
                signal: AbortSignal.timeout(10000),
            });
        } catch {
            console.error("Contact email provider could not be reached.");
            return response({ error: "Could not confirm submission. Please try again later." }, 502);
        }
        if (!providerResponse.ok) {
            console.error(`Contact email provider rejected the request (status ${providerResponse.status}).`);
            return response({ error: "Could not send inquiry. Please try again later." }, 502);
        }

        let result;
        try {
            result = await providerResponse.json();
        } catch {
            console.error("Contact email provider returned an invalid response.");
            return response({ error: "Could not confirm submission. Please try again later." }, 502);
        }
        if (typeof result?.id !== "string" || !result.id) {
            console.error("Contact email provider did not confirm acceptance.");
            return response({ error: "Could not confirm submission. Please try again later." }, 502);
        }
        return response({ sent: true });
    },
};
