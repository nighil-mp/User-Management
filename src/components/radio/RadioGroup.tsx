import React from "react";

interface RadioOption {
  label: string;
  value: string;
}

interface Props {
  label: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
}

const RadioGroup: React.FC<Props> = ({ label, options, value, onChange }) => {
  return (
    <div className="flex flex-col gap-2 text-left">
      <label className="text-sm font-semibold text-gray-700">{label}</label>

      <div className="flex flex-wrap gap-6">
        {options.map((item) => {
          const checked = value === item.value;
          return (
            <label
              key={item.value}
              className="flex cursor-pointer items-center gap-2 text-sm text-gray-700"
              onClick={() => onChange(item.value)}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                  checked
                    ? "border-indigo-600"
                    : "border-gray-300 bg-white"
                }`}
              >
                {checked && (
                  <span className="h-2.5 w-2.5 rounded-full bg-indigo-600" />
                )}
              </span>
              <input
                type="radio"
                checked={checked}
                onChange={() => onChange(item.value)}
                className="sr-only"
              />
              {item.label}
            </label>
          );
        })}
      </div>
    </div>
  );
};

export default RadioGroup;