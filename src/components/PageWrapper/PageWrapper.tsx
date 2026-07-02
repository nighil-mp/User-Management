import React from "react";

interface PageWrapperProps {
  children: React.ReactNode;
}

const PageWrapper: React.FC<PageWrapperProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#c7cdf0] pb-10">
      {children}
    </div>
  );
};

export default PageWrapper;