import type { Metadata } from "next";
import Link from "next/link";
import { Callout } from "@/components/docs/Callout";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { DocPage } from "@/components/docs/DocPage";
import { BASE_URL } from "@/components/docs/shared";
import { MODELS } from "@/lib/config";

export const metadata: Metadata = { title: "Overview" };

const model = MODELS[0];

export default function OverviewPage() {
  return (
    <DocPage
      toc={[
        { id: "model", label: "The model" },
        { id: "base-url", label: "Base URL" },
        { id: "access", label: "Access" },
        { id: "quick-start", label: "Quick start" },
        { id: "limits", label: "What to expect" },
      ]}
    >
      <h1>
        <span className="hl-lead">Turn a song into a chart.</span>{" "}
        <span className="hl-rest">Audio in, maimai DX chart out.</span>
      </h1>
      <p>
        The PrisX AI API takes an audio file and returns a playable{" "}
        <code>maidata.txt</code>, the simai chart format, for the difficulties you ask for. It is a plain HTTPS
        and JSON API: upload a song, poll the job, download a zip.
      </p>

      <h2 id="model">The model</h2>
      <p>
        Charts default to <strong>{model.name}</strong> (MPR 4.1), two models working in turn:{" "}
        <strong>Aria 4.1</strong> decides <em>when</em> notes happen using Mel-Band-RoFormer clean vocal separation and
        200 Hz transient features, and <strong>Sonata 4.1 SFT</strong> (124M) decides <em>what</em> each note is,{" "}
        <em>where</em> it goes, and <em>which hand</em> plays or sweeps it across 4-bar Slide-First phrases under a
        33-sensor real-cabinet physics model. <code>sonata-4.1</code> (Base) is also selectable. See{" "}
        <Link href="/docs/models">Models</Link>.
      </p>

      <h2 id="base-url">Base URL</h2>
      <CodeBlock label="Base URL" code={BASE_URL} />
      <p>
        Every endpoint lives under <code>/v1</code>. Requests are authenticated with an API key (see{" "}
        <Link href="/docs/authentication">Authentication</Link>) and responses are JSON, except the final download,
        which is a zip.
      </p>

      <h2 id="access">Access</h2>
      <p>
        The API is a <strong>closed beta</strong>. Access is open to members of the PrisX Discord server who hold the
        beta role, and to members of our partner community server. Sign in to the <Link href="/dashboard">console</Link> with Discord and the platform checks your
        membership; the check is repeated daily, so losing the role or leaving the server also ends API access.
      </p>
      <Callout kind="warning" title="Non-commercial research">
        PrisX AI is a non-commercial research lab. Credits are a free beta quota counted in US-dollar units. The
        platform takes no payments. See <Link href="/docs/credits">Credits and limits</Link>.
      </Callout>

      <h2 id="quick-start">Quick start</h2>
      <ol>
        <li>
          <strong>Create a key.</strong> Open the <Link href="/dashboard">console</Link>, create an API key and copy
          it. It is shown once.
        </li>
        <li>
          <strong>Post a song.</strong> Send the audio to <code>POST /v1/charts</code>. You get back a chart job with
          an <code>id</code>, and the cost is charged straight away.
        </li>
        <li>
          <strong>Poll and download.</strong> Poll <code>GET /v1/charts/{"{id}"}</code> every 5 to 10 seconds until{" "}
          <code>status</code> is <code>succeeded</code>, then fetch <code>/content</code> for the zip.
        </li>
      </ol>
      <CodeBlock
        label="curl"
        code={`export PRISX_API_KEY="prx-..."

# 1. create a MASTER chart
curl ${BASE_URL}/v1/charts \\
  -H "x-api-key: $PRISX_API_KEY" \\
  -F audio=@song.mp3

# 2. poll (use the id from step 1)
curl ${BASE_URL}/v1/charts/chart_... \\
  -H "x-api-key: $PRISX_API_KEY"

# 3. download the zip once status is "succeeded"
curl ${BASE_URL}/v1/charts/chart_.../content \\
  -H "x-api-key: $PRISX_API_KEY" -o chart.zip`}
      />
      <p>
        The <Link href="/docs/charts">Charts</Link> page has the full reference with Python and JavaScript examples.
      </p>

      <h2 id="limits">What to expect</h2>
      <p>
        Charts are research output. MPR can produce patterns that are awkward to play, or that cannot be played at
        all, and quality varies from song to song. Treat a result as a draft to play through and edit, not a finished
        chart. A typical three-minute song takes a few minutes to generate.
      </p>
    </DocPage>
  );
}
