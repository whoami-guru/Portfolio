import { Download, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import { CERTIFICATES, EDUCATION, PROFILE, PROJECTS } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border bg-card text-foreground shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
          <div>
            <p className="text-xs font-medium text-primary">Resume</p>
            <h3 id="resume-modal-title" className="text-lg font-semibold text-foreground">
              {PROFILE.name} — CV
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-outline-surface hidden sm:inline-flex"
            >
              <Printer className="size-4" />
              Print
            </button>
            <a
              href={PROFILE.resumePdfUrl}
              download="Guruprasath_R_S_Resume.pdf"
              className="btn-primary-solid"
            >
              <Download className="size-4" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-secondary text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-secondary/70 p-4 sm:p-8">
          <article
            id="resume-print-sheet"
            className="mx-auto max-w-[760px] rounded-xl border border-slate-200 bg-white p-7 text-slate-800 shadow-sm sm:p-10"
          >
            <div className="border-b-2 border-blue-600 pb-4">
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {PROFILE.name}
              </h2>
              <p className="mt-1 text-sm font-semibold text-blue-600">
                Computer Science &amp; Engineering Student · B.E. (2025 – 2029)
              </p>
              <p className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-600">
                <a href={`mailto:${PROFILE.email}`} className="hover:text-blue-600">
                  {PROFILE.email}
                </a>
                <span aria-hidden="true">·</span>
                <a href={PROFILE.whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 tabular-nums">
                  {PROFILE.phoneDisplay}
                </a>
                <span aria-hidden="true">·</span>
                <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
                  {PROFILE.githubHandle}
                </a>
                <span aria-hidden="true">·</span>
                <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
                  LinkedIn
                </a>
              </p>
            </div>

            <div className="mt-5">
              <h3 className="text-xs font-bold tracking-wider text-blue-600 uppercase">Summary</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Computer Science and Engineering undergraduate at Sethu Institute of Technology (CGPA 9.23) who learns by building real software, web tools, and practical AI applications. Strong foundation in C, C++, Python, Java, web development, databases, and embedded boards including Arduino and Raspberry Pi Pico.
              </p>
            </div>

            <div className="mt-6">
              <h3 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-blue-600 uppercase">
                Education
              </h3>
              <div className="mt-3 space-y-3">
                {EDUCATION.map((item) => (
                  <div key={item.institution} className="flex flex-col justify-between gap-0.5 sm:flex-row">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {item.degree}
                        {item.branch ? ` — ${item.branch}` : ''}
                      </p>
                      <p className="text-xs text-slate-600">{item.institution}</p>
                    </div>
                    <div className="sm:text-right">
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
                  <strong className="text-slate-900">Tools &amp; Systems:</strong> Git, Linux, Windows, Photoshop
                </p>
                <p>
                  <strong className="text-slate-900">Hardware &amp; Office:</strong> Arduino, Raspberry Pi Pico, Word, Excel, PowerPoint
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-blue-600 uppercase">
                Certificates &amp; Internship
              </h3>
              <div className="mt-3 space-y-2">
                {CERTIFICATES.map((cert) => (
                  <div key={cert.id} className="flex flex-col justify-between gap-0.5 sm:flex-row">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{cert.title}</p>
                      <p className="text-xs text-slate-600">
                        {cert.issuer} · {cert.scoreText}
                      </p>
                    </div>
                    <p className="text-xs font-medium text-slate-600 tabular-nums sm:text-right">{cert.period}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
