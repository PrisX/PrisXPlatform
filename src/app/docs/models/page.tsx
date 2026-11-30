import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { CodeTabs } from "@/components/docs/CodeTabs";
import { DocPage } from "@/components/docs/DocPage";
import { Endpoint } from "@/components/docs/Endpoint";
import { ParamTable } from "@/components/docs/ParamTable";
import { BASE_URL } from "@/components/docs/shared";
import { DEFAULT_LEVEL, DIFFICULTIES, MIN_BILLED_SECONDS, MODELS, PRICE_CENTS_PER_AUDIO_MINUTE } from "@/lib/config";
import { formatUsd } from "@/lib/pricing";

export const metadata: Metadata = { title: "Models" };

const m = MODELS[0];

const response = JSON.stringify(
  {
    object: "list",
    data: [
      {
        id: m.id,
        object: "model",
        name: m.name,
        description: m.description,
        components: m.components,
        rerank_options: [...m.rerank],
        default_rerank: m.defaultRerank,
        difficulties: [...DIFFICULTIES],
        pricing: {
          per_audio_minute_per_chart: formatUsd(PRICE_CENTS_PER_AUDIO_MINUTE),
          currency: "USD",
          min_billed_seconds: MIN_BILLED_SECONDS,
        },
      },
    ],
  },
  null,
  2,
);

export default function ModelsPage() {
  return (
    <DocPage
      toc={[
        { id: "list", label: "List models" },
        { id: "object", label: "The model object" },
        { id: "difficulties", label: "Difficulties and levels" },
        { id: "rerank", label: "Reranking" },
      ]}
    >
      <h1>
        <span className="hl-lead">Models.</span>{" "}
        <span className="hl-rest">What is available and how it is configured.</span>
      </h1>
      <p>
        The API currently offers one model, <code>{m.id}</code>. It is the latest MPR pairing: MPR Aria 2.0 for
        timing and MPR Sonata 2.0 v2.1 for note content and placement, with optional HandSim 2.0 reranking.
      </p>

      <h2 id="list">List models</h2>
      <Endpoint method="GET" path="/v1/models" />
      <p>Returns every model you can pass as <code>model</code> when creating a chart.</p>
      <CodeTabs
        samples={[
          { label: "curl", code: `curl ${BASE_URL}/v1/models \\\n  -H "x-api-key: $PRISX_API_KEY"` },
          {
            label: "Python",
            code: `import os
import requests

r = requests.get(
    "${BASE_URL}/v1/models",
    headers={"x-api-key": os.environ["PRISX_API_KEY"]},
)
print(r.json()["data"][0]["id"])`,
          },
          {
            label: "JavaScript",
            code: `const res = await fetch("${BASE_URL}/v1/models", {
  headers: { "x-api-key": process.env.PRISX_API_KEY },
});
const { data } = await res.json();
console.log(data[0].id);`,
          },
        ]}
      />
      <CodeBlock label="200 OK" code={response} />

      <h2 id="object">The model object</h2>
      <ParamTable
        caption="Model object fields"
        rows={[
          { name: "id", type: "string", desc: <>The value to send as <code>model</code>. Currently <code>{m.id}</code>.</> },
          { name: "object", type: "string", desc: <>Always <code>&quot;model&quot;</code>.</> },
          { name: "name", type: "string", desc: "Display name." },
          { name: "description", type: "string", desc: "A one-sentence description of how the model works." },
          {
            name: "components",
            type: "object",
            desc: (
              <>
                Versions of the parts: <code>aria</code> (when notes happen), <code>sonata</code> (what and where each
                note is) and <code>handsim</code> (optional reranking).
              </>
            ),
          },
          { name: "rerank_options", type: "string[]", desc: <>Values accepted for <code>rerank</code>.</> },
          { name: "default_rerank", type: "string", desc: <>The <code>rerank</code> value used when you send none.</> },
          { name: "difficulties", type: "string[]", desc: <>Difficulty names accepted in <code>charts[].difficulty</code>.</> },
          {
            name: "pricing",
            type: "object",
            desc: (
              <>
                <code>per_audio_minute_per_chart</code>, <code>currency</code> and <code>min_billed_seconds</code>. See{" "}
                <Link href="/docs/credits">Credits and limits</Link>.
              </>
            ),
          },
        ]}
      />

      <h2 id="difficulties">Difficulties and levels</h2>
      <p>
        Each requested chart names a difficulty and, optionally, a level (a number from 1.0 to 15.0) that tells the
        model how hard to aim. If you leave the level out, these defaults apply:
      </p>
      <ParamTable
        caption="Default level per difficulty"
        rows={DIFFICULTIES.map((d) => ({
          name: d,
          desc: (
            <>
              Default level <code>{DEFAULT_LEVEL[d]}</code>
            </>
          ),
        }))}
      />
      <p>
        You can request up to five charts in one call, one per difficulty, with no repeats. All of them are returned in
        one <code>maidata.txt</code>.
      </p>

      <h2 id="rerank">Reranking</h2>
      <p>
        <code>rerank</code> chooses whether candidate charts are reranked after generation.
      </p>
      <ul>
        <li>
          <code>none</code> (default): the model output is used as is.
        </li>
        <li>
          <code>handsim2</code>: applies HandSim {m.components.handsim} reranking. This is <strong>experimental</strong>: it has
          not been fully evaluated yet, so it is opt-in.
        </li>
      </ul>
    </DocPage>
  );
}
