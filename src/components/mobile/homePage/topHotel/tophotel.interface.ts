export interface ITopHotel {
  id: string;
  name: string;
  image: string;
  address: string;
  rating: number;
  reviews: number;
  originalPrice: number;
  discountedPrice: number;
  isFavorite?: boolean;
};