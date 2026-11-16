import { ImageResponse } from 'next/og';

import { BrandMark } from '@/components/brand-mark';

export const dynamic = 'force-static';
export const dynamicParams = false;

const VARIANTS = {
  '192': { size: 192, maskable: false },
  '512': { size: 512, maskable: false },
  'maskable-512': { size: 512, maskable: true },
} as const;

type Variant = keyof typeof VARIANTS;

function isVariant(value: string): value is Variant {
  return value in VARIANTS;
}

export function generateStaticParams() {
  return Object.keys(VARIANTS).map((variant) => ({ variant }));
}

export async function GET(_req: Request, ctx: RouteContext<'/pwa-icon/[variant]'>) {
  const { variant } = await ctx.params;
  if (!isVariant(variant)) return new Response(null, { status: 404 });
  const { size, maskable } = VARIANTS[variant];

  return new ImageResponse(<BrandMark size={size} maskable={maskable} />, {
    width: size,
    height: size,
  });
}
