import React, { useState } from "react";
import Dropdown from "../dropdown/Dropdown"; // Assuming this is your existing Dropdown component

const ActionSelector = () => {
  const [action, setAction] = useState("push");
  const [subAction, setSubAction] = useState("");

  const actions = ["push", "defend", "group for"];
  let subActions: string[] = [];

  if (action === "push" || action === "defend") {
    subActions = ["top-lane", "mid-lane", "bot-lane"];
  } else if (action === "group for") {
    subActions = ["dragon", "hydra"];
  }

  const handleActionChange = (selectedAction: string) => {
    setAction(selectedAction);
    setSubAction(""); // Reset sub-action when action changes
  };

  const handleSubActionChange = (selectedSubAction: string) => {
    setSubAction(selectedSubAction);
  };

  return (
    <div>
      <Dropdown
        options={actions}
        defaultOption={actions[0]}
        onSelect={handleActionChange}
      />
      {action && (
        <Dropdown
          options={subActions}
          defaultOption={subActions[0]}
          onSelect={handleSubActionChange}
        />
      )}
    </div>
  );
};

export default ActionSelector;

