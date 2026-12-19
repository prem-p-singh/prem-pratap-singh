import type { Metadata } from "next";
import CvDownloadForm from "@/components/CvDownloadForm";

export const metadata: Metadata = {
  title: "Download CV",
  description: "Leave an email address or a phone number to download the CV of Prem Pratap Singh, Ph.D.",
  alternates: { canonical: "/cv" },
};

export default function CvPage() {
  return (
    <main className="min-h-screen pt-16">
      <div className="mx-auto max-w-[90rem] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <header className="room-merlot room-bleed mb-10 pb-10 pt-10 sm:pt-12 lg:pt-14">
          <h1 className="mt-3 text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl">
            Download my CV
          </h1>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted-foreground">
            Leave an email address or a phone number, and the PDF downloads straight away.
          </p>
        </header>
        <CvDownloadForm />
      </div>
    </main>
  );
}
