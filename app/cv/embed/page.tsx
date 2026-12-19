import type { Metadata } from "next";
import CvDownloadForm from "@/components/CvDownloadForm";
import styles from "./embed.module.css";

export const metadata: Metadata = {
  title: "Download CV",
  alternates: { canonical: "/cv" },
  robots: { index: false },
};

export default function CvEmbedPage() {
  return (
    <div className={styles.embed}>
      <p className="mb-6 text-base">
        Leave an email address or a phone number, and the PDF downloads straight away.
      </p>
      <CvDownloadForm />
    </div>
  );
}
