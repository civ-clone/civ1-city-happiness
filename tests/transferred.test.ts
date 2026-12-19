import { CIVIL_DISORDER, LEADER_CELEBRATION } from '../lib/cityStatus';
import City from '@civ-clone/core-city/City';
import Game from '@civ-clone/core-game/Game';
import PendingEffect from '@civ-clone/core-pending-effect/PendingEffect';
import Player from '@civ-clone/core-player/Player';
import { expect } from 'chai';
import {
  generateGenerator,
  generateWorld,
} from '@civ-clone/core-world/tests/lib/buildWorld';
import cityCaptured from '../Rules/City/captured';

describe('city:transferred', (): void => {
  it('forgets the disorder and celebration of a city handed over as it stands', async (): Promise<void> => {
    const game = new Game(),
      world = await generateWorld(
        generateGenerator(5, 5),
        game.rules,
        game.landMasses
      ),
      [from, to] = [new Player(game.rules), new Player(game.rules)],
      [given, kept] = [1, 3].map(
        (x) =>
          new City(from, world.get(x, 1), `${x}`, game.rules, game.workedTiles)
      );

    game.rules.register(...cityCaptured(game.pendingEffects));
    [given, kept].forEach((city) =>
      game.pendingEffects.register(
        new PendingEffect(CIVIL_DISORDER, city),
        new PendingEffect(LEADER_CELEBRATION, city)
      )
    );
    given.transfer(to);

    expect(
      [given, kept].map((city) => game.pendingEffects.getByTarget(city).length)
    ).to.deep.equal([0, 2]);
  });
});
