import { SymbolView, type SymbolViewProps } from 'expo-symbols';

import { sizes } from '@/shared/theme/tokens/sizes';
import type { TextColorName } from '@/shared/theme/types';
import { useTheme } from '@/shared/theme/useTheme';

/** One symbol per platform: SF Symbols on iOS, Material Symbols on Android and web. */
export type IconName = Required<Exclude<SymbolViewProps['name'], string>>;

type IconProps = {
  name: IconName;
  color?: TextColorName;
  size?: 'icon' | 'iconSmall' | 'iconLarge';
};

/** Always decorative: the meaning must be in a text or in an accessibility label next to it. */
export function Icon({ name, color = 'textPrimary', size = 'icon' }: IconProps) {
  const { colors } = useTheme();

  return <SymbolView aria-hidden name={name} size={sizes[size]} tintColor={colors[color]} />;
}
