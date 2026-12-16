import { useCSSVariable } from 'uniwind';

const pick = (value: unknown, fallback: string) =>
  typeof value === 'string' ? value : fallback;

/**
 * Theme colours resolved for places that cannot take Tailwind classes
 * (SVG fills, Reanimated styles). Keyed re-renders happen automatically
 * because `useCSSVariable` subscribes to theme changes.
 */
export function useCalmPalette() {
  const [
    primary,
    onPrimary,
    background,
    surface,
    text,
    muted,
    link,
    success,
    rose,
  ] = useCSSVariable([
    '--color-primary-v2',
    '--color-on-primary-v2',
    '--color-background-v2',
    '--color-surface-v2',
    '--color-text-v2',
    '--color-text-muted-v2',
    '--color-link-v2',
    '--color-success-v2',
    '--color-rose-v2',
  ]);

  return {
    primary: pick(primary, '#7c3aed'),
    onPrimary: pick(onPrimary, '#ffffff'),
    background: pick(background, '#141129'),
    surface: pick(surface, '#1b1735'),
    text: pick(text, '#ffffff'),
    muted: pick(muted, '#a39cbf'),
    link: pick(link, '#d0a6ff'),
    success: pick(success, '#34d399'),
    rose: pick(rose, '#f472b6'),
  };
}

export type CalmPalette = ReturnType<typeof useCalmPalette>;
