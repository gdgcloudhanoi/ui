"use client"

import { useState } from "react"

import { PhotoMosaic } from "@/components/ui/photo-mosaic"
import { PhotoViewer, type ViewerPhoto } from "@/components/ui/photo-viewer"

import { placeholderPhoto } from "./placeholder-photo"

const photo = (number: number): ViewerPhoto & { id: string } => {
  const image = placeholderPhoto(number, number % 7 === 0)
  return {
    ...image,
    id: String(number),
    caption: "14/12/2025",
    downloadUrl: image.src,
  }
}

const photos = Array.from({ length: 12 }, (_, i) => photo(i + 1))
// Photo 5 stands for a group of three.
photos[4].group = [photo(13), photo(14)]

export default function PhotoViewerDemo() {
  const [open, setOpen] = useState<string>()

  return (
    <>
      <PhotoMosaic
        photos={photos.map((photo) => ({
          ...photo,
          count: (photo.group?.length ?? 0) + 1,
        }))}
        onOpen={(photo) => setOpen(photo.id)}
      />
      {open && (
        <PhotoViewer
          photos={photos}
          photoId={open}
          onNavigate={(photo) => setOpen(photo.id)}
          onClose={() => setOpen(undefined)}
          shareUrl={() => "/docs/components/photo-viewer"}
        />
      )}
    </>
  )
}
