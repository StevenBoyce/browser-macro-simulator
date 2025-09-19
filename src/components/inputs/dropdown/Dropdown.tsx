import { DropdownProps } from "@/types/input";
import React, { useState } from "react";

const Dropdown: React.FC<DropdownProps> = ({
  options,
  defaultOption,
  onSelect,
}) => {
  const [selected, setSelected] = useState(defaultOption);

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value;
    setSelected(value);
    onSelect(value);
  };

  return (
    <select
      value={selected}
      onChange={handleChange}
      style={{ padding: "10px", margin: "5px" }}
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
};

export default Dropdown;

