import { ReservationItemDto } from 'src/order-product/dto/create-order-product.dto';
import { CreateTransferDto } from 'src/transfers/dto/create-transfer.dto';
export declare class ShipReservationItemDto {
    id: number;
    reservations: ReservationItemDto[];
}
export declare class ShipOrderDto {
    transfers: CreateTransferDto[];
    reservations: ShipReservationItemDto[];
}
