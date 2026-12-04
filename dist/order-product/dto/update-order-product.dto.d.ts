import { ReservationItemDto } from './create-order-product.dto';
export declare class ShortageItemDto {
    stock_id: number;
    warehouse_id: number;
    quantity: number;
}
export declare class UpdateOrderProductDto {
    quantity?: number;
    price?: number;
    reservations?: ReservationItemDto[];
    transfers?: ReservationItemDto[];
    shortage_stocks?: ShortageItemDto[];
}
