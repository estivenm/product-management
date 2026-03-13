import { z } from 'zod';
import { ProductsResponseDto } from './product.dto';

export const ProductDtoSchema = z.object({
  id: z.string().min(1, 'id no puede ser vacío'),
  name: z.string().min(1, 'name no puede ser vacío'),
  price: z.number().positive('price debe ser mayor a 0'),
  category: z.string().min(1, 'category no puede ser vacío'),
  is_available: z.boolean(),
});

export const ProductsResponseDtoSchema = z.object({
  data: z.array(ProductDtoSchema),
  total: z.number().nonnegative('total no puede ser negativo'),
});

export type ProductDtoFromSchema = z.infer<typeof ProductDtoSchema>;
export type ProductsResponseDtoFromSchema = z.infer<typeof ProductsResponseDtoSchema>;

export function validateProductsResponse(response: unknown): ProductsResponseDto {
  const result = ProductsResponseDtoSchema.safeParse(response);

  if (!result.success) {
    const issues = result.error.issues
      .map(issue => `  · [${issue.path.join('.')}] ${issue.message}`)
      .join('\n');

    throw new Error(`[ProductValidator] Respuesta inválida del API:\n${issues}`);
  }

  return result.data;
}
