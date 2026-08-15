import type { HTMLAttributes } from "react";
import styles from "./Section.module.css";

type SectionProps = HTMLAttributes<HTMLElement>;

export default function Section({ className, ...props }: SectionProps) {
  const classes = [styles.section, className].filter(Boolean).join(" ");
  return <section className={classes} {...props} />;
}
