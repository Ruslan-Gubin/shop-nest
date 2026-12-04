import { Order } from 'src/orders/entities/order.entity';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'cancelled' | 'refunded';
export declare class Payment {
    id: number;
    order: Order;
    amount: number;
    status: PaymentStatus;
    provider: string;
    qr_id: string;
    qr_data: string;
    qr_psb_id: string;
    sbp_tran_id: string;
    error_message: string;
    paid_at: Date | null;
    created_at: Date;
    updated_at: Date | null;
}
