import { PhotoTile } from "@/components/ui/photo-tile"

import { placeholderPhoto } from "./placeholder-photo"

const landscape = placeholderPhoto(1)
const portrait = placeholderPhoto(2, true)

export default function PhotoTileDemo() {
  return (
    <div className="grid w-full max-w-lg grid-cols-3 gap-1">
      <PhotoTile
        src={landscape.src}
        alt={landscape.alt}
        className="aspect-square"
      />
      <PhotoTile
        src={landscape.src}
        alt="Nhóm ảnh mẫu"
        count={5}
        className="aspect-square"
      />
      <PhotoTile
        src={portrait.src}
        alt="Ảnh dọc, giữ khuôn mặt trong khung"
        position="50% 10%"
        className="aspect-square"
      />
    </div>
  )
}
