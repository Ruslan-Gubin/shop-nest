import { ProductSourceRecordService } from "./product-source-record.service";
import { CheckImportItemDto } from "./dto/check-import-items.dto";
import { CreateProductFromRecordDto } from "./dto/create-product-from-record.dto";
import { SaveGeneratedRecordDto } from "./dto/save-record.dto";
export declare class ProductSourceRecordController {
    private readonly productSourceRecordService;
    constructor(productSourceRecordService: ProductSourceRecordService);
    getRecordInfo(value: string): Promise<import("src/helpers/response").ResponseData<import("./entities/product-source-record.entity").ProductSourceRecord | null>>;
    saveRecord(payload: SaveGeneratedRecordDto): Promise<import("src/helpers/response").ResponseData<import("./entities/product-source-record.entity").ProductSourceRecord | null>>;
    checkImportItems(items: CheckImportItemDto[]): Promise<import("src/helpers/response").ResponseData<Record<number, {
        status: "empty" | "record" | "completed";
        product_id: number | null;
    }> | null>>;
    createProductFromRecord(payload: CreateProductFromRecordDto): Promise<import("src/helpers/response").ResponseData<(import("../product/dto/create-product.dto").CreateProductDto & import("../product/entities/product.entity").Product) | null>>;
}
