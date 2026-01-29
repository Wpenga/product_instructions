import React from 'react';

interface SpecRowProps {
  label: string;
  value: string;
  isEven: boolean;
}

const SpecRow: React.FC<SpecRowProps> = ({ label, value, isEven }) => (
  <div className={`flex border-b border-gray-200 ${isEven ? 'bg-gray-50' : 'bg-white'}`}>
    <div className="w-1/3 p-2 font-semibold text-gray-700 text-sm border-r border-gray-200 flex items-center">{label}</div>
    <div className="w-2/3 p-2 text-gray-800 text-sm whitespace-pre-line">{value}</div>
  </div>
);

export default SpecRow;