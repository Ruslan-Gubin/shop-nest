import { Repository } from 'typeorm';
import type { UpdateSectorDto } from './dto/update-sectors.dto';
import { Sector } from './entities/sector.entity';
export declare class SectorService {
    private readonly sectorRepository;
    constructor(sectorRepository: Repository<Sector>);
    findByWarehouseId(warehouse_id: number): Promise<Sector[]>;
    getAllDelivery(): Promise<Sector[]>;
    private findDeliverySectors;
    updateSectors(warehouse_id: number, sectors: UpdateSectorDto[]): Promise<void>;
    getMainDeliveryWarehouseFromOrder(lng: number, lat: number): Promise<Sector | null>;
    private isPointInSector;
}
