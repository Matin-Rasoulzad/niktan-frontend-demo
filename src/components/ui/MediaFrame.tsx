import Image from "next/image";
import { ImageOff } from "lucide-react";
import { cx } from "@/lib/format";

type MediaFrameProps = {
  src: string | null;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function MediaFrame({
  src,
  alt,
  className,
  priority = false,
  sizes = "(min-width: 768px) 220px, 34vw",
}: MediaFrameProps) {
  return (
    <div
      className={cx(
        "relative isolate overflow-hidden rounded-3xl border border-border bg-surface-2",
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <div className="flex h-full min-h-28 flex-col items-center justify-center gap-2 text-muted">
          <ImageOff aria-hidden="true" size={22} />
          <span className="text-xs font-bold">تصویر موجود نیست</span>
        </div>
      )}
    </div>
  );
}

