import { Product } from 'src/product/entities/product.entity';
import { PriceType } from 'src/price-type/entities/price-type.entity';
export declare class ProductPrice {
    id: number;
    product: Product;
    product_id: number;
    price_type: PriceType;
    price_type_id: number;
    price: number;
    created_at: Date;
    updated_at: Date | null;
}
