import { RootState } from "@/store";
import { useSelector } from "react-redux";
import styles from "./styles.module.scss";
import { useEffect, useState } from "react";
import { PlayersById } from "@/types/unit";
import { Player } from "../player/Player";

const MapAreaDetailed: React.FC = () => {
  const selectedMapLocation = useSelector(
    (state: RootState) => state.game.selectedMapLocation
  );
  const playerState = useSelector((state: RootState) => state.unit.players);
  const championState = useSelector((state: RootState) => state.unit.champions);

  const [units, setUnits] = useState({
    red: {} as PlayersById,
    blue: {} as PlayersById,
  });

  useEffect(() => {
    getUnits();
  }, [selectedMapLocation]);

  const getUnits = () => {
    let units = { red: {} as PlayersById, blue: {} as PlayersById };
    if (selectedMapLocation) {
      Object.values(playerState).forEach((player) => {
        if (player.currentPosition === selectedMapLocation) {
          switch (player.team) {
            case "blue": {
              units.blue[player.id] = player;
              break;
            }
            case "red": {
              units.red[player.id] = player;
              break;
            }
            default: {
              break;
            }
          }
        }
      });
    }
    setUnits(units);
  };

  return (
    <div>
      {selectedMapLocation && (
        <div className={styles.wrapper}>
          <div>{selectedMapLocation}</div>
          <div className={styles.battlefield}>
            <div className={styles["side-wrapper"]}>
              <div className={styles["player-detail"]}>
                {Object.values(units.blue).map((player) => (
                  <div key={player.id} style={{ display: "flex" }}>
                    <Player
                      key={player.id}
                      id={player.id}
                      includeTooltip={true}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className={styles["side-wrapper"]}>
              <div className={styles["player-detail"]}>
                {Object.values(units.red).map((player) => (
                  <div key={player.id} style={{ display: "flex" }}>
                    <Player
                      key={player.id}
                      id={player.id}
                      includeTooltip={true}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
      {!selectedMapLocation && (
        <div>
          <h1>Select a an area on the map to see a detailed view</h1>
        </div>
      )}
    </div>
  );
};

export default MapAreaDetailed;
