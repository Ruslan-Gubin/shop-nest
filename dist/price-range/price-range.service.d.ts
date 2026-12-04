import { type Repository } from 'typeorm';
import { CreatePriceRangeDto } from './dto/create-price-range.dto';
import { UpdatePriceRangeDto } from './dto/update-price-range.dto';
import { PriceRange } from './entities/price-range.entity';
export declare class PriceRangeService {
    private priceRangeRepository;
    constructor(priceRangeRepository: Repository<PriceRange>);
    create(createDto: CreatePriceRangeDto): Promise<CreatePriceRangeDto & PriceRange>;
    findAll(range?: number): Promise<PriceRange[]>;
    findOne(id: number): Promise<PriceRange | null>;
    update(id: number, updateDto: UpdatePriceRangeDto): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<void>;
}
