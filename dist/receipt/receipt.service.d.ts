import { Repository } from 'typeorm';
import { Receipt, type ReceiptProduct } from './entities/receipt.entity';
import { ProductService } from 'src/product/product.service';
import { ProductStockService } from 'src/product-stock/product-stock.service';
import { ProductPriceService } from 'src/product-price/product-price.service';
import type { CreateReceiptItemDto } from './dto/create-receipt.dto';
export declare class ReceiptService {
    private receiptRepository;
    private productService;
    private productStockService;
    private productPriceService;
    constructor(receiptRepository: Repository<Receipt>, productService: ProductService, productStockService: ProductStockService, productPriceService: ProductPriceService);
    create(payload: CreateReceiptItemDto[], userId: number): Promise<{
        user_id: number;
        products: ReceiptProduct[];
    } & Receipt>;
    findAll(page: string, limit: string, name?: string): Promise<{
        receipts: Receipt[];
        totalCount: number;
        paginationPage: string;
    }>;
    findOne(id: number): Promise<{
        receipt: Receipt;
        productInfo: Record<number, string>;
    }>;
}
