import Link from "next/link";
import { ExperiencePanel } from "@/app/components/ExperiencePanel";
import { Pill } from "@/app/components/Pill";

type Post = {
  slug: string;
  title: string;
  tag: string;
  description: string;
  date: string;
  readTime: number;
};

const posts: Post[] = [
  {
    slug: "ninety-nine-percent-ai",
    title: "99% AI",
    tag: "Essay",
    description:
      "How we built a truly agentic workflow, went from 1% to 99% AI-written code, and what that changed about how we work.",
    date: "2026-06-26",
    readTime: 7,
  },
  {
    slug: "one-percent-ai",
    title: "1% AI",
    tag: "Essay",
    description:
      "How our engineering team went from writing 1% of production code with AI to 99%, and what changed along the way.",
    date: "2026-06-25",
    readTime: 5,
  },
  {
    slug: "remix-feature-flags",
    title: "Remix Feature Flags",
    tag: "Tools",
    description:
      "How to implement feature flags in a Remix app without a third-party service, keeping control in your own hands.",
    date: "2024-01-23",
    readTime: 7,
  },
];

function formatDate(dateString: string) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function Blog() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-theme(space.16))] max-w-[840px] flex-col content-center bg-white p-6 dark:bg-black md:p-10 lg:p-8 lg:px-16 lg:py-12">
      <h1 className="text-xl text-celtic-200 dark:text-mint-400">Blog</h1>
      <div>
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="block">
            <ExperiencePanel
              date={formatDate(post.date)}
              title={post.title}
              description={
                <div className="flex flex-col gap-2">
                  <p>{post.description}</p>
                  <p>{post.readTime} min read</p>
                </div>
              }
              tech={<Pill text={post.tag} />}
            />
          </Link>
        ))}
      </div>
    </main>
  );
}
