import { ClientRegistry } from '@civ-clone/core-client/ClientRegistry';
import { PendingEffectRegistry } from '@civ-clone/core-pending-effect';
import { PlayerGovernmentRegistry } from '@civ-clone/core-government/PlayerGovernmentRegistry';
import { Turn } from '@civ-clone/core-turn-based-game/Turn';
import Captured from '@civ-clone/core-city/Rules/Captured';
import Transferred from '@civ-clone/core-city/Rules/Transferred';
export declare const getRules: (
  pendingEffects?: PendingEffectRegistry,
  clientRegistry?: ClientRegistry,
  playerGovernmentRegistry?: PlayerGovernmentRegistry,
  turn?: Turn
) => (Captured | Transferred)[];
export default getRules;
