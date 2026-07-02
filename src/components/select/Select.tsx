import React, { useEffect, useRef, useState } from "react";
import { FieldError } from "react-hook-form";
import { ChevronDown, Check } from "lucide-react";

interface Option {
  label: string;
  value: string;
}

interface SelectProps {
  label: string;
  options: Option[];
  error?: FieldError;
  value?: string;
  onChange?: (value: string) => void;
  name?: string;
  required?: boolean;
  disabled?: boolean;
}

const Select: React.FC<SelectProps> = ({
  label,
  options,
  error,
  value,
  onChange,
  required,
  disabled,
}) => {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const selectedLabel = options.find((o) => o.value === value)?.label;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (val: string) => {
    onChange?.(val);
    setOpen(false);
  };

  return (
    <div className="flex flex-col gap-1 text-left" ref={wrapperRef}>
      <label className="text-sm font-semibold text-gray-700">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </label>

      <div className="relative">
        <button
          type="button"
          disabled={disabled}
          onClick={() => setOpen((prev) => !prev)}
          className={`flex w-full items-center justify-between rounded-lg border bg-white px-3 py-2 text-left text-sm outline-none transition-all disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400 ${
            open
              ? "border-indigo-500 ring-2 ring-indigo-100"
              : "border-gray-300 hover:border-gray-400"
          } ${selectedLabel ? "text-gray-900" : "text-gray-400"}`}
        >
          {selectedLabel || "Select"}
          <ChevronDown
            size={16}
            className={`ml-2 shrink-0 text-gray-400 transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        {open && (
          <div className="absolute z-20 mt-1 max-h-56 w-full overflow-y-auto rounded-xl border border-gray-100 bg-white p-1 shadow-lg">
            {options.length === 0 ? (
              <div className="px-3 py-2 text-sm text-gray-400">No options</div>
            ) : (
              options.map((item) => {
                const isSelected = item.value === value;
                return (
                  <div
                    key={item.value}
                    onClick={() => handleSelect(item.value)}
                    className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                      isSelected
                        ? "bg-indigo-50 font-medium text-indigo-600"
                        : "text-gray-700 hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                    {isSelected && <Check size={14} className="text-indigo-600" />}
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      {error && <small className="text-xs text-red-500">{error.message}</small>}
    </div>
  );
};

export default Select;