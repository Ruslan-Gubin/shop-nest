import { type Repository } from 'typeorm';
import { CreatePromotionDto } from './dto/create-promotion.dto';
import { UpdatePromotionDto } from './dto/update-promotion.dto';
import { Promotion } from './entities/promotion.entity';
export declare class PromotionsService {
    private promotionRepository;
    constructor(promotionRepository: Repository<Promotion>);
    getPromotionForOrder(): Promise<{
        discount_name: string;
        discount_percent: number;
    }>;
    create(createPromotionDto: CreatePromotionDto): Promise<CreatePromotionDto & Promotion>;
    findAll(page: string, limit: string, name: string, created_user_id?: number): Promise<Promotion[]>;
    getTotalCount(name?: string, created_user_id?: number): Promise<number>;
    findOne(id: number): Promise<Promotion | null>;
    findActive(): Promise<Promotion[]>;
    update(id: number, updatePromotionDto: UpdatePromotionDto): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<void>;
}
