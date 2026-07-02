import React from "react";
import { LucideIcon } from "lucide-react";
import Button from "../button/Button";


interface PageHeaderProps {
  title: string;
  actionLabel?: string;
  actionIcon?: LucideIcon;
  onAction?: () => void;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, actionLabel, actionIcon, onAction }) => {
  return (
    <div className="mb-6 flex items-center justify-between">
      <h2 className="text-xl font-bold text-slate-800">{title}</h2>
      {actionLabel && (
        <Button title={actionLabel} icon={actionIcon} onClick={onAction} variant="primary" />
      )}
    </div>
  );
};

export default PageHeader;