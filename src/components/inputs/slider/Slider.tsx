import React, { useEffect, useState } from "react";
import styles from "./styles.module.scss";
import { SliderProps } from "@/types/input";

const Slider: React.FC<SliderProps> = ({
  highValue,
  lowValue,
  title,
  selectedValue,
  onSelect,
  sliderType,
}) => {
  const [value, setValue] = useState<number>(selectedValue || 3);

  useEffect(() => {
    setValue(selectedValue);
  }, [selectedValue]);

  const handleSliderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(event.target.value);
    setValue(newValue);
    onSelect(newValue, sliderType);
  };

  return (
    <div className={styles.sliderContainer}>
      <div className={styles.title}>{title}</div>
      <div className={styles.sliderWrapper}>
        <div className={`${styles.labelWrapper} ${styles.labelValue}`}>
          <div>{lowValue}</div>
        </div>
        <input
          type="range"
          min="1"
          max="5"
          value={value}
          className={styles.slider}
          onChange={handleSliderChange}
        />
        <div className={`${styles.labelWrapper} ${styles.labelValue}`}>
          <div>{highValue}</div>
        </div>
      </div>
    </div>
  );
};

export default Slider;

