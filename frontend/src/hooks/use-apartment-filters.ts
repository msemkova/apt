'use client';

import { useState, useEffect, useCallback } from 'react';
import { ApartmentQuery } from '@/types/apartment';
import { useDebounce } from './use-debounce';

interface UseApartmentFiltersProps {
  onFiltersChange?: (filters: ApartmentQuery) => void;
  initialFilters?: ApartmentQuery;
}

export function useApartmentFilters({ 
  onFiltersChange, 
  initialFilters = {} 
}: UseApartmentFiltersProps = {}) {
  const [filters, setFilters] = useState<ApartmentQuery>({
    page: 1,
    limit: 20,
    sortBy: 'createdAt',
    sortOrder: 'desc',
    ...initialFilters,
  });

  // Debounce search query to avoid too many API calls
  const debouncedSearch = useDebounce(filters.search, 300);

  // Update filters when debounced search changes
  useEffect(() => {
    if (debouncedSearch !== filters.search) {
      setFilters(prev => ({
        ...prev,
        search: debouncedSearch,
        page: 1, // Reset to first page when search changes
      }));
    }
  }, [debouncedSearch, filters.search]);

  // Notify parent component when filters change
  useEffect(() => {
    if (onFiltersChange) {
      onFiltersChange(filters);
    }
  }, [filters, onFiltersChange]);

  const updateFilter = useCallback((key: keyof ApartmentQuery, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      page: 1, // Reset to first page when filters change
    }));
  }, []);

  const updateArrayFilter = useCallback((
    key: keyof ApartmentQuery, 
    value: string, 
    checked: boolean
  ) => {
    setFilters(prev => {
      const currentArray = (prev[key] as string[]) || [];
      const newArray = checked
        ? [...currentArray, value]
        : currentArray.filter(item => item !== value);
      
      return {
        ...prev,
        [key]: newArray.length > 0 ? newArray : undefined,
        page: 1,
      };
    });
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({
      page: 1,
      limit: 20,
      sortBy: 'createdAt',
      sortOrder: 'desc',
    });
  }, []);

  const setPage = useCallback((page: number) => {
    setFilters(prev => ({
      ...prev,
      page,
    }));
  }, []);

  const hasActiveFilters = useCallback(() => {
    const { page, limit, sortBy, sortOrder, ...filterFields } = filters;
    return Object.values(filterFields).some(value => 
      value !== undefined && value !== null && value !== ''
    );
  }, [filters]);

  const getActiveFiltersCount = useCallback(() => {
    const { page, limit, sortBy, sortOrder, ...filterFields } = filters;
    return Object.values(filterFields).filter(value => 
      value !== undefined && value !== null && value !== ''
    ).length;
  }, [filters]);

  return {
    filters,
    updateFilter,
    updateArrayFilter,
    clearFilters,
    setPage,
    hasActiveFilters: hasActiveFilters(),
    activeFiltersCount: getActiveFiltersCount(),
  };
}
