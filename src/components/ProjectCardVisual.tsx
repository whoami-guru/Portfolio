import { BookOpen, Code2, Layout, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectCardVisualProps {
  type: ProjectItem['visualType'];
  language: string;
}

export function ProjectCardVisual({ type, language }: ProjectCardVisualProps) {
  if (type === 'codeviz') {
    return (
      <div className="relative flex h-36 flex-col justify-between overflow-hidden rounded-xl border border-border bg-secondary p-4">
        <div className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative flex items-center justify-between text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 font-medium text-primary">
            <Code2 className="size-3.5" />
            Step-by-step flow
          </span>
          <span className="font-mono">{language}</span>
        </div>
        <div className="relative grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-border bg-card px-2.5 py-2 text-center font-mono text-[11px] text-foreground">
            i = 0
          </div>
          <div className="rounded-lg border border-primary/40 bg-primary/10 px-2.5 py-2 text-center font-mono text-[11px] text-primary">
            loop
          </div>
          <div className="rounded-lg border border-border bg-card px-2.5 py-2 text-center font-mono text-[11px] text-foreground">
            output
          </div>
        </div>
      </div>
    );
  }

  if (type === 'promptlab') {
    return (
      <div className="relative flex h-36 flex-col justify-between overflow-hidden rounded-xl border border-border bg-secondary p-4">
        <div className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative flex items-center justify-between text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 font-medium text-primary">
            <Sparkles className="size-3.5" />
            Prompt &amp; Response Lab
          </span>
          <span className="font-mono">{language}</span>
        </div>
        <div className="relative space-y-2">
          <div className="rounded-lg border border-border bg-card px-3 py-1.5 text-[11px] text-muted-foreground truncate">
            Input: Summarize this topic in 3 simple lines
          </div>
          <div className="ml-6 rounded-lg border border-primary/35 bg-primary/10 px-3 py-1.5 text-[11px] text-primary truncate">
            Output: Clear, tested, accurate answer
          </div>
        </div>
      </div>
    );
  }

  if (type === 'handbook') {
    return (
      <div className="relative flex h-36 flex-col justify-between overflow-hidden rounded-xl border border-border bg-secondary p-4">
        <div className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative flex items-center justify-between text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 font-medium text-primary">
            <BookOpen className="size-3.5" />
            Document Q&amp;A (RAG)
          </span>
          <span className="font-mono">{language}</span>
        </div>
        <div className="relative flex items-center gap-2">
          <div className="flex-1 rounded-lg border border-border bg-card px-2.5 py-2 text-[11px] text-foreground">
            Handbook PDF
          </div>
          <span className="text-xs text-primary" aria-hidden="true">→</span>
          <div className="flex-1 rounded-lg border border-primary/40 bg-primary/10 px-2.5 py-2 text-[11px] text-primary">
            Grounded Reply
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-36 flex-col justify-between overflow-hidden rounded-xl border border-border bg-secondary p-4">
      <div className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative flex items-center justify-between text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 font-medium text-primary">
          <Layout className="size-3.5" />
          Personal Web Page
        </span>
        <span className="font-mono">{language}</span>
      </div>
      <div className="relative grid grid-cols-[1fr_2fr] gap-2">
        <div className="h-12 rounded-lg border border-border bg-card" />
        <div className="flex flex-col justify-center gap-1.5 rounded-lg border border-primary/35 bg-primary/10 px-3">
          <div className="h-2 w-3/4 rounded-full bg-primary/50" />
          <div className="h-2 w-1/2 rounded-full bg-primary/30" />
        </div>
      </div>
    </div>
  );
}
