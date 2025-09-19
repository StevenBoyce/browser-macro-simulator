"use client";

import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import dynamic from "next/dynamic";
import { processTurn } from "@/utils/game/loop";
import Button from "@/components/inputs/button/Button";
import NavBar from "@/components/navBar/NavBar";

const GameMapWithNoSSR = dynamic(
  () => import("@/components/mapOverlay/MapOverlay"),
  { ssr: false }
);

const MapAreaDetailed = dynamic(
  () => import("@/components/mapAreaDetailed/MapAreaDetailed"),
  { ssr: false }
);

const GameInfo = dynamic(
  () => import("@/components/gameInfo/GameInfo"),
  { ssr: false }
);

const EventLog = dynamic(
  () => import("@/components/gameInfo/eventLog/EventLog"),
  { ssr: false }
);

export default function Home() {
  // const unitState = useSelector((state: RootState) => state.unit);
  const gameState = useSelector((state: RootState) => state.game);
  const dispatch: AppDispatch = useDispatch();

  const handleIncrementTurn = () => {
    dispatch(processTurn());
  };

  return (
    <div className="min-h-screen bg-white">
      <NavBar />
      <main className="container mx-auto p-4">
        <div className="flex gap-4">
          <div className="flex-shrink-0">
            <div className="game-section">
              <div className="flex items-center mb-4">
                <Button text="Next Turn" handleClick={handleIncrementTurn} />
                <span style={{ marginLeft: "8px", fontSize: "18px", fontWeight: "bold" }}>
                  Turn Number {gameState.turn}
                </span>
              </div>
            </div>
            <div className="game-section">
              <GameMapWithNoSSR />
            </div>
            <div className="game-section">
              <MapAreaDetailed />
            </div>
          </div>
          <div className="flex-1">
            <div className="game-section">
              <GameInfo />
            </div>
            <div className="game-section">
              <EventLog />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
