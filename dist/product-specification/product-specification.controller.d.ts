import { ProductSpecificationService } from './product-specification.service';
import { ResponseData } from 'src/helpers/response';
import { ProductSpecification } from './entities/product-specification.entity';
import { CreateProductSpecificationDto } from './dto/create-product-specification.dto';
import { UpdateProductSpecificationDto } from './dto/update-product-specification.dto';
export declare class ProductSpecificationController {
    private readonly productSpecificationService;
    constructor(productSpecificationService: ProductSpecificationService);
    create(createProductSpecificationDto: CreateProductSpecificationDto): Promise<ResponseData<ProductSpecification | null>>;
    createMany(items: CreateProductSpecificationDto[]): Promise<ResponseData<ProductSpecification[] | null>>;
    findAll(productId: string, specificationId: string): Promise<ResponseData<ProductSpecification[] | null>>;
    findByProductId(productId: string): Promise<ResponseData<ProductSpecification[] | null>>;
    findOne(id: string): Promise<ResponseData<ProductSpecification | null>>;
    update(id: string, updateProductSpecificationDto: UpdateProductSpecificationDto): Promise<ResponseData<null>>;
    remove(id: string): Promise<ResponseData<null>>;
    removeByProductId(productId: string): Promise<ResponseData<null>>;
}
