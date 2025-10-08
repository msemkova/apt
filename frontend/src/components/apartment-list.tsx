'use client';

import { useState, useEffect } from 'react';
import { ApartmentQuery, ApartmentResponse } from '@/types/apartment';
import { apartmentApi } from '@/lib/api';
import { ApartmentCard } from './apartment-card';
import { Pagination } from './pagination';

interface ApartmentListProps {
  filters?: ApartmentQuery;
}

export function ApartmentList({ filters = {} }: ApartmentListProps) {
  const [apartments, setApartments] = useState<ApartmentResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchApartments = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await apartmentApi.getApartments(filters);
        setApartments(data);
      } catch (err) {
        setError('Не удалось загрузить квартиры');
        console.error('Failed to fetch apartments:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchApartments();
  }, [filters]);

  if (loading) {
    return <ApartmentListSkeleton />;
  }

  if (error) {
    return (
      <div className="card p-8 text-center">
        <div className="text-error-600 mb-4">
          <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Ошибка загрузки</h3>
        <p className="text-gray-500 mb-4">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="btn btn-primary btn-md"
        >
          Попробовать снова
        </button>
      </div>
    );
  }

  if (!apartments || apartments.data.length === 0) {
    return (
      <div className="card p-8 text-center">
        <div className="text-gray-400 mb-4">
          <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Квартиры не найдены</h3>
        <p className="text-gray-500">
          Попробуйте изменить параметры поиска или фильтры
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Results header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Найдено квартир: {apartments.pagination.total}
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Показано {apartments.data.length} из {apartments.pagination.total}
          </p>
        </div>
      </div>

      {/* Apartments grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
        {apartments.data.map((apartment) => (
          <ApartmentCard key={apartment.id} apartment={apartment} />
        ))}
      </div>

      {/* Pagination */}
      {apartments.pagination.pages > 1 && (
        <Pagination
          currentPage={apartments.pagination.page}
          totalPages={apartments.pagination.pages}
          onPageChange={(page) => {
            // This would be handled by parent component
            console.log('Page changed to:', page);
          }}
        />
      )}
    </div>
  );
}

function ApartmentListSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="card p-6">
          <div className="flex justify-between items-start mb-3">
            <div className="skeleton h-4 w-4 rounded-full"></div>
            <div className="skeleton h-5 w-12 rounded-full"></div>
          </div>
          <div className="skeleton h-6 w-32 mb-2"></div>
          <div className="skeleton h-4 w-24 mb-3"></div>
          <div className="skeleton h-4 w-40 mb-2"></div>
          <div className="skeleton h-8 w-28 mb-3"></div>
          <div className="skeleton h-3 w-32"></div>
        </div>
      ))}
    </div>
  );
}
