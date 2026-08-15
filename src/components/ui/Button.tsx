import Link from "next/link";
import type { ComponentProps } from "react";
import styles from "./Button.module.css";

type BaseProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  className?: string;
};

type ButtonAsButton = BaseProps &
  Omit<ComponentProps<"button">, "children" | "className"> & { href?: undefined };

type ButtonAsLink = BaseProps &
  Omit<ComponentProps<"a">, "children" | "className"> & { href: string };

export default function Button(props: ButtonAsButton | ButtonAsLink) {
  const { children, variant = "primary", size = "md", className, ...rest } = props;
  const classes = [styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(" ");

  if (props.href) {
    const { href, ...linkProps } = rest as ButtonAsLink & { href: string };
    return (
      <Link href={href} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonAsButton)}>
      {children}
    </button>
  );
}
