import { Order } from "src/orders/entities/order.entity";
export declare class OrderProduct {
    id: number;
    product_id: number;
    order: Order;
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
    quantity: number;
    price: number;
    reservations: {
        stock_id: number;
        warehouse_id: number;
        quantity: number;
    }[];
    transfers: {
        stock_id: number;
        warehouse_id: number;
        quantity: number;
    }[];
    shortage_stocks: {
        stock_id: number;
        warehouse_id: number;
        quantity: number;
    }[];
    created_at: Date;
    updated_at: Date | null;
}
