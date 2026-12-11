import Image from "next/image";
import { groupLogos } from "@/lib/site";

/**
 * "Part of Amsons Group" logo strip. A CSS-only marquee (see .logo-marquee in
 * globals.css): it used to run on the motion library, which added about 40 KB
 * of JavaScript to the homepage just to scroll these logos.
 */
export function AmsonsBand() {
  return (
    <section aria-label="Part of Amsons Group" className="border-t border-concrete-200 bg-white py-10">
      <div className="container-site space-y-6">
        <p className="text-eyebrow text-center text-concrete-600">
          Part of Amsons Group
        </p>
        <div className="logo-marquee mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] overflow-hidden">
          <ul className="logo-marquee-track flex w-max">
            {[0, 1].map((copy) =>
              groupLogos.map((logo) => (
                <li
                  key={`${copy}-${logo.alt}`}
                  className={copy === 1 ? "logo-marquee-copy pr-14" : "pr-14"}
                  aria-hidden={copy === 1 ? true : undefined}
                >
                  <Image
                    src={logo.src}
                    alt={copy === 1 ? "" : logo.alt}
                    width={140}
                    height={48}
                    className="pointer-events-none h-10 w-auto select-none object-contain opacity-80 md:h-12"
                  />
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
