import { WarehouseService } from './warehouse.service';
import { CreateWarehouseDto } from './dto/create-warehouse.dto';
import { UpdateWarehouseDto } from './dto/update-warehouse.dto';
import { ResponseData } from 'src/helpers/response';
import { Warehouse } from './entities/warehouse.entity';
import { CurrentStrategyUser } from 'src/auth/types/current-user';
export declare class WarehouseController {
    private readonly warehouseService;
    constructor(warehouseService: WarehouseService);
    create(createWarehouseDto: CreateWarehouseDto, user: CurrentStrategyUser): Promise<ResponseData<Warehouse | null>>;
    findAll(page: string, limit: string, name: string, user: CurrentStrategyUser): Promise<ResponseData<{
        warehouses: Warehouse[];
        totalCount: number;
        paginationPage: string;
    } | null>>;
    findDefault(): Promise<ResponseData<Warehouse | null>>;
    findPublic(): Promise<ResponseData<Warehouse[] | null>>;
    findOne(id: string): Promise<ResponseData<Warehouse | null>>;
    update(id: string, updateWarehouseDto: UpdateWarehouseDto): Promise<ResponseData<null>>;
    remove(id: string): Promise<ResponseData<null>>;
}
