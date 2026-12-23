import { useEnvironment } from '@/context/EnvironmentContext';
import { Blackout } from './Blackout';
import { Fireworks } from './Fireworks';
import { Gravity } from './Gravity';
import { SnowballFight } from './SnowballFight';

/** Runs whichever terminal effect is switched on. Only one at a time. */
export const Effects = () => {
  const { effect } = useEnvironment();
  if (effect === 'snowball') return <SnowballFight />;
  if (effect === 'fireworks') return <Fireworks />;
  if (effect === 'blackout') return <Blackout />;
  if (effect === 'gravity') return <Gravity />;
  return null;
};
