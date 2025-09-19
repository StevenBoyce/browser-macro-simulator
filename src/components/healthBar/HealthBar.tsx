import React from "react";
import styles from "./styles.module.scss";

interface HealthBarProps {
  maxHp: number;
  currentHp: number;
}

const HealthBar: React.FC<HealthBarProps> = ({ maxHp, currentHp }) => {
  const hpPercentage = (currentHp / maxHp) * 100;

  return (
    <div>
      <div className="flex justify-center"></div>
      <div className={styles.healthBarContainer}>
        <div className={styles.text}>
          {currentHp}/{maxHp}
        </div>
        <div
          className={styles.healthBar}
          style={{ width: `${hpPercentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default HealthBar;
