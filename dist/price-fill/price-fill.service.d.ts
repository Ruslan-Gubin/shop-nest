import { type Repository } from 'typeorm';
import { CreatePriceFillDto } from './dto/create-price-fill.dto';
import { UpdatePriceFillDto } from './dto/update-price-fill.dto';
import { PriceFill } from './entities/price-fill.entity';
export declare class PriceFillService {
    private priceFillRepository;
    constructor(priceFillRepository: Repository<PriceFill>);
    create(createPriceFillDto: CreatePriceFillDto): Promise<CreatePriceFillDto & PriceFill>;
    findAll(): Promise<PriceFill[]>;
    findOne(id: number): Promise<PriceFill | null>;
    update(id: number, updatePriceFillDto: UpdatePriceFillDto): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<void>;
}
