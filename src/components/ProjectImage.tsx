import Image from "next/image";

type Props = {
  title: string;
  image?: { src: string; alt: string };
};

// Shows the real screenshot when one is set in site.ts,
// otherwise a gradient placeholder labeled with the project name.
export function ProjectImage({ title, image }: Props) {
  if (image) {
    return (
      <div className="relative aspect-video overflow-hidden bg-surface-2">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Placeholder image for ${title}`}
      className="flex aspect-video items-end bg-[radial-gradient(circle_at_85%_15%,color-mix(in_oklab,var(--color-accent)_22%,transparent),transparent_55%),linear-gradient(135deg,var(--color-surface)_0%,var(--color-surface-2)_100%)] p-5"
    >
      <span aria-hidden="true" className="text-sm text-muted">
        {title}, screenshot to come
      </span>
    </div>
  );
}
