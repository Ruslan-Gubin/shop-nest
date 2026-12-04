import { Product } from 'src/product/entities/product.entity';
import { Specification } from 'src/specifications/entities/specification.entity';
export declare class ProductSpecification {
    id: number;
    product: Product;
    product_id: number;
    specification: Specification;
    specification_id: number;
    value: string;
    created_at: Date;
    updated_at: Date | null;
}
