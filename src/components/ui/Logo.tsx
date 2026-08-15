import Link from "next/link";
import { SITE } from "@/lib/constants";
import styles from "./Logo.module.css";

export default function Logo() {
  return (
    <Link href="/" className={styles.logo}>
      <span className={styles.dot} aria-hidden="true" />
      <span className={styles.dotSecondary} aria-hidden="true" />
      <span className={styles.name}>{SITE.name}</span>
    </Link>
  );
}
