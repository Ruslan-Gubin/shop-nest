import { TransfersService } from './transfers.service';
import { CreateTransferDto } from './dto/create-transfer.dto';
import { UpdateTransferDto } from './dto/update-transfer.dto';
import { ResponseData } from 'src/helpers/response';
import { Transfer } from './entities/transfer.entity';
export declare class TransfersController {
    private readonly transfersService;
    constructor(transfersService: TransfersService);
    create(createTransferDto: CreateTransferDto): Promise<ResponseData<Transfer | null>>;
    findAll(page: string, limit: string, status?: 'processing' | 'completed' | 'rejected'): Promise<ResponseData<{
        transfers: Transfer[];
        totalCount: number;
        paginationPage: string;
    } | null>>;
    findByOrderId(id: string): Promise<ResponseData<Transfer[] | null>>;
    findDeliveryByOrderId(id: string): Promise<ResponseData<Transfer[] | null>>;
    findAllInTransit(page?: string, limit?: string): Promise<ResponseData<{
        transfers: Transfer[];
        totalCount: number;
        paginationPage: number;
    } | null>>;
    findOne(id: string): Promise<ResponseData<Transfer | null>>;
    update(id: string, updateTransferDto: UpdateTransferDto): Promise<ResponseData<null>>;
    remove(id: string): Promise<ResponseData<null>>;
}
