import { Link, useParams } from "react-router";
import { posts, profile, ui } from "../data";
import { useLang } from "../lang-context";
import { formatDate } from "../utils";
import NotFound from "./NotFound";

export default function BlogPost() {
  const { slug } = useParams();
  const { lang } = useLang();
  const post = posts.find((p) => p.slug === slug);

  if (!post) return <NotFound />;

  return (
    <article className="mx-auto max-w-2xl pt-10">
      <Link to="/#blog" className="text-sm font-bold text-muted hover:text-ai">
        ← {ui.backBlog[lang]}
      </Link>
      <p className="mt-6 text-sm text-muted">
        {formatDate(post.date, lang)} · {post.minutes} {ui.minRead[lang]} · {profile.nameEn}
      </p>
      <h1 className="mt-2 text-3xl leading-tight font-bold sm:text-4xl">{post.title[lang]}</h1>
      <p className="mt-4 border-l-4 border-ai pl-4 text-lg text-muted">{post.summary[lang]}</p>

      <div className="mt-8 space-y-5 text-lg leading-relaxed">
        {post.body.map((paragraph) => (
          <p key={paragraph.en}>{paragraph[lang]}</p>
        ))}
      </div>
    </article>
  );
}
