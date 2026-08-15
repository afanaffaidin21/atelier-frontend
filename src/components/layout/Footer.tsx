import Link from "next/link";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import { CONTACT, NAV_LINKS, SITE } from "@/lib/constants";
import styles from "./Footer.module.css";

async function checkWpStatus() {
  const endpoint = process.env.WORDPRESS_GRAPHQL_URL;

  if (!endpoint) {
    return false;
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: "{ generalSettings { title } }" }),
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      return false;
    }

    const json = await res.json();
    return Boolean(json?.data?.generalSettings);
  } catch {
    return false;
  }
}

export default async function Footer() {
  const year = new Date().getFullYear();
  const wpConnected = await checkWpStatus();

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.grid}>
          <div>
            <Logo />
            <p className={styles.tagline}>{SITE.tagline}</p>
          </div>

          <nav aria-label="Link cepat footer">
            <h2 className={styles.heading}>Tautan Cepat</h2>
            <ul className={styles.linkList}>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={styles.heading}>Kontak</h2>
            <address className={styles.contact}>
              <p className={styles.contactItem}>{CONTACT.address}</p>
              <p className={styles.contactItem}>
                <a
                  className={styles.contactLink}
                  href={`https://wa.me/${CONTACT.whatsappLink}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {CONTACT.whatsappDisplay}
                </a>
              </p>
              <p className={styles.contactItem}>
                <a
                  className={styles.contactLink}
                  href={`mailto:${CONTACT.email}`}
                >
                  {CONTACT.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {year} {SITE.name}. Seluruh hak cipta dilindungi.
          </p>
          <p className={styles.wpStatus}>
            {wpConnected ? "WordPress terhubung" : "WordPress tidak terjangkau"}
          </p>
        </div>
      </Container>
    </footer>
  );
}
