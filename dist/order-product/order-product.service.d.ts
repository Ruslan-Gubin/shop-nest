import { type Repository } from "typeorm";
import { CreateOrderProductDto } from "./dto/create-order-product.dto";
import { UpdateOrderProductDto } from "./dto/update-order-product.dto";
import type { SetShortageItemDto } from "./dto/set-shortage.dto";
import { OrderProduct } from "./entities/order-product.entity";
export declare class OrderProductService {
    private orderProductRepository;
    constructor(orderProductRepository: Repository<OrderProduct>);
    create(payload: CreateOrderProductDto): Promise<{
        reservations: import("./dto/create-order-product.dto").ReservationItemDto[];
        product_id: number;
        order_id: number;
        name: string;
        code: string;
        brand_name: string;
        category_id: number | null;
        description: string;
        country: string;
        product_type: string;
        equipment: string;
        weight: number | null;
        height: number | null;
        length: number | null;
        width: number | null;
        purchase_price: number;
        price: number;
        quantity: number;
    } & OrderProduct>;
    getAll(): Promise<OrderProduct[]>;
    findAll(order_id: number): Promise<OrderProduct[]>;
    findOne(id: number): Promise<OrderProduct | null>;
    update(id: number, updateOrderProductDto: UpdateOrderProductDto): Promise<import("typeorm").UpdateResult>;
    setShortageStocks(shortage_stocks: SetShortageItemDto[]): Promise<void>;
    remove(id: number): Promise<void>;
    hasShortage(order_id: number): Promise<boolean>;
}
