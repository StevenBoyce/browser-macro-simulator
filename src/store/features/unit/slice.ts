import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  initializeChampions,
  initializePlayers,
  initializeTowers,
} from "./utils";
import {
  ChampionsById,
  PlayersById,
  setPlayerAggressionPayload,
  SetSelectedUnitIdPayload,
  setTradingDamageSharePayload,
  TowersById,
  UnitState,
  UpdateChampionPayload,
  UpdatePlayerPayload,
  UpdateUnitPositionPayload,
} from "@/types/unit";

let players: PlayersById = initializePlayers();
let champions: ChampionsById = initializeChampions();
let towers: TowersById = initializeTowers();
let selectedUnitId = "";

const initialState: UnitState = {
  players,
  champions,
  towers,
  selectedUnitId,
};

export const unitSlice = createSlice({
  name: "game",
  initialState,
  reducers: {
    updateUnitPosition: (
      state,
      action: PayloadAction<UpdateUnitPositionPayload>
    ) => {
      let destination = "red-top-tier-1";
      if (
        state.players[action.payload.id].currentPosition === "red-top-tier-1"
      ) {
        destination = "top-lane-neutral";
      }
      state.players[action.payload.id].currentPosition = destination;
    },
    setSelectedUnitId: (
      state,
      action: PayloadAction<SetSelectedUnitIdPayload>
    ) => {
      state.selectedUnitId = action.payload.id;
    },
    setPlayerAggression: (
      state,
      action: PayloadAction<setPlayerAggressionPayload>
    ) => {
      state.players[action.payload.id].aggression = action.payload.value;
    },
    setTradingDamageShare: (
      state,
      action: PayloadAction<setTradingDamageSharePayload>
    ) => {
      state.players[action.payload.id].tradingDamageShare =
        action.payload.value;
    },
    updatePlayer: (state, action: PayloadAction<UpdatePlayerPayload>) => {
      state.players[action.payload.player.id] = action.payload.player;
    },
    updateChampion: (state, action: PayloadAction<UpdateChampionPayload>) => {
      state.champions[action.payload.champion.id] = action.payload.champion;
    },
    // other reducers
  },
});

export const {
  updateUnitPosition,
  setSelectedUnitId,
  setPlayerAggression,
  setTradingDamageShare,
  updateChampion,
  updatePlayer,
} = unitSlice.actions;

export default unitSlice.reducer;
