import { pageHref } from "@/lib/site-navigation";

const footerGroups = [
  { title: "Services · Build", links: ["Custom Software Development", "Web Application Development", "Mobile App Development", "App Development", "SaaS Product Development", "MVP Development", "Enterprise Software"] },
  { title: "Services · Connect & operate", links: ["API Development & Integration", "Cloud & DevOps Engineering", "QA & Software Testing", "Legacy Modernization", "Cybersecurity Engineering", "Data Engineering"] },
  { title: "Services · Design & teams", links: ["UI/UX Design", "Prototyping & Discovery", "Staff Augmentation", "Dedicated Dev Teams", "White-Label Development", "Technology Architecture", "Project Management"] },
  { title: "AI development · AI software", links: ["AI Application Development", "AI Agent Development", "AI SaaS Development", "Workflow Automation", "Custom LLM Apps"] },
  { title: "AI development · LLM & data systems", links: ["Private LLM Development", "RAG Development", "MCP & WebMCP", "Vector Database Setup", "Document Intelligence"] },
  { title: "AI development · Vibe coding", links: ["AI-Assisted Builds", "Rapid Prototyping", "Concept to Code", "Code Review & Cleanup", "Fractional AI Team"] },
  { title: "Industries · Commercial", links: ["Financial Services", "eCommerce & Retail", "Marketing Agencies", "Real Estate", "Automotive"] },
  { title: "Industries · Regulated", links: ["Healthcare & HIPAA", "Legal", "Government", "Education", "Banking"] },
];

export function SiteFooter() {
  return (
    <footer className="bg-white bg-[linear-gradient(to_right,rgba(24,30,32,.055)_1px,transparent_1px)] bg-[length:20%_100%] px-[max(6vw,calc((100vw-1160px)/2))] pt-[43px] pb-[17px] text-[#16191b] dark:bg-[#111719] dark:text-white max-[760px]:bg-[length:50%_100%] max-[760px]:px-[6vw] max-[760px]:pt-[34px] max-[760px]:pb-4">
      <div className="mx-auto grid max-w-[1160px] grid-cols-5 gap-x-[27px] gap-y-10 pb-[45px] max-[1050px]:grid-cols-4 max-[760px]:grid-cols-2 max-[760px]:gap-x-5 max-[760px]:gap-y-[31px] max-[760px]:pb-[33px]">
        {footerGroups.map((group) => (
          <section className="flex flex-col items-start gap-[10px] max-[760px]:gap-[9px]" key={group.title}>
            <h2 className="mb-1 font-mono text-[9px] leading-[1.55] font-bold tracking-[.16em] text-[#25292b] uppercase dark:text-[#f4f5f4] max-[760px]:text-[8px]">{group.title}</h2>
            {group.links.map((label) => <a className="text-[10px] leading-[1.35] text-[#73797b] hover:text-[#4c45f5] dark:text-[#adb6b7] max-[760px]:text-[9px]" href={pageHref(label)} key={label}>{label}</a>)}
          </section>
        ))}
      </div>
      <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-[30px] border-t border-[#dedfdf] py-[22px] pb-[25px] dark:border-[#30393b] max-[760px]:items-start max-[760px]:flex-col max-[760px]:gap-[17px] max-[760px]:py-[19px]">
        <div className="flex max-w-[440px] items-center gap-[13px]">
          <a className="grid h-[30px] w-[30px] flex-none place-items-center rounded-[3px] bg-[#101214] font-mono text-[10px] font-bold tracking-[-.1em] text-white" href="/" aria-label="DEV.co home">&lt;/&gt;</a>
          <p className="m-0 text-[10px] leading-[1.55] text-[#62696b] dark:text-[#adb6b7]">DEV.co is a US-based software development company. Senior engineers, fixed scope, code you own.</p>
        </div>
        <div className="flex gap-2 max-[760px]:w-full">
          <a className="inline-flex min-h-[38px] items-center justify-center border border-[#d8dadd] bg-white px-[17px] text-[10px] text-[#33383a] dark:border-[#394245] dark:bg-[#1a2225] dark:text-[#e1e6e5] max-[760px]:flex-1" href="https://account.dev.co/p">Client login</a>
          <a className="inline-flex min-h-[38px] items-center justify-center gap-3 border border-[#4c45f5] bg-[#4c45f5] px-[18px] text-[10px] font-semibold text-white max-[760px]:flex-1" href="/contact">Request a call <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1160px] items-center justify-between border-t border-[#e7e8e7] pt-[15px] font-mono text-[8px] tracking-[.14em] text-[#747b7c] uppercase dark:border-[#30393b] dark:text-[#adb6b7] max-[760px]:items-start max-[760px]:flex-col max-[760px]:gap-[13px]">
        <span>© 2026 DEV.co</span>
        <nav className="flex flex-wrap gap-[22px] max-[760px]:gap-[17px]" aria-label="Footer links">
          <a className="hover:text-[#4c45f5]" href="/graphics">Graphics</a>
          <a className="hover:text-[#4c45f5]" href="/privacy-policy">Privacy</a>
          <a className="hover:text-[#4c45f5]" href="/terms">Terms</a>
          <a className="hover:text-[#4c45f5]" href="/sitemap.xml">Sitemap</a>
        </nav>
      </div>
    </footer>
  );
}
