import { Repository } from "typeorm";
import { ProductSourceRecord } from "./entities/product-source-record.entity";
import { ProductService } from "src/product/product.service";
import { CreateProductDto } from "src/product/dto/create-product.dto";
import { ProductPriceService } from "src/product-price/product-price.service";
import { PriceTypeService } from "src/price-type/price-type.service";
import { ProductSpecificationService } from "src/product-specification/product-specification.service";
import { SpecificationsService } from "src/specifications/specifications.service";
import { CategoryService } from "src/category/category.service";
import { CheckImportItemDto } from "./dto/check-import-items.dto";
import { CreateProductFromRecordDto } from "./dto/create-product-from-record.dto";
import { RecordCategories, SaveGeneratedRecordDto } from "./dto/save-record.dto";
export declare class ProductSourceRecordService {
    private readonly productSourceRecordRepository;
    private readonly productService;
    private readonly productPriceService;
    private readonly priceTypeService;
    private readonly productSpecificationService;
    private readonly specificationsService;
    private readonly categoryService;
    constructor(productSourceRecordRepository: Repository<ProductSourceRecord>, productService: ProductService, productPriceService: ProductPriceService, priceTypeService: PriceTypeService, productSpecificationService: ProductSpecificationService, specificationsService: SpecificationsService, categoryService: CategoryService);
    createProductFromRecord(payload: CreateProductFromRecordDto): Promise<CreateProductDto & import("../product/entities/product.entity").Product>;
    resolveCategory(categories: RecordCategories): Promise<number | null>;
    checkImportItems(items: CheckImportItemDto[]): Promise<Record<number, {
        status: "empty" | "record" | "completed";
        product_id: number | null;
    }>>;
    saveGeneratedRecord(payload: SaveGeneratedRecordDto): Promise<ProductSourceRecord | null>;
    findRecord(value: string): Promise<ProductSourceRecord | null>;
}
