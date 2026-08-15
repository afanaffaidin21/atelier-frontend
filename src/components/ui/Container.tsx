import type { HTMLAttributes } from "react";
import styles from "./Container.module.css";

export default function Container({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const classes = [styles.container, className].filter(Boolean).join(" ");
  return <div className={classes} {...props} />;
}
