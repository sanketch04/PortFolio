import { useEffect, useRef, useState } from "react";
import { renderAsync } from "docx-preview";

export default function ResumePreview({ resume }) {
  const containerRef = useRef(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;

    async function renderResume() {
      const container = containerRef.current;
      if (!container || !resume?.fileUrl) return;

      container.innerHTML = "";

      const fileName = (resume.fileName || "").toLowerCase();
      const fileType = resume.fileType || "";
      const isPdf = fileType.includes("pdf") || fileName.endsWith(".pdf");
      const isDocx =
        fileType.includes("wordprocessingml") || fileName.endsWith(".docx");

      if (isPdf) {
        setStatus("pdf");
        return;
      }

      if (!isDocx) {
        setStatus("unsupported");
        return;
      }

      try {
        setStatus("loading");
        const response = await fetch(resume.fileUrl);
        const blob = await response.blob();
        const buffer = await blob.arrayBuffer();

        if (!active || !containerRef.current) return;

        await renderAsync(buffer, containerRef.current, undefined, {
          className: "docx-preview-render",
          inWrapper: false,
          breakPages: true,
        });

        if (active) {
          setStatus("docx");
        }
      } catch {
        if (active) {
          setStatus("error");
        }
      }
    }

    renderResume();

    return () => {
      active = false;
    };
  }, [resume]);

  const fileName = (resume?.fileName || "").toLowerCase();
  const fileType = resume?.fileType || "";
  const isPdf = fileType.includes("pdf") || fileName.endsWith(".pdf");

  if (isPdf) {
    return (
      <iframe
        title="Resume preview"
        src={resume.fileUrl}
        className="min-h-[500px] w-full rounded-[1.5rem]"
      />
    );
  }

  if (status === "unsupported" || status === "error") {
    return (
      <div
        className="flex min-h-[500px] items-center justify-center rounded-[1.5rem] border border-dashed p-10 text-center"
        style={{ borderColor: "var(--line)" }}
      >
        <div>
          <p className="font-display text-2xl font-bold">Resume preview is unavailable</p>
          <p className="mt-3 max-w-md text-muted">
            This file can still be downloaded successfully from the button on the left.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-[500px] overflow-auto rounded-[1.5rem] border p-6"
      style={{ borderColor: "var(--line)", background: "rgba(255,255,255,0.98)" }}
    >
      {status === "loading" ? (
        <div className="flex min-h-[440px] items-center justify-center text-slate-600">
          Loading resume preview...
        </div>
      ) : null}
      <div ref={containerRef} />
    </div>
  );
}
