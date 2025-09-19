import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import { setSelectedInfoTab } from "@/store/features/game/slice";
import { Player } from "@/types/unit";
import styles from "./gameinfo.module.scss";
import { PlayerThumbnail } from "../playerThumbnail/PlayerThumbnail";

const UnitInfo = () => <div>Unit Info Component</div>;

export default function GameInfo() {
  const [myPlayers, setMyPlayers] = useState<Player[]>([]);
  const gameState = useSelector((state: RootState) => state.game);
  const playerState = useSelector((state: RootState) => state.unit.players);
  const selectedTab = gameState.selectedInfoTab;
  const selectedTeam = gameState.teamControlled;

  useEffect(() => {
    const tempPlayers: Player[] = [];
    Object.values(playerState).forEach((player) => {
      if (player.team === selectedTeam) {
        tempPlayers.push(player);
      }
    });
    setMyPlayers(tempPlayers);
  }, [selectedTeam, playerState]);

  const dispatch: AppDispatch = useDispatch();

  function selectTab(tab: string) {
    dispatch(setSelectedInfoTab({ tab }));
  }

  return (
    <div className={styles.container}>
      <h1>My Players</h1>
      <div className={styles.thumbnails}>
        {myPlayers.map((player) => (
          <PlayerThumbnail key={player.id} id={player.id} />
        ))}
      </div>
      <div className={styles.tabHeader}>
        <div
          className={`${styles.tab} ${
            selectedTab === "unit" ? styles.selected : ""
          }`}
          onClick={() => selectTab("unit")}
        >
          Unit Info
        </div>
        <div
          className={`${styles.tab} ${
            selectedTab === "game" ? styles.selected : ""
          }`}
          onClick={() => selectTab("game")}
        >
          Game State
        </div>
      </div>
      {selectedTab === "unit" && (
        <div className={`${styles.section} ${styles.info}`}>
          <UnitInfo />
        </div>
      )}
      {selectedTab === "game" && (
        <div className={`${styles.section} ${styles.game}`}>
          Game state here
        </div>
      )}
      {selectedTab === "log" && (
        <div className={`${styles.section} ${styles.log}`}>Game log here</div>
      )}
    </div>
  );
}
