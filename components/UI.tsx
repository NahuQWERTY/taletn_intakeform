
import React from 'react';

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <div className={`bg-white border border-slate-200 rounded-[2rem] p-8 mb-8 ${className}`}>
    {children}
  </div>
);

export const SectionTitle: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <div className="mb-8">
    <h2 className="text-xl font-bold text-slate-900 tracking-tight">{title}</h2>
    {subtitle && <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest font-semibold">{subtitle}</p>}
  </div>
);

export const InputLabel: React.FC<{ label: string; required?: boolean }> = ({ label, required }) => (
  <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-3 ml-1">
    {label} {required && <span className="text-red-500 font-bold">*</span>}
  </label>
);

export const TextInput: React.FC<{
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
  multiline?: boolean;
}> = ({ label, name, value, onChange, placeholder, required, type = "text", multiline = false }) => (
  <div className="mb-6">
    <InputLabel label={label} required={required} />
    {multiline ? (
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={4}
        className="w-full px-5 py-4 border border-slate-200 rounded-[1.5rem] bg-white focus:border-slate-900 transition-all placeholder:text-slate-400 text-slate-900 resize-none text-sm ring-offset-2 focus:ring-1 focus:ring-slate-900"
      />
    ) : (
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full px-6 py-3.5 border border-slate-200 rounded-full bg-white focus:border-slate-900 transition-all placeholder:text-slate-400 text-slate-900 text-sm ring-offset-2 focus:ring-1 focus:ring-slate-900"
      />
    )}
  </div>
);

export const RadioGroup: React.FC<{
  label: string;
  options: string[];
  name: string;
  selectedValue: string;
  onChange: (value: string) => void;
  required?: boolean;
}> = ({ label, options, name, selectedValue, onChange, required }) => (
  <div className="mb-8">
    <InputLabel label={label} required={required} />
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-all 
            ${selectedValue === opt 
              ? 'bg-slate-900 border-slate-900 text-white' 
              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'}`}
        >
          {opt}
        </button>
      ))}
    </div>
  </div>
);

export const CheckboxGroup: React.FC<{
  label: string;
  options: string[];
  selectedValues: string[];
  onChange: (values: string[]) => void;
  required?: boolean;
}> = ({ label, options, selectedValues, onChange, required }) => {
  const toggle = (val: string) => {
    if (selectedValues.includes(val)) {
      onChange(selectedValues.filter(v => v !== val));
    } else {
      onChange([...selectedValues, val]);
    }
  };

  return (
    <div className="mb-8">
      <InputLabel label={label} required={required} />
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => toggle(opt)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-all 
              ${selectedValues.includes(opt)
                ? 'bg-blue-600 border-blue-600 text-white' 
                : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'}`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

export const RatingScale: React.FC<{
  label: string;
  value: number;
  onChange: (val: number) => void;
  minLabel?: string;
  maxLabel?: string;
}> = ({ label, value, onChange, minLabel = "Developing", maxLabel = "Expert" }) => (
  <div className="mb-8">
    <InputLabel label={label} />
    <div className="flex flex-col space-y-3">
      <div className="flex items-center space-x-2">
        {[1, 2, 3, 4, 5].map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => onChange(num)}
            className={`flex-1 h-12 rounded-2xl border-2 transition-all flex items-center justify-center text-sm font-bold
              ${value === num 
                ? 'bg-slate-900 border-slate-900 text-white' 
                : 'bg-white border-slate-200 text-slate-700 hover:border-slate-900 hover:text-slate-900'}`}
          >
            {num}
          </button>
        ))}
      </div>
      <div className="flex justify-between px-1">
        <span className="text-[10px] uppercase tracking-[0.1em] text-slate-500 font-black">{minLabel}</span>
        <span className="text-[10px] uppercase tracking-[0.1em] text-slate-500 font-black">{maxLabel}</span>
      </div>
    </div>
  </div>
);
