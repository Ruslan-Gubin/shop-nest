import { Product } from '../../product/entities/product.entity';
export declare class ProductQuestion {
    id: number;
    product: Product;
    create_user_id: number | null;
    question: string;
    answer: string;
    created_at: Date;
    updated_at: Date | null;
}
