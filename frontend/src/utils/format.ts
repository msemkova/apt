/**
 * Format price in rubles
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

/**
 * Format area in square meters
 */
export function formatArea(area: number): string {
  return `${area} м²`;
}

/**
 * Format rooms count
 */
export function formatRooms(rooms: number): string {
  if (rooms === 0) return 'Студия';
  if (rooms === 1) return '1-комнатная';
  if (rooms === 2) return '2-комнатная';
  if (rooms === 3) return '3-комнатная';
  if (rooms === 4) return '4-комнатная';
  return `${rooms}-комнатная`;
}

/**
 * Format relative time
 */
export function formatRelativeTime(date: string): string {
  const now = new Date();
  const targetDate = new Date(date);
  const diffInSeconds = Math.floor((now.getTime() - targetDate.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return 'только что';
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} мин. назад`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} ч. назад`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) {
    return `${diffInDays} дн. назад`;
  }

  const diffInWeeks = Math.floor(diffInDays / 7);
  if (diffInWeeks < 4) {
    return `${diffInWeeks} нед. назад`;
  }

  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) {
    return `${diffInMonths} мес. назад`;
  }

  const diffInYears = Math.floor(diffInDays / 365);
  return `${diffInYears} г. назад`;
}

/**
 * Format completion year
 */
export function formatCompletionYear(year: number): string {
  return `Сдача в ${year} году`;
}

/**
 * Format complex name with truncation
 */
export function formatComplexName(name: string, maxLength: number = 30): string {
  if (name.length <= maxLength) return name;
  return name.substring(0, maxLength) + '...';
}

/**
 * Format district name
 */
export function formatDistrictName(name: string): string {
  // Remove "административный округ" for shorter display
  return name.replace(' административный округ', ' АО');
}

/**
 * Format number with spaces for thousands
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('ru-RU').format(num);
}

/**
 * Get room type emoji
 */
export function getRoomEmoji(rooms: number): string {
  if (rooms === 0) return '🏠';
  if (rooms === 1) return '🏠';
  if (rooms === 2) return '🏘️';
  if (rooms === 3) return '🏘️';
  if (rooms === 4) return '🏘️';
  return '🏘️';
}

/**
 * Get price per square meter
 */
export function getPricePerSquareMeter(price: number, area: number): number {
  return Math.round(price / area);
}

/**
 * Format price per square meter
 */
export function formatPricePerSquareMeter(price: number, area: number): string {
  const pricePerSqm = getPricePerSquareMeter(price, area);
  return `${formatNumber(pricePerSqm)} ₽/м²`;
}
