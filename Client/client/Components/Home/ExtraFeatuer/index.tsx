import { Sparkles, CircleDot, Diamond, RefreshCw } from "lucide-react";

const items = [
  {
    id: 1,
    title: "Made by hand",
    desc: "Thoughtful craft, considered at every step.",
    icon: Sparkles,
  },
  {
    id: 2,
    title: "Natural materials",
    desc: "Thoughtful craft, considered at every step.",
    icon: CircleDot,
  },
  {
    id: 3,
    title: "Made to last",
    desc: "Thoughtful craft, considered at every step.",
    icon: Diamond,
  },
  {
    id: 4,
    title: "Repair, not replace",
    desc: "Thoughtful craft, considered at every step.",
    icon: RefreshCw,
  },
];

export default function ExtraFeature() {
  return (
    <section className="bg-[#30231e] px-5 py-12 md:px-8 lg:px-10">
      <div className="mx-auto grid max-w-[1080px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className={`group flex flex-col gap-5 py-5 lg:px-7 lg:py-2 ${
                index !== 0 ? "border-t border-[#66564b] sm:border-t-0" : ""
              } ${index % 2 !== 0 ? "sm:border-l sm:border-[#66564b]" : ""} ${
                index !== 0 ? "lg:border-l lg:border-[#66564b]" : ""
              }`}
            >
              <Icon
                size={19}
                strokeWidth={1.3}
                className="text-[#b8aa91] transition-transform duration-300 group-hover:-translate-y-1 group-hover:text-[#e8ddc6]"
              />

              <div>
                <h3 className="font-serif text-[18px] text-[#eee5d7]">
                  {item.title}
                </h3>

                <p className="mt-2 text-[10px] leading-5 text-[#b3a598]">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
