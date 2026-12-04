import { ProductQuestionService } from './product-question.service';
import { CreateProductQuestionDto } from './dto/create-product-question.dto';
import { UpdateProductQuestionDto } from './dto/update-product-question.dto';
import { ResponseData } from 'src/helpers/response';
import { CurrentStrategyUser } from 'src/auth/types/current-user';
import { ProductQuestion } from './entities/product-question.entity';
export declare class ProductQuestionController {
    private readonly productQuestionService;
    constructor(productQuestionService: ProductQuestionService);
    create(createDto: CreateProductQuestionDto, user?: CurrentStrategyUser): Promise<ResponseData<any>>;
    getByProduct(product_id: string, limit?: string, page?: string, user?: CurrentStrategyUser): Promise<ResponseData<{
        questions: ProductQuestion[];
        totalCount: number;
        paginationPage: number;
    } | null>>;
    getAll(limit?: string, page?: string): Promise<ResponseData<{
        questions: ProductQuestion[];
        totalCount: number;
        paginationPage: number;
    } | null>>;
    getUnanswered(limit?: string, page?: string): Promise<ResponseData<{
        questions: ProductQuestion[];
        totalCount: number;
        paginationPage: number;
    } | null>>;
    findMyByProduct(product_id: string, user: CurrentStrategyUser, page?: string, limit?: string): Promise<ResponseData<{
        questions: ProductQuestion[];
        totalCount: number;
        paginationPage: number;
    } | null>>;
    findByUser(user_id: string, page?: string, limit?: string): Promise<ResponseData<{
        questions: ProductQuestion[];
        totalCount: number;
        paginationPage: number;
    } | null>>;
    getOne(id: string): Promise<ResponseData<any>>;
    update(id: string, updateDto: UpdateProductQuestionDto): Promise<ResponseData<null>>;
    remove(id: string): Promise<ResponseData<null>>;
}
