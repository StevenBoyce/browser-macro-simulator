import { GameConfig } from "@/types/game";

/* eslint-disable import/no-anonymous-default-export */
const gameConfig: GameConfig = {
  scoreValues: {
    tower: 100,
    rift: 40,
    nexus: 1000,
    dragon: 50,
    minion: 4,
    minionWave: 20,
  },
  teamPreferences: {
    red: {
      tower: 50,
      rift: 40,
      nexus: 100,
      dragon: 40,
      minion: 4,
      minionWave: 20,
    },
    blue: {
      tower: 40,
      rift: 30,
      nexus: 100,
      dragon: 50,
      minion: 4,
      minionWave: 20,
    },
  },
  xpPerMinionKill: 1,
  xpPerMinionInArea: 1,
  minionsPerWave: 7,
  goldPerMinion: 20,
  abilityModifier: {
    0: -10,
    1: -9,
    2: -8,
    3: -7,
    4: -6,
    5: -5,
    6: -4,
    7: -3,
    8: -2,
    9: -1,
    10: 0,
    11: 1,
    12: 2,
    13: 3,
    14: 4,
    15: 5,
    16: 6,
    17: 7,
    18: 8,
    19: 9,
    20: 10,
  },
  aggressionModifier: {
    1: -4,
    2: -2,
    3: 0,
    4: 2,
    5: 4,
  },
  tradingModifier: {
    1: -4,
    2: -2,
    3: 0,
    4: 2,
    5: 4,
  },
};

export default gameConfig;
