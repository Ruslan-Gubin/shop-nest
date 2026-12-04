export declare class CreateReceiptItemDto {
    productId?: number | null;
    name?: string;
    code?: string;
    purchasePrice?: number;
    priceValues: Record<string, number>;
    stocks: Record<string, number>;
}
