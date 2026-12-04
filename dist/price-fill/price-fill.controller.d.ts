import { PriceFillService } from './price-fill.service';
import { ResponseData } from 'src/helpers/response';
import { PriceFill } from './entities/price-fill.entity';
import { CreatePriceFillDto } from './dto/create-price-fill.dto';
import { UpdatePriceFillDto } from './dto/update-price-fill.dto';
export declare class PriceFillController {
    private readonly priceFillService;
    constructor(priceFillService: PriceFillService);
    create(createPriceFillDto: CreatePriceFillDto): Promise<ResponseData<PriceFill | null>>;
    findAll(): Promise<ResponseData<PriceFill[] | null>>;
    findOne(id: string): Promise<ResponseData<PriceFill | null>>;
    update(id: string, updatePriceFillDto: UpdatePriceFillDto): Promise<ResponseData<null>>;
    remove(id: string): Promise<ResponseData<null>>;
}
