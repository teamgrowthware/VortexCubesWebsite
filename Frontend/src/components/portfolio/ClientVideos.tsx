import { TESTIMONIALS } from "@/content/testimonials";
import Link from "next/link";
import { getProjectBySlug } from "@/content/projects";

export function ClientVideos({ projectSlug }: { projectSlug?: string }) {
  const clients = TESTIMONIALS.filter(
    (t) =>
      t.verified && t.video && (!projectSlug || projectSlug === t.projectSlug),
  );
  if (!clients.length) return null;
  return (
    <section
      aria-label="Video testimonials"
      className="mx-auto max-w-[1280px] px-6 pb-16 sm:px-10"
    >
      <h2 className="font-display text-3xl font-semibold mb-8">
        Hear from our clients
      </h2>
      <div className="grid gap-8 md:grid-cols-2">
        {clients.map(
          ({
            id,
            video,
            quote,
            clientName,
            designation,
            company,
            projectSlug: slug,
          }) =>
            video && (
              <figure key={id}>
                <video
                  className="w-full aspect-video rounded-2xl bg-black"
                  controls
                  playsInline
                  preload="none"
                  poster={video.poster}
                  src={video.src}
                  aria-label={clientName + " from " + company}
                >
                  <track
                    default
                    kind="captions"
                    src={video.captions}
                    srcLang={video.language}
                    label={video.language}
                  />
                </video>
                <figcaption className="mt-4">
                  <blockquote className="text-lg">{quote}</blockquote>
                  <p className="mt-3 text-sm text-zinc-400">
                    {clientName} · {designation}, {company}
                  </p>
                  {!projectSlug && slug && getProjectBySlug(slug) && (
                    <Link href={"/work/" + slug} className="text-vortex-soft">
                      Read case study
                    </Link>
                  )}
                </figcaption>
              </figure>
            ),
        )}
      </div>
    </section>
  );
}
