import Image from "next/image";
import { Building2 } from "lucide-react";

interface CompanyImageProps {
  /** Photo ka path, jaise "/company.jpg" (public/ folder mein). Na do to placeholder dikhega. */
  src?: string;
  alt: string;
}

export function CompanyImage({ src, alt }: CompanyImageProps) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 40vw, 90vw"
        className="object-cover"
      />
    );
  }

  return (
    <div
      role="img"
      aria-label="Company image placeholder"
      className="flex h-full w-full flex-col items-center justify-center gap-3 bg-linear-to-b from-card to-ink2 text-muted"
    >
      <Building2 className="h-14 w-14" strokeWidth={1.25} aria-hidden="true" />
      <p className="font-mono text-xs">Company photo here</p>
    </div>
  );
}