import { Address } from 'src/address/entities/address.entity';
export declare class Warehouse {
    id: number;
    name: string;
    address: Address | null;
    create_user_id: number;
    description: string;
    is_active: boolean;
    default_warehouse: boolean;
    is_public: boolean;
    created_at: Date;
    updated_at: Date | null;
}
