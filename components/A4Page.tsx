import React from 'react';

interface A4PageProps {
  children: React.ReactNode;
  className?: string;
  pageNumber?: number;
}

const A4Page: React.FC<A4PageProps> = ({ children, className = '', pageNumber }) => {
  return (
    <div className={`w-[210mm] min-h-[297mm] mx-auto bg-white shadow-lg p-[15mm] mb-8 relative flex flex-col print:w-full print:min-h-full print:shadow-none print:m-0 print:mb-0 print:p-[15mm] page-break ${className}`}>
      {children}
      {/* Footer for every page */}
      <div className="absolute bottom-[10mm] left-[15mm] right-[15mm] border-t border-gray-300 pt-2 flex justify-between text-xs text-gray-500">
        <span>JY1560 便携应急指挥箱</span>
        <span>产品使用手册 | 第 {pageNumber} 页</span>
      </div>
    </div>
  );
};

export default A4Page;