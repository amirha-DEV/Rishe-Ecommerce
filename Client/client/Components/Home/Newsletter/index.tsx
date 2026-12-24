import Link from "next/link";

export default function Newsletter() {
  return (
    <section className="bg-[#f5f0e7] px-5 py-20 md:px-8 lg:px-10 lg:py-24">
      <div className="mx-auto flex max-w-[1080px] flex-col justify-between gap-10 rounded-[12px] rounded-tr-[55px] border border-[#e1dfd2] bg-gradient-to-r from-[#e7e8dc] to-[#f0e9df] px-7 py-10 md:px-10 lg:flex-row lg:items-center lg:gap-16 lg:px-12 lg:py-14">
        {/* Content */}
        <div className="max-w-[390px]">
          <span className="mb-5 block text-[9px] font-medium tracking-[2px] text-[#827866]">
            LETTERS FROM RISHE
          </span>

          <h2 className="font-serif text-[32px] leading-[1.15] tracking-[-1px] text-[#29231d] sm:text-[38px]">
            Stories, objects, and quiet inspiration.
          </h2>
        </div>

        {/* Newsletter Form */}
        <form className="flex w-full max-w-[460px] items-center border-b border-[#a99c8b] pb-3">
          <input
            type="email"
            placeholder="Your email address"
            required
            className="min-w-0 flex-1 bg-transparent text-[12px] text-[#514638] outline-none placeholder:text-[#9b9285]"
          />

          <button
            type="submit"
            className="ml-4 flex shrink-0 items-center gap-3 text-[10px] text-[#514638] transition-colors duration-300 hover:text-[#92775a]"
          >
            Join the journal
            <span className="text-lg transition-transform duration-300 hover:translate-x-1">
              ›
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}
