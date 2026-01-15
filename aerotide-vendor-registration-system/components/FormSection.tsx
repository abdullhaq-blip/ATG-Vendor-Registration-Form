
import React from 'react';

interface FormSectionProps {
  icon: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

const FormSection: React.FC<FormSectionProps> = ({ icon, title, children, className = "" }) => {
  return (
    <div className={`mb-10 bg-white border border-slate-200 overflow-hidden aerotide-shadow rounded-sm ${className}`}>
      <div className="bg-[#0f172a] text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#0284c7]">
        <div className="flex items-center gap-3">
          <span className="text-xl">{icon}</span>
          <h2 className="text-xs font-black uppercase tracking-[0.15em]">{title}</h2>
        </div>
        <div className="w-12 h-[1px] bg-[#22d3ee]/30 hidden md:block"></div>
      </div>
      <div className="p-8">
        {children}
      </div>
    </div>
  );
};

export default FormSection;