import { Download, ExternalLink, Printer, X } from 'lucide-react';
import { CERTIFICATES, EDUCATION, PROFILE, PROJECTS } from '../data/portfolio';
import { useAnimatedModal } from '../hooks/useAnimatedModal';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const { rendered, closing } = useAnimatedModal(open, onClose);

  if (!rendered) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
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
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-6 sm:py-4">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-primary">Resume</p>
            <h3
              id="resume-modal-title"
              className="truncate text-base font-semibold text-foreground sm:text-xl"
            >
              {PROFILE.name} — CV
            </h3>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-outline-surface hidden sm:inline-flex"
            >
              <Printer className="size-4" />
              Print
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-secondary text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground active:scale-95"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Resume Content */}
        <div className="flex-1 overflow-y-auto overscroll-contain bg-secondary/70 p-3 sm:p-6 md:p-8">
          <article
            id="resume-print-sheet"
            className="mx-auto max-w-[760px] rounded-xl border border-slate-200 bg-white p-4 text-slate-800 shadow-sm sm:p-8 md:p-10"
          >
            <div className="border-b-2 border-blue-600 pb-4">
              <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
                {PROFILE.name}
              </h2>
              <p className="mt-1 text-xs font-semibold text-blue-600 sm:text-sm">
                Computer Science &amp; Engineering Student · B.E. (2025 – 2029)
              </p>
              <p className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-600">
                <a href={`mailto:${PROFILE.email}`} className="break-all hover:text-blue-600">
                  {PROFILE.email}
                </a>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <a
                  href={PROFILE.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 tabular-nums"
                >
                  {PROFILE.phoneDisplay}
                </a>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all hover:text-blue-600"
                >
                  {PROFILE.githubHandle}
                </a>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600"
                >
                  LinkedIn
                </a>
              </p>
            </div>

            <div className="mt-5">
              <h3 className="text-xs font-bold tracking-wider text-blue-600 uppercase">Summary</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                Computer Science and Engineering undergraduate at Sethu Institute of Technology (CGPA 9.23) who learns by building real software, web tools, and practical AI applications. Strong foundation in C, C++, Python, Java, web development, databases, and embedded boards including Arduino and Raspberry Pi Pico.
              </p>
            </div>

            <div className="mt-6">
              <h3 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-blue-600 uppercase">
                Education
              </h3>
              <div className="mt-3 space-y-3">
                {EDUCATION.map((item) => (
                  <div key={item.institution} className="flex flex-col justify-between gap-0.5 sm:flex-row sm:gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900">
                        {item.degree}
                        {item.branch ? ` — ${item.branch}` : ''}
                      </p>
                      <p className="text-xs text-slate-600">{item.institution}</p>
                    </div>
                    <div className="shrink-0 sm:text-right">
                      <p className="text-xs font-medium text-slate-600 tabular-nums">{item.period}</p>
                      <p className="text-xs font-semibold text-blue-600 tabular-nums">
                        {item.scoreLabel}: {item.scoreValue}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h3 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-blue-600 uppercase">
                Projects
              </h3>
              <div className="mt-3 space-y-3">
                {PROJECTS.map((project) => (
                  <div key={project.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-900">{project.title}</p>
                      <span className="text-xs text-slate-500">{project.language}</span>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-700">{project.description}</p>
                    <p className="mt-1 flex flex-wrap gap-x-3 text-xs text-blue-600">
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                          Live Demo
                        </a>
                      )}
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                        GitHub Repo
                      </a>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h3 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-blue-600 uppercase">
                Skills
              </h3>
              <div className="mt-2.5 grid gap-1.5 text-xs text-slate-700 sm:grid-cols-2">
                <p>
                  <strong className="text-slate-900">Programming:</strong> C &amp; C++, Python, Java, JavaScript
                </p>
                <p>
                  <strong className="text-slate-900">Web &amp; Databases:</strong> HTML5, CSS3, MySQL, MongoDB
                </p>
                <p>
                  <strong className="text-slate-900">Tools &amp; Systems:</strong> Git, Linux, Windows, Photoshop, Word, Excel, PowerPoint
                </p>
                <p>
                  <strong className="text-slate-900">Hardware:</strong> Arduino, Raspberry Pi Pico
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-blue-600 uppercase">
                Certificates &amp; Internship
              </h3>
              <div className="mt-3 space-y-2.5">
                {CERTIFICATES.map((cert) => (
                  <div key={cert.id} className="flex flex-col justify-between gap-0.5 sm:flex-row sm:gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900">{cert.title}</p>
                      <p className="text-xs text-slate-600">
                        {cert.issuer} · {cert.scoreText}
                      </p>
                    </div>
                    <p className="shrink-0 text-xs font-medium text-slate-600 tabular-nums sm:text-right">
                      {cert.period}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>

        {/* Sticky Responsive Action Footer */}
        <div className="flex flex-wrap items-center gap-2 border-t border-border bg-card px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:justify-between sm:gap-3 sm:px-6 sm:py-3.5">
          <div className="flex w-full items-center gap-2 sm:w-auto sm:gap-2.5">
            <a
              href={PROFILE.resumePdfUrl}
              download="Guruprasath_R_S_Resume.pdf"
              className="btn-primary-solid flex-1 px-3.5 sm:flex-none sm:px-5"
            >
              <Download className="size-4 shrink-0" />
              <span className="sm:hidden">Download</span>
              <span className="hidden sm:inline">Download PDF</span>
            </a>
            <a
              href={PROFILE.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-surface shrink-0 px-3 sm:px-4"
            >
              <ExternalLink className="size-4 shrink-0" />
              <span className="sm:hidden">Open</span>
              <span className="hidden sm:inline">Open PDF</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Print resume"
              title="Print resume"
              className="btn-outline-surface size-11 shrink-0 p-0 sm:hidden"
            >
              <Printer className="size-4" />
            </button>
          </div>
          <p className="hidden text-xs text-muted-foreground sm:block">
            Printable A4 format · One-page PDF
          </p>
        </div>
      </div>
    </div>
  );
}
