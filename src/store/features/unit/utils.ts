import { ChampionsById, PlayersById, TowersById } from "@/types/unit";
import playersData from "../../../database/players";
import championData from "../../../database/champions";
import { regionsData } from "../../../utils/map";

export function initializePlayers() {
  let units: PlayersById = {};
  for (const player of playersData) {
    units[player.id] = { ...player };
  }
  return units;
}

export function initializeChampions() {
  let units: ChampionsById = {};
  for (const champion of championData) {
    units[champion.id] = { ...champion };
  }
  return units;
}

export function initializeTowers() {
  let towers: TowersById = {};
  regionsData.forEach((region) => {
    if ("tower" in region) {
      let id = `tower-${region.id}`;
      towers[id] = {
        id: id,
        region: region.id,
        damage: 200,
        health: 1000,
        imgSrc: `tower-${region.tower}.png`,
      };
    }
  });
  return towers;
}
