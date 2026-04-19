import { BookOpen, Video, Globe, ExternalLink } from "lucide-react";

export default function ResourcesView({ resources, courseLabel }) {
  const books = resources.filter((r) => r.type === "book");
  const videos = resources.filter((r) => r.type === "video");
  const websites = resources.filter((r) => r.type === "web");

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="max-w-[860px] mx-auto px-10 py-12">
        <div className="mb-10">
          <h1 className="text-[28px] font-bold tracking-tight text-[var(--ct-text-primary)] mb-3">
            Recommended Resources
          </h1>
          <p className="text-[14px] text-[var(--ct-text-detail)] leading-relaxed">
            Curated learning materials for {courseLabel}
          </p>
        </div>

        {/* Books */}
        {books.length > 0 && (
          <div className="mb-8">
            <h2 className="flex items-center gap-2.5 text-[13px] font-semibold text-[var(--ct-text-muted)] uppercase tracking-[0.08em] mb-4">
              <BookOpen size={15} strokeWidth={1.5} />
              Books
            </h2>
            <div className="bg-[var(--ct-bg-surface)] rounded-lg border border-[var(--ct-border)] divide-y divide-[var(--ct-border)]">
              {books.map((r, i) => (
                <a
                  key={i}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 px-5 py-4 hover:bg-[var(--ct-bg-hover)] transition-colors group"
                >
                  <BookOpen size={16} strokeWidth={1.5} className="text-[var(--ct-text-muted)] shrink-0" />
                  <div className="flex-1 min-w-0">
                    <span className="text-[14px] text-[var(--ct-text-primary)] font-medium group-hover:underline block">
                      {r.name}
                    </span>
                    {r.author && (
                      <span className="text-[12px] text-[var(--ct-text-muted)] mt-0.5 block">by {r.author}</span>
                    )}
                  </div>
                  <ExternalLink size={13} strokeWidth={1.5} className="text-[var(--ct-text-faint)] group-hover:text-[var(--ct-text-muted)] shrink-0" />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Videos */}
        {videos.length > 0 && (
          <div className="mb-8">
            <h2 className="flex items-center gap-2.5 text-[13px] font-semibold text-[var(--ct-text-muted)] uppercase tracking-[0.08em] mb-4">
              <Video size={15} strokeWidth={1.5} />
              Video Channels
            </h2>
            <div className="bg-[var(--ct-bg-surface)] rounded-lg border border-[var(--ct-border)] divide-y divide-[var(--ct-border)]">
              {videos.map((r, i) => (
                <a
                  key={i}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 px-5 py-4 hover:bg-[var(--ct-bg-hover)] transition-colors group"
                >
                  <Video size={16} strokeWidth={1.5} className="text-[var(--ct-text-muted)] shrink-0" />
                  <div className="flex-1 min-w-0">
                    <span className="text-[14px] text-[var(--ct-text-primary)] font-medium group-hover:underline block">
                      {r.name}
                    </span>
                    {r.desc && (
                      <span className="text-[12px] text-[var(--ct-text-muted)] mt-0.5 block">{r.desc}</span>
                    )}
                  </div>
                  <ExternalLink size={13} strokeWidth={1.5} className="text-[var(--ct-text-faint)] group-hover:text-[var(--ct-text-muted)] shrink-0" />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Websites */}
        {websites.length > 0 && (
          <div className="mb-8">
            <h2 className="flex items-center gap-2.5 text-[13px] font-semibold text-[var(--ct-text-muted)] uppercase tracking-[0.08em] mb-4">
              <Globe size={15} strokeWidth={1.5} />
              Websites & Tools
            </h2>
            <div className="bg-[var(--ct-bg-surface)] rounded-lg border border-[var(--ct-border)] divide-y divide-[var(--ct-border)]">
              {websites.map((r, i) => (
                <a
                  key={i}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 px-5 py-4 hover:bg-[var(--ct-bg-hover)] transition-colors group"
                >
                  <Globe size={16} strokeWidth={1.5} className="text-[var(--ct-text-muted)] shrink-0" />
                  <div className="flex-1 min-w-0">
                    <span className="text-[14px] text-[var(--ct-text-primary)] font-medium group-hover:underline block">
                      {r.name}
                    </span>
                    {r.desc && (
                      <span className="text-[12px] text-[var(--ct-text-muted)] mt-0.5 block">{r.desc}</span>
                    )}
                  </div>
                  <ExternalLink size={13} strokeWidth={1.5} className="text-[var(--ct-text-faint)] group-hover:text-[var(--ct-text-muted)] shrink-0" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
