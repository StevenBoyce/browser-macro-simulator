import {
  AppendToGameLogPayload,
  GameState,
  SetSelectedInfoTabPayload,
  SetSelectedLocationIdPayload,
} from "@/types/game";
import { regionsData } from "@/utils/map";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: GameState = {
  turn: 0,
  selectedMapLocation: "",
  selectedInfoTab: "game",
  eventLog: [],
  mapLocations: regionsData,
  teamControlled: "blue",
  // other initial states
};

export const gameSlice = createSlice({
  name: "game",
  initialState,
  reducers: {
    incrementTurnCount: (state) => {
      state.turn += 1;
    },
    setSelectedMapLocation: (
      state,
      action: PayloadAction<SetSelectedLocationIdPayload>
    ) => {
      state.selectedMapLocation = action.payload.id;
    },
    setSelectedInfoTab: (
      state,
      action: PayloadAction<SetSelectedInfoTabPayload>
    ) => {
      state.selectedInfoTab = action.payload.tab;
    },
    appendToEventLog: (
      state,
      action: PayloadAction<AppendToGameLogPayload>
    ) => {
      const newGameLog = state.eventLog;
      newGameLog.push(action.payload.message);
      state.eventLog = newGameLog;
    },
    // other reducers
  },
});

export const {
  setSelectedMapLocation,
  setSelectedInfoTab,
  appendToEventLog,
  incrementTurnCount,
} = gameSlice.actions;

export default gameSlice.reducer;
