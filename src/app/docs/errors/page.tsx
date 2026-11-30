import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { CodeTabs } from "@/components/docs/CodeTabs";
import { DocPage } from "@/components/docs/DocPage";
import { ParamTable } from "@/components/docs/ParamTable";
import { BASE_URL } from "@/components/docs/shared";
import { MAX_AUDIO_BYTES } from "@/lib/config";

export const metadata: Metadata = { title: "Errors" };

const ERRORS = [
  {
    type: "invalid_request_error",
    status: 400,
    desc: "The request is malformed or a value is invalid: not multipart, a bad charts array, an unknown difficulty, model or rerank, an unreadable or too-long song, or asking for the result before the job has succeeded.",
  },
  {
    type: "authentication_error",
    status: 401,
    desc: "The API key is missing, malformed or revoked.",
  },
  {
    type: "insufficient_credits_error",
    status: 402,
    desc: "Your balance is lower than the cost of the request.",
  },
  {
    type: "permission_error",
    status: 403,
    desc: "The key is valid, but your Discord account no longer has access to the closed beta.",
  },
  {
    type: "not_found_error",
    status: 404,
    desc: "No such chart job on your account, an unknown endpoint, or a result that has expired.",
  },
  {
    type: "request_too_large",
    status: 413,
    desc: `The audio file is over the ${MAX_AUDIO_BYTES / 1024 / 1024} MB limit.`,
  },
  {
    type: "rate_limit_error",
    status: 429,
    desc: "You already have a chart in progress. Wait for it to finish or cancel it.",
  },
  { type: "api_error", status: 500, desc: "Something went wrong on our side. Try again later." },
  {
    type: "origin_unavailable_error",
    status: 503,
    desc: "The chart service is offline or not reachable right now. Try again later.",
  },
];

export default function ErrorsPage() {
  return (
    <DocPage
      toc={[
        { id: "shape", label: "Error shape" },
        { id: "types", label: "Error types" },
        { id: "request-id", label: "The request-id header" },
        { id: "handling", label: "Handling errors" },
      ]}
    >
      <h1>
        <span className="hl-lead">Errors.</span>{" "}
        <span className="hl-rest">One shape, a type you can switch on.</span>
      </h1>
      <p>
        Failed requests return a non-2xx status and a JSON body in the same shape every time.
      </p>

      <h2 id="shape">Error shape</h2>
      <CodeBlock
        label="402"
        code={`{
  "type": "error",
  "error": {
    "type": "insufficient_credits_error",
    "message": "..."
  }
}`}
      />
      <p>
        Branch on <code>error.type</code>, not on the message. Messages are for people and may change.
      </p>

      <h2 id="types">Error types</h2>
      <ParamTable
        caption="Error types and statuses"
        rows={ERRORS.map((e) => ({
          name: e.type,
          type: String(e.status),
          desc: e.desc,
        }))}
      />
      <p>
        An <code>origin_unavailable_error</code> is a good candidate for a retry with backoff. For{" "}
        <code>insufficient_credits_error</code>, see <Link href="/docs/credits">Credits and limits</Link>.
      </p>

      <h2 id="request-id">The request-id header</h2>
      <p>
        Every response, successful or not, carries a <code>request-id</code> header such as{" "}
        <code>req_...</code>. Log it. If you ask for help with a failed call, include it.
      </p>
      <CodeBlock label="curl" code={`curl -i ${BASE_URL}/v1/balance\n\nHTTP/2 401\nrequest-id: req_...\ncontent-type: application/json`} />

      <h2 id="handling">Handling errors</h2>
      <CodeTabs
        samples={[
          {
            label: "Python",
            code: `import os
import requests

r = requests.get(
    "${BASE_URL}/v1/balance",
    headers={"x-api-key": os.environ["PRISX_API_KEY"]},
)
if not r.ok:
    err = r.json()["error"]
    print(r.status_code, err["type"], err["message"], r.headers.get("request-id"))`,
          },
          {
            label: "JavaScript",
            code: `const res = await fetch("${BASE_URL}/v1/balance", {
  headers: { "x-api-key": process.env.PRISX_API_KEY },
});
if (!res.ok) {
  const { error } = await res.json();
  console.error(res.status, error.type, error.message, res.headers.get("request-id"));
}`,
          },
        ]}
      />
    </DocPage>
  );
}
