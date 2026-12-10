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
  MPR22_CONTROLS,
  MPR25_CONTROLS,
  PRICE_CENTS_PER_AUDIO_MINUTE,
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
        { id: "rerank", label: "Reranking" },
      ]}
    >
      <h1>
        <span className="hl-lead">Models.</span>{" "}
        <span className="hl-rest">What is available and how it is configured.</span>
      </h1>
      <p>
        The API defaults to <code>mpr-2.5</code> — Aria 4.1 (200 Hz Transients + Mel-Band-RoFormer) paired with
        clean-slate ChoreoBase v2 Flagship (60M, 2-Bar Slide-First, explicit two-hand tokens and 17-sensor 6-frame
        arcade physics). <code>mpr-2.2</code> and <code>mpr-2.0</code> remain selectable for side-by-side comparison.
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
          { name: "id", type: "string", desc: <>The value to send as <code>model</code>: <code>mpr-2.5</code> (default), <code>mpr-2.2</code> or <code>mpr-2.0</code>.</> },
          { name: "object", type: "string", desc: <>Always <code>&quot;model&quot;</code>.</> },
          { name: "name", type: "string", desc: "Display name." },
          { name: "default", type: "boolean", desc: "True for the model used when a request omits `model`." },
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
          {
            name: "controls",
            type: "object | null",
            desc: <>Allowed tuning control keys with default, min, max and step (available on <code>mpr-2.5</code> and <code>mpr-2.2</code>).</>,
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
        With <code>mpr-2.5</code>, pass an optional JSON object in <code>controls</code> to adjust onset density,
        rhythm variety, pattern creativity, or real-cabinet slide anti-graze, active-skip and 6-frame pre-slide guards.
        Any omitted key uses its recommended default:
      </p>
      <ParamTable
        caption="MPR 2.5 tuning controls"
        rows={MPR25_CONTROLS.map((ctrl) => ({
          name: ctrl.key,
          type: `${ctrl.min}..${ctrl.max}`,
          desc: (
            <>
              <strong>{ctrl.label}</strong> (default <code>{ctrl.default}</code>) — {ctrl.description}
            </>
          ),
        }))}
      />
      <p>
        When using <code>mpr-2.2</code>, its six Sonata Next v2 knobs remain supported:
      </p>
      <ParamTable
        caption="MPR 2.2 tuning controls"
        rows={MPR22_CONTROLS.map((ctrl) => ({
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
        You can request up to five charts in one call, one per difficulty, with no repeats. All of them are returned in
        one <code>maidata.txt</code>.
      </p>

      <h2 id="rerank">Reranking</h2>
      <p>
        <code>rerank</code> chooses whether candidate charts are reranked after generation.
      </p>
      <ul>
        <li>
          <code>none</code> (default): the model output is used as is. For <code>mpr-2.5</code> and <code>mpr-2.2</code>,
          two-hand kinematics are built directly into the decoder, so <code>none</code> is the only option.
        </li>
        <li>
          <code>handsim2</code> (<code>mpr-2.0</code> only): applies experimental HandSim 2.0 candidate reranking on the
          legacy <code>mpr-2.0</code> model.
        </li>
      </ul>
    </DocPage>
  );
}
