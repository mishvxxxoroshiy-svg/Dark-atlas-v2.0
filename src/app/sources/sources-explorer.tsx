"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Loader2, Search } from "lucide-react";

interface Labels {
  searchPlaceholder: string;
  noResults: string;
  openOriginal: string;
  license: string;
  loading: string;
  aiError: string;
  wiki: string;
  scholar: string;
  all: string;
}

interface Result {
  source: string;
  title: string;
  url: string;
  meta?: string;
}

const DEBOUNCE_MS = 450;

async function searchWikipedia(q: string): Promise<Result[]> {
  const params = new URLSearchParams({
    action: "query",
    list: "search",
    srsearch: q,
    srlimit: "5",
    format: "json",
    origin: "*",
  });
  const res = await fetch(`https://ru.wikipedia.org/w/api.php?${params.toString()}`);
  if (!res.ok) throw new Error("wikipedia");
  const data = (await res.json()) as {
    query?: { search?: { title: string; snippet?: string }[] };
  };
  return (data.query?.search ?? []).map((s) => ({
    source: "Wikipedia",
    title: s.title,
    url: `https://ru.wikipedia.org/wiki/${encodeURIComponent(s.title.replace(/ /g, "_"))}`,
    meta: s.snippet?.replace(/<[^>]+>/g, ""),
  }));
}

async function searchCrossref(q: string): Promise<Result[]> {
  const params = new URLSearchParams({
    query: q,
    rows: "4",
    select: "title,DOI,author,issued,container-title",
  });
  const res = await fetch(`https://api.crossref.org/works?${params.toString()}`);
  if (!res.ok) throw new Error("crossref");
  const data = (await res.json()) as {
    message?: { items?: Record<string, unknown>[] };
  };
  return (data.message?.items ?? []).map((it) => {
    const title = Array.isArray(it.title) ? (it.title[0] as string) : "Untitled";
    const year =
      it.issued && typeof it.issued === "object" && "date-parts" in (it.issued as Record<string, unknown>)
        ? ((it.issued as { "date-parts"?: number[][] })["date-parts"]?.[0]?.[0] ?? "")
        : "";
    const container = Array.isArray(it["container-title"])
      ? (it["container-title"][0] as string)
      : "";
    return {
      source: "Crossref",
      title,
      url: `https://doi.org/${it.DOI as string}`,
      meta: [year, container].filter(Boolean).join(" · "),
    };
  });
}

export function SourcesExplorer({ labels }: { labels: Labels }) {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"all" | "wiki" | "scholar">("all");
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const q = query.trim();
    const controller = new AbortController();
    const timer = setTimeout(
      async () => {
        if (q.length < 3) {
          setResults([]);
          setError(false);
          setLoading(false);
          return;
        }
        setLoading(true);
        try {
          const jobs: Promise<Result[]>[] = [];
          if (tab !== "scholar") jobs.push(searchWikipedia(q));
          if (tab !== "wiki") jobs.push(searchCrossref(q));
          const settled = await Promise.allSettled(jobs);
          if (controller.signal.aborted) return;
          const ok = settled
            .flatMap((s) => (s.status === "fulfilled" ? s.value : []))
            .slice(0, 12);
          setResults(ok);
          setError(ok.length === 0 && settled.every((s) => s.status === "rejected"));
        } catch {
          if (!controller.signal.aborted) setError(true);
        } finally {
          if (!controller.signal.aborted) setLoading(false);
        }
      },
      q.length < 3 ? 0 : DEBOUNCE_MS
    );
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [query, tab]);

  const tabs: { id: typeof tab; label: string }[] = [
    { id: "all", label: labels.all },
    { id: "wiki", label: labels.wiki },
    { id: "scholar", label: labels.scholar },
  ];

  return (
    <div className="mt-6">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={labels.searchPlaceholder}
          className="h-11 w-full border border-input bg-card/60 pl-10 pr-10 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-ring"
        />
        {loading && (
          <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground" />
        )}
      </div>

      <div className="mt-3 flex gap-1">
        {tabs.map((tb) => (
          <button
            key={tb.id}
            type="button"
            onClick={() => setTab(tb.id)}
            className={`border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] transition-colors ${
              tab === tb.id
                ? "border-primary/50 bg-primary/10 text-primary"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {tb.label}
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-2">
        {results.map((r) => (
          <a
            key={r.url}
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block border border-border/60 bg-card/20 p-3.5 transition-colors hover:border-primary/30"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-muted-foreground">
                {r.source}
              </span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground/70" />
            </div>
            <div className="mt-1 text-sm font-medium leading-snug text-foreground">{r.title}</div>
            {r.meta && (
              <div className="mt-1 line-clamp-2 text-xs text-muted-foreground">{r.meta}</div>
            )}
          </a>
        ))}
        {!loading && !error && query.trim().length >= 3 && results.length === 0 && (
          <div className="border border-dashed border-border/60 p-5 text-center text-xs text-muted-foreground">
            {labels.noResults}
          </div>
        )}
        {error && (
          <div className="border border-primary/30 bg-primary/5 p-4 text-xs text-muted-foreground">
            {labels.aiError}
          </div>
        )}
        {query.trim().length > 0 && query.trim().length < 3 && (
          <div className="p-2 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground/60">
            ≥ 3
          </div>
        )}
      </div>
    </div>
  );
}
