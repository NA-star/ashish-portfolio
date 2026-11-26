import Image from "next/image";
import { User } from "lucide-react";

interface ProfileImageProps {
  /** Photo ka path, jaise "/profile.jpg" (public/ folder mein rakho). Na do to placeholder dikhega. */
  src?: string;
  alt: string;
}

export function ProfileImage({ src, alt }: ProfileImageProps) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="(min-width: 1024px) 40vw, 90vw"
        className="object-cover"
      />
    );
  }

  return (
    <div
      role="img"
      aria-label="Profile photo placeholder"
      className="flex h-full w-full flex-col items-center justify-center gap-3 bg-linear-to-b from-card to-ink2 text-muted"
    >
      <div className="grid h-24 w-24 place-items-center rounded-full border border-line bg-ink/60">
        <User className="h-12 w-12" strokeWidth={1.25} />
      </div>
      <p className="font-mono text-xs">Your photo here</p>
    </div>
  );
}