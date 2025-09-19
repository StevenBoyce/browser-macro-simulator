import { AppDispatch, RootState } from "@/store";
import {
  appendToEventLog,
  incrementTurnCount,
} from "@/store/features/game/slice";
import { GameState, UpdatedGameState } from "@/types/game";
import { ChampionsById, LoopPlayersById, RegionUnitsType } from "@/types/unit";
import defaults from "@/database/defaults";
import { getMinionsLastHit, rollD20 } from "..";
import { updateChampion, updatePlayer } from "@/store/features/unit/slice";

export const processTurn =
  () => (dispatch: AppDispatch, getState: () => RootState) => {
    const state = getState(); // Getting the current state
    const gameState = state.game;
    const unitState = state.unit;

    let loopPlayers: LoopPlayersById = {};

    Object.values(unitState.players).forEach((player) => {
      let clonedPlayer = JSON.parse(JSON.stringify(player));
      let clonedChampion = JSON.parse(
        JSON.stringify(unitState.champions[player.championId])
      );
      loopPlayers[player.id] = {
        id: clonedPlayer.id,
        csHitModifier: 0,
        tradingHitModifier: 0,
        damageMultiplier: 0,
        evasionModifier: 0,
        player: clonedPlayer,
        champion: clonedChampion,
      };
    });

    let areas = getAreaInhabitants(loopPlayers);

    Object.values(areas).forEach((areaPlayers) => {
      let updatedState;
      if (isCombatZone(areaPlayers)) {
        updatedState = handleCombat(areaPlayers, unitState.champions);
        areaPlayers = updatedState.participants;
        Object.values(updatedState.participants).forEach((player) => {
          dispatch(updatePlayer({ player: { ...player.player } }));
          dispatch(updateChampion({ champion: { ...player.champion } }));
        });
        updatedState.eventLog.forEach((message) => {
          dispatch(appendToEventLog({ message }));
        });
      }
      updatedState = handleUpkeep(areaPlayers, gameState);
      areaPlayers = updatedState.participants;
      Object.values(updatedState.participants).forEach((player) => {
        dispatch(updatePlayer({ player: { ...player.player } }));
        dispatch(updateChampion({ champion: { ...player.champion } }));
      });
      updatedState.eventLog.forEach((message) => {
        dispatch(appendToEventLog({ message }));
      });
    });
    dispatch(incrementTurnCount());
  };

const getAreaInhabitants = (unitState: LoopPlayersById) => {
  let regionUnits: RegionUnitsType = {};
  console.log(unitState);

  Object.values(unitState).forEach((player) => {
    if (player.player.currentPosition in regionUnits) {
      let tempVal = regionUnits[player.player.currentPosition];
      tempVal[player.id] = player;
      regionUnits[player.player.currentPosition] = tempVal;
    } else {
      regionUnits[player.player.currentPosition] = { [player.id]: player };
    }
  });

  return regionUnits;
};

const isCombatZone = (players: LoopPlayersById) => {
  let hasRed = false;
  let hasBlue = false;

  console.log(players);

  Object.values(players).forEach((player) => {
    if (player.player.team === "blue") {
      hasBlue = true;
    } else {
      hasRed = true;
    }
  });
  return hasRed && hasBlue;
};

const handleCombat = (
  players: LoopPlayersById,
  champions: ChampionsById
): UpdatedGameState => {
  // get units on each side
  //
  // cs round first, then combat damage
  //
  // determine bonuses/penalties to cs-ing first
  //
  // 10 is 0. This can go up to 20 for a +10 bonus, or to 0 for -10 penalty.
  // each player has a cs-ing skill, and each champion will have something like that as well, but later probably
  // This skill is modified by aggression and trading damage share, which are player attributes
  // both of these attributes are on a scale of 1-5, where 3 is a +0 modifier.
  // If aggression is 1, then they receive a -4 penalty to their roll to last hit and to damage to opponent, but they receive a +4 bonus to evading enemy damage
  //
  // For damage share, the damage done to minions vs to the enemy players is mutually exclusive in lane. 1 means -4 to champion hit chance, but +4 to minion hit chance, and vice versa
  //
  // total up all of the bonuses and whatnot, then go:
  // cs-ing -> hit -> damage
  // hit chance and damage will be similar to d&d. If you succeed a roll against their evasion (or whatever), then you deal damage.
  // There will be partial hits, wherein you do half damage (haven't decided thresholds though)
  let participants: LoopPlayersById = players;
  let log: string[] = [];

  Object.values(players).forEach((player) => {
    // cs modifiers
    player.csHitModifier +=
      defaults.abilityModifier[player.player.lastHitSkill] +
      defaults.aggressionModifier[player.player.aggression];

    player.csHitModifier +=
      defaults.tradingModifier[player.player.tradingDamageShare] * -1;

    // trading modifiers
    player.csHitModifier +=
      defaults.abilityModifier[player.player.tradingSkill] +
      defaults.aggressionModifier[player.player.aggression];
    player.csHitModifier +=
      defaults.tradingModifier[player.player.tradingDamageShare];
    player.csHitModifier +=
      defaults.abilityModifier[player.player.evasionSkill] +
      defaults.aggressionModifier[player.player.aggression] * -1;
  });

  // determine how many cs were gotten and store in local log
  Object.values(players).forEach((player) => {
    const rollResult = rollD20(player.csHitModifier); // Rolls a d20 and adds a modifier of modifier
    const minionsLastHit = getMinionsLastHit(rollResult);
    let totalGold = minionsLastHit * defaults.goldPerMinion;
    let totalXp =
      minionsLastHit *
      (defaults.xpPerMinionKill +
        defaults.xpPerMinionInArea * defaults.minionsPerWave);
    player.player.gold += totalGold;
    player.player.experience += totalXp;
    player.player.creepScore += minionsLastHit;
    log.push(
      `${player.player.name} killed ${minionsLastHit} minion(s). They earned ${totalGold} gold for this!`
    );

    let targetedPlayer = players[player.player.targetPlayerId];
    // roll my hit chance against their evasion
    let hitRoll = rollD20(player.tradingHitModifier);
    let evasionRoll = rollD20(targetedPlayer.evasionModifier);

    let damageModifier = 100 / (100 + targetedPlayer.champion.durability);

    let damageDealt = Math.trunc(player.champion.damage * damageModifier);

    if (hitRoll >= evasionRoll) {
      // do full damage
      targetedPlayer.champion.currentHp -= damageDealt;

      log.push(
        `${player.player.name} successfully hit ${targetedPlayer.player.name} for ${damageDealt} damage!`
      );
    } else if (hitRoll >= evasionRoll - 6) {
      // do half damage
      targetedPlayer.champion.currentHp -= damageDealt / 2;

      log.push(
        `${player.player.name} partially hit ${targetedPlayer.player.name} for ${damageDealt} damage!`
      );
    } else {
      log.push(
        `${player.player.name} missed ${targetedPlayer.player.name} and dealt no damage!`
      );
    }
    participants[targetedPlayer.id] = targetedPlayer;
    participants[targetedPlayer.id].champion = targetedPlayer.champion;
  });

  // append local log to global log
  return {
    participants,
    eventLog: log,
  };
};

const handleUpkeep = (
  players: LoopPlayersById,
  gameState: GameState
): UpdatedGameState => {
  // Am I low hp (let's say below 20%)? => yes => Are they also low hp? => yes => I'm staying => else no => I'm leaving
  //
  // If the opponent recalled last turn or if I kill them this turn, I push the tower and deal damage to it.
  // this is as complex as we're getting right now lol
  let participants: LoopPlayersById = players;

  let log: string[] = [];

  Object.values(players).forEach((player) => {
    let targetedPlayer = players[player.player.targetPlayerId];

    if (player.champion.currentHp / player.champion.maxHp < 0.2) {
      if (
        targetedPlayer.champion.currentHp / targetedPlayer.champion.maxHp <
        0.2
      ) {
        // this can be affected by player badges like "confident" or something where they stay even at low health etc.
        console.log("I am low, but so are they");
        // player.player.microIntent = "play safe";
        participants[player.id].player.microIntent = "recall";
      } else {
        participants[player.id].player.microIntent = "recall";
      }
    } else {
      // intents remain unchanged
      console.log("I will stay");
    }
  });

  return {
    participants,
    eventLog: log,
  };
};
