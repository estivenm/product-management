export interface ProductDto {
  id: string;
  name: string;
  price: number;
  category: string;
  is_available: boolean;
}

export interface ProductsResponseDto {
  data: ProductDto[];
  total: number;
}
