const BRAND = '#0f766e';

/** Plain JSX for `ImageResponse`: a coin with two bars (a stylised hryvnia), no text glyphs. */
export function BrandMark({
  size,
  maskable = false,
}: Readonly<{ size: number; maskable?: boolean }>) {
  const markSize = Math.round(size * (maskable ? 0.6 : 0.78));

  return (
    <div
      style={{
        display: 'flex',
        width: size,
        height: size,
        alignItems: 'center',
        justifyContent: 'center',
        background: BRAND,
        borderRadius: maskable ? 0 : Math.round(size * 0.22),
      }}
    >
      <svg width={markSize} height={markSize} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="46" fill="#ffffff" />
        <rect x="27" y="38" width="46" height="8" rx="4" fill={BRAND} />
        <rect x="27" y="54" width="46" height="8" rx="4" fill={BRAND} />
        <rect x="46" y="24" width="8" height="52" rx="4" fill={BRAND} />
      </svg>
    </div>
  );
}
