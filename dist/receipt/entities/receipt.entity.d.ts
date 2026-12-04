export type ReceiptProduct = {
    product_id: number;
    stocks: Record<string, number>;
    prices: Record<string, number>;
};
export declare class Receipt {
    id: number;
    user_id: number;
    products: ReceiptProduct[];
    created_at: Date;
    updated_at: Date | null;
}
