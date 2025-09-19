export function rollD20(modifier: number = 0, overrideResult?: number): number {
  // Roll a d20 die
  if (overrideResult) {
    return overrideResult;
  }
  const roll = Math.floor(Math.random() * 20) + 1;
  // Apply the modifier to the roll and return the total
  return roll + modifier;
}

export function getMinionsLastHit(rollValue: number): number {
  if (rollValue < 2) {
    return 0;
  } else if (rollValue < 5) {
    return 1;
  } else if (rollValue < 7) {
    return 2;
  } else if (rollValue < 10) {
    return 3;
  } else if (rollValue < 13) {
    return 4;
  } else if (rollValue < 16) {
    return 5;
  } else if (rollValue < 18) {
    return 6;
  } else {
    return 7;
  }
}
