import { Link } from 'expo-router';

import { spacing } from '@/shared/theme/tokens/spacing';
import { AppText } from '@/shared/ui/AppText';
import { Button } from '@/shared/ui/Button';
import { Screen } from '@/shared/ui/Screen';

export default function NotFoundRoute() {
  return (
    <Screen contentStyle={{ justifyContent: 'center', gap: spacing[24] }}>
      <AppText variant="heading1">Página não encontrada</AppText>
      <AppText color="textSecondary">O endereço pode ter mudado ou estar incompleto.</AppText>
      <Link href="/" replace asChild>
        <Button label="Voltar ao início" />
      </Link>
    </Screen>
  );
}
