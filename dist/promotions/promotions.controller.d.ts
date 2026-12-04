import { PromotionsService } from './promotions.service';
import { ResponseData } from 'src/helpers/response';
import { Promotion } from './entities/promotion.entity';
import { CreatePromotionDto } from './dto/create-promotion.dto';
import type { CurrentStrategyUser } from 'src/auth/types/current-user';
export declare class PromotionsController {
    private readonly promotionsService;
    constructor(promotionsService: PromotionsService);
    create(createPromotionDto: CreatePromotionDto, user: CurrentStrategyUser): Promise<ResponseData<Promotion | null>>;
    findAll(page: string, limit: string, name: string): Promise<ResponseData<{
        promotions: Promotion[];
        totalCount: number;
        paginationPage: string;
    } | null>>;
    findActive(): Promise<ResponseData<Promotion[] | null>>;
    findOne(id: string): Promise<ResponseData<Promotion | null>>;
    update(id: string, updatePromotionDto: CreatePromotionDto): Promise<ResponseData<null>>;
    remove(id: string): Promise<ResponseData<null>>;
}
