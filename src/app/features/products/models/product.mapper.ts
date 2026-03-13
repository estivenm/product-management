import { Product } from './product.model';
import { ProductDto } from './product.dto';

export const productMapper = {
  fromDto(dto: ProductDto): Product {
    return {
      id: dto.id,
      name: dto.name,
      price: dto.price,
      category: dto.category,
      available: dto.is_available
    };
  },

  fromDtoList(dtos: ProductDto[]): Product[] {
    return dtos.map(dto => productMapper.fromDto(dto));
  },
};
