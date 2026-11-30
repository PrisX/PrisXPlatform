import type { CSSProperties } from "react";
import { Plate, type Motif } from "./Art";
import styles from "./ArtPanel.module.css";

/** The five collage hues. They fill whole panels only, never text, icons or borders. */
export type Tone = "moss" | "saffron" | "sky" | "coral" | "lilac";

/**
 * A flat collage panel with one engraved plate drawn on it in ink, like the model cards on the
 * PrisX AI site. Decorative unless `label` is given, in which case the plate is an image with that name.
 */
export function ArtPanel({
  motif,
  tone,
  id,
  label,
  className,
  style,
}: {
  motif: Motif;
  tone: Tone;
  id: string;
  label?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={`${styles.panel} ${className ?? ""}`}
      style={{ ...style, ["--tone" as string]: `var(--${tone})` }}
      data-tone={tone}
    >
      <Plate motif={motif} id={id} label={label} className={styles.plate} />
    </div>
  );
}
