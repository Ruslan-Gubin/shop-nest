import { Repository } from 'typeorm';
import type { CreateProductStockDto } from './dto/create-product-stock.dto';
import type { UpdateProductStockDto } from './dto/update-product-stock.dto';
import { ProductStock } from './entities/product-stock.entity';
import { CheckingBalancesItemDto } from './dto/checking-balances.dto';
export declare class ProductStockService {
    private productStockRepository;
    constructor(productStockRepository: Repository<ProductStock>);
    reservedProductsForOrder(product_id: number, quantity: number, lng: number | undefined, lat: number | undefined): Promise<{
        stock_id: number;
        warehouse_id: number;
        quantity: number;
    }[]>;
    create(payload: CreateProductStockDto): Promise<{
        quantity: number | undefined;
        in_stock: boolean | undefined;
        reserved: number;
        warehouse: {
            id: number;
        };
        product: {
            id: number;
        };
    } & ProductStock>;
    findAll(page: string, limit: string, product_id?: number, warehouse_id?: number): Promise<ProductStock[]>;
    getTotalCount(product_id?: number, warehouse_id?: number): Promise<number>;
    findOne(id: number): Promise<ProductStock | null>;
    findByProductId(product_id: number): Promise<ProductStock[]>;
    findByFromReservedOrder(product_id: number): Promise<ProductStock[]>;
    findByProductAndWarehouse(product_id: number, warehouse_id: number): Promise<ProductStock | null>;
    checkStockAvailability(items: CheckingBalancesItemDto[]): Promise<{
        product_id: number;
        available: number;
    }[]>;
    getProductAvailable(product_id: number): Promise<{
        available: number;
        accounting: boolean;
    }>;
    getStockParams(stocks: ProductStock[]): {
        available: number;
        accounting: boolean;
    };
    getManyProductAvailable(products: number[]): Promise<Record<string, {
        available: number;
        accounting: boolean;
    }>>;
    getStocksByOrderId(orderId: number): Promise<ProductStock[]>;
    findByWarehouseId(warehouse_id: number): Promise<ProductStock[]>;
    decrementQuantityAndReserved(id: number, amount: number): Promise<import("typeorm").UpdateResult>;
    incrementQuantityAndReserved(id: number, amount: number): Promise<import("typeorm").UpdateResult>;
    update(id: number, updateProductStockDto: UpdateProductStockDto): Promise<import("typeorm").UpdateResult>;
    updateQuantity(id: number, quantity: number): Promise<import("typeorm").UpdateResult>;
    incrementReserved(id: number, amount: number): Promise<import("typeorm").UpdateResult>;
    changeReserved(id: number, reserved: number): Promise<void>;
    decrementReserved(id: number, amount: number): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
}
