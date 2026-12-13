import Image from "next/image";
import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 border-t-2 border-[#1a1a1a]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-12">
        <FadeIn>
          <h2 className="font-serif font-black text-[#1a1a1a] text-[clamp(42px,6vw,82px)] tracking-[-0.025em] leading-none mb-4">
            I&apos;m Biljana.
          </h2>
          <p className="font-serif italic text-[#d4302a] text-[22px] mb-12">
            Intercultural consultant &amp; educator
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-16 items-start">
          <div>
            <FadeIn delay={0.1}>
              <div className="space-y-6 font-body text-[18px] text-[#3a3a3a] leading-[1.7] max-w-[700px]">
                <p>
                  For more than 18 years, I built my career helping people
                  make their dreams come true: getting into the top
                  universities in the world, winning full scholarships, and
                  understanding cultures they had only read about or seen on
                  screen. I was good at it, too. Country coordinator,
                  European trainer for new advisers, one of the 15% of
                  advisers in a global network of 400 to reach senior status,
                  and recipient of the Honorary Ambassador Award. But
                  somewhere between writing the same monthly reports and
                  missing yet another chance to build something I truly
                  cared about, I realised I was building someone else&apos;s
                  dream, not my own. So I left to work directly with
                  clients.
                </p>
                <p>
                  My work has always centred on the same passion: helping
                  people reach their goals and their full potential. I would
                  love my app and my program to reach users all over the
                  world, but what I truly enjoy are 1:1 conversations. I see
                  people&apos;s faces light up, their attitude towards
                  opportunities changes, and they leave with a plan and a
                  next step. The teacher in me smiles every time.
                </p>
                <p>
                  These days, I offer the same support to professionals
                  working across cultures. I was one of them, and I know the
                  frustration, the surprise and the disappointment
                  first-hand. I also know that you can navigate complex
                  cultural systems and build a successful global career,
                  especially if you work in a Western-led workplace.
                </p>
                <p>
                  Early in my career, I taught Macedonian to Peace Corps
                  volunteers and saw that newcomers need more than the
                  language. They also need to understand the culture around
                  it.
                </p>
                <p>
                  Personally, I love living in a small town by the lake
                  instead of in a big city. A small place gives me space to
                  think clearly, cook every day, run, talk with my
                  neighbours, see my friends every week, take walks with my
                  kid as often as we like and build my own business with
                  less people telling me what success should look like. I
                  also love learning languages, so currently I have fun
                  learning Korean!
                </p>
              </div>

              <div className="mt-10">
                <a
                  href="https://www.linkedin.com/in/biljana-kuzmanovska-tasetovikj/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#1a1a1a] text-white px-9 py-4 font-sans text-[13px] font-bold uppercase tracking-[0.18em] hover:bg-[#d4302a] transition-colors"
                >
                  More about me ↗
                </a>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.15} className="lg:sticky lg:top-12">
            <div className="relative overflow-hidden bg-[#e0ddd5] aspect-[3/4]">
              <Image
                src="/biljana-new.png"
                alt="Biljana Kuzmanovska Tasetovikj, founder of Invisible Rules"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 380px"
                priority
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
