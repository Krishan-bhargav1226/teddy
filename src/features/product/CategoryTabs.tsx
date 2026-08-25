import React from 'react';
import type { Category } from '../../types';
import { CATEGORIES } from '../../data/products';

export interface CategoryTabsProps {
  selectedCategory: Category | 'all';
  onSelectCategory: (category: Category | 'all') => void;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
      <button
        onClick={() => onSelectCategory('all')}
        className={`px-4 py-2 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 ${
          selectedCategory === 'all'
            ? 'bg-chocolate-900 text-cream-50 shadow-md scale-105'
            : 'bg-white text-chocolate-800 hover:bg-blush-100 border border-blush-200'
        }`}
      >
        <span>🎁</span>
        <span>All Gifts</span>
      </button>

      {CATEGORIES.map((cat) => {
        const isSelected = selectedCategory === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`px-4 py-2 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 ${
              isSelected
                ? 'bg-honey-500 text-white shadow-md scale-105'
                : 'bg-white text-chocolate-800 hover:bg-blush-100 border border-blush-200'
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.name}</span>
          </button>
        );
      })}
    </div>
  );
};
