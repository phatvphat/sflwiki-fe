import Image from "next/image";
import { getAssetUrl } from "@/lib/cockpit";

export default function EntityImage({
  image,
  name,
  size = 72,
  containerClassName = "h-28",
  fallback = "Không có ảnh",
}) {
  const src = image?.path ? getAssetUrl(image.path) : null;

  return (
    <div
      className={`flex items-center justify-center border-2 border-[#2d2340] bg-white/80 ${containerClassName}`}
    >
      {src ? (
        <Image
          src={src}
          alt={image?.title || name || ""}
          width={size}
          height={size}
          className="object-contain"
          style={{ height: size, width: size }}
        />
      ) : (
        <span className="text-xs">{fallback}</span>
      )}
    </div>
  );
}
