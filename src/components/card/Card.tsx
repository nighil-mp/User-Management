import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  withFooterStrip?: boolean; // the thin lavender bar under the form card
}

const Card: React.FC<CardProps> = ({ children, className = "", withFooterStrip = false }) => {
  return (
    <div className={`rounded-2xl bg-white shadow-sm ${className}`}>
      <div className="p-6">{children}</div>
      {withFooterStrip && <div className="h-3 rounded-b-2xl bg-[#c7cdf0]" />}
    </div>
  );
};

export default Card;