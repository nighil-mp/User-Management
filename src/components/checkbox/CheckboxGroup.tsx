import React from "react";
import { Check } from "lucide-react";

interface Option {
  label: string;
  value: string;
}

interface Props {
  label: string;
  options: Option[];
  values: string[];
  onChange: (value: string[]) => void;
}

const CheckboxGroup: React.FC<Props> = ({ label, options, values, onChange }) => {
  const handleChange = (value: string) => {
    if (values.includes(value)) {
      onChange(values.filter((x) => x !== value));
    } else {
      onChange([...values, value]);
    }
  };

  return (
    <div className="flex flex-col gap-2 text-left">
      <label className="text-sm font-semibold text-gray-700">{label}</label>

      <div className="flex flex-wrap gap-6">
        {options.map((item) => {
          const checked = values.includes(item.value);
          return (
            <label
              key={item.value}
              className="flex cursor-pointer items-center gap-2 text-sm text-gray-700"
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => handleChange(item.value)}
                className="sr-only"
              />
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all ${
                  checked
                    ? "border-indigo-600 bg-indigo-600"
                    : "border-gray-300 bg-white"
                }`}
              >
                {checked && <Check size={14} className="text-white" strokeWidth={3} />}
              </span>
              {item.label}
            </label>
          );
        })}
      </div>
    </div>
  );
};

export default CheckboxGroup;