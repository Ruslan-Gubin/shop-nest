import { Address } from 'src/address/entities/address.entity';
import { Warehouse } from 'src/warehouse/entities/warehouse.entity';
export type OrderStatus = 'new' | 'cancelled_new' | 'processing' | 'cancelled_assembly' | 'ready' | 'cancelled_ready' | 'in_delivery' | 'cancelled_delivery' | 'completed' | 'cancelled_customer';
export declare class Order {
    id: number;
    address: Address | null;
    create_user_id: number;
    order_number: string;
    comment: string;
    status: OrderStatus;
    rejected_reason: string;
    phone: string;
    phoneCode: string;
    recipient_name: string;
    payment_method: string;
    method_receipt: string;
    delivery_price: number;
    warehouse: Warehouse | null;
    date_from: Date | null;
    date_to: Date | null;
    discount_quantity: number;
    discount_name: string;
    discount_percent: number;
    discount_total: number;
    subtotal: number;
    total: number;
    created_at: Date;
    updated_at: Date | null;
}
