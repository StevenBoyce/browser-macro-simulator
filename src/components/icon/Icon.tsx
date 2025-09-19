import React from "react";
import styles from "./styles.module.scss";

interface IconComponentProps {
  src: string;
}

const Icon: React.FC<IconComponentProps> = ({ src }) => {
  return (
    <div>
      <img className={styles.icon} src={`/icon/${src}`} alt="Icon" />
    </div>
  );
};

export default Icon;
