import { Product } from "@products/models/product.model";
import { ProductsResponseDto } from "../models/product.dto";

export const PRODUCTS_MOCK_DTO: ProductsResponseDto = {
  total: 15,
  data: [
    { id: '1', name: 'Laptop Pro 15', price: 1299, category: 'Computadoras', is_available: true },
    { id: '2', name: 'Laptop Air 13', price: 999, category: 'Computadoras', is_available: false },
    { id: '3', name: 'Monitor 4K 27"', price: 449, category: 'Monitores', is_available: true },
    { id: '4', name: 'Monitor Curved', price: 329, category: 'Monitores', is_available: true },
    { id: '5', name: 'iPhone 16', price: 899, category: 'Teléfonos', is_available: true },
    { id: '6', name: 'Samsung Galaxy S25', price: 849, category: 'Teléfonos', is_available: false },
    { id: '7', name: 'iPad Pro M4', price: 1099, category: 'Tablets', is_available: true },
    { id: '8', name: 'Teclado Mecánico', price: 129, category: 'Accesorios', is_available: true },
    { id: '9', name: 'Mouse Inalámbrico', price: 59, category: 'Accesorios', is_available: false },
    { id: '10', name: 'Auriculares BT', price: 199, category: 'Audio', is_available: true },
    { id: '11', name: 'Webcam 4K', price: 149, category: 'Accesorios', is_available: true },
    { id: '12', name: 'Disco SSD 1TB', price: 89, category: 'Almacenamiento', is_available: false },
    { id: '13', name: 'Hub USB-C 7 en 1', price: 49, category: 'Accesorios', is_available: true },
    { id: '14', name: 'Smartwatch Ultra', price: 399, category: 'Wearables', is_available: true },
    { id: '15', name: 'Cargador 140W', price: 69, category: 'Accesorios', is_available: false },
  ],
};

export const PRODUCTS_MOCK: Product[] = [
  { id: '1', name: 'Laptop Pro 15', price: 1299, category: 'Computadoras', available: true },
  { id: '2', name: 'Laptop Air 13', price: 999, category: 'Computadoras', available: false },
  { id: '3', name: 'Monitor 4K 27"', price: 449, category: 'Monitores', available: true },
  { id: '4', name: 'Monitor Curved', price: 329, category: 'Monitores', available: true },
  { id: '5', name: 'iPhone 16', price: 899, category: 'Teléfonos', available: true },
];
