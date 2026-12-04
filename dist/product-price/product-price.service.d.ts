import { type Repository } from 'typeorm';
import { CreateProductPriceDto } from './dto/create-product-price.dto';
import { UpdateProductPriceDto } from './dto/update-product-price.dto';
import { ProductPrice } from './entities/product-price.entity';
export declare class ProductPriceService {
    private productPriceRepository;
    constructor(productPriceRepository: Repository<ProductPrice>);
    create(createProductPriceDto: CreateProductPriceDto): Promise<CreateProductPriceDto & ProductPrice>;
    findAll(product_id: string): Promise<ProductPrice[]>;
    getProductPricesForUser(user_role: string, product_id: string): Promise<{
        price: number;
        minQuantity: number;
    }[]>;
    getProductUserPrices(prices: ProductPrice[], user_role: string): {
        price: number;
        minQuantity: number;
    }[];
    findOne(id: number): Promise<ProductPrice | null>;
    findByProductAndPriceType(productId: number, priceTypeId: number): Promise<ProductPrice | null>;
    update(id: number, updateProductPriceDto: UpdateProductPriceDto): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<void>;
    getCurrentPrice(product_id: number, quantity: number, user_role: string): Promise<number>;
}
