import Image from "next/image";
import Link from "next/link";
import styles from "./admin.module.css";

/** A Discord avatar, or the name's first letter on a raised disc. Decorative: the name is beside it. */
export function UserAvatar({ name, image, size = 28 }: { name: string | null; image: string | null; size?: number }) {
  if (image) {
    return <Image className={styles.avatar} src={image} alt="" width={size} height={size} unoptimized />;
  }
  return (
    <span className={styles.avatar} style={{ width: size, height: size, fontSize: size * 0.42 }} aria-hidden="true">
      {(name ?? "?").trim().charAt(0).toUpperCase() || "?"}
    </span>
  );
}

/** Avatar, name linked to the admin profile, and a quiet second line. */
export function Person({
  id,
  name,
  image,
  sub,
  size = 28,
}: {
  id: string | null;
  name: string | null;
  image?: string | null;
  sub?: React.ReactNode;
  size?: number;
}) {
  const label = name ?? "Deleted user";
  return (
    <span className={styles.person}>
      <UserAvatar name={label} image={image ?? null} size={size} />
      <span className={styles.personText}>
        {id && name ? (
          <Link href={`/admin/users/${id}`} prefetch={false} className={styles.personName}>
            {label}
          </Link>
        ) : (
          <span className={styles.personName}>{label}</span>
        )}
        {sub && <span className={styles.personSub}>{sub}</span>}
      </span>
    </span>
  );
}
