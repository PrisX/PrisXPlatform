import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { CodeTabs } from "@/components/docs/CodeTabs";
import { DocPage } from "@/components/docs/DocPage";
import { Endpoint } from "@/components/docs/Endpoint";
import { ParamTable } from "@/components/docs/ParamTable";
import { BASE_URL } from "@/components/docs/shared";
import {
  controlsSpecForModel,
  DEFAULT_LEVEL,
  DEFAULT_MODEL,
  DIFFICULTIES,
  MIN_BILLED_SECONDS,
  MODELS,
  PRICE_CENTS_PER_AUDIO_MINUTE,
  SONATA41_CONTROLS,
} from "@/lib/config";
import { formatUsd } from "@/lib/pricing";

export const metadata: Metadata = { title: "Models" };

const response = JSON.stringify(
  {
    object: "list",
    default_model: DEFAULT_MODEL,
    data: MODELS.map((m) => ({
      id: m.id,
      object: "model",
      name: m.name,
      default: m.id === DEFAULT_MODEL,
      description: m.description,
      components: m.components,
      rerank_options: [...m.rerank],
      default_rerank: m.defaultRerank,
      controls: m.supportsControls
        ? Object.fromEntries(
            controlsSpecForModel(m.id).map((c) => [c.key, { default: c.default, min: c.min, max: c.max, step: c.step }]),
          )
        : null,
      difficulties: [...DIFFICULTIES],
      pricing: {
        per_audio_minute_per_chart: formatUsd(PRICE_CENTS_PER_AUDIO_MINUTE),
        currency: "USD",
        min_billed_seconds: MIN_BILLED_SECONDS,
      },
    })),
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
        { id: "controls", label: "Tuning controls" },
        { id: "difficulties", label: "Difficulties and levels" },
        { id: "physics", label: "Built-in physics" },
      ]}
    >
      <h1>
        <span className="hl-lead">Models.</span>{" "}
        <span className="hl-rest">Aria 4.1 + Sonata 4.1 SFT and Base.</span>
      </h1>
      <p>
        The API defaults to <code>sonata-4.1-sft</code> — Aria 4.1 paired with Sonata 4.1 SFT (124M, 4-bar Slide-First,
        explicit L/R &amp; SWEEP hand tokens, 33-sensor ArcadeStateV4, and HandSim 3.0). <code>sonata-4.1</code> (Base)
        is also selectable for broader stylistic variance or side-by-side comparison. Earlier MPR 2.x models have been
        retired from new requests.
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
          { name: "id", type: "string", desc: <>The value to send as <code>model</code>: <code>sonata-4.1-sft</code> (default) or <code>sonata-4.1</code>.</> },
          { name: "object", type: "string", desc: <>Always <code>&quot;model&quot;</code>.</> },
          { name: "name", type: "string", desc: "Display name." },
          { name: "default", type: "boolean", desc: "True for the model used when a request omits `model`." },
          { name: "description", type: "string", desc: "A short description of how the model works." },
          {
            name: "components",
            type: "object",
            desc: (
              <>
                Versions of the pipeline parts: <code>aria</code> (acoustic encoder), <code>sonata</code> (4-bar chart
                decoder) and <code>physics</code> (HandSim 3.0 &amp; 33-sensor audit).
              </>
            ),
          },
          { name: "rerank_options", type: "string[]", desc: <>Always <code>[&quot;none&quot;]</code> (two-hand physics are built directly into Sonata 4.1).</> },
          { name: "default_rerank", type: "string", desc: <>Always <code>&quot;none&quot;</code>.</> },
          {
            name: "controls",
            type: "object | null",
            desc: <>Allowed sampling control keys with default, min, max and step.</>,
          },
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

      <h2 id="controls">Tuning controls</h2>
      <p>
        Both <code>sonata-4.1-sft</code> and <code>sonata-4.1</code> accept an optional JSON object in{" "}
        <code>controls</code> to steer sampling diversity and slide geometry expressiveness. Any omitted key uses its
        recommended default:
      </p>
      <ParamTable
        caption="Sonata 4.1 tuning controls"
        rows={SONATA41_CONTROLS.map((ctrl) => ({
          name: ctrl.key,
          type: `${ctrl.min}..${ctrl.max}`,
          desc: (
            <>
              <strong>{ctrl.label}</strong> (default <code>{ctrl.default}</code>) — {ctrl.description}
            </>
          ),
        }))}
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
        You can request up to five charts in one call, one per difficulty, with no repeats. When both{" "}
        <code>MASTER</code> and <code>Re:MASTER</code> are requested together, Sonata 4.1 enforces joint escalation so
        Re:MASTER meaningfully steps up density and pattern complexity.
      </p>

      <h2 id="physics">Built-in physics</h2>
      <p>
        Sonata 4.1 tracks real-cabinet two-hand kinematics and 33-sensor slide geometry directly inside the autoregressive
        decoder (<code>ArcadeStateV4</code> + HandSim 3.0 + Strict Slide Auditor), achieving 0/16 physically infeasible
        charts and 0/16 multi-hand overloads on Eval v2.1. External reranking is no longer needed; leave{" "}
        <code>rerank</code> omitted or set to <code>none</code>.
      </p>
    </DocPage>
  );
}
