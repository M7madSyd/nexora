import Link from "@/components/HardLink";
import { notFound } from "next/navigation";
import { stories, getStory } from "@/lib/content/stories";
import AlAyyamQuest from "@/components/stories/AlAyyamQuest";
import MonteCristoHub from "@/components/stories/MonteCristoHub";
import type { Metadata } from "next";

export default async function StoryPage({ params }: { params: Promise<{ story: string }> }) {
  const { story: storyId } = await params;
  const story = getStory(storyId);
  if (!story) return notFound();
  if (story.id === "al-ayyam") return <AlAyyamQuest story={story} />;
  if (story.id === "monte-cristo") return <MonteCristoHub />;
  return (
    <div>
      <Link href="/stories" className="text-sm text-[var(--text-dim)]">→ كل الحكايات</Link>
      <div className="flex items-center gap-3 mt-2 mb-5">
        <span className="text-4xl">{story.icon}</span>
        <div>
          <h1 className="text-2xl font-black">{story.title}</h1>
          {story.enTitle && <p className="text-xs text-[var(--text-dim)]" dir="ltr" style={{ textAlign: "right" }}>{story.enTitle}</p>}
          <p className="text-sm text-[var(--text-dim)]">{story.description}</p>
        </div>
      </div>
      <div className="space-y-3">
        {story.chapters.map((c, i) => (
          <Link key={c.id} href={`/stories/${story.id}/${c.id}`} className="card p-4 flex items-center gap-3 hover:border-[var(--accent)] transition">
            <span className="w-8 h-8 rounded-full bg-[var(--bg-soft)] border border-[var(--border)] flex items-center justify-center font-black text-sm">{i + 1}</span>
            <div className="flex-1">
              <h2 className="font-bold">{c.title}</h2>
              {c.enTitle && <p className="text-xs text-[var(--text-dim)]" dir="ltr" style={{ textAlign: "right" }}>{c.enTitle}</p>}
              <p className="text-xs text-[var(--text-dim)]">{c.ar[0].slice(0, 80)}...</p>
            </div>
            {c.en && <span className="chip">عربي + English</span>}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return stories.map((s) => ({ story: s.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ story: string }> }): Promise<Metadata> {
  const { story: storyId } = await params;
  const story = getStory(storyId);
  if (!story) return {};
  const url = `/stories/${story.id}`;
  return {
    title: story.title,
    description: story.description,
    alternates: { canonical: url },
    openGraph: { title: `${story.title} | هذاكر معاك`, description: story.description, url, siteName: "هذاكر معاك", locale: "ar_EG", type: "article" },
  };
}
