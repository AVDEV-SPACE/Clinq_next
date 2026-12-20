'use client';

import './HeroBackdrop.css';

/* Fundalul de hero folosit pe „/" și pe „/Servici": o singură imagine pe toată
   suprafața secțiunii, stinsă spre bottom cu o mască de opacitate și înmuiată
   progresiv cu două straturi de backdrop-filter.

   Secțiunea-gazdă trebuie să aibă clasa `hero-bd-host` (poziționare, overflow
   și fundalul paginii dedesubt), iar conținutul ei să stea peste, cu
   `position: relative; z-index: 2`. */

interface HeroBackdropProps {
  /** Calea imaginii. Ideal ≥1600px lățime, cu zonă „liniștită" jos. */
  src: string;
  /** `object-position` pe imagine — cadrează subiectul. */
  position?: string;
  /** `true` pe hero-ul primului ecran, ca imaginea să nu fie lazy. */
  priority?: boolean;
}

export default function HeroBackdrop({
  src,
  position = 'center 35%',
  priority = true,
}: HeroBackdropProps) {
  return (
    <>
      <div className="hero-bd-media" aria-hidden="true">
        <img
          src={src}
          alt=""
          className="hero-bd-img"
          style={{ objectPosition: position }}
          fetchPriority={priority ? 'high' : 'auto'}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>

      {/* blur progresiv — un singur strat ar lăsa o margine vizibilă */}
      <div className="hero-bd-blur hero-bd-blur--soft" aria-hidden="true" />
      <div className="hero-bd-blur hero-bd-blur--strong" aria-hidden="true" />
    </>
  );
}
