"use client";

import type { FormEvent } from "react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { CONTACT } from "@/lib/constants";
import styles from "./page.module.css";

const KEBUTUHAN_OPTIONS = [
  "Konsultasi Desain",
  "Custom Furniture",
  "Build & Renovasi",
  "Lainnya",
];

function composePesan(form: HTMLFormElement): string {
  const data = new FormData(form);
  const nama = String(data.get("nama") ?? "").trim();
  const nomorWa = String(data.get("nomorWa") ?? "").trim();
  const kebutuhan = String(data.get("kebutuhan") ?? "").trim();
  const pesan = String(data.get("pesan") ?? "").trim();

  return [
    `Halo Atelier, saya ${nama} ingin konsultasi.`,
    "",
    `Kebutuhan: ${kebutuhan}`,
    `Nomor WA: ${nomorWa}`,
    "",
    `Detail: ${pesan}`,
  ].join("\n");
}

export default function KontakForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const pesan = composePesan(form);
    const url = `https://wa.me/${CONTACT.whatsappLink}?text=${encodeURIComponent(pesan)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <Section>
      <Container>
        <div className={styles.header}>
          <p className={styles.kicker}>
            <span className={styles.kickerDot} aria-hidden="true" />
            N° 01 — Kontak
          </p>
          <h1 className={styles.heading}>Mari Berdiskusi</h1>
          <p className={styles.subheading}>
            Isi form di bawah ini — setelah dikirim, WhatsApp akan terbuka
            dengan pesan yang sudah terisi otomatis. Kamu tinggal tekan kirim di
            WhatsApp.
          </p>
        </div>

        <div className={styles.grid}>
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="nama">
                Nama
              </label>
              <input
                id="nama"
                name="nama"
                type="text"
                required
                autoComplete="name"
                className={styles.input}
                placeholder="Nama kamu"
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="nomorWa">
                Nomor WhatsApp
              </label>
              <input
                id="nomorWa"
                name="nomorWa"
                type="tel"
                required
                autoComplete="tel"
                className={styles.input}
                placeholder="08xx-xxxx-xxxx"
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="kebutuhan">
                Jenis Kebutuhan
              </label>
              <select
                id="kebutuhan"
                name="kebutuhan"
                required
                defaultValue=""
                className={styles.input}
              >
                <option value="" disabled>
                  Pilih kebutuhan
                </option>
                {KEBUTUHAN_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="pesan">
                Pesan / Detail Kebutuhan
              </label>
              <textarea
                id="pesan"
                name="pesan"
                required
                rows={5}
                className={styles.input}
                placeholder="Ceritakan singkat kebutuhanmu — ruangan, luas, dan anggaran jika ada."
              />
            </div>

            <Button type="submit" size="lg" className={styles.submit}>
              Kirim via WhatsApp
            </Button>
            <p className={styles.formNote}>
              Tombol ini membuka WhatsApp di tab baru — pesan terisi otomatis,
              halaman ini tetap terbuka.
            </p>
          </form>

          <aside className={styles.info}>
            <p className={styles.infoLabel}>Kontak Langsung</p>
            <address className={styles.address}>
              <p className={styles.infoItem}>{CONTACT.address}</p>
              <p className={styles.infoItem}>
                <a
                  className={styles.infoLink}
                  href={`https://wa.me/${CONTACT.whatsappLink}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {CONTACT.whatsappDisplay}
                </a>
              </p>
              <p className={styles.infoItem}>
                <a
                  className={styles.infoLink}
                  href={`mailto:${CONTACT.email}`}
                >
                  {CONTACT.email}
                </a>
              </p>
            </address>

            <div className={styles.dimLine} aria-hidden="true">
              <span>01</span>
              <span className={styles.dimRule} />
              <span>JKT</span>
            </div>

            <p className={styles.infoLabel}>Jam Operasional</p>
            <p className={styles.infoItem}>Senin — Sabtu, 09.00 — 18.00 WIB</p>
            <p className={styles.infoNote}>
              Respon rata-rata dalam 1×24 jam kerja.
            </p>
          </aside>
        </div>
      </Container>
    </Section>
  );
}
