import test from "node:test";
import assert from "node:assert/strict";
import { POST } from "../app/api/enquiry/route";
import { getLeadByReference } from "../lib/crm/leads-repository";

test("Local notification contract, fallback, retry, deduplication and talent isolation", async () => {
  // The test runs in its own process. All provider traffic is intercepted.
  delete process.env.DATABASE_URL;
  delete process.env.ENQUIRY_PROVIDER_API_KEY;
  process.env.ENQUIRY_TO_EMAIL = "brief@example.invalid";
  process.env.ENQUIRY_TO_EMAIL_CAREERS = "talent@example.invalid";
  const calls: { to: string[]; key: string; text: string }[] = [];
  let status = 200;
  let receipt = false;
  globalThis.fetch = async (input, init) => {
    assert.equal(input, "https://api.resend.com/emails");
    calls.push({
      ...JSON.parse(String(init?.body)),
      key: new Headers(init?.headers).get("Idempotency-Key"),
    });
    return Response.json(receipt ? { id: "simulated-acceptance" } : {}, {
      status,
    });
  };
  const body = {
    kind: "project",
    name: "Test record",
    email: "sample@example.invalid",
    service: "website-design-development",
    projectType: "web-build",
    project: "rooms-02",
    company: "Test Studio",
    country: "New Zealand",
    sector: "Publishing",
    role: "Editor",
    phone: "+64 000000000",
    budget: "USD 1200",
    timeline: "weeks",
    consent: true,
    brief: "Please scope a new four-page site for a design practice.",
  };
  const send = async (data: object, source = "first") => {
    const response = await POST(
      new Request("http://localhost/api/enquiry", {
        method: "POST",
        headers: { "x-forwarded-for": source },
        body: JSON.stringify(data),
      }),
    );
    return { status: response.status, ...(await response.json()) };
  };
  const unavailable = await send(body);
  assert.equal(unavailable.stored, false);
  assert.equal(unavailable.delivered, false);
  assert.equal(unavailable.leadReference, undefined);
  process.env.ENQUIRY_PROVIDER_API_KEY = "local-test-only";
  status = 503;
  assert.equal((await send(body)).delivered, false);
  status = 200;
  assert.equal((await send(body)).delivered, false);
  receipt = true;
  const result = await send(body);
  assert.equal(result.delivered, true);
  assert.ok(result.leadReference);
  assert.deepEqual(calls[2].to, ["brief@example.invalid"]);
  assert.match(calls[2].text, /web-build/);
  for (const [key, value] of Object.entries(body)) {
    if (key === "kind") continue;
    assert.ok(
      calls[2].text.includes(
        value === true ? "Consent to contact: Yes" : String(value),
      ),
      "Provider must receive " + key,
    );
  }
  assert.equal(calls[2].key, calls[1].key);
  const repeat = await send(body);
  assert.equal(repeat.duplicate, true);
  assert.equal(repeat.leadReference, result.leadReference);
  assert.equal(calls.length, 3);
  assert.equal((await send(body)).status, 429);
  const talent = await send(
    {
      ...body,
      kind: "talent",
      discipline: "other",
      projectType: undefined,
      service: undefined,
    },
    "second",
  );
  assert.equal(talent.delivered, true);
  assert.deepEqual(calls[3].to, ["talent@example.invalid"]);
  assert.notEqual(calls[3].key, calls[2].key);
  assert.notEqual(talent.leadReference, result.leadReference);
  assert.equal(
    (await getLeadByReference(talent.leadReference))?.serviceLine,
    "talent",
  );
  assert.equal(
    (await getLeadByReference(result.leadReference))?.serviceLine,
    body.service,
  );
  assert.equal((await send({ ...body, consent: false }, "second")).status, 422);
  assert.equal(calls.length, 4);
});
