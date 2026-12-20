// Video resume. Put the YouTube video ID in data.ts (video.youtubeId).
// Until then, a placeholder is shown.
import { ui, video } from "../data";
import { useLang } from "../lang-context";
import Section from "./Section";

export default function VideoResume() {
  const { lang } = useLang();

  return (
    <Section id="video" title={ui.nav.video[lang]}>
      <p className="mb-6 max-w-2xl text-muted">{ui.videoText[lang]}</p>

      <div className="aspect-video w-full overflow-hidden rounded-lg border border-line bg-mist">
        {video.youtubeId ? (
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
            title="Video resume"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-muted">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-muted text-2xl">▶</span>
            <p>{ui.videoSoon[lang]}</p>
          </div>
        )}
      </div>
    </Section>
  );
}
