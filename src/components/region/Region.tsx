import { AppDispatch, RootState } from "@/store";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Player } from "../player/Player";
import { getPolygonCentroidById } from "@/utils/map";
import { PlayersById, Tower } from "@/types/unit";
import { setSelectedMapLocation } from "@/store/features/game/slice";
import styles from "./styles.module.scss";

interface RegionProps {
  regionName: string;
  mapRef: React.RefObject<SVGSVGElement>;
}

export const Region: React.FC<RegionProps> = ({ regionName, mapRef }) => {
  const playerState = useSelector((state: RootState) => state.unit.players);
  const towerState = useSelector((state: RootState) => state.unit.towers);
  const champions = useSelector((state: RootState) => state.unit.champions);
  const [regionUnits, setRegionUnits] = useState({} as PlayersById | {});
  const [regionTower, setRegionTower] = useState<Tower>();
  const dispatch: AppDispatch = useDispatch();

  const { x, y } = getPolygonCentroidById(regionName, mapRef);

  useEffect(() => {
    getRegionUnits();
    renderUnits();
  }, [playerState, towerState]);

  const handleRegionClick = () => {
    dispatch(setSelectedMapLocation({ id: regionName }));
  };

  // this is for when they open the modal later
  const getRegionUnits = () => {
    let units: PlayersById = {};
    Object.values(towerState).forEach((tower) => {
      if (tower.region === regionName) {
        setRegionTower(tower);
      }
    });
    Object.values(playerState).forEach((player) => {
      if (player.currentPosition === regionName) {
        units[player.id] = player;
      }
    });
    setRegionUnits(units);
  };

  const renderUnits = () => {
    if (regionTower && Object.keys(regionUnits).length < 1) {
      return (
        <div className={styles.wrapper}>
          <img className={styles.tower} src={`/img/${regionTower.imgSrc}`} alt="Tower" />
        </div>
      );
    } else if (regionTower && Object.keys(regionUnits).length >= 1) {
      return <div>This will be a tower with other units</div>;
    } else if (Object.keys(regionUnits).length === 1) {
      return (
        <div className={styles.wrapper}>
          <Player
            id={Object.values(regionUnits)[0].id}
            imgHeight="48px"
            includeTooltip={true}
          />
        </div>
      );
    } else if (Object.keys(regionUnits).length > 1) {
      return (
        <div className={styles.wrapper}>
          <Player
            id={Object.values(regionUnits)[0].id}
            imgHeight="48px"
            includeTooltip={true}
          />
          <span onClick={handleRegionClick} style={{ cursor: "pointer" }}>
            {" "}
            +{" "}
          </span>
        </div>
      );
    }
    return null;
  };

  const regionWrapperStyle: React.CSSProperties = {
    position: "absolute",
    left: `${x}px`, // or use percentages if you prefer
    top: `${y}px`,
    transition: "left 0.5s ease, top 0.5s ease", // This will make the unit move smoothly
    height: "50px",
    width: "50px",
    zIndex: 5,
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };

  return (
    <div style={regionWrapperStyle} onClick={() => handleRegionClick()}>
      {regionUnits && (
        <div style={{ maxHeight: "50px", maxWidth: "50px" }}>
          {renderUnits()}
        </div>
      )}
    </div>
  );
};

