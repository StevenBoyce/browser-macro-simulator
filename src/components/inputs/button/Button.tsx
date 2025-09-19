import React from "react";
import styles from "./styles.module.scss";

interface ButtonProps {
  text: string;
  handleClick: (event: React.MouseEvent<HTMLDivElement>) => void;
}

const Button: React.FC<ButtonProps> = ({ text, handleClick }) => {
  return (
    <div onClick={handleClick} className={styles.pixel}>
      <p>{text}</p>
    </div>
  );
};

export default Button;
