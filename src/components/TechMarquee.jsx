const tapeOne = ["React", "Node.js", "MongoDB", "Tailwind CSS", "Socket.IO", "React Native", "Expo", "Appwrite", "Express", "Vite"];
const tapeTwo = ["Git", "Cloudinary", "Vercel", "Render", "GitHub Pages", "JWT", "Recharts", "Axios", "Mongoose", "React Router"];

function Tape({ items, className, reverse = false }) {
  return (
    <div className={`tape absolute -left-[5%] w-[110%] overflow-hidden whitespace-nowrap border-y-2 border-[#171717] py-3 sm:py-4 ${className}`}>
      <div className={`flex w-max animate-marquee ${reverse ? "[animation-direction:reverse]" : ""}`}>
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} aria-hidden={copy > 0} className="flex shrink-0">
            {items.map((item) => (
              <span key={item} className="flex items-center text-lg font-black tracking-tight sm:text-2xl">
                {item}
                <span aria-hidden="true" className="mx-4 text-base sm:mx-6">✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function TechMarquee() {
  return (
    <section aria-label="Tools I use" className="relative h-44 bg-[#F8F1E5] sm:h-52">
      <Tape items={tapeTwo} reverse className="top-14 rotate-[2.5deg] bg-[#B99AFF] text-[#171717] sm:top-16" />
      <Tape items={tapeOne} className="top-14 -rotate-2 bg-[#171717] text-[#E5FF4F] sm:top-16" />
    </section>
  );
}
