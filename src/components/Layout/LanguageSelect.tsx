import React from "react";
import Select, { type SingleValue } from "react-select";
import vnFlag from "../../assets/VN.jpg";
import enFlag from "../../assets/ENG.png";

type OptionType = {
  value: string;
  label: string;
  icon: string;
};

const options: OptionType[] = [
  { value: "vn", label: "VI", icon: vnFlag },
  { value: "en", label: "ENG", icon: enFlag },
];

export const LanguageSelect: React.FC = () => {
  const formatOptionLabel = (option: OptionType) => (
    <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px" }}>
      <img src={option.icon} alt={option.label} width="20" height="14" />
      <span>{option.label}</span>
    </div>
  );

  return (
    <Select
      defaultValue={options[0]}
      options={options}
      formatOptionLabel={formatOptionLabel}
      styles={{
        control: (base) => ({
          ...base,
          borderRadius: "8px",
          borderColor: "#ddd",
          padding: "2px 4px",
          minHeight: "36px",
        }),
        valueContainer: (base) => ({
          ...base,
          padding: "0 8px",
        }),
        dropdownIndicator: (base) => ({
          ...base,
          padding: "0 6px",
        }),
      }}
    />
  );
};
