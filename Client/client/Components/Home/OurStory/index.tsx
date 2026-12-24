import Image from "next/image";
import Link from "next/link";

export default function OurStory() {
  return (
    <section className="bg-[#f5f0e7] px-5 py-20 md:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 hover:">
        {/* Image */}
        <div className="group relative">
          <div className="relative aspect-[1.08/1] overflow-hidden rounded-[10px] rounded-tr-[60px]">
            <Image
              src="/images/categories/artisan-editions.png"
              alt="RISHE craftsmanship"
              fill
              priority={false}
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>

          {/* Established Badge */}
          <div className="absolute -right-4 bottom-1/2 flex h-[112px] w-[112px] translate-y-1/2 flex-col items-center justify-center rounded-full bg-[#e8ddc6] text-[#514638] shadow-sm md:-right-8 md:h-[132px] md:w-[132px] hover:bg-[#514638] hover:text-[#f5f0e7] transition-all duration-300">
            <span className="text-[8px] tracking-[2px]">EST.</span>
            <span className="my-1 font-serif text-[26px]">2018</span>
            <span className="text-[8px] tracking-[2px]">TEHRAN</span>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-7 bg-[#aa9275]" />
            <span className="text-[9px] font-medium tracking-[2px] text-[#827866]">
              THE RISHE PHILOSOPHY
            </span>
          </div>

          <h2 className="max-w-[440px] font-serif text-[38px] leading-[1.12] tracking-[-1.5px] text-[#29231d] sm:text-[46px] lg:text-[48px]">
            Rooted in heritage. Shaped for now.
          </h2>

          <p className="mt-6 max-w-[420px] text-[12px] leading-[2.1] text-[#898174]">
            We collaborate with a close community of woodworkers and artists
            across Iran. Every piece begins with respect — for the material, the
            maker, and the home it will inhabit.
          </p>

          {/* Statistics */}
          <div className="mt-7 grid grid-cols-2 border-y border-[#ded6ca] py-6">
            <div>
              <span className="font-serif text-[27px] text-[#29231d]">36</span>
              <p className="mt-1 text-[8px] tracking-[1.3px] text-[#898174]">
                INDEPENDENT MAKERS
              </p>
            </div>

            <div>
              <span className="font-serif text-[27px] text-[#29231d]">07</span>
              <p className="mt-1 text-[8px] tracking-[1.3px] text-[#898174]">
                REGIONAL TRADITIONS
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-7">
            <Link
              href="/our-story"
              className="inline-flex items-center gap-5 rounded-full border border-[#8e8477] px-6 py-3 text-[11px] text-[#514638] transition-all duration-300 hover:bg-[#514638] hover:text-[#f5f0e7]"
            >
              Our craft story
              <span className="text-base">›</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
