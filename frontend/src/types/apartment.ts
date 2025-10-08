export interface Apartment {
  id: string;
  complexName: string;
  rooms: number;
  area: number;
  completionYear: number;
  price: number;
  isNew: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  developer: Developer;
  district: District;
  _count: {
    favorites: number;
  };
}

export interface Developer {
  id: string;
  name: string;
  website?: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface District {
  id: string;
  name: string;
  shortName?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApartmentQuery {
  page?: number;
  limit?: number;
  search?: string;
  rooms?: number[];
  minArea?: number;
  maxArea?: number;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  developers?: string[];
  districts?: string[];
  isNew?: boolean;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface ApartmentResponse {
  data: Apartment[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface ApartmentStats {
  totalApartments: number;
  newApartments: number;
  averagePrice: number;
  priceRange: {
    min: number;
    max: number;
  };
  roomDistribution: {
    rooms: number;
    count: number;
  }[];
  districtDistribution: {
    districtId: string;
    count: number;
    districtName: string;
  }[];
}
