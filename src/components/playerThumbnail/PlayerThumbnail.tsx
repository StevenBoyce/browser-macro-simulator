import { PlayerProps } from "@/types/unit";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import { Tooltip } from "@nextui-org/react";
import { setSelectedUnitId } from "@/store/features/unit/slice";
import styles from "./styles.module.scss";
import { setSelectedInfoTab } from "@/store/features/game/slice";

export const PlayerThumbnail: React.FC<PlayerProps> = ({ id }) => {
  const players = useSelector((state: RootState) => state.unit.players);
  const unitState = useSelector((state: RootState) => state.unit);
  const champions = useSelector((state: RootState) => state.unit.champions);

  let playerData = players[id];
  let championData = champions[players[id]?.championId];

  const dispatch: AppDispatch = useDispatch();

  const handleClick = () => {
    dispatch(setSelectedUnitId({ id }));
    dispatch(setSelectedInfoTab({ tab: "unit" }));
  };

  return (
    <div className={styles.wrapper} onClick={handleClick}>
      <Tooltip content={`${playerData?.name}-${championData?.name}`}>
        <img
          onClick={() => handleClick()}
          src={`/img/${championData.imgSrc}`}
          alt="Player"
          style={{
            border: `${
              unitState.selectedUnitId === id
                ? "3px solid orange"
                : `3px solid ${playerData.team}`
            }`,
            borderRadius: "10px",
            backgroundColor: "lightgrey",
          }}
          className={styles.image}
        />
      </Tooltip>
    </div>
  );
};
