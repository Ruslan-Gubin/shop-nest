import { Repository } from 'typeorm';
import type { CreateWarehouseDto } from './dto/create-warehouse.dto';
import type { UpdateWarehouseDto } from './dto/update-warehouse.dto';
import { Warehouse } from './entities/warehouse.entity';
import { AddressService } from 'src/address/address.service';
export declare class WarehouseService {
    private readonly warehouseRepository;
    private readonly addressRepository;
    constructor(warehouseRepository: Repository<Warehouse>, addressRepository: AddressService);
    findPublic(): Promise<Warehouse[]>;
    create(payload: CreateWarehouseDto): Promise<{
        name: string;
        is_active: boolean;
        is_public: boolean;
        create_user_id: number;
        default_warehouse: boolean;
        description: string;
        address: {
            entrance: string;
            flat: string;
            floor: string;
            intercom: string;
            name: string;
            place: string;
            lng: number;
            lat: number;
            type: "pickup";
        };
    } & Warehouse>;
    findAll(create_user_id: number, page: string, limit: string, name: string): Promise<Warehouse[]>;
    getTotalCount(create_user_id: number, name?: string): Promise<number>;
    findOne(id: number): Promise<Warehouse | null>;
    findDefault(): Promise<Warehouse | null>;
    findBaseWarehouseForOrder(lng?: number, lat?: number): Promise<Warehouse | null>;
    update(id: number, payload: UpdateWarehouseDto): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<null>;
    findNotDefaultWarehouse(create_user_id: number): Promise<Warehouse | null>;
    updateWarehouseDefault(id: number, create_user_id: number): Promise<void>;
    private clearDefaultWarehouse;
}
