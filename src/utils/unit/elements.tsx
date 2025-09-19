import React from "react"; // Ensure React is in scope since we're returning JSX elements
import Icon from "@/components/icon/Icon";
import { Champion, Player } from "@/types/unit";

const rowStyle: React.CSSProperties = {
  width: "80px",
  margin: "5px 10px",
};

const labelStyle: React.CSSProperties = {
  width: "20px",
};

export const renderChampionIconElements = (
  champion: Champion,
  player: Player
) => {
  return iconArray.map((icon) => (
    <div
      key={icon.value}
      className="flex items-center justify-between"
      style={rowStyle}
    >
      <span>
        <Icon src={icon.src} />
      </span>
      {icon.object === "champion" && (
        <span style={labelStyle}>{champion[icon.value as keyof Champion]}</span>
      )}
      {icon.object === "player" && (
        <span style={labelStyle}>{player[icon.value as keyof Player]}</span>
      )}
    </div>
  ));
};

const iconArray = [
  {
    object: "player",
    src: "goldCoins.png",
    value: "gold",
  },
  {
    object: "champion",
    src: "sword.png",
    value: "damage",
  },
  {
    object: "champion",
    src: "shield.png",
    value: "durability",
  },
  {
    object: "champion",
    src: "stun.png",
    value: "crowdControl",
  },
  {
    object: "champion",
    src: "evasion.png",
    value: "evasion",
  },
  {
    object: "player",
    src: "xp.png",
    value: "experience",
  },
  {
    object: "player",
    src: "creep.png",
    value: "creepScore",
  },
];
