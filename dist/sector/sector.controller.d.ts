import { UpdateSectorDto } from './dto/update-sectors.dto';
import { Sector } from './entities/sector.entity';
import { SectorService } from './sector.service';
import { ResponseData } from 'src/helpers/response';
export declare class SectorController {
    private readonly sectorService;
    constructor(sectorService: SectorService);
    findByWarehouseId(warehouse_id: number): Promise<ResponseData<Sector[] | null>>;
    getAllDelivery(): Promise<ResponseData<Sector[] | null>>;
    updateSectors(warehouse_id: number, updateSectorsDto: UpdateSectorDto[]): Promise<ResponseData<Sector[] | null>>;
}
