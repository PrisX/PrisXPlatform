import type { Metadata } from "next";
import Link from "next/link";
import { Callout } from "@/components/docs/Callout";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { CodeTabs } from "@/components/docs/CodeTabs";
import { DocPage } from "@/components/docs/DocPage";
import { Endpoint } from "@/components/docs/Endpoint";
import { ParamTable } from "@/components/docs/ParamTable";
import { BASE_URL } from "@/components/docs/shared";
import { DEFAULT_LEVEL, MAX_CHARTS_PER_JOB, RESULT_TTL_SECONDS } from "@/lib/config";

export const metadata: Metadata = { title: "Charts" };

const days = RESULT_TTL_SECONDS / 86400;

const chartObject = `{
  "id": "chart_0mf3k2a1b9xYz...",
  "object": "chart",
  "status": "running",
  "stage": "Sonata 4.1 SFT: MASTER",
  "model": "sonata-4.1-sft",
  "rerank": "none",
  "title": "Cross†Over (feat. LyuU)",
  "artist": "HyuN",
  "filename": "crossover.mp3",
  "duration_seconds": 154.23,
  "charts": [{ "difficulty": "MASTER", "level": 13.7 }],
  "controls": null,
  "seed": null,
  "cost": { "amount": "2.59", "refunded": "0.00", "currency": "USD" },
  "error": null,
  "result": null,
  "created_at": "2026-12-03T10:00:00.000Z",
  "started_at": "2026-12-03T10:00:05.000Z",
  "finished_at": null
}`;

const succeededResult = `"result": {
  "url": "${BASE_URL}/v1/charts/{id}/content",
  "bytes": 3389229,
  "expires_at": "..."
}`;

const createSamples = [
  {
    label: "curl",
    code: `curl ${BASE_URL}/v1/charts \\
  -H "x-api-key: $PRISX_API_KEY" \\
  -F audio=@crossover.mp3 \\
  -F title="Cross†Over" \\
  -F artist="HyuN" \\
  -F 'charts=[{"difficulty":"MASTER","level":13.7},{"difficulty":"Re:MASTER"}]'`,
  },
  {
    label: "Python",
    code: `import json
import os
import requests

with open("crossover.mp3", "rb") as f:
    r = requests.post(
        "${BASE_URL}/v1/charts",
        headers={"x-api-key": os.environ["PRISX_API_KEY"]},
        files={"audio": ("crossover.mp3", f)},
        data={
            "title": "Cross†Over",
            "artist": "HyuN",
            "charts": json.dumps([
                {"difficulty": "MASTER", "level": 13.7},
                {"difficulty": "Re:MASTER"},
            ]),
        },
    )
r.raise_for_status()
chart = r.json()
print(chart["id"], chart["status"])`,
  },
  {
    label: "JavaScript",
    code: `import { readFile } from "node:fs/promises";

const form = new FormData();
form.append("audio", new Blob([await readFile("crossover.mp3")]), "crossover.mp3");
form.append("title", "Cross†Over");
form.append("artist", "HyuN");
form.append(
  "charts",
  JSON.stringify([{ difficulty: "MASTER", level: 13.7 }, { difficulty: "Re:MASTER" }]),
);

const res = await fetch("${BASE_URL}/v1/charts", {
  method: "POST",
  headers: { "x-api-key": process.env.PRISX_API_KEY },
  body: form, // fetch sets the multipart boundary itself
});
if (!res.ok) throw new Error(JSON.stringify(await res.json()));
const chart = await res.json();
console.log(chart.id, chart.status);`,
  },
];

const estimateSamples = [
  {
    label: "curl",
    code: `curl ${BASE_URL}/v1/charts/estimate \\
  -H "x-api-key: $PRISX_API_KEY" \\
  -F audio=@crossover.mp3 \\
  -F difficulty=MASTER`,
  },
  {
    label: "Python",
    code: `import os
import requests

with open("crossover.mp3", "rb") as f:
    r = requests.post(
        "${BASE_URL}/v1/charts/estimate",
        headers={"x-api-key": os.environ["PRISX_API_KEY"]},
        files={"audio": f},
        data={"difficulty": "MASTER"},
    )
print(r.json()["cost"])`,
  },
  {
    label: "JavaScript",
    code: `import { readFile } from "node:fs/promises";

const form = new FormData();
form.append("audio", new Blob([await readFile("crossover.mp3")]), "crossover.mp3");
form.append("difficulty", "MASTER");

const res = await fetch("${BASE_URL}/v1/charts/estimate", {
  method: "POST",
  headers: { "x-api-key": process.env.PRISX_API_KEY },
  body: form,
});
console.log((await res.json()).cost);`,
  },
];

const pollSamples = [
  {
    label: "curl",
    code: `ID=chart_0mf3k2a1b9xYz...

while true; do
  STATUS=$(curl -s ${BASE_URL}/v1/charts/$ID \\
    -H "x-api-key: $PRISX_API_KEY" | jq -r .status)
  echo "$STATUS"
  case "$STATUS" in succeeded|failed|cancelled) break ;; esac
  sleep 7
done`,
  },
  {
    label: "Python",
    code: `import os
import time
import requests

headers = {"x-api-key": os.environ["PRISX_API_KEY"]}
chart_id = "chart_0mf3k2a1b9xYz..."

while True:
    chart = requests.get(f"${BASE_URL}/v1/charts/{chart_id}", headers=headers).json()
    print(chart["status"], chart["stage"])
    if chart["status"] in ("succeeded", "failed", "cancelled"):
        break
    time.sleep(7)`,
  },
  {
    label: "JavaScript",
    code: `const headers = { "x-api-key": process.env.PRISX_API_KEY };
const id = "chart_0mf3k2a1b9xYz...";

let chart;
do {
  await new Promise((r) => setTimeout(r, 7000));
  const res = await fetch(\`${BASE_URL}/v1/charts/\${id}\`, { headers });
  chart = await res.json();
  console.log(chart.status, chart.stage);
} while (!["succeeded", "failed", "cancelled"].includes(chart.status));`,
  },
];

const downloadSamples = [
  {
    label: "curl",
    code: `curl ${BASE_URL}/v1/charts/$ID/content \\
  -H "x-api-key: $PRISX_API_KEY" \\
  -o chart.zip
unzip chart.zip`,
  },
  {
    label: "Python",
    code: `import os
import requests

r = requests.get(
    f"${BASE_URL}/v1/charts/{chart_id}/content",
    headers={"x-api-key": os.environ["PRISX_API_KEY"]},
)
r.raise_for_status()
with open("chart.zip", "wb") as f:
    f.write(r.content)`,
  },
  {
    label: "JavaScript",
    code: `import { writeFile } from "node:fs/promises";

const res = await fetch(\`${BASE_URL}/v1/charts/\${id}/content\`, {
  headers: { "x-api-key": process.env.PRISX_API_KEY },
});
if (!res.ok) throw new Error(JSON.stringify(await res.json()));
await writeFile("chart.zip", Buffer.from(await res.arrayBuffer()));`,
  },
];

const listSamples = [
  {
    label: "curl",
    code: `curl "${BASE_URL}/v1/charts?limit=10" \\
  -H "x-api-key: $PRISX_API_KEY"`,
  },
  {
    label: "Python",
    code: `import os
import requests

r = requests.get(
    "${BASE_URL}/v1/charts",
    headers={"x-api-key": os.environ["PRISX_API_KEY"]},
    params={"limit": 10},
)
for chart in r.json()["data"]:
    print(chart["id"], chart["status"], chart["title"])`,
  },
  {
    label: "JavaScript",
    code: `const res = await fetch("${BASE_URL}/v1/charts?limit=10", {
  headers: { "x-api-key": process.env.PRISX_API_KEY },
});
const { data, has_more } = await res.json();
for (const chart of data) console.log(chart.id, chart.status, chart.title);`,
  },
];

const cancelSamples = [
  {
    label: "curl",
    code: `curl -X POST ${BASE_URL}/v1/charts/$ID/cancel \\
  -H "x-api-key: $PRISX_API_KEY"`,
  },
  {
    label: "Python",
    code: `import os
import requests

r = requests.post(
    f"${BASE_URL}/v1/charts/{chart_id}/cancel",
    headers={"x-api-key": os.environ["PRISX_API_KEY"]},
)
print(r.json())`,
  },
  {
    label: "JavaScript",
    code: `const res = await fetch(\`${BASE_URL}/v1/charts/\${id}/cancel\`, {
  method: "POST",
  headers: { "x-api-key": process.env.PRISX_API_KEY },
});
console.log(await res.json());`,
  },
];

export default function ChartsPage() {
  return (
    <DocPage
      toc={[
        { id: "lifecycle", label: "Job lifecycle" },
        { id: "create", label: "Create a chart" },
        { id: "estimate", label: "Estimate a price" },
        { id: "list", label: "List charts" },
        { id: "get", label: "Get a chart" },
        { id: "cancel", label: "Cancel a chart" },
        { id: "content", label: "Download the result" },
        { id: "object", label: "The chart object" },
      ]}
    >
      <h1>
        <span className="hl-lead">Charts.</span>{" "}
        <span className="hl-rest">Create a job, wait for it, download the zip.</span>
      </h1>
      <p>
        Generating a chart takes minutes, so it is a job. You create one, get an <code>id</code> back immediately,
        and read the job until it finishes.
      </p>

      <h2 id="lifecycle">Job lifecycle</h2>
      <p>
        A job&apos;s <code>status</code> moves through these states:
      </p>
      <CodeBlock label="status" code={`queued -> running -> succeeded | failed\nqueued | running -> cancelled`} />
      <ul>
        <li>
          <code>queued</code> and <code>running</code> are in progress. While running, <code>stage</code> says which
          step the job is on.
        </li>
        <li>
          <code>succeeded</code>, <code>failed</code> and <code>cancelled</code> are final. A failed or cancelled job
          is refunded in full.
        </li>
        <li>You can have one job in progress at a time.</li>
      </ul>
      <p>
        <strong>Polling.</strong> Read the job every 5 to 10 seconds. A typical three-minute song takes a few minutes.
        Stop as soon as the status is one of the three final values.
      </p>

      <h2 id="create">Create a chart</h2>
      <Endpoint method="POST" path="/v1/charts" />
      <p>
        Send <code>multipart/form-data</code>. The cost is charged when the job is created and returns with a{" "}
        <code>202</code> and the <Link href="#object">chart object</Link>.
      </p>
      <ParamTable
        caption="Create chart fields"
        rows={[
          { name: "audio", type: "file", required: true, desc: "The song. mp3, wav, flac, ogg or m4a." },
          {
            name: "charts",
            type: "JSON array",
            required: false,
            desc: (
              <>
                The charts to make, e.g. <code>{`[{"difficulty":"MASTER","level":13.7},{"difficulty":"Re:MASTER"}]`}</code>.
                <code> level</code> is optional and defaults per difficulty (BASIC {DEFAULT_LEVEL.BASIC}, ADVANCED{" "}
                {DEFAULT_LEVEL.ADVANCED}, EXPERT {DEFAULT_LEVEL.EXPERT}, MASTER {DEFAULT_LEVEL.MASTER}, Re:MASTER{" "}
                {DEFAULT_LEVEL["Re:MASTER"]}). Up to {MAX_CHARTS_PER_JOB}, no repeats. Default: one MASTER chart.
              </>
            ),
          },
          {
            name: "difficulty, level",
            type: "string, number",
            required: false,
            desc: <>Shorthand for a single chart, used when <code>charts</code> is absent.</>,
          },
          { name: "title, artist", type: "string", required: false, desc: "Default: the file's tags, otherwise the file name." },
          { name: "model", type: "string", required: false, desc: <>Default <code>sonata-4.1-sft</code> (or <code>sonata-4.1</code> Base). Earlier MPR 2.x models are retired. See <Link href="/docs/models">Models</Link>.</> },
          {
            name: "controls",
            type: "JSON object",
            required: false,
            desc: (
              <>
                Optional model tuning knobs for <code>sonata-4.1-sft</code> or <code>sonata-4.1</code> (e.g.{" "}
                <code>{`{"temperature":1.0,"slide_geom_temperature":1.0}`}</code>). Omit for recommended defaults. See{" "}
                <Link href="/docs/models#controls">Tuning controls</Link>.
              </>
            ),
          },
          { name: "rerank", type: "string", required: false, desc: <><code>none</code> (default). Two-hand kinematics and 33-sensor slide physics are built directly into Sonata 4.1; external reranking is not used.</> },
          { name: "seed", type: "integer", required: false, desc: "A non-negative integer." },
        ]}
      />
      <CodeTabs samples={createSamples} />
      <p>Response, <code>202 Accepted</code>:</p>
      <CodeBlock label="202" code={chartObject} />

      <h2 id="estimate">Estimate a price</h2>
      <Endpoint method="POST" path="/v1/charts/estimate" />
      <p>
        Prices a request without creating a job or spending credits. It takes the same body as create, but only{" "}
        <code>audio</code> and <code>charts</code> (or <code>difficulty</code> and <code>level</code>) are read.
      </p>
      <CodeTabs samples={estimateSamples} />
      <CodeBlock
        label="200 OK"
        code={`{
  "object": "estimate",
  "duration_seconds": 154.23,
  "billed_seconds": 155,
  "charts": [{ "difficulty": "MASTER", "level": 13.7 }],
  "cost": { "amount": "2.59", "currency": "USD" },
  "balance": { "available": "10.00", "currency": "USD" }
}`}
      />

      <h2 id="list">List charts</h2>
      <Endpoint method="GET" path="/v1/charts" />
      <p>Your jobs, newest first.</p>
      <ParamTable
        caption="List query parameters"
        rows={[
          { name: "limit", type: "integer", required: false, desc: "1 to 100. Default 20." },
          { name: "before", type: "string", required: false, desc: "A chart id. Returns the page of jobs older than it." },
        ]}
      />
      <CodeTabs samples={listSamples} />
      <CodeBlock
        label="200 OK"
        code={`{
  "object": "list",
  "data": [ { "id": "chart_...", "object": "chart", "status": "succeeded" } ],
  "has_more": false
}`}
      />
      <p>
        When <code>has_more</code> is <code>true</code>, pass the last <code>id</code> as <code>before</code> to get
        the next page.
      </p>

      <h2 id="get">Get a chart</h2>
      <Endpoint method="GET" path="/v1/charts/{id}" />
      <p>
        Returns one job. The status is synced with the GPU worker when you read it, so this is the call to poll.
      </p>
      <CodeTabs samples={pollSamples} />
      <p>When the job has succeeded, <code>result</code> is filled in:</p>
      <CodeBlock label="result" code={succeededResult} />

      <h2 id="cancel">Cancel a chart</h2>
      <Endpoint method="POST" path="/v1/charts/{id}/cancel" />
      <p>Cancels a queued or running job and refunds it in full.</p>
      <CodeTabs samples={cancelSamples} />

      <h2 id="content">Download the result</h2>
      <Endpoint method="GET" path="/v1/charts/{id}/content" />
      <p>
        Returns <code>application/zip</code> containing:
      </p>
      <ul>
        <li>
          <code>maidata.txt</code>, the simai chart, with every difficulty you requested.
        </li>
        <li>
          <code>track.mp3</code>, the audio.
        </li>
      </ul>
      <p>
        The zip is kept for <strong>{days} days</strong> after the job succeeds. Before then, asking for it on a job
        that has not succeeded returns <code>400 invalid_request_error</code>; after, <code>404 not_found_error</code>.
      </p>
      <CodeTabs samples={downloadSamples} />
      <Callout title="Charts are research output">
        Generated charts can contain unplayable or awkward patterns. Play a chart through, for example in a simai
        player, before relying on it.
      </Callout>

      <h2 id="object">The chart object</h2>
      <ParamTable
        caption="Chart object fields"
        rows={[
          { name: "id", type: "string", desc: <>Starts with <code>chart_</code>.</> },
          { name: "object", type: "string", desc: <>Always <code>&quot;chart&quot;</code>.</> },
          {
            name: "status",
            type: "string",
            desc: <><code>queued</code>, <code>running</code>, <code>succeeded</code>, <code>failed</code> or <code>cancelled</code>.</>,
          },
          { name: "stage", type: "string", desc: "A short description of the current step, for display." },
          { name: "model, rerank", type: "string", desc: "What the job was created with." },
          { name: "title, artist, filename", type: "string", desc: "Song metadata and the uploaded file name." },
          { name: "duration_seconds", type: "number", desc: "Length of the audio, in seconds." },
          { name: "charts", type: "object[]", desc: <>The requested <code>difficulty</code> and <code>level</code> of each chart.</> },
          { name: "controls", type: "object | null", desc: <>Custom tuning controls sent for <code>sonata-4.1-sft</code> or <code>sonata-4.1</code>, or null for defaults.</> },
          { name: "seed", type: "integer | null", desc: "The seed you sent, or null." },
          {
            name: "cost",
            type: "object",
            desc: (
              <>
                <code>amount</code> charged, <code>refunded</code> so far, and <code>currency</code> (<code>USD</code>
                ), as strings with two decimals.
              </>
            ),
          },
          { name: "error", desc: "null, or the reason when the job failed." },
          {
            name: "result",
            type: "object | null",
            desc: (
              <>
                Once succeeded: <code>url</code>, <code>bytes</code> and <code>expires_at</code>.
              </>
            ),
          },
          { name: "created_at, started_at, finished_at", type: "string | null", desc: "ISO 8601 UTC timestamps." },
        ]}
      />
    </DocPage>
  );
}
