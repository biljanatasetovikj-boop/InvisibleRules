"use client";

import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import FadeIn from "./FadeIn";
import { CAL_LINK } from "@/lib/cohort-data";

export default function Contact({ standalone = false }: { standalone?: boolean }) {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi();
      cal("ui", {
        theme: "light",
        styles: { branding: { brandColor: "#d4302a" } },
        hideEventTypeDetails: false,
      });
    })();
  }, []);

  // A plain #lets-talk link lands wherever the page happens to be laid out at
  // that instant, and the page keeps growing while images, fonts and the
  // calendar load, so the browser ends up short of the target. Re-aim at the
  // calendar until the layout settles, and stop the moment the visitor scrolls.
  useEffect(() => {
    const timers: number[] = [];
    let stopped = false;

    const aim = () => {
      if (stopped) return;
      const el = document.getElementById("calendar");
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: "instant" });
    };

    const run = () => {
      if (window.location.hash !== "#lets-talk") return;
      stopped = false;
      timers.forEach(clearTimeout);
      timers.length = 0;
      [0, 250, 600, 1200, 2200, 3500].forEach((ms) =>
        timers.push(window.setTimeout(aim, ms))
      );
    };

    const stop = () => {
      stopped = true;
    };

    run();
    window.addEventListener("load", aim);
    window.addEventListener("hashchange", run);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", stop);

    return () => {
      stop();
      timers.forEach(clearTimeout);
      window.removeEventListener("load", aim);
      window.removeEventListener("hashchange", run);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, []);

  return (
    <section id="lets-talk" className={standalone ? "bg-white pt-12 pb-20 md:pt-[56px] md:pb-[130px]" : "bg-white py-20 md:py-[130px]"}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-12">
        <FadeIn>
          <h2 className="font-serif font-black text-[#1a1a1a] text-[clamp(42px,6vw,82px)] tracking-[-0.025em] leading-none mb-7">
            Let&apos;s <span className="text-[#d4302a] italic">talk</span>.
          </h2>
          <p className="font-body text-[21px] leading-[1.65] text-[#3a3a3a] max-w-[740px] mb-16">
            A free 30-minute conversation. Tell me where things feel harder
            than they should, about the boss you can&apos;t quite read, the
            meetings where your voice gets lost, the sense that everyone knows a
            rulebook you never got. We&apos;ll make sense of it together, and
            you&apos;ll walk away with at least one rule you didn&apos;t have
            before.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-20 items-start">
          <FadeIn delay={0.1}>
            <div id="calendar" className="min-h-[620px]">
              <Cal
                calLink={CAL_LINK}
                style={{ width: "100%", height: "100%", overflow: "scroll" }}
                config={{ layout: "month_view" }}
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="lg:border-l-2 lg:border-[#e0ddd5] lg:pl-12">
              <p className="font-serif font-bold text-[#1a1a1a] text-[22px] mb-7">
                Or find me here
              </p>
              <ul className="space-y-6 list-none">
                <li>
                  <a
                    href="https://invisiblerules.substack.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-[13px] font-bold uppercase tracking-[0.18em] text-[#1a1a1a] hover:text-[#d4302a] transition-colors inline-flex items-center gap-2 min-h-[44px]"
                  >
                    Substack <span className="text-[#d4302a]">↗</span>
                  </a>
                  <p className="font-body italic text-[14px] text-[#707070]">
                    Stories from people like you.
                  </p>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/biljana-kuzmanovska-tasetovikj/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-[13px] font-bold uppercase tracking-[0.18em] text-[#1a1a1a] hover:text-[#d4302a] transition-colors inline-flex items-center gap-2 min-h-[44px]"
                  >
                    LinkedIn <span className="text-[#d4302a]">↗</span>
                  </a>
                  <p className="font-body italic text-[14px] text-[#707070]">
                    Connect professionally.
                  </p>
                </li>
                <li>
                  <a
                    href="mailto:biljanatasetovikj@gmail.com"
                    className="font-sans text-[13px] font-bold uppercase tracking-[0.18em] text-[#1a1a1a] hover:text-[#d4302a] transition-colors inline-flex items-center gap-2 min-h-[44px]"
                  >
                    Email <span className="text-[#d4302a]">↗</span>
                  </a>
                  <p className="font-body italic text-[14px] text-[#707070] mt-1.5 break-all">
                    biljanatasetovikj@gmail.com
                  </p>
                </li>
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
