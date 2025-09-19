import { LoopPlayersById, PlayersById } from "./unit";

export interface GameState {
  turn: number;
  selectedMapLocation: string;
  selectedInfoTab: string;
  mapLocations: MapLocation[];
  eventLog: string[];
  teamControlled: "red" | "blue";
}

export interface MapLocation {
  id: string;
  points: string;
  color: string;
}

export interface SetSelectedLocationIdPayload {
  id: string;
}

export interface SetSelectedInfoTabPayload {
  tab: string;
}

export interface AppendToGameLogPayload {
  message: string;
}

interface ScoreValue {
  tower: number;
  rift: number;
  nexus: number;
  dragon: number;
  minion: number;
  minionWave: number;
}

interface TeamPreferences {
  red: ScoreValue;
  blue: ScoreValue;
}

interface AbilityModifier {
  [key: string]: number;
}

interface AggressionModifier {
  [key: string]: number;
}

interface TradingDamageShareModifier {
  [key: string]: number;
}

export interface GameConfig {
  scoreValues: ScoreValue;
  teamPreferences: TeamPreferences;
  xpPerMinionKill: number;
  xpPerMinionInArea: number;
  minionsPerWave: number;
  goldPerMinion: number;
  abilityModifier: AbilityModifier;
  aggressionModifier: AggressionModifier;
  tradingModifier: TradingDamageShareModifier;
}

export interface UpdatedGameState {
  participants: LoopPlayersById;
  eventLog: string[];
}
