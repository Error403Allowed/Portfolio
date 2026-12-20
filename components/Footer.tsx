import { profile } from "@/data/portfolio";

type L = { label: string; href: string };
const servicesLinks: L[] = [{ label: "ABOUT", href: "#about" }, { label: "EXPERIENCE", href: "#experience" }, { label: "WORK", href: "#work" }];
const studioLinks: L[] = [{ label: "SKILLS", href: "#skills" }, { label: "PROFICIENCY", href: "#proficiency" }, { label: "CERTIFICATIONS", href: "#certifications" }];
const resourceLinks: L[] = [{ label: "FAQ", href: "#faq" }, { label: "GITHUB", href: profile.github }, { label: "CONTACT", href: "#contact" }];

export default function Footer() {
  return (
    <footer className="flex flex-col w-full bg-c-050505">
      {/* Top */}
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-[80px] px-6 md:px-12 lg:px-[120px] py-12 md:py-[64px]">
        {/* Brand */}
        <div className="flex flex-col gap-6 lg:w-[280px] lg:shrink-0">
          <div className="flex items-center gap-[12px]">
            <div className="w-[32px] h-[32px] bg-accent shrink-0" />
            <span className="font-grotesk text-[16px] font-bold text-accent tracking-[3px]">
              SHRRAVAN
            </span>
          </div>
          <p className="font-ibm-mono text-[11px] text-c-888888 tracking-[1px] leading-[1.6] max-w-[260px]">
            SHRRAVAN BALA. STUDENT DEVELOPER BUILDING FULLSTACK PRODUCTS WITH PRACTICAL AI.
          </p>
          <div className="flex gap-[12px]">
            <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer" className="flex items-center justify-center w-[36px] h-[36px] bg-c-111111 border border-c-2d2d2d hover:border-c-888888 transition-colors font-grotesk text-[11px] md:text-[10px] font-bold text-c-aaaaaa btn-ghost"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg></a>
            <a href={`mailto:${profile.email}`} className="flex items-center justify-center w-[36px] h-[36px] bg-c-111111 border border-c-2d2d2d hover:border-c-888888 transition-colors font-grotesk text-[11px] md:text-[10px] font-bold text-c-aaaaaa btn-ghost">@</a>
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="font-ibm-mono text-[12px] text-accent tracking-[1px] hover:underline"
          >
            {profile.email.toUpperCase()}
          </a>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-3 lg:flex lg:flex-1 gap-8 lg:gap-[80px]">
          {[
            { heading: "EXPLORE", links: servicesLinks },
            { heading: "DETAILS", links: studioLinks },
            { heading: "MORE", links: resourceLinks },
          ].map((col) => (
            <div key={col.heading} className="flex flex-col gap-4 md:gap-[20px]">
              <span className="font-grotesk text-[11px] font-bold text-c-f5f5f0 tracking-[2px]">
                {col.heading}
              </span>
              {col.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="inline-block py-2 -my-1 font-ibm-mono text-[12px] text-c-888888 tracking-[1px] hover:text-c-cccccc transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full px-6 md:px-12 lg:px-[120px] py-4 md:h-[56px] border-t border-t-c-1d1d1d gap-3 sm:gap-0">
        <span className="font-ibm-mono text-[11px] text-c-666666 tracking-[1px]">
          © 2026 SHRRAVAN BALA. ALL RIGHTS RESERVED.
        </span>
        <div className="flex items-center gap-6 md:gap-[32px]">
          
          <span className="font-ibm-mono text-[11px] font-bold text-accent tracking-[1px]">
            V1.0.0
          </span>
        </div>
      </div>
    </footer>
  );
}
