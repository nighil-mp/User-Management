import React from "react";
import { AlertTriangle } from "lucide-react";
import Button from "../button/Button";

interface Props {
  open: boolean;
  title: string;
  message: string;
  onYes: () => void;
  onNo: () => void;
}

const ConfirmDialog: React.FC<Props> = ({ open, title, message, onYes, onNo }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={onNo}
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50">
            <AlertTriangle size={20} className="text-indigo-600" />
          </div>
          <div className="flex-1 pt-1">
            <h3 className="text-base font-bold text-slate-800">{title}</h3>
            <p className="mt-1 text-sm text-slate-500">{message}</p>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Button title="No" variant="secondary" onClick={onNo} />
          <Button title="Yes" onClick={onYes} />
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;