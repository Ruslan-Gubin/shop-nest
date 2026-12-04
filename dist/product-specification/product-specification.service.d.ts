import { Repository } from 'typeorm';
import { CreateProductSpecificationDto } from './dto/create-product-specification.dto';
import { UpdateProductSpecificationDto } from './dto/update-product-specification.dto';
import { ProductSpecification } from './entities/product-specification.entity';
export declare class ProductSpecificationService {
    private productSpecificationRepository;
    constructor(productSpecificationRepository: Repository<ProductSpecification>);
    create(createProductSpecificationDto: CreateProductSpecificationDto): Promise<CreateProductSpecificationDto & ProductSpecification>;
    createMany(items: CreateProductSpecificationDto[]): Promise<ProductSpecification[]>;
    findAll(productId?: number, specificationId?: number): Promise<ProductSpecification[]>;
    findOne(id: number): Promise<ProductSpecification | null>;
    findByProductId(productId: number): Promise<ProductSpecification[]>;
    update(id: number, updateProductSpecificationDto: UpdateProductSpecificationDto): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<void>;
    deleteByProductId(productId: number): Promise<void>;
    deleteByProductIdAndSpecificationIds(productId: number, specificationIds: number[]): Promise<void>;
}
