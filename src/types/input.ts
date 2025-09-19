export interface InputState {
  selectedUnitId: string;
  selectedMapLocation: string;
  selectedInfoTab: string;
}

export interface SetSelectedUnitIdPayload {
  id: string;
}

export interface SetSelectedMapLocationPayload {
  id: string;
}

export interface SetSelectedInfoTabPayload {
  tab: string;
}

export interface SliderProps {
  highValue: string;
  lowValue: string;
  title: string;
  selectedValue: number;
  onSelect: (value: number, type: string) => void;
  sliderType: string;
}

export interface DropdownProps {
  options: string[];
  defaultOption: string;
  onSelect: (value: string) => void;
}
