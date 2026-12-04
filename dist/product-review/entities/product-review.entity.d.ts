import { Product } from '../../product/entities/product.entity';
export declare class ProductReview {
    id: number;
    product: Product;
    create_user_id: number;
    dignities: string;
    disadvantages: string;
    comment: string;
    answer: string;
    rating: number;
    created_at: Date;
    updated_at: Date | null;
}
