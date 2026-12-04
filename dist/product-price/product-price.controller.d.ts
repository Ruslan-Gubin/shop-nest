import { ProductPriceService } from './product-price.service';
import { ResponseData } from 'src/helpers/response';
import { ProductPrice } from './entities/product-price.entity';
import { CreateProductPriceDto } from './dto/create-product-price.dto';
import { UpdateProductPriceDto } from './dto/update-product-price.dto';
import { CurrentStrategyUser } from 'src/auth/types/current-user';
export declare class ProductPriceController {
    private readonly productPriceService;
    constructor(productPriceService: ProductPriceService);
    create(createProductPriceDto: CreateProductPriceDto): Promise<ResponseData<ProductPrice | null>>;
    findAll(product_id: string): Promise<ResponseData<ProductPrice[] | null>>;
    getProductPricesForUser(product_id: string, user?: CurrentStrategyUser): Promise<ResponseData<{
        price: number;
        minQuantity: number;
    }[] | null>>;
    findOne(id: string): Promise<ResponseData<ProductPrice | null>>;
    update(id: string, updateProductPriceDto: UpdateProductPriceDto): Promise<ResponseData<null>>;
    remove(id: string): Promise<ResponseData<null>>;
}
