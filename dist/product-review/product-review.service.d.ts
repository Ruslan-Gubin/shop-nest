import { type Repository } from 'typeorm';
import type { CreateProductReviewDto } from './dto/create-product-review.dto';
import type { UpdateProductReviewDto } from './dto/update-product-review.dto';
import { ProductReview } from './entities/product-review.entity';
import type { Product } from 'src/product/entities/product.entity';
export declare class ProductReviewService {
    private productReviewRepository;
    constructor(productReviewRepository: Repository<ProductReview>);
    create(createProductReviewDto: CreateProductReviewDto): Promise<{
        product: {
            id: number;
        };
        create_user_id: number;
        rating: number;
        dignities: string;
        disadvantages: string;
        comment: string;
    } & ProductReview>;
    findByProductId(id: number, page: number, limit: number): Promise<[ProductReview[], number]>;
    findByUserId(create_user_id: number, page: number, limit: number): Promise<[ProductReview[], number]>;
    findAll(page: number, limit: number): Promise<[ProductReview[], number]>;
    findOne(id: number): Promise<ProductReview | null>;
    update(id: number, updateProductReviewDto: UpdateProductReviewDto): Promise<import("typeorm").UpdateResult>;
    answerReview(id: number, answer: string): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
    findMyReview(product_id: number, user_id: number): Promise<ProductReview | null>;
    attachReviewStats(products: Product[]): Promise<void>;
    findAllUnanswered(page: number, limit: number): Promise<[ProductReview[], number]>;
}
