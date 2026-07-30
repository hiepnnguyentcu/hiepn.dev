import type { Metadata } from "next";
import Section from "@/components/Section";
import { personal } from "@/lib/resume";

export const metadata: Metadata = {
  title: "Resume — Hiep Nguyen",
};

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      <Section num="00" title="Resume" command="open resume.pdf">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-lg text-sm leading-relaxed text-foreground/70">
            {personal.name}&rsquo;s resume, viewable below or as a download.
          </p>
          <div className="flex gap-3">
            <a
              href="/resume.pdf"
              download="Hiep_Nguyen_Resume.pdf"
              className="rounded-sm bg-accent px-4 py-2 font-mono text-xs text-background transition-opacity hover:opacity-85"
            >
              Download PDF
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="rounded-sm border border-border px-4 py-2 font-mono text-xs text-foreground transition-colors hover:border-accent-2 hover:text-accent-2"
            >
              Open in new tab ↗
            </a>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-sm border border-border bg-surface">
          <object
            data="/resume.pdf#view=FitH"
            type="application/pdf"
            className="h-[85vh] w-full"
          >
            <div className="flex h-[50vh] flex-col items-center justify-center gap-4 p-8 text-center">
              <p className="text-sm text-foreground/70">
                Your browser can&rsquo;t display the PDF inline.
              </p>
              <a
                href="/resume.pdf"
                download="Hiep_Nguyen_Resume.pdf"
                className="rounded-sm bg-accent px-4 py-2 font-mono text-xs text-background transition-opacity hover:opacity-85"
              >
                Download PDF
              </a>
            </div>
          </object>
        </div>
      </Section>
    </div>
  );
}
