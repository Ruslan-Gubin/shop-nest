export declare class ReservationItemDto {
    stock_id: number;
    warehouse_id: number;
    quantity: number;
}
export declare class OrderProductDto {
    product_id: number;
    quantity: number;
}
export declare class CreateOrderProductDto {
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
    reservations?: ReservationItemDto[] | null;
}
