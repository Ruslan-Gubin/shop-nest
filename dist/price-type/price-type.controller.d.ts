import { PriceTypeService } from './price-type.service';
import { ResponseData } from 'src/helpers/response';
import { PriceType } from './entities/price-type.entity';
import { CreatePriceTypeDto } from './dto/create-price-type.dto';
import type { CurrentStrategyUser } from 'src/auth/types/current-user';
export declare class PriceTypeController {
    private readonly priceTypeService;
    constructor(priceTypeService: PriceTypeService);
    create(createPriceTypeDto: CreatePriceTypeDto, user: CurrentStrategyUser): Promise<ResponseData<PriceType | null>>;
    findAll(page: string, limit: string, name: string): Promise<ResponseData<{
        priceTypes: PriceType[];
        totalCount: number;
        paginationPage: string;
    } | null>>;
    findAllMy(user: CurrentStrategyUser, page: string, limit: string, name: string): Promise<ResponseData<{
        priceTypes: PriceType[];
        totalCount: number;
        paginationPage: string;
    } | null>>;
    findOne(id: string): Promise<ResponseData<PriceType | null>>;
    update(id: string, updatePriceTypeDto: CreatePriceTypeDto): Promise<ResponseData<null>>;
    remove(id: string): Promise<ResponseData<null>>;
}
