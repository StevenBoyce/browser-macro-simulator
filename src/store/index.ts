import { configureStore } from '@reduxjs/toolkit';
import gameReducer from './features/game/slice';
import unitReducer from './features/unit/slice';

export const store = configureStore({
  reducer: {
    game: gameReducer,
    unit: unitReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch; 