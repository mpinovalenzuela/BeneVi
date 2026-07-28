import React from 'react';
import { CategoryResponse } from '@benevi/shared-types';
import { Grid } from 'lucide-react';

interface CategoryChipsProps {
  categories: CategoryResponse[];
  selectedCategoryId: string; // '' para todas
  onSelectCategory: (id: string) => void;
}

export const CategoryChips: React.FC<CategoryChipsProps> = ({
  categories,
  selectedCategoryId,
  onSelectCategory,
}) => {
  return (
    <div className="flex items-center space-x-2.5 overflow-x-auto py-2 px-1 no-scrollbar">
      <button
        onClick={() => onSelectCategory('')}
        className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-all duration-200 flex items-center gap-2 whitespace-nowrap ${
          selectedCategoryId === ''
            ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/30'
            : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white'
        }`}
      >
        <Grid className="w-3.5 h-3.5" />
        Todas
      </button>

      {categories.map((cat) => {
        const isSelected = selectedCategoryId === cat.id;
        const chipColor = cat.color || '#6366F1';

        return (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(isSelected ? '' : cat.id)}
            style={{
              borderColor: isSelected ? chipColor : undefined,
              backgroundColor: isSelected ? `${chipColor}25` : undefined,
              color: isSelected ? '#FFFFFF' : undefined,
            }}
            className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-all duration-200 whitespace-nowrap flex items-center gap-1.5 ${
              isSelected
                ? 'shadow-md border-2 font-bold ring-2 ring-offset-2 ring-offset-slate-900 ring-indigo-500'
                : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white'
            }`}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: chipColor }}
            />
            {cat.nombre}
          </button>
        );
      })}
    </div>
  );
};
