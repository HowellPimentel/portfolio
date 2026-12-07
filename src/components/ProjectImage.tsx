import Image from "next/image";

type Props = {
  image?: { src: string; alt: string };
};

export function ProjectImage({ image }: Props) {
  if (!image) return null;

  return (
    <div className="relative aspect-video overflow-hidden bg-surface-2">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105 group-focus-within:scale-105 motion-reduce:transition-none"
      />
    </div>
  );
}
