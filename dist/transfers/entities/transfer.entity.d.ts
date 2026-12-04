import { Address } from 'src/address/entities/address.entity';
import { Warehouse } from 'src/warehouse/entities/warehouse.entity';
export declare class Transfer {
    id: number;
    type: 'transfer' | 'delivery';
    status: 'processing' | 'completed' | 'rejected';
    order_id: number | null;
    from_warehouse: Warehouse | null;
    to_warehouse: Warehouse | null;
    to_address: Address | null;
    created_at: Date;
    updated_at: Date | null;
}
