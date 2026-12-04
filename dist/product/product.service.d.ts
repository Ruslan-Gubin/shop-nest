import type { Repository } from "typeorm";
import type { CreateProductDto } from "./dto/create-product.dto";
import type { UpdateProductDto } from "./dto/update-product.dto";
import { Product } from "./entities/product.entity";
import { ProductStockService } from "src/product-stock/product-stock.service";
import { ProductPriceService } from "src/product-price/product-price.service";
import { CategoryService } from "src/category/category.service";
import { SearchService } from "src/search/search.service";
import { ProductReviewService } from "src/product-review/product-review.service";
import { PhotoService } from "src/photo/photo.service";
import { Photo } from "src/photo/entities/photo.entity";
import { UserRole } from "src/users/entities/user.entity";
import { PhotoUploadDto } from "./dto/photo-upload.dto";
import { StorageService } from "src/storage/storage.service";
export type CheckStatus = "success" | "warn" | "error";
export interface FieldCheck {
    status: CheckStatus;
    message: string;
}
export interface ProductCompletenessCheck {
    id: number;
    name: string;
    photos: FieldCheck;
    price: FieldCheck;
    specifications: FieldCheck;
    stocks: FieldCheck;
    category: FieldCheck;
    dimensions: FieldCheck;
    country: FieldCheck;
    product_type: FieldCheck;
    equipment: FieldCheck;
}
export declare class ProductService {
    private productRepository;
    private productStockService;
    private productPriceService;
    private categoryService;
    private searchService;
    private productReviewService;
    private photoService;
    private readonly storageService;
    constructor(productRepository: Repository<Product>, productStockService: ProductStockService, productPriceService: ProductPriceService, categoryService: CategoryService, searchService: SearchService, productReviewService: ProductReviewService, photoService: PhotoService, storageService: StorageService);
    uploadPhoto(file: Express.Multer.File, body: PhotoUploadDto): Promise<Photo | null>;
    private attachPhotos;
    calculatePricesForOrder(productsQuantity: {
        product_id: number;
        quantity: number;
    }[], role: UserRole): Promise<{
        total: number;
        subtotal: number;
        discount_quantity: number;
        products: Product[];
        productOptionsMap: Map<number, {
            quantity: number;
            price: number;
        }>;
    }>;
    private getCurrentPrices;
    private buildMainPageWhere;
    findForMainPage(page: string, limit: string, role: string): Promise<[Product[], number]>;
    getCatalog({ page, limit, role, category_id, search, sort, price_from, price_to, specifications, country, product_types, }: {
        page: string;
        limit: string;
        role: string;
        category_id?: string;
        search?: string;
        sort?: string;
        price_from?: string;
        price_to?: string;
        specifications?: string;
        country?: string;
        product_types?: string;
    }): Promise<{
        products: Product[];
        totalCount: number;
        paginationPage: string;
    }>;
    private applyCatalogSort;
    findByBrandName({ brand_name, page, limit, sort, role, }: {
        brand_name: string;
        page: string;
        limit: string;
        sort?: string;
        role: string;
    }): Promise<{
        products: Product[];
        totalCount: number;
        paginationPage: string;
    }>;
    private parseFilterList;
    private parseSpecificationFilters;
    private buildFilterConditionGroup;
    getFilters({ role, category_id, search, product_types, specifications, country, price_from, price_to, }: {
        role: string;
        category_id?: string;
        search?: string;
        product_types?: string;
        specifications?: string;
        country?: string;
        price_from?: string;
        price_to?: string;
    }): Promise<{
        price: {
            min: number;
            max: number;
        };
        specifications: {
            id: number;
            name: string;
            type: string;
            values: string[];
        }[];
        countries: string[];
        product_types: string[];
    }>;
    findByIds(ids: number[], role: string): Promise<Product[]>;
    findByCategoryId(categoryId: number): Promise<Product[]>;
    findSimilar(productId: number, limit: number, role: string): Promise<Product[]>;
    findBoughtTogether(productIds: number[], limit: number, role: string): Promise<Product[]>;
    findRecommended(favoriteIds: number[], cartIds: number[], viewedIds: number[], limit: number, role: string): Promise<Product[]>;
    private findRecommendedFallback;
    findRunningLow(): Promise<Product[]>;
    getIncompleteProducts(page: number, limit: number): Promise<{
        products: ProductCompletenessCheck[];
        totalCount: number;
        paginationPage: number;
    }>;
    getFullPathCategories(productId: number): Promise<import("../category/entities/category.entity").Category[]>;
    create(payload: CreateProductDto): Promise<CreateProductDto & Product>;
    findAll(page: string, limit: string, name: string): Promise<Product[]>;
    getTotalCount(name?: string): Promise<number>;
    getReceiptProductInfo(ids: number[]): Promise<{
        id: number;
        name: string;
    }[]>;
    findBySearchQuery(q: string): Promise<Product[]>;
    findOne(id: number): Promise<Product | null>;
    findByCode(code: string): Promise<Product | null>;
    incrementView(id: number): Promise<import("typeorm").UpdateResult>;
    getTotalSold(productId: number): Promise<number>;
    update(id: number, updateProductDto: UpdateProductDto): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
    findProductsCanReview(user_id: number, page: number, limit: number): Promise<[Product[], number]>;
    findProductsWithReviews(user_id: number, page: number, limit: number): Promise<[Product[], number]>;
    findProductsWithQuestions(user_id: number, page: number, limit: number): Promise<[Product[], number]>;
    canReview(product_id: number, create_user_id: number): Promise<boolean>;
}
