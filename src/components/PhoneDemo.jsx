import { useState } from "react";
import { ArrowUpRight, Play, RotateCcw } from "lucide-react";

// Runs the real app inside a phone. The iframe is drawn at a true phone size,
// then scaled down to fit the frame.
const APP = { width: 375, height: 780, scale: 0.86 };

export function PhoneDemo({ title, demo, color }) {
  // 0 = not started yet; every "start over" loads a fresh copy.
  const [run, setRun] = useState(0);

  return (
    <div id="demo" className="scroll-mt-6">
      <div className="grid items-center gap-12 rounded-[10px] border-2 border-[#171717] p-6 shadow-[8px_8px_0px_#171717] sm:p-10 lg:grid-cols-[1fr_auto] lg:gap-16 lg:p-14" style={{ backgroundColor: color }}>
        <div>
          <h3 className="text-4xl font-black leading-[0.95] tracking-[-0.05em] sm:text-5xl">
            Yes, you can use it right here.
          </h3>
          <p className="mt-5 max-w-md text-base leading-relaxed">{demo.intro}</p>
          <ol className="mt-7 grid max-w-md gap-3">
            {demo.tasks.map((task, i) => (
              <li
                key={task}
                className={`flex items-center gap-3 border-2 border-[#171717] bg-[#FFF9F1] px-4 py-3 text-sm font-bold shadow-[3px_3px_0px_#171717] sm:text-base ${
                  i % 2 ? "rotate-[0.8deg]" : "-rotate-[0.8deg]"
                }`}
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#E5FF4F] text-sm">{i + 1}</span>
                {task}
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-md text-sm leading-relaxed">{demo.note}</p>
        </div>

        <div className="mx-auto">
          <div className="rounded-[48px] bg-[#171717] p-3 shadow-[8px_10px_0px_rgba(23,23,23,0.3)] sm:rotate-2">
            <div
              className="relative overflow-hidden rounded-[37px] bg-[#F7F4EF]"
              style={{
                width: `min(${APP.width * APP.scale}px, calc(100vw - 7.5rem))`,
                aspectRatio: `${APP.width} / ${APP.height}`,
              }}
            >
              {run > 0 ? (
                <iframe
                  key={run}
                  src={demo.url}
                  title={`${title} app demo`}
                  className="absolute left-0 top-0 origin-top-left border-0"
                  style={{ width: APP.width, height: APP.height, transform: `scale(${APP.scale})` }}
                />
              ) : (
                <>
                  <img src={demo.poster} alt="" className="h-full w-full object-cover object-top" />
                  <div className="absolute inset-0 grid place-items-center bg-[#171717]/45">
                    {/* A phone inside a phone is fiddly, so small screens open the app full size. */}
                    <button
                      type="button"
                      onClick={() => setRun(1)}
                      className="hidden items-center gap-2.5 rounded-full border-2 border-[#171717] bg-[#E5FF4F] px-6 py-4 !text-base !font-black text-[#171717] shadow-[4px_4px_0px_#171717] transition duration-200 hover:-rotate-2 hover:scale-105 active:scale-95 sm:inline-flex"
                    >
                      <Play size={18} fill="currentColor" /> Start the app
                    </button>
                    <a
                      href={demo.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border-2 border-[#171717] bg-[#E5FF4F] px-6 py-4 text-base font-black shadow-[4px_4px_0px_#171717] sm:hidden"
                      style={{ color: "#171717" }}
                    >
                      Open the app <ArrowUpRight size={18} />
                    </a>
                  </div>
                </>
              )}
            </div>
          </div>
          {run > 0 && (
            <button
              type="button"
              onClick={() => setRun((n) => n + 1)}
              className="mx-auto mt-6 flex items-center gap-2 rounded-full border-2 border-[#171717] px-4 py-2 !text-sm !font-bold transition duration-200 hover:bg-[#E5FF4F]"
            >
              <RotateCcw size={15} /> Start over
            </button>
          )}
        </div>
      </div>

      <ul className="-mx-[5%] mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[5%] pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:gap-7 md:overflow-visible md:px-0">
        {demo.screens.map(({ src, caption }) => (
          <li key={src} className="w-[56vw] max-w-60 shrink-0 snap-center md:w-auto md:max-w-none">
            <img
              src={src}
              alt={`${title} screen: ${caption}`}
              width="560"
              height="1165"
              loading="lazy"
              className="block h-auto w-full rounded-[22px] border-[5px] border-[#171717]"
            />
            <p className="mt-3 text-center text-sm font-bold leading-snug">{caption}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
