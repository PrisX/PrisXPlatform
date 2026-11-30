import Link from "next/link";
import ui from "@/app/ui.module.css";
import c from "@/components/console/console.module.css";
import { ArrowLeft, ArrowRight, SearchIcon } from "@/components/console/Icons";
import styles from "./admin.module.css";

/** Filter links that read as chips; the current one is marked with aria-current. */
export function FilterLinks({
  label,
  items,
}: {
  label: string;
  items: { href: string; label: string; count?: number; current: boolean }[];
}) {
  return (
    <nav aria-label={label}>
      <ul className={styles.filters}>
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={styles.filter} aria-current={item.current ? "page" : undefined}>
              {item.label}
              {item.count !== undefined && <span className={`${styles.count} num`}>{item.count}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** A plain GET search form: works without JavaScript, and the query stays in the URL. */
export function SearchForm({
  action,
  label,
  placeholder,
  value,
  hidden,
}: {
  action: string;
  label: string;
  placeholder: string;
  value?: string;
  hidden?: Record<string, string | undefined>;
}) {
  return (
    <form action={action} method="get" role="search" className={styles.search}>
      {Object.entries(hidden ?? {}).map(([name, v]) => (v ? <input key={name} type="hidden" name={name} value={v} /> : null))}
      <label className={styles.searchField}>
        <span className="visually-hidden">{label}</span>
        <SearchIcon size={15} />
        <input name="q" type="search" className="field" placeholder={placeholder} defaultValue={value} autoComplete="off" />
      </label>
      <button type="submit" className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}>
        Search
      </button>
    </form>
  );
}

/** Newer / Older links for offset paging. */
export function Paging({ newer, older }: { newer?: string | null; older?: string | null }) {
  if (!newer && !older) return null;
  return (
    <nav className={styles.paging} aria-label="Pages">
      {newer ? (
        <Link href={newer} className={`${ui.pill} ${ui.pillDark} ${ui.pillSm}`}>
          <ArrowLeft size={14} />
          Newer
        </Link>
      ) : (
        <span />
      )}
      {older && (
        <Link href={older} className={`${ui.pill} ${ui.pillDark} ${ui.pillSm}`}>
          Older
          <ArrowRight size={14} />
        </Link>
      )}
    </nav>
  );
}

/** Builds "/path?a=1&b=2", leaving out empty values (and page 0, the default). */
export function href(path: string, params: Record<string, string | number | undefined | null>): string {
  const query = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null && v !== "" && v !== 0) query.set(k, String(v));
  const s = query.toString();
  return s ? `${path}?${s}` : path;
}
