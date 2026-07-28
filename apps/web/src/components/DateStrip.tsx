import React from 'react';
import { generateDateStripOptions, getPresetDateString, DatePresetKey } from '@benevi/shared-types';
import { Calendar as CalendarIcon, Sparkles } from 'lucide-react';

interface DateStripProps {
  selectedDate: string; // YYYY-MM-DD
  onSelectDate: (dateStr: string) => void;
}

export const DateStrip: React.FC<DateStripProps> = ({ selectedDate, onSelectDate }) => {
  const dateOptions = generateDateStripOptions(14);

  const handlePreset = (presetKey: DatePresetKey) => {
    const targetDate = getPresetDateString(presetKey);
    onSelectDate(targetDate);
  };

  const isFindeSelected = selectedDate === getPresetDateString('finde');

  return (
    <div className="sticky top-16 z-20 bg-slate-900/95 backdrop-blur-md border-b border-slate-800/80 py-3 shadow-lg transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
        {/* Presets rápidos */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 no-scrollbar">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1 mr-1">
            <CalendarIcon className="w-3.5 h-3.5 text-indigo-400" />
            Acceso Rápido:
          </span>
          <button
            onClick={() => handlePreset('hoy')}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-all whitespace-nowrap border ${
              selectedDate === getPresetDateString('hoy')
                ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/30'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
            }`}
          >
            Hoy
          </button>
          <button
            onClick={() => handlePreset('manana')}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-all whitespace-nowrap border ${
              selectedDate === getPresetDateString('manana')
                ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/30'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
            }`}
          >
            Mañana
          </button>
          <button
            onClick={() => handlePreset('finde')}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-all whitespace-nowrap border flex items-center gap-1.5 ${
              isFindeSelected
                ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md shadow-amber-500/30'
                : 'bg-slate-800/80 text-amber-300 border-amber-500/30 hover:bg-amber-500/10'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            Este Fin de Semana
          </button>
        </div>

        {/* Horizontal Date Strip (Días contiguos con Scroll) */}
        <div className="flex items-center space-x-2 overflow-x-auto py-1 no-scrollbar scroll-smooth">
          {dateOptions.map((opt) => {
            const isSelected = selectedDate === opt.dateString;
            return (
              <button
                key={opt.dateString}
                onClick={() => onSelectDate(opt.dateString)}
                className={`flex flex-col items-center justify-center min-w-[62px] py-2 px-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-b from-indigo-500 to-indigo-700 text-white border-indigo-400 font-bold shadow-lg shadow-indigo-600/40 scale-105'
                    : 'bg-slate-800/60 text-slate-300 border-slate-700/60 hover:bg-slate-800 hover:border-slate-600'
                }`}
              >
                <span className="text-[11px] font-medium uppercase tracking-wide opacity-80">
                  {opt.dayName}
                </span>
                <span className="text-base font-bold mt-0.5">{opt.dayNumber}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
