'use client';

import { useState, useEffect } from 'react';
import { developerApi, districtApi } from '@/lib/api';
import { useApartmentFilters } from '@/hooks/use-apartment-filters';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

interface FilterSidebarProps {
  onFiltersChange?: (filters: any) => void;
}

export function FilterSidebar({ onFiltersChange }: FilterSidebarProps) {
  const {
    filters,
    updateFilter,
    updateArrayFilter,
    clearFilters,
    hasActiveFilters,
    activeFiltersCount,
  } = useApartmentFilters({ onFiltersChange });

  const [developers, setDevelopers] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [developersData, districtsData] = await Promise.all([
          developerApi.getDevelopers(),
          districtApi.getDistricts(),
        ]);
        setDevelopers(developersData);
        setDistricts(districtsData);
      } catch (error) {
        console.error('Failed to fetch filter data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <FilterSidebarSkeleton />;
  }

  return (
    <div className="card p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Фильтры</h3>
          {hasActiveFilters && (
            <p className="text-sm text-gray-500 mt-1">
              Активно фильтров: {activeFiltersCount}
            </p>
          )}
        </div>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            Очистить все
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Search */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Поиск
          </label>
          <input
            type="text"
            placeholder="Название ЖК, застройщик..."
            value={filters.search || ''}
            onChange={(e) => updateFilter('search', e.target.value || undefined)}
            className="input"
          />
        </div>

        {/* Rooms */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Количество комнат
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[0, 1, 2, 3, 4].map(rooms => (
              <label key={rooms} className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.rooms?.includes(rooms) || false}
                  onChange={(e) => updateArrayFilter('rooms', rooms.toString(), e.target.checked)}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="ml-2 text-sm text-gray-700">
                  {rooms === 0 ? 'Студия' : `${rooms}-комн.`}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Area Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Площадь (м²)
          </label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              placeholder="От"
              value={filters.minArea || ''}
              onChange={(e) => updateFilter('minArea', e.target.value ? Number(e.target.value) : undefined)}
              className="input"
            />
            <input
              type="number"
              placeholder="До"
              value={filters.maxArea || ''}
              onChange={(e) => updateFilter('maxArea', e.target.value ? Number(e.target.value) : undefined)}
              className="input"
            />
          </div>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Цена (₽)
          </label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              placeholder="От"
              value={filters.minPrice || ''}
              onChange={(e) => updateFilter('minPrice', e.target.value ? Number(e.target.value) : undefined)}
              className="input"
            />
            <input
              type="number"
              placeholder="До"
              value={filters.maxPrice || ''}
              onChange={(e) => updateFilter('maxPrice', e.target.value ? Number(e.target.value) : undefined)}
              className="input"
            />
          </div>
        </div>

        {/* Completion Year */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Год сдачи
          </label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              placeholder="От"
              value={filters.minYear || ''}
              onChange={(e) => updateFilter('minYear', e.target.value ? Number(e.target.value) : undefined)}
              className="input"
            />
            <input
              type="number"
              placeholder="До"
              value={filters.maxYear || ''}
              onChange={(e) => updateFilter('maxYear', e.target.value ? Number(e.target.value) : undefined)}
              className="input"
            />
          </div>
        </div>

        {/* Developers */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Застройщик
          </label>
          <div className="max-h-32 overflow-y-auto scrollbar-thin">
            {developers.map((developer: any) => (
              <label key={developer.id} className="flex items-center py-1">
                <input
                  type="checkbox"
                  checked={filters.developers?.includes(developer.id) || false}
                  onChange={(e) => updateArrayFilter('developers', developer.id, e.target.checked)}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="ml-2 text-sm text-gray-700 truncate">
                  {developer.name}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Districts */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Округ
          </label>
          <div className="max-h-32 overflow-y-auto scrollbar-thin">
            {districts.map((district: any) => (
              <label key={district.id} className="flex items-center py-1">
                <input
                  type="checkbox"
                  checked={filters.districts?.includes(district.id) || false}
                  onChange={(e) => updateArrayFilter('districts', district.id, e.target.checked)}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="ml-2 text-sm text-gray-700 truncate">
                  {district.shortName || district.name}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* New Apartments */}
        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={filters.isNew || false}
              onChange={(e) => updateFilter('isNew', e.target.checked || undefined)}
              className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <span className="ml-2 text-sm font-medium text-gray-700">
              Только новые предложения
            </span>
          </label>
        </div>
      </div>
    </div>
  );
}

function FilterSidebarSkeleton() {
  return (
    <div className="card p-6">
      <div className="skeleton h-6 w-32 mb-6"></div>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="mb-6">
          <div className="skeleton h-4 w-20 mb-2"></div>
          <div className="skeleton h-10 w-full"></div>
        </div>
      ))}
    </div>
  );
}
