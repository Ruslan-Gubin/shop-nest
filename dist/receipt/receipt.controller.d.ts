import { ReceiptService } from './receipt.service';
import { CreateReceiptItemDto } from './dto/create-receipt.dto';
import { ResponseData } from 'src/helpers/response';
import { Receipt } from './entities/receipt.entity';
import type { CurrentStrategyUser } from 'src/auth/types/current-user';
export declare class ReceiptController {
    private readonly receiptService;
    constructor(receiptService: ReceiptService);
    create(payload: CreateReceiptItemDto[], user: CurrentStrategyUser): Promise<ResponseData<Receipt | null>>;
    findAll(page: string, limit: string, name?: string): Promise<ResponseData<{
        receipts: Receipt[];
        totalCount: number;
        paginationPage: string;
    } | null>>;
    findOne(id: string): Promise<ResponseData<{
        receipt: Receipt;
        productInfo: Record<number, string>;
    } | null>>;
}
