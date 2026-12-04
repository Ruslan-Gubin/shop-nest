import { type Repository } from 'typeorm';
import { CreatePriceTypeDto } from './dto/create-price-type.dto';
import { UpdatePriceTypeDto } from './dto/update-price-type.dto';
import { PriceType } from './entities/price-type.entity';
export declare class PriceTypeService {
    private priceTypeRepository;
    constructor(priceTypeRepository: Repository<PriceType>);
    create(createPriceTypeDto: CreatePriceTypeDto): Promise<CreatePriceTypeDto & PriceType>;
    findAll(page: string, limit: string, name: string, created_user_id?: number): Promise<PriceType[]>;
    getAll(): Promise<PriceType[]>;
    getTotalCount(name?: string, created_user_id?: number): Promise<number>;
    findOne(id: number): Promise<PriceType | null>;
    update(id: number, updatePriceTypeDto: UpdatePriceTypeDto): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<void>;
}
