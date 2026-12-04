import { Warehouse } from 'src/warehouse/entities/warehouse.entity';
export declare class Sector {
    id: number;
    warehouse: Warehouse;
    color: string;
    price: number;
    min_sum: number;
    coordinates: number[][];
    created_at: Date;
    updated_at: Date | null;
}
