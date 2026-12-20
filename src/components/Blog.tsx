import { Link } from "react-router";
import { posts, ui } from "../data";
import { useLang } from "../lang-context";
import { formatDate } from "../utils";
import Section from "./Section";

export default function Blog() {
  const { lang } = useLang();

  return (
    <Section id="blog" title={ui.nav.blog[lang]}>
      <p className="mb-6 text-muted">{ui.blogText[lang]}</p>
      <div className="grid gap-5 md:grid-cols-3">
        {posts.map((post) => (
          <article key={post.slug} className="flex flex-col rounded-lg border border-line p-5">
            <p className="text-sm text-muted">
              {formatDate(post.date, lang)} · {post.minutes} {ui.minRead[lang]}
            </p>
            <h3 className="mt-2 text-lg leading-snug font-bold">{post.title[lang]}</h3>
            <p className="mt-2 text-sm text-muted">{post.summary[lang]}</p>
            <Link
              to={`/blog/${post.slug}`}
              className="mt-auto pt-4 font-bold text-ai underline underline-offset-4 hover:text-ai-dark"
            >
              {ui.read[lang]} →
            </Link>
          </article>
        ))}
      </div>
    </Section>
  );
}
