export declare class SetShortageItemDto {
    id: number;
    quantity: number;
    warehouse_id: number;
    stock_id: number;
}
export declare class SetShortageDto {
    items: SetShortageItemDto[];
}
