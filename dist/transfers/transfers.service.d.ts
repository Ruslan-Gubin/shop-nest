import { type Repository } from 'typeorm';
import type { CreateTransferDto } from './dto/create-transfer.dto';
import type { UpdateTransferDto } from './dto/update-transfer.dto';
import { Transfer } from './entities/transfer.entity';
export declare class TransfersService {
    private readonly transfersRepository;
    constructor(transfersRepository: Repository<Transfer>);
    create(payload: CreateTransferDto): Promise<{
        type: "delivery" | "transfer";
        order_id: number;
        from_warehouse: {
            id: number;
        };
        to_warehouse: {
            id: number;
        } | undefined;
        to_address: {
            id: number;
        } | undefined;
    } & Transfer>;
    findAll(page: string, limit: string, status?: 'processing' | 'completed' | 'rejected'): Promise<[Transfer[], number]>;
    findAllInTransit(page: number, limit: number): Promise<[Transfer[], number]>;
    findOne(id: number): Promise<Transfer | null>;
    update(id: number, updateTransferDto: UpdateTransferDto): Promise<import("typeorm").UpdateResult>;
    findByOrderId(order_id: number): Promise<Transfer[]>;
    findDeliveryByOrderId(order_id: number): Promise<Transfer[]>;
    updateStatusByOrderAndType(order_id: number, type: 'transfer' | 'delivery', status: 'processing' | 'completed' | 'rejected'): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<void>;
}
