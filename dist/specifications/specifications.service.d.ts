import { type Repository } from 'typeorm';
import { CreateSpecificationDto } from './dto/create-specification.dto';
import { UpdateSpecificationDto } from './dto/update-specification.dto';
import { Specification } from './entities/specification.entity';
export declare class SpecificationsService {
    private specificationRepository;
    constructor(specificationRepository: Repository<Specification>);
    create(createSpecificationDto: CreateSpecificationDto): Promise<CreateSpecificationDto & Specification>;
    findAll(page: string, limit: string, name: string, created_user_id?: number): Promise<Specification[]>;
    getTotalCount(name?: string, created_user_id?: number): Promise<number>;
    findByName(name: string): Promise<Specification | null>;
    findOne(id: number): Promise<Specification | null>;
    update(id: number, updateSpecificationDto: UpdateSpecificationDto): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<void>;
}
