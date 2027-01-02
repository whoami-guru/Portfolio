import {
  Award,
  Briefcase,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Eye,
  FileText,
  GitBranch,
  Globe,
  GraduationCap,
  Image as ImageIcon,
  Linkedin,
  Mail,
  MessageCircle,
  Monitor,
  Palette,
  Presentation,
  Send,
  Table2,
  Terminal,
} from 'lucide-react';
import { type FormEvent, useState } from 'react';
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATES,
  type CertificateCategory,
  type CertificateItem,
  EDUCATION,
  PROFILE,
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  SKILL_CATEGORIES,
  SKILLS,
  type SkillCategory,
  type SkillItem,
} from '../data/portfolio';
import { ProjectCardVisual } from './ProjectCardVisual';

function GitHubIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2c-3.22.7-3.9-1.36-3.9-1.36-.53-1.33-1.29-1.69-1.29-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.29-5.27-5.73 0-1.27.45-2.3 1.19-3.12-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.19a11 11 0 0 1 5.77 0c2.2-1.5 3.17-1.19 3.17-1.19.63 1.59.23 2.77.11 3.06.74.82 1.19 1.85 1.19 3.12 0 4.45-2.7 5.44-5.28 5.72.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function SkillIcon({ name }: { name: SkillItem['iconKey'] }) {
  const cls = 'size-5';
  switch (name) {
    case 'code':
      return <Code2 className={cls} />;
    case 'terminal':
      return <Terminal className={cls} />;
    case 'globe':
      return <Globe className={cls} />;
    case 'palette':
      return <Palette className={cls} />;
    case 'database':
      return <Database className={cls} />;
    case 'git':
      return <GitBranch className={cls} />;
    case 'cpu':
      return <Cpu className={cls} />;
    case 'image':
      return <ImageIcon className={cls} />;
    case 'file-text':
      return <FileText className={cls} />;
    case 'table':
      return <Table2 className={cls} />;
    case 'presentation':
      return <Presentation className={cls} />;
    case 'monitor':
    default:
      return <Monitor className={cls} />;
  }
}

interface PortfolioSectionsProps {
  onOpenResume: () => void;
  onSelectCertificate: (certificate: CertificateItem) => void;
}

export function PortfolioSections({ onOpenResume, onSelectCertificate }: PortfolioSectionsProps) {
  const [skillFilter, setSkillFilter] = useState<SkillCategory>('All');
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('All');
  const [certFilter, setCertFilter] = useState<CertificateCategory>('All');
  const [photoFailed, setPhotoFailed] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const filteredSkills =
    skillFilter === 'All' ? SKILLS : SKILLS.filter((skill) => skill.category === skillFilter);

  const filteredProjects =
    projectFilter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === projectFilter);

  const filteredCertificates =
    certFilter === 'All' ? CERTIFICATES : CERTIFICATES.filter((cert) => cert.category === certFilter);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormNotice('Please fill in your name, email, and message before sending.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    window.location.href = mailtoUrl;

    setFormNotice('Your email app is opening with your message ready to send.');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <main>
      {/* Home / Hero */}
      <section id="home" className="relative scroll-mt-20 overflow-hidden">
        <div aria-hidden="true" className="hero-grid-pattern pointer-events-none absolute inset-0" />

        <div className="relative mx-auto max-w-6xl px-5 pt-5 pb-12 sm:pt-7 sm:pb-14 lg:pt-7 lg:pb-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_auto] lg:gap-16">
            <div className="min-w-0 text-center lg:text-left">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-xs">
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-primary" />
                <span>Open to internships &amp; software opportunities</span>
              </p>

              <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                {PROFILE.name}
              </h1>

              <p className="mt-3 text-base font-medium text-primary sm:text-lg">
                {PROFILE.roleLine}
              </p>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base lg:mx-0">
                {PROFILE.heroSummary}
              </p>

              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-start">
                <a
                  href={PROFILE.resumePdfUrl}
                  download="Guruprasath_R_S_Resume.pdf"
                  className="btn-primary-solid"
                >
                  <Download className="size-4" />
                  Download My Resume
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="btn-outline-surface"
                >
                  <Eye className="size-4" />
                  View Resume
                </button>

                <a
                  href={PROFILE.hireWhatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-surface"
                >
                  <Briefcase className="size-4" />
                  Hire Me
                </a>
              </div>

              <ul className="mt-6 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
                <li>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-border bg-card px-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <Linkedin className="size-4 text-primary" />
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-border bg-card px-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <GitHubIcon className="size-4 text-primary" />
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-border bg-card px-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <MessageCircle className="size-4 text-primary" />
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-border bg-card px-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <Mail className="size-4 text-primary" />
                    Email
                  </a>
                </li>
              </ul>
            </div>

            <div className="order-first lg:order-none">
              <div className="relative mx-auto w-full max-w-[15.5rem] sm:max-w-[17.5rem] lg:max-w-[20rem]">
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-[2rem] bg-primary/12 blur-2xl"
                />
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border bg-card shadow-lg">
                  {photoFailed ? (
                    <div className="flex size-full flex-col items-center justify-center bg-secondary px-4 text-center">
                      <span className="font-display text-4xl font-bold text-primary">GS</span>
                      <span className="mt-2 text-sm font-medium text-foreground">{PROFILE.name}</span>
                    </div>
                  ) : (
                    <img
                      src={PROFILE.photoUrl}
                      alt="Portrait of Guruprasath R S"
                      referrerPolicy="no-referrer"
                      onError={() => setPhotoFailed(true)}
                      className="size-full object-cover object-top"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-4 border-t border-border/80 pt-8 sm:grid-cols-4">
            <div>
              <dt className="text-xs font-medium text-muted-foreground">Degree</dt>
              <dd className="mt-1 font-display text-lg font-semibold text-foreground">B.E. CSE</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted-foreground">Current CGPA</dt>
              <dd className="mt-1 font-display text-lg font-semibold text-foreground tabular-nums">9.23</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted-foreground">Projects Built</dt>
              <dd className="mt-1 font-display text-lg font-semibold text-foreground tabular-nums">
                {PROJECTS.length}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted-foreground">Certificates</dt>
              <dd className="mt-1 font-display text-lg font-semibold text-foreground tabular-nums">
                {CERTIFICATES.length}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="scroll-mt-20 border-t border-border/70 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-semibold text-primary">About</p>
          <h2
            id="about-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            About Me
          </h2>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
            <div className="space-y-4 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-base font-semibold text-foreground">Areas I&apos;m Exploring</h3>
              <ul className="mt-4 divide-y divide-border/80">
                {PROFILE.exploringAreas.map((area) => (
                  <li key={area} className="py-2.5 text-sm text-muted-foreground first:pt-0 last:pb-0">
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section
        id="education"
        aria-labelledby="education-heading"
        className="scroll-mt-20 border-t border-border/70 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-semibold text-primary">Education</p>
          <h2
            id="education-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            A path of continuous learning
          </h2>

          <ol className="relative mt-10 space-y-6">
            <span
              aria-hidden="true"
              className="absolute top-7 bottom-7 left-[11px] w-px bg-border sm:left-[13px]"
            />

            {EDUCATION.map((item) => (
              <li key={item.institution} className="relative pl-9 sm:pl-12">
                <span
                  aria-hidden="true"
                  className="absolute top-6 left-0 grid size-6 place-items-center rounded-full border border-primary/50 bg-background sm:size-7"
                >
                  <span className="size-2 rounded-full bg-primary" />
                </span>

                <article className="card-hover rounded-2xl border border-border bg-card p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary tabular-nums">
                      <GraduationCap className="size-4" />
                      <span>{item.period}</span>
                    </div>
                    <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-xs font-semibold text-primary tabular-nums">
                      {item.scoreLabel}: {item.scoreValue}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-foreground">{item.degree}</h3>
                  {item.branch && (
                    <p className="mt-0.5 text-sm font-medium text-primary">{item.branch}</p>
                  )}
                  <p className="mt-1.5 text-sm font-medium text-foreground/90">{item.institution}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="scroll-mt-20 border-t border-border/70 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-primary">Toolkit</p>
              <h2
                id="skills-heading"
                className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Skills
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter skills"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-border bg-secondary p-1"
            >
              {SKILL_CATEGORIES.map((category) => {
                const active = skillFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSkillFilter(category)}
                    className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-card text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {filteredSkills.map((skill) => (
              <li
                key={skill.name}
                className="card-hover rounded-2xl border border-border bg-card p-4"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-secondary text-primary">
                  <SkillIcon name={skill.iconKey} />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-foreground">{skill.name}</h3>
                <p className="mt-0.5 text-xs text-muted-foreground">{skill.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="scroll-mt-20 border-t border-border/70 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-primary">Projects</p>
              <h2
                id="projects-heading"
                className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Selected Projects
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter projects"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-border bg-secondary p-1"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const active = projectFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setProjectFilter(category)}
                    className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-card text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <li key={project.id} className="flex">
                <article className="card-hover flex w-full flex-col rounded-2xl border border-border bg-card p-5 sm:p-6">
                  <ProjectCardVisual type={project.visualType} language={project.language} />

                  <p className="mt-5 text-xs font-medium text-muted-foreground">
                    {project.category} · {project.subtitle}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-foreground">{project.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <p className="mt-4 text-xs text-muted-foreground">
                    {project.highlights.join(' · ')}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border/80 pt-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-primary px-4 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                      >
                        <ExternalLink className="size-3.5" />
                        Live Demo
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border bg-secondary px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      <GitHubIcon className="size-3.5" />
                      View on GitHub
                    </a>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Certificates */}
      <section
        id="certificates"
        aria-labelledby="certificates-heading"
        className="scroll-mt-20 border-t border-border/70 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-primary">Certificates</p>
              <h2
                id="certificates-heading"
                className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Learning, Certified
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter certificates"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-border bg-secondary p-1"
            >
              {CERTIFICATE_CATEGORIES.map((category) => {
                const active = certFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCertFilter(category)}
                    className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-card text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {filteredCertificates.map((cert) => (
              <li key={cert.id} className="flex">
                <article className="card-hover flex w-full flex-col rounded-2xl border border-border bg-card p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                      <Award className="size-5" />
                    </span>
                    <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-xs font-semibold text-primary tabular-nums whitespace-nowrap">
                      {cert.period}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-muted-foreground">{cert.issuer}</span>
                    <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary tabular-nums whitespace-nowrap">
                      {cert.scoreText}
                    </span>
                  </div>
                  <h3 className="mt-1 text-lg font-semibold text-foreground">{cert.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm text-muted-foreground">
                    {cert.credentialNote}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border/80 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectCertificate(cert)}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-primary px-4 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                    >
                      <Eye className="size-3.5" />
                      View Certificate
                    </button>
                    <a
                      href={cert.pdfPath}
                      download
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border bg-secondary px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      <Download className="size-3.5" />
                      PDF
                    </a>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Network / Connect With Me */}
      <section
        id="connect"
        aria-labelledby="connect-heading"
        className="scroll-mt-20 border-t border-border/70 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-semibold text-primary">Network</p>
          <h2
            id="connect-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            Connect With Me
          </h2>

          <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:p-8">
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {PROFILE.connectCopy}
            </p>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-solid"
              >
                <Linkedin className="size-4" />
                LinkedIn
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-surface"
              >
                <GitHubIcon className="size-4" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="scroll-mt-20 border-t border-border/70 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-semibold text-primary">Contact</p>
          <h2
            id="contact-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            Contact Me
          </h2>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <h3 className="text-xl font-semibold text-foreground">Let&apos;s Build Something</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Have an idea, project, or internship opportunity? Send me a quick message.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="text-sm font-medium text-foreground">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-border bg-secondary px-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus-visible:border-primary"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="text-sm font-medium text-foreground">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-border bg-secondary px-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus-visible:border-primary"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="text-sm font-medium text-foreground">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project or opportunity..."
                    className="mt-1.5 w-full rounded-xl border border-border bg-secondary p-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus-visible:border-primary"
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary-solid mt-6 w-full sm:w-auto">
                <Send className="size-4" />
                Send Message
              </button>

              {formNotice && (
                <p role="status" aria-live="polite" className="mt-3 text-sm text-primary">
                  {formNotice}
                </p>
              )}
            </form>

            <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 sm:p-8">
              <div>
                <h3 className="text-xl font-semibold text-foreground">Direct Contact</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  You can reach me anytime through Gmail, GitHub, LinkedIn, or WhatsApp. I reply as soon as I can.
                </p>

                <dl className="mt-6 space-y-4 text-sm">
                  <div className="flex items-center gap-3.5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                      <Mail className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs text-muted-foreground">Gmail</dt>
                      <dd>
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="break-all font-medium text-foreground hover:text-primary"
                        >
                          {PROFILE.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                      <GitHubIcon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs text-muted-foreground">GitHub</dt>
                      <dd>
                        <a
                          href={PROFILE.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="break-all font-medium text-foreground hover:text-primary"
                        >
                          {PROFILE.githubHandle}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                      <Linkedin className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs text-muted-foreground">LinkedIn</dt>
                      <dd>
                        <a
                          href={PROFILE.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="break-all font-medium text-foreground hover:text-primary"
                        >
                          {PROFILE.linkedinHandle}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                      <MessageCircle className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs text-muted-foreground">WhatsApp</dt>
                      <dd>
                        <a
                          href={PROFILE.whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-foreground tabular-nums hover:text-primary"
                        >
                          {PROFILE.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-4">
              <a
                href={PROFILE.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-solid w-full"
              >
                <MessageCircle className="size-4" />
                WhatsApp Me
              </a>
              <a href={`mailto:${PROFILE.email}`} className="btn-outline-surface w-full">
                <Mail className="size-4" />
                Email Me
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-surface w-full"
              >
                <Linkedin className="size-4" />
                LinkedIn
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-surface w-full"
              >
                <GitHubIcon className="size-4" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
