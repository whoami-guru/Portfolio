import { Download, ExternalLink, X } from 'lucide-react';
import { useEffect } from 'react';
import type { CertificateItem } from '../data/portfolio';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border bg-card text-foreground shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-primary">
              {certificate.issuer} · {certificate.period}
            </p>
            <h3 id="certificate-modal-title" className="mt-1 text-lg font-semibold text-foreground sm:text-xl">
              {certificate.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-secondary text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto bg-secondary/60 p-4 sm:p-5">
          <div className="overflow-hidden rounded-xl border border-border bg-white">
            <iframe
              src={`${certificate.pdfPath}#toolbar=0&navpanes=0`}
              title={`${certificate.title} PDF`}
              className="h-[52vh] min-h-[360px] w-full border-0"
            />
          </div>

          <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
            {certificate.details.map((line) => (
              <li key={line} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-card px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={certificate.pdfPath}
              download
              className="btn-primary-solid"
            >
              <Download className="size-4" />
              Download PDF
            </a>
            <a
              href={certificate.pdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-surface"
            >
              <ExternalLink className="size-4" />
              Open Full PDF
            </a>
          </div>
          {certificate.verifyUrl && (
            <a
              href={certificate.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              Verify Online
              <ExternalLink className="size-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
