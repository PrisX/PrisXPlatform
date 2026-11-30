import type { Metadata } from "next";
import Link from "next/link";
import { Callout } from "@/components/docs/Callout";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { CodeTabs } from "@/components/docs/CodeTabs";
import { DocPage } from "@/components/docs/DocPage";
import { BASE_URL } from "@/components/docs/shared";
import { MAX_API_KEYS_PER_USER } from "@/lib/config";

export const metadata: Metadata = { title: "Authentication" };

export default function AuthenticationPage() {
  return (
    <DocPage
      toc={[
        { id: "keys", label: "API keys" },
        { id: "sending", label: "Sending a key" },
        { id: "managing", label: "Managing keys" },
        { id: "access", label: "Access checks" },
      ]}
    >
      <h1>
        <span className="hl-lead">Authenticate with a key.</span>{" "}
        <span className="hl-rest">One header on every request.</span>
      </h1>
      <p>
        All <code>/v1</code> endpoints require an API key. There are no cookies and no sessions on the API.
      </p>

      <h2 id="keys">API keys</h2>
      <p>
        Keys start with <code>prx-</code>. Create them in the <Link href="/dashboard">console</Link>. A key is shown{" "}
        <strong>once</strong>, when you create it; copy it somewhere safe, because it cannot be shown again. If you
        lose it, revoke it and make a new one.
      </p>
      <Callout kind="warning" title="Keep keys server-side">
        A key spends your credits and acts as you. Do not put one in a web page, a mobile app or a public repository.
      </Callout>

      <h2 id="sending">Sending a key</h2>
      <p>
        Send the key in the <code>x-api-key</code> header, or as a bearer token in <code>Authorization</code>. Both
        are equivalent.
      </p>
      <CodeTabs
        samples={[
          {
            label: "curl",
            code: `curl ${BASE_URL}/v1/balance \\
  -H "x-api-key: $PRISX_API_KEY"

# or
curl ${BASE_URL}/v1/balance \\
  -H "Authorization: Bearer $PRISX_API_KEY"`,
          },
          {
            label: "Python",
            code: `import os
import requests

r = requests.get(
    "${BASE_URL}/v1/balance",
    headers={"x-api-key": os.environ["PRISX_API_KEY"]},
)
print(r.json())`,
          },
          {
            label: "JavaScript",
            code: `const res = await fetch("${BASE_URL}/v1/balance", {
  headers: { "x-api-key": process.env.PRISX_API_KEY },
});
console.log(await res.json());`,
          },
        ]}
      />
      <p>
        A missing, malformed or revoked key returns <code>401 authentication_error</code>:
      </p>
      <CodeBlock
        label="401"
        code={`{
  "type": "error",
  "error": {
    "type": "authentication_error",
    "message": "Invalid API key."
  }
}`}
      />

      <h2 id="managing">Managing keys</h2>
      <ul>
        <li>You can have at most {MAX_API_KEYS_PER_USER} active keys at a time.</li>
        <li>Revoke a key in the console at any time. It stops working immediately.</li>
        <li>Use one key per application, so you can revoke one without breaking the others.</li>
      </ul>

      <h2 id="access">Access checks</h2>
      <p>
        A valid key is not enough on its own. After the key is accepted, the platform confirms that your Discord
        account still has access (the beta role in the PrisX server, or membership of the partner server). That check is trusted for a day and then repeated.
        If your access has ended, requests return <code>403 permission_error</code> with the message &quot;Your
        Discord account no longer has access to the closed beta.&quot;
      </p>
    </DocPage>
  );
}
