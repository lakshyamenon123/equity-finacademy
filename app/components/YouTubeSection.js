import VideoLanguageTabs from "./VideoLanguageTabs";
import { ENGLISH_VIDEOS, VIDEO_INTRO } from "../lib/videos";

// VideoObject belongs on a watch page, where the recording is the main
// content. These embeds sit beside an article or a course page, so the
// schema is omitted. Search Console reported "Video isn't on a watch page"
// when the same markup was emitted on every page that showed a lesson.
export default function YouTubeSection({
  videos,
  englishVideos = ENGLISH_VIDEOS,
  eyebrow = "FREE LESSONS",
  title = "Watch a lesson before you enrol",
  intro = VIDEO_INTRO,
  id = "equity-global-videos",
}) {
  return (
    <section className="tight video-band" id={id}>
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          {intro ? <p>{intro}</p> : null}
        </div>
        <VideoLanguageTabs englishVideos={englishVideos} malayalamVideos={videos} />
      </div>
    </section>
  );
}
