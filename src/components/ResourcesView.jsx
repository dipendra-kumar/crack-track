import { BookOpen, Video, Globe, ExternalLink, Menu } from "lucide-react";

export default function ResourcesView({ resources, courseLabel, onMenuToggle }) {
  const books = resources.filter((r) => r.type === "book");
  const videos = resources.filter((r) => r.type === "video");
  const websites = resources.filter((r) => r.type === "web");

  const Section = ({ icon: Icon, title, items, renderItem }) => (
    <div className="mb-8">
      <h2 className="flex items-center gap-2.5 text-[13px] font-semibold text-[var(--ct-text-muted)] uppercase tracking-[0.08em] mb-4">
        <Icon size={15} strokeWidth={1.5} />
        {title}
      </h2>
      <div className="bg-[var(--ct-bg-surface)] rounded-lg border border-[var(--ct-border)] divide-y divide-[var(--ct-border)]">
        {items.map((r, i) => renderItem(r, i))}
      </div>
    </div>
  );

  const ResourceLink = ({ item, icon: Icon }) => (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3.5 sm:py-4 hover:bg-[var(--ct-bg-hover)] transition-colors group"
    >
      <Icon size={16} strokeWidth={1.5} className="text-[var(--ct-text-muted)] shrink-0" />
      <div className="flex-1 min-w-0">
        <span className="text-[13px] sm:text-[14px] text-[var(--ct-text-primary)] font-medium group-hover:underline block truncate">
          {item.name}
        </span>
        {(item.author || item.desc) && (
          <span className="text-[11px] sm:text-[12px] text-[var(--ct-text-muted)] mt-0.5 block truncate">
            {item.author ? `by ${item.author}` : item.desc}
          </span>
        )}
      </div>
      <ExternalLink size={13} strokeWidth={1.5} className="text-[var(--ct-text-faint)] group-hover:text-[var(--ct-text-muted)] shrink-0" />
    </a>
  );

  return (
    <main className="flex-1 flex flex-col overflow-hidden">
      {/* Top bar matching TrackerContent */}
      <div className="shrink-0 bg-[var(--ct-bg-surface)] border-b border-[var(--ct-border)] px-4 sm:px-8 py-3 sm:py-4 flex items-center">
        <button
          onClick={onMenuToggle}
          className="md:hidden p-1.5 -ml-1 mr-3 rounded-lg hover:bg-[var(--ct-bg-active)] transition-colors cursor-pointer shrink-0"
        >
          <Menu className="w-5 h-5 text-[var(--ct-text-secondary)]" strokeWidth={1.5} />
        </button>
        <h1 className="text-[16px] sm:text-[20px] font-bold tracking-tight text-[var(--ct-text-primary)]">
          {courseLabel}
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[860px] mx-auto px-4 sm:px-10 py-8 sm:py-12">
          <div className="mb-8 sm:mb-10">
            <h1 className="text-[22px] sm:text-[28px] font-bold tracking-tight text-[var(--ct-text-primary)] mb-2 sm:mb-3">
              Recommended Resources
            </h1>
            <p className="text-[13px] sm:text-[14px] text-[var(--ct-text-detail)] leading-relaxed">
              Curated learning materials for {courseLabel}
            </p>
          </div>

          {books.length > 0 && (
            <Section icon={BookOpen} title="Books" items={books}
              renderItem={(r, i) => <ResourceLink key={i} item={r} icon={BookOpen} />}
            />
          )}

          {videos.length > 0 && (
            <Section icon={Video} title="Video Channels" items={videos}
              renderItem={(r, i) => <ResourceLink key={i} item={r} icon={Video} />}
            />
          )}

          {websites.length > 0 && (
            <Section icon={Globe} title="Websites & Tools" items={websites}
              renderItem={(r, i) => <ResourceLink key={i} item={r} icon={Globe} />}
            />
          )}
        </div>
      </div>
    </main>
  );
}
