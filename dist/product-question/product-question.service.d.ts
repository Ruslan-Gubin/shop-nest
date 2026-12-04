import { Repository } from 'typeorm';
import { CreateProductQuestionDto } from './dto/create-product-question.dto';
import { UpdateProductQuestionDto } from './dto/update-product-question.dto';
import { ProductQuestion } from './entities/product-question.entity';
export declare class ProductQuestionService {
    private productQuestionRepository;
    constructor(productQuestionRepository: Repository<ProductQuestion>);
    create(createDto: CreateProductQuestionDto): Promise<{
        product: {
            id: number;
        };
        question: string;
        create_user_id: number | null;
    } & ProductQuestion>;
    findByProductId(id: number, page: number, limit: number, create_user_id?: number): Promise<[ProductQuestion[], number]>;
    findByUserId(userId: number, page: number, limit: number): Promise<[ProductQuestion[], number]>;
    findByProductAndUserId(product_id: number, create_user_id: number, page: number, limit: number): Promise<[ProductQuestion[], number]>;
    findAll(page: number, limit: number): Promise<[ProductQuestion[], number]>;
    findAllUnanswered(page: number, limit: number): Promise<[ProductQuestion[], number]>;
    findOne(id: number): Promise<ProductQuestion | null>;
    update(id: number, updateDto: UpdateProductQuestionDto): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
}
