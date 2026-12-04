export declare class CreateTransferDto {
    type: 'transfer' | 'delivery';
    order_id: number;
    from_warehouse_id: number;
    to_warehouse_id?: number;
    address_id: number;
}
