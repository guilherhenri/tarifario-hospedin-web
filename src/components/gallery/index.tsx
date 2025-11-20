import cn from 'classnames'
import { motion } from 'framer-motion'
import { DollarSign } from 'lucide-react'
import { useEffect, useState } from 'react'

import { useAccommodations } from '../../contexts/accommodations-context'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../ui/carousel'
import { MainImage } from './main-image'

export function Gallery() {
  const { currentAccommodation } = useAccommodations()
  const [selectedImage, setSelectedImage] = useState<string>('')

  useEffect(() => {
    setSelectedImage(currentAccommodation?.images[0]?.source ?? '')
  }, [currentAccommodation])

  const initialImage = currentAccommodation?.images[0]?.source ?? ''

  if (!currentAccommodation) {
    return (
      <div
        className="relative flex max-h-[368px] w-full items-center
          justify-center py-20"
      >
        <span className="max-w-[360px] text-center text-lg">
          Selecione uma acomodação para visualizar os detalhes e calcular o
          valor da estadia
        </span>
        <DollarSign className="absolute -z-10 size-40 text-zinc-100" />
      </div>
    )
  }

  function handleSelectImage(source: string) {
    setSelectedImage(source)
  }

  return (
    <>
      <Carousel className="sm:hidden">
        <CarouselContent>
          {currentAccommodation.images.map((image) => (
            <CarouselItem key={image.source}>
              <img
                className="h-[220px] w-full rounded-lg object-center shadow-md
                  sm:h-20"
                src={image.source}
                alt=""
              />
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="mt-6 flex justify-center gap-4">
          <CarouselPrevious />
          <CarouselNext />
        </div>
      </Carousel>

      <div className="bg-muted block h-px w-full sm:hidden" />

      <div className="hidden w-full space-y-4 sm:block">
        <MainImage
          accommodationId={currentAccommodation.id}
          name={currentAccommodation.name}
          address={currentAccommodation.address}
          source={selectedImage || initialImage}
        />

        <div className="grid grid-cols-5 gap-4 md:gap-6">
          {currentAccommodation.images.map((image, index) => (
            <motion.button
              key={image.source}
              onClick={() => handleSelectImage(image.source)}
              className={cn(
                'relative cursor-pointer overflow-hidden rounded-lg shadow-md',
                'ring-2 ring-offset-2 transition-all',
                selectedImage === image.source
                  ? 'opacity-100 ring-blue-500'
                  : 'opacity-70 ring-transparent hover:opacity-100',
              )}
              initial={{ opacity: 0 }}
              animate={{
                opacity: selectedImage === image.source ? 1 : 0.7,
              }}
              transition={{
                delay: index * 0.1,
                duration: 0.5,
                ease: 'easeOut',
              }}
              whileHover={{
                opacity: 1,
                transition: { duration: 0.2, delay: 0 },
              }}
            >
              <img
                className="h-20 w-full rounded-lg object-center shadow-md"
                src={image.source}
                alt=""
              />
            </motion.button>
          ))}
        </div>
      </div>
    </>
  )
}
