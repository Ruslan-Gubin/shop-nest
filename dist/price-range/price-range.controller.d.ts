import { PriceRangeService } from './price-range.service';
import { ResponseData } from 'src/helpers/response';
import { PriceRange } from './entities/price-range.entity';
import { CreatePriceRangeDto } from './dto/create-price-range.dto';
export declare class PriceRangeController {
    private readonly priceRangeService;
    constructor(priceRangeService: PriceRangeService);
    create(createDto: CreatePriceRangeDto): Promise<ResponseData<PriceRange | null>>;
    findAll(range: string): Promise<ResponseData<PriceRange[] | null>>;
    findOne(id: string): Promise<ResponseData<PriceRange | null>>;
    update(id: string, updateDto: CreatePriceRangeDto): Promise<ResponseData<null>>;
    remove(id: string): Promise<ResponseData<null>>;
}
