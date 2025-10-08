'use client';

import { Apartment } from '@/types/apartment';
import { useFavorites } from '@/hooks/use-favorites';
import {
  formatPrice,
  formatArea,
  formatRooms,
  formatRelativeTime,
  formatCompletionYear,
  formatComplexName,
  formatDistrictName,
  getRoomEmoji,
  formatPricePerSquareMeter,
} from '@/utils/format';
import { HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

interface ApartmentCardProps {
  apartment: Apartment;
}

export function ApartmentCard({ apartment }: ApartmentCardProps) {
  const { isFavorited, toggleFavorite } = useFavorites();

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(apartment.id);
  };

  const handleCardClick = () => {
    // TODO: Navigate to apartment detail page
    console.log('Navigate to apartment:', apartment.id);
  };

  return (
    <div
      className="card-hover p-6 group"
      onClick={handleCardClick}
    >
      {/* Header with badges and favorite button */}
      <div className="flex justify-between items-start mb-3">
        <button
          onClick={handleToggleFavorite}
          className="p-1 rounded-full hover:bg-gray-100 transition-colors duration-200"
        >
          {isFavorited(apartment.id) ? (
            <HeartSolidIcon className="h-5 w-5 text-warning-400" />
          ) : (
            <HeartIcon className="h-5 w-5 text-gray-400 group-hover:text-warning-400 transition-colors duration-200" />
          )}
        </button>
        
        <div className="flex space-x-2">
          {apartment.isNew && (
            <span className="badge-new">NEW</span>
          )}
          <span className="badge bg-gray-100 text-gray-600">
            {formatRelativeTime(apartment.createdAt)}
          </span>
        </div>
      </div>

      {/* Complex name */}
      <h3 className="text-xl font-semibold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors duration-200">
        {formatComplexName(apartment.complexName)}
      </h3>

      {/* District */}
      <p className="text-sm text-gray-500 mb-3">
        {formatDistrictName(apartment.district.name)}
      </p>

      {/* Key specifications */}
      <div className="flex items-center text-base text-gray-700 mb-2">
        <span className="mr-1">{getRoomEmoji(apartment.rooms)}</span>
        <span className="mr-3">{formatRooms(apartment.rooms)}</span>
        <span className="mr-3">•</span>
        <span className="mr-3">{formatArea(apartment.area)}</span>
        <span className="mr-3">•</span>
        <span>{apartment.completionYear}</span>
      </div>

      {/* Price */}
      <div className="mb-3">
        <div className="text-2xl font-bold text-primary-600">
          {formatPrice(apartment.price)}
        </div>
        <div className="text-sm text-gray-500">
          {formatPricePerSquareMeter(apartment.price, apartment.area)}
        </div>
      </div>

      {/* Developer and completion year */}
      <div className="flex justify-between items-center text-xs text-gray-500">
        <span className="truncate">{apartment.developer.name}</span>
        <span>•</span>
        <span>{formatCompletionYear(apartment.completionYear)}</span>
      </div>

      {/* Hover effect overlay */}
      <div className="absolute inset-0 bg-primary-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-xl pointer-events-none" />
    </div>
  );
}
