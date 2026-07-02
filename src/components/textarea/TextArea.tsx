import React from "react";

interface Props extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

const TextArea: React.FC<Props> = ({ label, ...props }) => {
  return (
    <div className="flex flex-col gap-1 text-left">
      <label className="text-sm font-semibold text-gray-700">{label}</label>

      <textarea
        rows={4}
        {...props}
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </div>
  );
};

export default TextArea;