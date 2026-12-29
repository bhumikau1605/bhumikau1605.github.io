import { ArrowUpRight } from "lucide-react";

export function ResumeDownload() {
  return (
    <a
      href="/resume.pdf"
      download
      className="inline-flex items-center gap-2 rounded-full border-2 border-[#171717] bg-[#171717] px-5 py-3 text-xs font-bold text-[#F8F1E5] shadow-[4px_4px_0px_#B99AFF] transition duration-200 hover:-translate-y-1 hover:bg-[#FF702E] hover:text-[#171717] hover:shadow-[4px_4px_0px_#171717]"
    >
      Download CV <ArrowUpRight size={16} />
    </a>
  );
}
