import FadeIn from "./FadeIn";

const ways = [
  {
    title: "Company trainings",
    body: "I train teams who work across cultures to understand the unwritten rules behind how people communicate, decide and give feedback.",
    href: "/for-companies",
    label: "Trainings for companies",
  },
  {
    title: "Courses",
    body: "I teach practical courses on how work happens in other cultures. Start with Working with Americans.",
    href: "/working-with-americans",
    label: "Explore the course",
  },
  {
    title: "1:1 for expats and digital nomads",
    body: "Living in Macedonia and want to understand the local culture? We work one to one on the everyday situations you meet, and what is going on underneath them.",
    href: "/#lets-talk",
    label: "Book a conversation",
  },
];

export default function HowIHelp() {
  return (
    <section id="how-i-help" className="py-20 md:py-28 border-t-2 border-[#1a1a1a]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-12">
        <FadeIn>
          <h2 className="font-serif font-black text-[#1a1a1a] text-[clamp(42px,6vw,82px)] tracking-[-0.025em] leading-none mb-16 max-w-[960px]">
            Three ways to work with me
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-13">
          {ways.map((w, i) => (
            <FadeIn key={w.title} delay={i * 0.1}>
              <div className="border-t-4 border-[#d4302a] pt-7 flex flex-col h-full">
                <h3 className="font-serif font-black text-[28px] text-[#1a1a1a] tracking-[-0.02em] leading-[1.1] mb-4">
                  {w.title}
                </h3>
                <p className="font-body text-base text-[#3a3a3a] leading-[1.7] mb-6">
                  {w.body}
                </p>
                <div className="mt-auto">
                  <a
                    href={w.href}
                    className="group self-start py-2.5 inline-block font-body font-bold text-[#1a1a1a] text-[16px] hover:text-[#d4302a] transition-colors"
                  >
                    <span className="underline decoration-[#e0ddd5] decoration-1 underline-offset-4 group-hover:decoration-[#d4302a] transition-colors">
                      {w.label}
                    </span>{" "}
                    →
                  </a>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
