import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { CodeTabs } from "@/components/docs/CodeTabs";
import { DocPage } from "@/components/docs/DocPage";
import { Endpoint } from "@/components/docs/Endpoint";
import { ParamTable } from "@/components/docs/ParamTable";
import { BASE_URL } from "@/components/docs/shared";
import {
  DEFAULT_LEVEL,
  DEFAULT_MODEL,
  DIFFICULTIES,
  MIN_BILLED_SECONDS,
  MODELS,
  MPR22_CONTROLS,
  MPR30_CONTROLS,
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
      controls:
        m.id === "mpr-3.0"
          ? {
              rhythm_mode: { default: "locked", options: ["locked", "joint"] },
              ...Object.fromEntries(
                MPR30_CONTROLS.map((c) => [c.key, { default: c.default, min: c.min, max: c.max, step: c.step }]),
              ),
              era: { default: "auto" },
              version: { default: "auto" },
              charter: { default: "auto" },
            }
          : m.id === "mpr-2.2"
            ? Object.fromEntries(
                MPR22_CONTROLS.map((c) => [c.key, { default: c.default, min: c.min, max: c.max, step: c.step }]),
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
        The API defaults to <code>mpr-3.0</code> — <strong>MPR 3.0 Maestro</strong>, pairing the Aria 4.1 + 4.0 v2
        ensemble (200 Hz transients + Mel-Band-RoFormer) with Embodied Sonata 3.0 Flagship (98.6M, 88-dim HandCanvasV2,
        Dual-Mode Locked/Joint rhythm &amp; Era/Version/Charter conditioning). <code>mpr-2.2</code> and{" "}
        <code>mpr-2.0</code> remain selectable for comparison.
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
          { name: "id", type: "string", desc: <>The value to send as <code>model</code>: <code>mpr-3.0</code> (default), <code>mpr-2.2</code> or <code>mpr-2.0</code>.</> },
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
            desc: <>Allowed tuning control keys with default, min, max and step (available on <code>mpr-3.0</code> and <code>mpr-2.2</code>).</>,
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

      <h2 id="controls">MPR 3.0 &amp; MPR 2.2 tuning controls</h2>
      <p>
        With <code>mpr-3.0</code>, pass an optional JSON object in <code>controls</code> to choose{" "}
        <code>rhythm_mode</code> (<code>locked</code> or <code>joint</code>), steer an official <code>era</code>,{" "}
        <code>version</code> or <code>charter</code>, or fine-tune any numeric slider below. Any omitted key uses its
        recommended Gold Precision default:
      </p>
      <ParamTable
        caption="MPR 3.0 Maestro tuning controls"
        rows={[
          {
            name: "rhythm_mode",
            type: "locked | joint",
            desc: <>Default <code>locked</code> (zero rhythm leak, 0% infeasible) or <code>joint</code> (longer 16th streams).</>,
          },
          ...MPR30_CONTROLS.map((ctrl) => ({
            name: ctrl.key,
            type: `${ctrl.min}..${ctrl.max}`,
            desc: (
              <>
                <strong>{ctrl.label}</strong> (default <code>{ctrl.default}</code>) — {ctrl.description}
              </>
            ),
          })),
          {
            name: "era, version, charter",
            type: "string",
            desc: <>Optional official style conditioning (default <code>auto</code> for pure audio).</>,
          },
        ]}
      />
      <p>
        When using <code>mpr-2.2</code>, these six numeric knobs remain available:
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
          <code>none</code> (default): the model output is used as is. For <code>mpr-3.0</code> and <code>mpr-2.2</code>,
          two-hand kinematics are already built directly into Sonata, so <code>none</code> is the only option.
        </li>
        <li>
          <code>handsim2</code> (<code>mpr-2.0</code> only): applies experimental HandSim 2.0 candidate reranking on the
          legacy <code>mpr-2.0</code> model.
        </li>
      </ul>
    </DocPage>
  );
}
