import Image from "next/image";
import { getAssetUrl } from "@/lib/cockpit";

export default function EntityHero({
  name,
  image,
  imageSize = 88,
  meta,
  children,
}) {
  const src = image?.path ? getAssetUrl(image.path) : null;

  return (
    <article className="border-4 border-[#2d2340] bg-[#f4e6ff] p-6 text-[#271739] shadow-[8px_8px_0_#2d2340]">
      <div className="mb-5 flex items-center gap-4">
        {src ? (
          <Image
            src={src}
            alt={image?.title || name || ""}
            width={imageSize}
            height={imageSize}
            className="border-2 border-[#2d2340] bg-white object-contain p-2"
            style={{ height: imageSize, width: imageSize }}
          />
        ) : null}
        <div>
          <h1 className="text-3xl font-black">{name || "Chưa đặt tên"}</h1>
          {meta}
        </div>
      </div>
      {children}
    </article>
  );
}
