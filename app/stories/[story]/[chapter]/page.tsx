import Link from "@/components/HardLink";
import { notFound } from "next/navigation";
import { stories, getStory, getChapter } from "@/lib/content/stories";
import AlAyyamChapter from "@/components/stories/AlAyyamChapter";
import MonteCristoChapter from "@/components/stories/MonteCristoChapter";
import { MC_BOOK_CHAPTERS } from "@/lib/content/monte-cristo-book";
import type { Metadata } from "next";

export default async function ChapterPage({ params }: { params: Promise<{ story: string; chapter: string }> }) {
  const { story: storyId, chapter: chapterId } = await params;
  const story = getStory(storyId);
  if (!story) return notFound();
  if (story.id === "monte-cristo") {
    const bc = MC_BOOK_CHAPTERS.find((c) => c.id === chapterId);
    if (bc) return <MonteCristoChapter chapter={bc} />;
  }
  const chapter = getChapter(story, chapterId);
  if (!chapter) return notFound();
  const idx = story.chapters.findIndex((c) => c.id === chapterId);
  const prev = idx > 0 ? story.chapters[idx - 1] : null;
  const next = idx < story.chapters.length - 1 ? story.chapters[idx + 1] : null;

  if (story.id === "al-ayyam") {
    return <AlAyyamChapter story={story} chapter={chapter} prev={prev} next={next} />;
  }

  return (
    <div>
      <Link href={`/stories/${story.id}`} className="text-sm text-[var(--text-dim)]">→ {story.title}</Link>

      <div className="card p-5 mt-2 mb-4">
        <p className="text-xs text-[var(--text-dim)] mb-1">{story.icon} {story.title}</p>
        <h1 className="text-xl font-black mb-4">{chapter.title}</h1>
        <div className="mb-4 rounded-xl border border-[var(--border)] bg-[var(--bg-soft)] p-3">
          <p className="text-xs font-bold text-[var(--text-dim)] mb-2">🎧 اسمع الفصل</p>
          <audio controls preload="none" src={`/audio/stories/${story.id}/${chapter.id}-ar.mp3`} className="w-full" />
        </div>
        <div className="space-y-4">
          {chapter.ar.map((p, i) => (
            <p key={i} className="leading-loose text-[15px]">{p}</p>
          ))}
        </div>
      </div>

      {chapter.en && (
        <div className="card p-5 mb-4" dir="ltr">
          <p className="text-xs text-[var(--text-dim)] mb-1">📖 The same chapter in English</p>
          {chapter.enTitle && <h2 className="text-lg font-black mb-4">{chapter.enTitle}</h2>}
          <div className="mb-4 rounded-xl border border-[var(--border)] bg-[var(--bg-soft)] p-3" dir="ltr">
            <p className="text-xs font-bold text-[var(--text-dim)] mb-2">🎧 Listen to this chapter</p>
            <audio controls preload="none" src={`/audio/stories/${story.id}/${chapter.id}-en.mp3`} className="w-full" />
          </div>
          <div className="space-y-4">
            {chapter.en.map((p, i) => (
              <p key={i} className="leading-relaxed text-[15px]">{p}</p>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-between gap-3 text-sm">
        {prev ? (
          <Link href={`/stories/${story.id}/${prev.id}`} className="card p-3 flex-1 hover:border-[var(--accent)] transition">
            <span className="text-xs text-[var(--text-dim)]">الفصل السابق</span>
            <p className="font-bold">→ {prev.title}</p>
          </Link>
        ) : <span className="flex-1" />}
        {next ? (
          <Link href={`/stories/${story.id}/${next.id}`} className="card p-3 flex-1 text-left hover:border-[var(--accent)] transition">
            <span className="text-xs text-[var(--text-dim)]">الفصل التالي</span>
            <p className="font-bold">{next.title} ⬅</p>
          </Link>
        ) : <span className="flex-1" />}
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return [
    ...stories.flatMap((s) => s.chapters.map((c) => ({ story: s.id, chapter: c.id }))),
    ...MC_BOOK_CHAPTERS.map((c) => ({ story: "monte-cristo", chapter: c.id })),
  ];
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ story: string; chapter: string }> }): Promise<Metadata> {
  const { story: storyId, chapter: chapterId } = await params;
  const story = getStory(storyId);
  if (!story) return {};
  const ch = getChapter(story, chapterId);
  const title = ch ? `${ch.title} — ${story.title}` : story.title;
  const url = `/stories/${story.id}/${chapterId}`;
  return {
    title,
    description: story.description,
    alternates: { canonical: url },
    openGraph: { title, description: story.description, url, siteName: "هذاكر معاك", locale: "ar_EG", type: "article" },
  };
}
