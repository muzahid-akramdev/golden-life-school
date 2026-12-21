import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { GALLERY_PHOTOS } from '@/lib/gallery'

export default function GalleryPreview() {
  const photos = GALLERY_PHOTOS.slice(0, 6)
  return (
    <section className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="inline-block bg-primary-100 text-primary-700 text-sm font-medium px-4 py-1.5 rounded-full mb-4 bangla">ফটো গ্যালারি</div>
            <h2 className="font-display text-3xl font-bold text-neutral-800 bangla">স্মরণীয় মুহূর্তগুলো</h2>
          </div>
          <Link href="/gallery" className="hidden sm:flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium bangla text-sm">
            সব দেখুন <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((photo, i) => (
            <Link key={photo.src} href="/gallery" className={`relative rounded-2xl overflow-hidden group ${i === 0 ? 'row-span-2 min-h-[280px]' : 'min-h-[130px]'}`}>
              <Image src={photo.src} alt={photo.title} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-300" />
              <span className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent text-white text-xs bangla px-3 pb-2 pt-8">{photo.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
