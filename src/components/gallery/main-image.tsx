import { motion } from 'framer-motion'

interface MainImageProps {
  accommodationId: string
  name: string
  address: string
  source: string
}

export function MainImage({
  accommodationId,
  name,
  address,
  source,
}: MainImageProps) {
  return (
    <div className="relative w-full rounded-2xl shadow-md lg:aspect-video">
      <div className="absolute bottom-8 left-8 z-10 space-y-1.5 text-white">
        <motion.h3
          key={`${accommodationId}-name`}
          className="text-3xl leading-none font-semibold"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.6,
            ease: 'easeOut',
          }}
        >
          {name}
        </motion.h3>
        <motion.span
          key={`${accommodationId}-address`}
          className="block text-lg leading-none"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            delay: 0.5,
            duration: 0.6,
            ease: 'easeOut',
          }}
        >
          {address}
        </motion.span>
      </div>
      <div
        className="absolute top-0 size-full rounded-2xl bg-linear-to-b
          from-transparent from-68% via-black/0 to-black"
      />
      <div
        className="absolute top-0 size-full rounded-2xl bg-linear-to-b
          from-transparent from-68% via-black/0 to-black"
      />
      <img
        className="h-[360px] w-full rounded-2xl object-cover lg:object-center"
        src={source}
        alt=""
      />
    </div>
  )
}
