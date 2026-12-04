import { ProductStockService } from './product-stock.service';
import { CreateProductStockDto } from './dto/create-product-stock.dto';
import { UpdateProductStockDto } from './dto/update-product-stock.dto';
import { CheckingBalancesItemDto } from './dto/checking-balances.dto';
import { ResponseData } from 'src/helpers/response';
import { ProductStock } from './entities/product-stock.entity';
export declare class ProductStockController {
    private readonly productStockService;
    constructor(productStockService: ProductStockService);
    create(createProductStockDto: CreateProductStockDto): Promise<ResponseData<ProductStock | null>>;
    checkingBalances(items: CheckingBalancesItemDto[]): Promise<ResponseData<{
        product_id: number;
        available: number;
    }[] | null>>;
    getProductAvailable(product_id: string): Promise<ResponseData<{
        available: number;
        accounting: boolean;
    } | null>>;
    getManyProductsAvailable(products: number[]): Promise<ResponseData<Record<string, {
        available: number;
        accounting: boolean;
    }> | null>>;
    findAll(page: string, limit: string, product_id: string, warehouse_id: string): Promise<ResponseData<{
        stocks: ProductStock[];
        totalCount: number;
        paginationPage: string;
    } | null>>;
    findByProductId(productId: string): Promise<ResponseData<ProductStock[] | null>>;
    findByWarehouseId(warehouseId: string): Promise<ResponseData<ProductStock[] | null>>;
    getStocksByOrderId(orderId: string): Promise<ResponseData<ProductStock[] | null>>;
    findOne(id: string): Promise<ResponseData<ProductStock | null>>;
    update(id: string, updateProductStockDto: UpdateProductStockDto): Promise<ResponseData<null>>;
    updateQuantity(id: string, quantity: number): Promise<ResponseData<null>>;
    remove(id: string): Promise<ResponseData<null>>;
}
