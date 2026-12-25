import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

import { placeholderPhoto } from "./placeholder-photo"

const photos = [1, 2, 3, 4].map((number) => placeholderPhoto(number))

export default function CarouselDemo() {
  return (
    <Carousel aria-label="Ảnh sự kiện" className="w-full">
      <CarouselContent>
        {photos.map(({ src, alt }, i) => (
          <CarouselItem key={src} aria-label={`${i + 1} / ${photos.length}`}>
            <img
              src={src}
              alt={alt}
              className="aspect-2048/1365 w-full object-cover"
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}
