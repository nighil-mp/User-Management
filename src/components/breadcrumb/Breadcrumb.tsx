import React from "react";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <div className="mb-2 flex items-center gap-1.5 text-sm">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={item.label}>
            <span
              className={
                isLast
                  ? "text-slate-400"
                  : "font-medium text-indigo-600 hover:underline cursor-pointer"
              }
            >
              {item.label}
            </span>
            {!isLast && <ChevronRight size={14} className="text-slate-400" />}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default Breadcrumb;