'use client';

import Lenis from '@studio-freight/lenis';
import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './page-transition.css';

gsap.registerPlugin(ScrollTrigger);

/* Props de configurare (valori implicite) */
const DURATION = 1.3;           // durata totală, ambele faze simultan
const EASE = 'power3.inOut';    // același easing pe ambele faze
const BG_COLOR = '#111111';     // fundalul scenei

export default function ClientLayout({ children, duration = DURATION, bgColor = BG_COLOR }) {
  const pathname = usePathname();
  const router = useRouter();

  const lenisRef = useRef(null);
  const wrapRef = useRef(null);
  const sceneRef = useRef(null);
  const prevPathRef = useRef(pathname);
  const busyRef = useRef(false);
  const fallbackRef = useRef(null);

  // Lenis sincronizat cu ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
      normalizeWheel: true,
      infinite: false,
    });
    lenisRef.current = lenis;
    window.lenis = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
      window.lenis = null;
    };
  }, []);

  const cleanup = () => {
    const scene = sceneRef.current;
    const wrap = wrapRef.current;
    if (scene) {
      scene.classList.remove('is-active');
      scene.innerHTML = '';
    }
    if (wrap) {
      wrap.classList.remove('is-transitioning');
      gsap.set(wrap, { clearProps: 'clipPath,webkitClipPath,transform,willChange' });
    }
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    busyRef.current = false;
    if (lenisRef.current) lenisRef.current.start();
    ScrollTrigger.refresh();
  };

  // Faza „sweep reveal" + „lift" — rulează simultan, după ce noua rută s-a montat
  const play = () => {
    const scene = sceneRef.current;
    const wrap = wrapRef.current;
    if (!scene || !wrap) { cleanup(); return; }
    clearTimeout(fallbackRef.current);

    const old = scene.querySelector('.pt-old');
    const shade = scene.querySelector('.pt-shade');
    const vh = window.innerHeight;
    const state = { t: vh }; // marginea de sus a wipe-ului, în px

    const applyClip = () => {
      const v = `inset(${state.t}px 0px calc(100% - ${window.innerHeight}px) 0px)`;
      wrap.style.clipPath = v;
      wrap.style.webkitClipPath = v;
    };
    applyClip();

    const tl = gsap.timeline({ defaults: { duration, ease: EASE }, onComplete: cleanup });

    // pagina veche: se micșorează, urcă, se întunecă
    if (old) tl.to(old, { scale: 0.94, yPercent: -10, force3D: true }, 0);
    if (shade) tl.to(shade, { opacity: 0.75 }, 0);

    // pagina nouă: wipe de jos în sus (marginea orizontală urcă de la baza viewport-ului)
    tl.to(state, { t: 0, onUpdate: applyClip }, 0);

    // intrare ușoară a conținutului noii pagini, întârziată față de wipe
    tl.fromTo(wrap, { y: 70 }, { y: 0, duration: duration * 0.85, ease: 'power3.out' }, 0.08);
  };

  const startTransition = (href) => {
    const scene = sceneRef.current;
    const wrap = wrapRef.current;
    if (!scene || !wrap) { router.push(href); return; }

    busyRef.current = true;
    if (lenisRef.current) lenisRef.current.stop();

    // snapshot vizual al paginii curente (păstrat cât timp se montează cea nouă)
    const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    const clone = wrap.cloneNode(true);
    clone.removeAttribute('class');
    clone.removeAttribute('style');
    clone.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
    clone.setAttribute('aria-hidden', 'true');
    clone.setAttribute('inert', '');
    clone.querySelectorAll('a,button,input,textarea,select').forEach((n) => n.setAttribute('tabindex', '-1'));

    scene.innerHTML = '';
    scene.style.background = bgColor;
    const old = document.createElement('div');
    old.className = 'pt-old';
    const inner = document.createElement('div');
    inner.className = 'pt-old-inner';
    inner.style.transform = `translate3d(0, ${-scrollY}px, 0)`;
    inner.appendChild(clone);
    old.appendChild(inner);
    const shade = document.createElement('div');
    shade.className = 'pt-shade';
    old.appendChild(shade);
    scene.appendChild(old);
    scene.classList.add('is-active');

    // pagina vie rămâne ascunsă (clip total) până apare noul conținut
    wrap.classList.add('is-transitioning');
    const hide = `inset(${window.innerHeight}px 0px calc(100% - ${window.innerHeight}px) 0px)`;
    wrap.style.clipPath = hide;
    wrap.style.webkitClipPath = hide;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    // siguranță: dacă ruta nu se schimbă, nu rămânem blocați
    fallbackRef.current = setTimeout(() => {
      if (busyRef.current && prevPathRef.current === window.location.pathname) cleanup();
    }, 5000);

    router.push(href);
  };

  // Interceptăm click-urile pe linkuri interne
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (reduce.matches) return;

      const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;

      let url;
      try { url = new URL(a.href, window.location.href); } catch { return; }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;

      e.preventDefault();
      if (busyRef.current) return;
      startTransition(url.pathname + url.search + url.hash);
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Ruta s-a schimbat: scroll la top, apoi rulăm tranziția
  useEffect(() => {
    if (prevPathRef.current === pathname) return undefined;
    prevPathRef.current = pathname;

    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);

    if (!busyRef.current) return undefined; // back/forward fără scenă

    let raf1;
    let raf2;
    let timer;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        timer = setTimeout(play, 180); // lasă pagina nouă să se monteze
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <>
      <div className="page-transition-wrapper" ref={wrapRef}>
        {children}
      </div>
      <div className="pt-scene" ref={sceneRef} aria-hidden="true" />
    </>
  );
}
