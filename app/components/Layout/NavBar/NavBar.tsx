'use client';
import { NavLink } from './NavLink';
import { useCallback, useEffect, useState } from 'react';
import type { LinkProps } from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

const navbarMainItems = [
  { ref: '/', label: 'HOME' },
  { ref: '/about', label: 'ABOUT' },
  { ref: '/product-page/membership', label: 'MEMBERSHIP' },
  { ref: '/#events', label: 'EVENTS' },
  { ref: '/shop', label: 'SHOP' },
  { ref: '/contact', label: 'CONTACT' },
];
const StyledNavLink = ({
  isActive,
  className,
  ...linkProps
}: LinkProps & {
  isActive: boolean;
  children: React.ReactNode;
  className?: string;
}) => (
  <NavLink
    className={`${className ?? ''} ${isActive ? 'text-red-400' : 'text-white'}`}
    {...linkProps}
  />
);

export function NavBar() {
  const [isMenuShown, setIsMenuShown] = useState(false);
  const pathname = usePathname();
  const [linkRef, setLinkRef] = useState<LinkProps['href']>(pathname!);
  const toggleOpen = useCallback(
    () => setIsMenuShown((isShown) => !isShown),
    []
  );

  useEffect(() => {
    if (!isMenuShown) return;

    const originalDocumentOverflow = document.documentElement.style.overflow;
    const originalBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = originalDocumentOverflow;
      document.body.style.overflow = originalBodyOverflow;
    };
  }, [isMenuShown]);

  return (
    <>
      <button
        type="button"
        className="relative z-50 mt-2 flex h-16 w-16 items-center justify-center rounded-full p-2 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        onClick={toggleOpen}
        aria-expanded={isMenuShown}
        aria-controls="site-menu"
        aria-label={
          isMenuShown ? 'Close navigation menu' : 'Open navigation menu'
        }
      >
        <div className="relative h-12 w-12" aria-hidden="true">
          <span
            className={`absolute left-0 top-2 block h-1.5 w-12 origin-center bg-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isMenuShown
                ? 'top-1/2 -translate-y-1/2 rotate-45'
                : 'translate-y-0 rotate-0'
            }`}
          />
          <span
            className={`absolute inset-x-0 top-1/2 block h-1.5 -translate-y-1/2 bg-white transition-all duration-300 ease-in-out ${
              isMenuShown ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100'
            }`}
          />
          <span
            className={`absolute bottom-2 left-0 block h-1.5 w-12 origin-center bg-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isMenuShown
                ? 'bottom-auto top-1/2 -translate-y-1/2 -rotate-45'
                : 'translate-y-0 rotate-0'
            }`}
          />
        </div>
      </button>
      <nav
        id="site-menu"
        aria-label="Main navigation"
        aria-hidden={!isMenuShown}
        className={`scrollbar-hidden fixed inset-0 z-40 overflow-x-hidden overflow-y-auto bg-zinc-950 text-white transition-[opacity,visibility] duration-500 ease-out ${
          isMenuShown
            ? 'visible opacity-100'
            : 'pointer-events-none invisible opacity-0'
        }`}
      >
        <div className="absolute inset-0">
          <Image
            className="object-cover object-center opacity-35"
            src="https://static.wixstatic.com/media/4e0344_fabfb4d720224910a1bba683f675a427~mv2.jpg/v1/fill/w_1296,h_1200,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/4e0344_fabfb4d720224910a1bba683f675a427~mv2.jpg"
            fill
            loading="lazy"
            sizes="100vw"
            alt="The Lughole crowd"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black via-black/80 to-red-950/70" />
          <div className="absolute right-0 top-20 h-96 w-96 rounded-full bg-red-500/20 blur-3xl" />
        </div>

        <div
          className={`relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pb-10 pt-28 transition-transform duration-500 ease-out sm:px-12 sm:pb-14 sm:pt-32 lg:px-20 ${
            isMenuShown ? 'translate-x-0' : 'translate-x-4'
          }`}
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none w-[min(100%,760px)] origin-left transition-all duration-1000 ease-out ${
              isMenuShown
                ? 'translate-y-0 rotate-[-3deg] opacity-100'
                : 'translate-y-6 rotate-[-7deg] opacity-0'
            }`}
          >
            <Image
              src="/images/lughole-spiky-logo-red.png"
              alt=""
              width={2063}
              height={762}
              loading="lazy"
              className="h-auto w-full object-contain object-left"
            />
          </div>

          <ul className="mt-8 grid max-w-5xl grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {navbarMainItems.map(({ ref, label }, index) => (
              <li
                key={ref}
                className={`transition-all duration-700 ease-out ${
                  isMenuShown
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-8 opacity-0'
                }`}
                style={{
                  transitionDelay: isMenuShown
                    ? `${150 + index * 75}ms`
                    : '0ms',
                }}
              >
                <StyledNavLink
                  className="group flex min-h-[88px] items-center justify-between border-2 border-white/40 bg-black/20 px-5 py-5 text-3xl font-black uppercase tracking-[-0.04em] backdrop-blur-sm transition duration-300 hover:border-red-500 hover:bg-red-500 hover:text-black sm:min-h-[110px] sm:px-6 sm:text-4xl"
                  isActive={ref === linkRef}
                  href={ref}
                  onClick={() => {
                    setLinkRef(ref);
                    setIsMenuShown(false);
                  }}
                >
                  <span>{label}</span>
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 rounded-full bg-red-500 transition-transform duration-300 group-hover:scale-150 group-hover:bg-black"
                  />
                </StyledNavLink>
              </li>
            ))}
          </ul>

          <p
            className={`mt-auto pt-12 text-sm font-bold uppercase tracking-[0.25em] text-white/60 transition-opacity duration-700 ${
              isMenuShown ? 'opacity-100 delay-700' : 'opacity-0'
            }`}
          >
            Sheffield, UK / Since 2013
          </p>
        </div>
      </nav>
    </>
  );
}
