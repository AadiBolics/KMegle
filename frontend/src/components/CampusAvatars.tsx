"use client";

interface AvatarProps {
  className?: string;
}

export function SparkleBurst({
  color = "#1E1B4B",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5 10L13 15M9 3L14 11M2 19L11 19"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* 1. Lavender halo boy with curly hair & purple hoodie / headphones */
export function AvatarHoodieBoy({ className = "" }: AvatarProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="#DDD6FE" />
      <mask id="m1" maskUnits="userSpaceOnUse" x="4" y="4" width="112" height="112">
        <circle cx="60" cy="60" r="56" fill="#fff" />
      </mask>
      <g mask="url(#m1)">
        {/* Hoodie */}
        <path
          d="M22 122c4-22 18-32 38-32s34 10 38 32"
          fill="#9F85F7"
          stroke="#18181B"
          strokeWidth="2.5"
        />
        <path d="M46 92c4 7 24 7 28 0" stroke="#18181B" strokeWidth="2.2" fill="#8B6FF0" />
        {/* Neck */}
        <rect x="52" y="75" width="16" height="18" rx="7" fill="#F6C89F" stroke="#18181B" strokeWidth="2.4" />
        {/* Ears */}
        <circle cx="38" cy="59" r="5.5" fill="#F6C89F" stroke="#18181B" strokeWidth="2.3" />
        <circle cx="82" cy="59" r="5.5" fill="#F6C89F" stroke="#18181B" strokeWidth="2.3" />
        {/* Face */}
        <path
          d="M40 48c0-14 9-22 20-22s20 8 20 22v12c0 12-9 20-20 20s-20-8-20-20V48z"
          fill="#FAD4B0"
          stroke="#18181B"
          strokeWidth="2.5"
        />
        {/* Curly Hair */}
        <path
          d="M36 52c-4-10 1-23 11-26 4-7 16-8 24-2 9 0 15 9 13 20 3 5 1 11-3 13-1-9-6-16-14-18-5 4-14 4-19 0-6 2-10 7-12 13z"
          fill="#27222D"
          stroke="#18181B"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Eyes & Smile */}
        <path d="M49 51c2-2 5-2 7 0" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M64 51c2-2 5-2 7 0" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="52.5" cy="57" r="2.3" fill="#18181B" />
        <circle cx="67.5" cy="57" r="2.3" fill="#18181B" />
        <path d="M55 67c3 3 7 3 10 0" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* 2. Warm butter/peach halo smiling girl with dark bob hair */
export function AvatarWarmGirl({ className = "" }: AvatarProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="#FDE6C4" />
      <mask id="m2" maskUnits="userSpaceOnUse" x="4" y="4" width="112" height="112">
        <circle cx="60" cy="60" r="56" fill="#fff" />
      </mask>
      <g mask="url(#m2)">
        {/* Back Hair */}
        <path
          d="M33 56c0-18 11-31 27-31s27 13 27 31v26c0 6-5 10-12 10H45c-7 0-12-4-12-10V56z"
          fill="#242029"
          stroke="#18181B"
          strokeWidth="2.4"
        />
        {/* Shirt */}
        <path
          d="M28 120c4-19 16-28 32-28s28 9 32 28"
          fill="#FFFFFF"
          stroke="#18181B"
          strokeWidth="2.4"
        />
        <rect x="53" y="74" width="14" height="20" rx="6" fill="#F6C89F" stroke="#18181B" strokeWidth="2.3" />
        {/* Face */}
        <path
          d="M42 49c0-12 8-20 18-20s18 8 18 20v11c0 11-8 19-18 19s-18-8-18-19V49z"
          fill="#FAD4B0"
          stroke="#18181B"
          strokeWidth="2.4"
        />
        {/* Parted Bangs */}
        <path
          d="M40 50c4-12 14-18 22-18 9 0 16 7 18 18-6-5-12-8-18-10-6 4-13 8-22 10z"
          fill="#242029"
          stroke="#18181B"
          strokeWidth="2.2"
        />
        {/* Happy closed eyes & smile */}
        <path d="M48 56c2-2.5 5-2.5 7 0" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M65 56c2-2.5 5-2.5 7 0" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M54 66c3.5 3.5 8.5 3.5 12 0" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* 3. Pink halo student with glasses & white headphones */
export function AvatarHeadphoneGlasses({ className = "" }: AvatarProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="#FBD8E8" />
      <mask id="m3" maskUnits="userSpaceOnUse" x="4" y="4" width="112" height="112">
        <circle cx="60" cy="60" r="56" fill="#fff" />
      </mask>
      <g mask="url(#m3)">
        <path d="M26 120c4-19 17-28 34-28s30 9 34 28" fill="#FFFDFB" stroke="#18181B" strokeWidth="2.4" />
        <rect x="53" y="75" width="14" height="19" rx="6" fill="#F6C89F" stroke="#18181B" strokeWidth="2.3" />
        {/* Headphone Band */}
        <path d="M36 56c0-17 11-28 24-28s24 11 24 28" stroke="#18181B" strokeWidth="6" strokeLinecap="round" />
        <path d="M36 56c0-17 11-28 24-28s24 11 24 28" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
        {/* Face */}
        <path
          d="M41 49c0-12 8-20 19-20s19 8 19 20v11c0 11-8 19-19 19s-19-8-19-19V49z"
          fill="#FAD4B0"
          stroke="#18181B"
          strokeWidth="2.4"
        />
        {/* Fluffy Hair */}
        <path
          d="M38 48c-2-12 8-23 22-23 13 0 22 9 21 21-6-4-12-7-21-7s-15 3-22 9z"
          fill="#231F28"
          stroke="#18181B"
          strokeWidth="2.2"
        />
        {/* Glasses */}
        <circle cx="52" cy="57" r="6.5" stroke="#18181B" strokeWidth="2.1" fill="#FFFFFF" fillOpacity="0.25" />
        <circle cx="68" cy="57" r="6.5" stroke="#18181B" strokeWidth="2.1" fill="#FFFFFF" fillOpacity="0.25" />
        <path d="M58.5 57h3" stroke="#18181B" strokeWidth="2.1" />
        <circle cx="52" cy="57" r="2" fill="#18181B" />
        <circle cx="68" cy="57" r="2" fill="#18181B" />
        {/* Headphone Cups */}
        <rect x="33" y="51" width="9" height="17" rx="4.5" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />
        <rect x="78" y="51" width="9" height="17" rx="4.5" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />
        <path d="M55 68c3 2.5 7 2.5 10 0" stroke="#18181B" strokeWidth="2.1" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* 4. Pink halo laughing girl with sunglasses on head */
export function AvatarLaughingGirl({ className = "" }: AvatarProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="#FCD5E5" />
      <mask id="m4" maskUnits="userSpaceOnUse" x="4" y="4" width="112" height="112">
        <circle cx="60" cy="60" r="56" fill="#fff" />
      </mask>
      <g mask="url(#m4)">
        <path d="M26 120c4-18 17-28 34-28s30 10 34 28" fill="#FDE6D8" stroke="#18181B" strokeWidth="2.4" />
        <rect x="53" y="75" width="14" height="19" rx="6" fill="#E8B288" stroke="#18181B" strokeWidth="2.3" />
        {/* Bun & Wavy Hair */}
        <circle cx="62" cy="24" r="11" fill="#231F28" stroke="#18181B" strokeWidth="2.3" />
        <path
          d="M36 58c0-16 10-28 24-28s24 12 24 28c0 9-4 15-8 18H44c-4-3-8-9-8-18z"
          fill="#231F28"
          stroke="#18181B"
          strokeWidth="2.3"
        />
        <path
          d="M42 50c0-12 8-19 18-19s18 7 18 19v11c0 10-8 18-18 18s-18-8-18-18V50z"
          fill="#F0BE96"
          stroke="#18181B"
          strokeWidth="2.4"
        />
        {/* Sunglasses resting on hair */}
        <rect x="44" y="30" width="14" height="9" rx="3" fill="#27272A" stroke="#18181B" strokeWidth="2" />
        <rect x="62" y="30" width="14" height="9" rx="3" fill="#27272A" stroke="#18181B" strokeWidth="2" />
        <path d="M58 34h4" stroke="#18181B" strokeWidth="2" />
        {/* Happy eyes & open laugh */}
        <path d="M48 54c2-3 5-3 7 0" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M65 54c2-3 5-3 7 0" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M52 63h16c-1 6-4.5 9-8 9s-7-3-8-9z" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />
      </g>
    </svg>
  );
}

/* 5. Peach halo student with bucket hat */
export function AvatarBucketHat({ className = "" }: AvatarProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="#FDE5C6" />
      <mask id="m5" maskUnits="userSpaceOnUse" x="4" y="4" width="112" height="112">
        <circle cx="60" cy="60" r="56" fill="#fff" />
      </mask>
      <g mask="url(#m5)">
        <path d="M26 120c4-19 17-28 34-28s30 9 34 28" fill="#1F242D" stroke="#18181B" strokeWidth="2.4" />
        <rect x="53" y="75" width="14" height="19" rx="6" fill="#F5C49B" stroke="#18181B" strokeWidth="2.3" />
        <path
          d="M42 52c0-11 8-19 18-19s18 8 18 19v9c0 10-8 18-18 18s-18-8-18-18v-9z"
          fill="#FAD4B0"
          stroke="#18181B"
          strokeWidth="2.4"
        />
        {/* Bucket Hat */}
        <path
          d="M39 42c2-12 9-19 21-19s19 7 21 19"
          fill="#F5F3EE"
          stroke="#18181B"
          strokeWidth="2.4"
        />
        <path
          d="M27 46c11-6 55-6 66 0 2 2-1 6-6 6H33c-5 0-8-4-6-6z"
          fill="#EAE6DF"
          stroke="#18181B"
          strokeWidth="2.4"
        />
        <circle cx="53" cy="58" r="2.2" fill="#18181B" />
        <circle cx="67" cy="58" r="2.2" fill="#18181B" />
        <path d="M55 67c3 2.5 7 2.5 10 0" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* 6. Lavender or Pink halo girl with round glasses & long dark hair */
export function AvatarRoundGlassesGirl({
  className = "",
  variant = "lavender",
}: AvatarProps & { variant?: "lavender" | "pink" }) {
  const halo = variant === "pink" ? "#FBD8E8" : "#DDD4FE";
  const sweater = variant === "pink" ? "#FFF2E6" : "#C4B5FD";
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill={halo} />
      <mask id="m6" maskUnits="userSpaceOnUse" x="4" y="4" width="112" height="112">
        <circle cx="60" cy="60" r="56" fill="#fff" />
      </mask>
      <g mask="url(#m6)">
        {/* Long Hair */}
        <path
          d="M31 58c0-18 12-32 29-32s29 14 29 32v38H31V58z"
          fill="#221E26"
          stroke="#18181B"
          strokeWidth="2.4"
        />
        {/* Sweater */}
        <path d="M24 120c4-19 18-28 36-28s32 9 36 28" fill={sweater} stroke="#18181B" strokeWidth="2.4" />
        <rect x="53" y="75" width="14" height="19" rx="6" fill="#F6C89F" stroke="#18181B" strokeWidth="2.3" />
        {/* Face */}
        <path
          d="M42 49c0-12 8-19 18-19s18 7 18 19v11c0 11-8 19-18 19s-18-8-18-19V49z"
          fill="#FAD4B0"
          stroke="#18181B"
          strokeWidth="2.4"
        />
        {/* Bangs */}
        <path
          d="M40 49c4-11 13-17 22-17 8 0 14 6 16 17-7-5-13-7-18-9-6 4-12 7-20 9z"
          fill="#221E26"
          stroke="#18181B"
          strokeWidth="2.2"
        />
        {/* Round Glasses */}
        <circle cx="52" cy="57" r="6.5" stroke="#18181B" strokeWidth="2.1" fill="#FFFFFF" fillOpacity="0.22" />
        <circle cx="68" cy="57" r="6.5" stroke="#18181B" strokeWidth="2.1" fill="#FFFFFF" fillOpacity="0.22" />
        <path d="M58.5 57h3" stroke="#18181B" strokeWidth="2.1" />
        <circle cx="52" cy="57" r="2" fill="#18181B" />
        <circle cx="68" cy="57" r="2" fill="#18181B" />
        <path d="M55 67c3 2.8 7 2.8 10 0" stroke="#18181B" strokeWidth="2.1" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* Auth / Match Boy with white headphones around neck & lavender hoodie */
export function AvatarNeckHeadphonesBoy({ className = "" }: AvatarProps) {
  return (
    <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
      <circle cx="70" cy="70" r="65" fill="#DDD6FE" />
      <mask id="m7" maskUnits="userSpaceOnUse" x="5" y="5" width="130" height="130">
        <circle cx="70" cy="70" r="65" fill="#fff" />
      </mask>
      <g mask="url(#m7)">
        {/* Lavender Hoodie */}
        <path d="M24 140c6-24 22-36 46-36s40 12 46 36" fill="#B59DF8" stroke="#18181B" strokeWidth="2.6" />
        <rect x="61" y="86" width="18" height="22" rx="8" fill="#F5C59A" stroke="#18181B" strokeWidth="2.5" />
        {/* Headphones around neck */}
        <path d="M47 104c5 10 41 10 46 0" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
        <path d="M47 104c5 10 41 10 46 0" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="40" y="96" width="12" height="19" rx="6" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.4" />
        <rect x="88" y="96" width="12" height="19" rx="6" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.4" />
        {/* Ears */}
        <circle cx="46" cy="67" r="6" fill="#F5C59A" stroke="#18181B" strokeWidth="2.4" />
        <circle cx="94" cy="67" r="6" fill="#F5C59A" stroke="#18181B" strokeWidth="2.4" />
        {/* Face */}
        <path
          d="M48 54c0-15 10-24 22-24s22 9 22 24v14c0 13-10 22-22 22s-22-9-22-22V54z"
          fill="#FAD4B0"
          stroke="#18181B"
          strokeWidth="2.6"
        />
        {/* Curly Hair */}
        <path
          d="M44 59c-4-12 1-27 13-30 5-8 19-9 28-2 10 0 16 10 14 22 3 6 1 12-3 15-1-10-7-18-16-20-6 5-16 5-22 0-7 2-11 8-14 15z"
          fill="#26222B"
          stroke="#18181B"
          strokeWidth="2.4"
        />
        {/* Eyes & Smile */}
        <circle cx="61" cy="64" r="2.6" fill="#18181B" />
        <circle cx="79" cy="64" r="2.6" fill="#18181B" />
        <path d="M64 75c4 3.5 9 3.5 13 0" stroke="#18181B" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}
