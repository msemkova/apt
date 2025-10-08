'use client';

import { useState } from 'react';
import { ApartmentList } from '@/components/apartment-list';
import { FilterSidebar } from '@/components/filter-sidebar';
import { Header } from '@/components/header';
import { StatsOverview } from '@/components/stats-overview';
import { ApartmentQuery } from '@/types/apartment';

export default function HomePage() {
  const [filters, setFilters] = useState<ApartmentQuery>({});

  const handleFiltersChange = (newFilters: ApartmentQuery) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <StatsOverview />
        
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <FilterSidebar onFiltersChange={handleFiltersChange} />
          </div>
          
          {/* Apartments List */}
          <div className="lg:col-span-3">
            <ApartmentList filters={filters} />
          </div>
        </div>
      </main>
    </div>
  );
}

// Loading skeletons
function StatsOverviewSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="card p-6">
          <div className="skeleton h-4 w-20 mb-2"></div>
          <div className="skeleton h-8 w-16 mb-1"></div>
          <div className="skeleton h-3 w-24"></div>
        </div>
      ))}
    </div>
  );
}

function FilterSidebarSkeleton() {
  return (
    <div className="card p-6">
      <div className="skeleton h-6 w-32 mb-4"></div>
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="mb-6">
          <div className="skeleton h-4 w-20 mb-2"></div>
          <div className="skeleton h-10 w-full"></div>
        </div>
      ))}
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
