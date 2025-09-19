export interface Unit {
  id: string;
  location: string;
}

export type PlayerProps = {
  id: string;
  imgHeight?: string;
  includeTooltip?: boolean;
  //   position: string;
  //   mapRef: React.RefObject<SVGSVGElement>; // Reference to the SVG for calculating positions
};

export interface UpdateUnitPositionPayload {
  id: string;
  destination: string;
}

export interface SetSelectedUnitIdPayload {
  id: string;
}

export interface setPlayerAggressionPayload {
  id: string;
  value: number;
}

export interface setTradingDamageSharePayload {
  id: string;
  value: number;
}

export interface UpdatePlayerPayload {
  player: Player;
}

export interface UpdateChampionPayload {
  champion: Champion;
}

export interface Player {
  id: string;
  currentPosition: string;
  name: string;
  team: string;
  composure: number;
  aggression: number;
  towerPreference: number;
  killPreference: number;
  neutralObjectivePreference: number;
  minionPreference: number;
  playStyle: string[];
  badges: string[];
  mechanicalSkill: number;
  lastHitSkill: number;
  tradingSkill: number;
  evasionSkill: number;
  championMastery: number;
  championId: string;
  destinationRegion: string;
  tradingDamageShare: number;
  creepScore: number;
  gold: number;
  experience: number;
  targetPlayerId: string;
  macroIntent: string;
  microIntent: string;
  instructionsReceivedThisRound: boolean;
}

export interface LoopPlayersById {
  [id: string]: LoopPlayer;
}

export interface LoopPlayer {
  id: string;
  csHitModifier: number;
  tradingHitModifier: number;
  damageMultiplier: number;
  evasionModifier: number;
  player: Player;
  champion: Champion;
}

export interface Champion {
  id: string;
  name: string;
  damage: number;
  durability: number;
  crowdControl: number;
  peel: number;
  skillShotDifficulty: number;
  skillExpression: number;
  evasion: number;
  utility: number;
  waveClear: number;
  maxHp: number;
  currentHp: number;
  imgSrc: string;
}

export interface Tower {
  id: string;
  region: string;
  damage: number;
  health: number;
  imgSrc: string;
}

export interface TowersById {
  [id: string]: Tower;
}

export type PlayersById = {
  [id: string]: Player;
};

export interface ChampionsById {
  [id: string]: Champion;
}

export interface RegionUnitsType {
  [id: string]: LoopPlayersById;
}

export interface UnitState {
  players: PlayersById;
  champions: ChampionsById;
  towers: TowersById;
  selectedUnitId: string;
}
