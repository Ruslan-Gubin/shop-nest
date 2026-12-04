import { ProductReviewService } from './product-review.service';
import { CreateProductReviewDto } from './dto/create-product-review.dto';
import { UpdateProductReviewDto } from './dto/update-product-review.dto';
import { AnswerProductReviewDto } from './dto/answer-product-review.dto';
import { ResponseData } from 'src/helpers/response';
import { ProductReview } from './entities/product-review.entity';
import { CurrentStrategyUser } from 'src/auth/types/current-user';
export declare class ProductReviewController {
    private readonly productReviewService;
    constructor(productReviewService: ProductReviewService);
    create(createDto: CreateProductReviewDto, user?: CurrentStrategyUser): Promise<ResponseData<ProductReview | null>>;
    findByProductId(product_id: string, limit?: string, page?: string): Promise<ResponseData<{
        reviews: ProductReview[];
        totalCount: number;
        paginationPage: number;
    } | null>>;
    getMyReview(product_id: string, user?: CurrentStrategyUser): Promise<ResponseData<ProductReview | null>>;
    getAll(limit?: string, page?: string): Promise<ResponseData<{
        reviews: ProductReview[];
        totalCount: number;
        paginationPage: number;
    } | null>>;
    findByUser(user_id: string, page?: string, limit?: string): Promise<ResponseData<{
        reviews: ProductReview[];
        totalCount: number;
        paginationPage: number;
    } | null>>;
    findOne(id: string): Promise<ResponseData<ProductReview | null>>;
    answer(id: string, answerDto: AnswerProductReviewDto): Promise<ResponseData<null>>;
    update(id: string, updateDto: UpdateProductReviewDto): Promise<ResponseData<null>>;
    remove(id: string): Promise<ResponseData<null>>;
    getUnanswered(limit?: string, page?: string): Promise<ResponseData<{
        reviews: ProductReview[];
        totalCount: number;
        paginationPage: number;
    } | null>>;
}
