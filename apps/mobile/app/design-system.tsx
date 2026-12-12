import { DesignSystemScreen } from '@/features/design-system/presentation/DesignSystemScreen';

/** Development only. In production the root layout redirects this URL, and nothing renders here. */
export default function DesignSystemRoute() {
  return __DEV__ ? <DesignSystemScreen /> : null;
}
