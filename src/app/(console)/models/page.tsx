import type { Metadata } from "next";
import Link from "next/link";
import ui from "@/app/ui.module.css";
import { ArtPanel } from "@/components/art/ArtPanel";
import c from "@/components/console/console.module.css";
import { ArrowRight, ArrowUpRight } from "@/components/console/Icons";
import { PageHead, Section } from "@/components/console/Page";
import { MODELS, SONATA41_CONTROLS } from "@/lib/config";
import { EVAL_V21_BENCHMARKS, MODEL_CARD_LIMITATIONS, MODEL_CARD_SPECS } from "@/lib/releases";
import styles from "./models.module.css";

export const metadata: Metadata = { title: "Model Card" };

export default function ModelCardPage() {
  return (
    <>
      <PageHead
        lead="Model Card."
        rest="Aria 4.1 + Sonata 4.1, built for real-cabinet playability."
        lede="Sonata 4.1 SFT is the default model across Playground and the API, with Sonata 4.1 Base available alongside it for side-by-side comparison. Earlier MPR 2.x generations have been retired from new chart creation."
        actions={
          <>
            <Link href="/rlhf" className={`${ui.pill} ${ui.pillDark}`}>
              Help align via RLHF
            </Link>
            <Link href="/playground" className={`${ui.pill} ${ui.pillLight}`}>
              Try in Playground
              <ArrowRight size={14} />
            </Link>
          </>
        }
      />

      <div className={styles.pairGrid}>
        {MODELS.map((m, i) => (
          <article key={m.id} className={styles.modelCard}>
            <ArtPanel
              motif={i === 0 ? "choreo" : "slide"}
              tone={i === 0 ? "coral" : "sky"}
              id={`card-${m.id}`}
              className={styles.cardArt}
            />
            <div className={styles.cardBody}>
              <div className={styles.cardHead}>
                <h2 className={styles.cardName}>{m.name}</h2>
                <span className={i === 0 ? styles.badgePrimary : styles.badgeSecondary}>{m.badge}</span>
                <code className={`${c.mono} ${c.faint}`}>{m.id}</code>
              </div>
              <p className={styles.cardDesc}>{m.description}</p>
              <div className={styles.metaRow}>
                <span className={c.chip}>Aria {m.components.aria}</span>
                <span className={c.chip}>Sonata {m.components.sonata}</span>
                <span className={c.chip}>{m.components.physics}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className={styles.retiredNote}>
        Retired models (<code>mpr-2.5</code>, <code>mpr-2.5-sft</code>, <code>mpr-2.2</code>, <code>mpr-2.0</code>) are
        no longer selectable for new requests; previously generated charts remain accessible in{" "}
        <Link href="/charts" style={{ textDecoration: "underline" }}>
          Charts
        </Link>
        .
      </p>

      <Section
        id="benchmarks"
        title="Eval v2.1 benchmarks"
        rest="16-song Modern DX test suite (MASTER & Re:MASTER, 0/16 aborted)."
      >
        <div className={c.tableWrap}>
          <table className={c.table}>
            <caption className="visually-hidden">Sonata 4.1 Eval v2.1 benchmark comparison</caption>
            <thead>
              <tr>
                <th scope="col">Metric</th>
                <th scope="col" className={c.right}>
                  Sonata 4.1 SFT
                </th>
                <th scope="col" className={c.right}>
                  Sonata 4.1 Base
                </th>
                <th scope="col" className={c.right}>
                  Human GT
                </th>
                <th scope="col">Notes</th>
              </tr>
            </thead>
            <tbody>
              {EVAL_V21_BENCHMARKS.map((row) => (
                <tr key={row.metric}>
                  <td>{row.metric}</td>
                  <td className={`${c.right} ${c.nowrap} ${styles.sftCell} num`}>{row.sft}</td>
                  <td className={`${c.right} ${c.nowrap} ${c.muted} num`}>{row.base}</td>
                  <td className={`${c.right} ${c.nowrap} ${c.faint} num`}>{row.gt}</td>
                  <td className={styles.noteCell}>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="specs"
        title="System specifications"
        rest="One acoustic encoder, one 124M decoder, real-cabinet 33-sensor physics."
        aside={
          <a href="/docs/models" className={c.sectionLink} target="_blank" rel="noopener">
            API model docs <ArrowUpRight size={14} />
          </a>
        }
      >
        <div className={c.panel}>
          <dl className={c.fields}>
            {MODEL_CARD_SPECS.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section id="controls" title="Sampling controls" rest="Available on both Sonata 4.1 SFT and Base.">
        <div className={c.tableWrap}>
          <table className={c.table}>
            <caption className="visually-hidden">Sonata 4.1 controls</caption>
            <thead>
              <tr>
                <th scope="col">Parameter</th>
                <th scope="col">Range</th>
                <th scope="col" className={c.right}>
                  Default
                </th>
                <th scope="col">Effect</th>
              </tr>
            </thead>
            <tbody>
              {SONATA41_CONTROLS.map((ctrl) => (
                <tr key={ctrl.key}>
                  <td>
                    <code className={c.mono}>{ctrl.key}</code>
                  </td>
                  <td className={`${c.nowrap} ${c.muted} num`}>
                    {ctrl.min} – {ctrl.max}
                  </td>
                  <td className={`${c.right} ${c.nowrap} num`}>{ctrl.default.toFixed(2)}</td>
                  <td className={styles.noteCell}>{ctrl.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="limitations"
        title="Known limitations & alignment"
        rest="Where human preference data helps next."
        aside={
          <Link href="/rlhf" className={c.sectionLink}>
            Contribute in RLHF Arena <ArrowRight size={14} />
          </Link>
        }
      >
        <div className={c.panel}>
          <ul className={styles.limitList}>
            {MODEL_CARD_LIMITATIONS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
