'use client';

import { useEffect, useState } from 'react';
import { apartmentApi } from '@/lib/api';
import { ApartmentStats } from '@/types/apartment';
import { formatNumber } from '@/utils/format';
import { HomeIcon, PlusIcon, ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

export function StatsOverview() {
  const [stats, setStats] = useState<ApartmentStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await apartmentApi.getStats();
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <StatsOverviewSkeleton />;
  }

  if (!stats) {
    return null;
  }

  const statCards = [
    {
      title: 'Всего квартир',
      value: formatNumber(stats.totalApartments),
      change: `+${formatNumber(stats.newApartments)} новых`,
      icon: HomeIcon,
      color: 'text-primary-600',
      bgColor: 'bg-primary-50',
    },
    {
      title: 'Новые предложения',
      value: formatNumber(stats.newApartments),
      change: 'За последние 24 часа',
      icon: PlusIcon,
      color: 'text-success-600',
      bgColor: 'bg-success-50',
    },
    {
      title: 'Средняя цена',
      value: formatNumber(stats.averagePrice) + ' ₽',
      change: `от ${formatNumber(stats.priceRange.min)} ₽`,
      icon: ClockIcon,
      color: 'text-warning-600',
      bgColor: 'bg-warning-50',
    },
    {
      title: 'Система работает',
      value: 'Онлайн',
      change: 'Все сервисы доступны',
      icon: CheckCircleIcon,
      color: 'text-success-600',
      bgColor: 'bg-success-50',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statCards.map((stat, index) => (
        <div key={index} className="card p-6">
          <div className="flex items-center">
            <div className={`p-3 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
            <div className="ml-4 flex-1">
              <p className="text-sm font-medium text-gray-600">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-500 mt-1">{stat.change}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function StatsOverviewSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="card p-6">
          <div className="flex items-center">
            <div className="skeleton h-12 w-12 rounded-lg"></div>
            <div className="ml-4 flex-1">
              <div className="skeleton h-4 w-20 mb-2"></div>
              <div className="skeleton h-8 w-16 mb-1"></div>
              <div className="skeleton h-3 w-24"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
