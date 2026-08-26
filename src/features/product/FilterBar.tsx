import React from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';
import type { Category } from '../../types';
import { formatPrice } from '../../utils/formatters';

export type SortOption = 'featured' | 'price-low' | 'price-high' | 'rating' | 'newest';

export interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: Category | 'all';
  onCategoryChange: (category: Category | 'all') => void;
  sortOption: SortOption;
  onSortChange: (sort: SortOption) => void;
  maxPrice: number;
  onMaxPriceChange: (price: number) => void;
  onResetFilters: () => void;
  totalResults: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  searchQuery,
  onSearchChange,
  sortOption,
  onSortChange,
  maxPrice,
  onMaxPriceChange,
  onResetFilters,
  totalResults,
}) => {
  const hasActiveFilters = searchQuery !== '' || maxPrice < 3000;

  return (
    <div className="bg-white rounded-3xl p-4 sm:p-5 border border-blush-200 shadow-soft mb-8 space-y-4">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Search Input */}
        <div className="relative flex-1 w-full">
          <input
            type="text"
            placeholder="Search gifts by name, tag, or occasion..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-2xl bg-cream-50 border border-blush-200 text-chocolate-900 placeholder:text-chocolate-400 focus:outline-none focus:ring-2 focus:ring-honey-400"
          />
          <Search className="w-4 h-4 text-chocolate-400 absolute left-3.5 top-3.5 pointer-events-none" />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-3 text-chocolate-400 hover:text-chocolate-700 p-0.5 rounded-full"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort & Price Filter Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full md:w-auto">
          {/* Price Slider */}
          <div className="flex items-center justify-between gap-2 bg-cream-50 px-3.5 py-2 rounded-2xl border border-blush-200 text-xs w-full">
            <SlidersHorizontal className="w-3.5 h-3.5 text-honey-600 shrink-0" />
            <span className="text-chocolate-700 whitespace-nowrap">Max: <strong>{formatPrice(maxPrice)}</strong></span>
            <input
              type="range"
              min="300"
              max="3000"
              step="100"
              value={maxPrice}
              onChange={(e) => onMaxPriceChange(Number(e.target.value))}
              className="w-20 sm:w-24 accent-honey-500 cursor-pointer"
            />
          </div>

          {/* Sort Selector */}
          <div className="flex items-center justify-between gap-2 bg-cream-50 px-3.5 py-2 rounded-2xl border border-blush-200 text-xs w-full">
            <ArrowUpDown className="w-3.5 h-3.5 text-honey-600 shrink-0" />
            <select
              value={sortOption}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="bg-transparent text-chocolate-900 font-medium focus:outline-none cursor-pointer w-full text-xs"
            >
              <option value="featured">Featured / Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest Arrivals</option>
            </select>
          </div>
        </div>

      </div>

      {/* Filter Info & Active Pills */}
      <div className="flex items-center justify-between text-xs pt-2 border-t border-blush-100 text-chocolate-600">
        <span>Showing <strong className="text-chocolate-900">{totalResults}</strong> gifts</span>

        {hasActiveFilters && (
          <button
            onClick={onResetFilters}
            className="text-honey-600 hover:text-honey-700 font-semibold underline flex items-center gap-1"
          >
            <X className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>
    </div>
  );
};
