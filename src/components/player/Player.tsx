import { PlayerProps } from "@/types/unit";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import { Tooltip } from "@nextui-org/react";
import { setSelectedUnitId } from "@/store/features/unit/slice";
import styles from "./player.module.scss";
import { setSelectedInfoTab } from "@/store/features/game/slice";

export const Player: React.FC<PlayerProps> = ({
  id,
  imgHeight,
  includeTooltip,
}) => {
  const players = useSelector((state: RootState) => state.unit.players);
  const champions = useSelector((state: RootState) => state.unit.champions);

  let playerData = players[id];
  let championData = champions[players[id]?.championId];

  let defaultImgHeight = "128px";

  const dispatch: AppDispatch = useDispatch();

  const handleClick = () => {
    dispatch(setSelectedUnitId({ id }));
    dispatch(setSelectedInfoTab({ tab: "unit" }));
  };

  const unitStyle: React.CSSProperties = {
    height: imgHeight ?? defaultImgHeight,
    cursor: "pointer",
  };

  return (
    <div className={styles.youknow}>
      {playerData && includeTooltip && (
        <Tooltip content={`${playerData?.name}-${championData?.name}`}>
          <img
            onClick={() => handleClick()}
            src={`/img/${championData.imgSrc}`}
            alt="Player"
            style={unitStyle}
          />
        </Tooltip>
      )}
      {playerData && !includeTooltip && (
        <img
          onClick={() => handleClick()}
          src={`/img/${championData.imgSrc}`}
          alt="Player"
          style={unitStyle}
        />
      )}
    </div>
  );
};
