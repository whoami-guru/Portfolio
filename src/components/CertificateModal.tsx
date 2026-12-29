import { Download, ExternalLink, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CertificateItem } from '../data/portfolio';
import { useAnimatedModal } from '../hooks/useAnimatedModal';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const [displayCertificate, setDisplayCertificate] = useState<CertificateItem | null>(certificate);
  const { rendered, closing } = useAnimatedModal(Boolean(certificate), onClose);

  useEffect(() => {
    if (certificate) {
      setDisplayCertificate(certificate);
    }
  }, [certificate]);

  useEffect(() => {
    if (!rendered && !certificate) {
      setDisplayCertificate(null);
    }
  }, [rendered, certificate]);

  if (!rendered || !displayCertificate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className={`fixed inset-0 z-[100] flex items-end justify-center bg-black/65 p-0 sm:items-center sm:p-4 md:p-6 ${
        closing ? 'modal-backdrop-exit' : 'modal-backdrop-enter'
      }`}
      onClick={() => {
        if (!closing) onClose();
      }}
    >
      <div
        className={`flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-border bg-card text-foreground shadow-2xl sm:max-h-[90dvh] sm:rounded-2xl ${
          closing ? 'modal-panel-exit' : 'modal-panel-enter'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab indicator */}
        <div className="flex justify-center pt-2.5 pb-1 sm:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-border" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-3 sm:px-6 sm:py-4">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium text-primary">
              {displayCertificate.issuer} · {displayCertificate.period}
            </p>
            <h3
              id="certificate-modal-title"
              className="mt-0.5 text-base font-semibold leading-snug text-foreground sm:mt-1 sm:text-xl"
            >
              {displayCertificate.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-secondary text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground active:scale-95"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Scrollable PDF Viewer Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain bg-secondary/60 p-3 sm:p-5">
          <div className="overflow-hidden rounded-xl border border-border bg-white shadow-xs">
            <iframe
              src={`${displayCertificate.pdfPath}#toolbar=0&navpanes=0&view=FitH`}
              title={`${displayCertificate.title} PDF`}
              className="block h-[50dvh] min-h-[280px] max-h-[680px] w-full border-0 sm:h-[58dvh] sm:min-h-[380px] md:h-[62dvh]"
            />
          </div>

          <p className="mt-2.5 text-center text-[11px] text-muted-foreground sm:hidden">
            For pinch-to-zoom on mobile, tap <span className="font-medium text-foreground">Open</span> below.
          </p>

          <ul className="mt-3.5 space-y-1.5 text-xs text-muted-foreground sm:mt-4 sm:text-sm">
            {displayCertificate.details.map((line) => (
              <li key={line} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Sticky Responsive Action Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-border bg-card px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:gap-3 sm:px-6 sm:py-3.5">
          <div className="flex w-full items-center gap-2 sm:w-auto sm:gap-2.5">
            <a
              href={displayCertificate.pdfPath}
              download
              className="btn-primary-solid flex-1 px-3.5 sm:flex-none sm:px-5"
            >
              <Download className="size-4 shrink-0" />
              <span className="sm:hidden">Download</span>
              <span className="hidden sm:inline">Download PDF</span>
            </a>
            <a
              href={displayCertificate.pdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-surface shrink-0 px-3 sm:px-4"
            >
              <ExternalLink className="size-4 shrink-0" />
              <span className="sm:hidden">Open</span>
              <span className="hidden sm:inline">Open Full PDF</span>
            </a>
          </div>
          {displayCertificate.verifyUrl && (
            <a
              href={displayCertificate.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-1.5 py-1 text-xs font-medium text-primary hover:underline sm:w-auto sm:py-0 sm:text-sm"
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
