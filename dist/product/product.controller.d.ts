import { ProductService, ProductCompletenessCheck } from "./product.service";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";
import { ResponseData } from "src/helpers/response";
import { Product } from "./entities/product.entity";
import { Category } from "src/category/entities/category.entity";
import { CurrentStrategyUser } from "src/auth/types/current-user";
import { Photo } from "src/photo/entities/photo.entity";
import { PhotoUploadDto } from "./dto/photo-upload.dto";
export declare class ProductController {
    private readonly productService;
    constructor(productService: ProductService);
    uploadPhoto(file: Express.Multer.File, body: PhotoUploadDto): Promise<ResponseData<Photo | null>>;
    getFilters(user?: CurrentStrategyUser, category_id?: string, search?: string, product_types?: string, specifications?: string, country?: string, price_from?: string, price_to?: string): Promise<ResponseData<{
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
    } | null>>;
    getCatalog(page: string, limit: string, user?: CurrentStrategyUser, category_id?: string, search?: string, sort?: string, price_from?: string, price_to?: string, specifications?: string, country?: string, product_types?: string): Promise<ResponseData<{
        products: Product[];
        totalCount: number;
        paginationPage: string;
    } | null>>;
    findForMainPage(page: string, limit: string, user?: CurrentStrategyUser): Promise<ResponseData<{
        products: Product[];
        totalCount: number;
        paginationPage: string;
    } | null>>;
    findByIds(ids: number[], user?: CurrentStrategyUser): Promise<ResponseData<Product[] | null>>;
    findSimilar(id: string, limit: string, user?: CurrentStrategyUser): Promise<ResponseData<Product[] | null>>;
    findBoughtTogether(ids: number[], limit: string, user?: CurrentStrategyUser): Promise<ResponseData<Product[] | null>>;
    findRecommended(favoriteIds: string, cartIds: string, viewedIds: string, limit: string, user?: CurrentStrategyUser): Promise<ResponseData<Product[] | null>>;
    findRunningLow(): Promise<ResponseData<Product[] | null>>;
    getIncomplete(page?: string, limit?: string): Promise<ResponseData<{
        products: ProductCompletenessCheck[];
        totalCount: number;
        paginationPage: number;
    } | null>>;
    create(createProductDto: CreateProductDto): Promise<ResponseData<Product | null>>;
    findAll(page: string, limit: string, name: string): Promise<ResponseData<{
        products: Product[];
        totalCount: number;
        paginationPage: string;
    } | null>>;
    findBySearchQuery(q: string): Promise<ResponseData<Product[] | null>>;
    getProductsCanReview(user: CurrentStrategyUser, limit?: string, page?: string): Promise<ResponseData<{
        products: Product[];
        totalCount: number;
        paginationPage: number;
    } | null>>;
    canReview(product_id: string, user?: CurrentStrategyUser): Promise<ResponseData<boolean | null>>;
    getReviewedProducts(user: CurrentStrategyUser, limit?: string, page?: string): Promise<ResponseData<{
        products: Product[];
        totalCount: number;
        paginationPage: number;
    } | null>>;
    getProductsWithQuestions(user: CurrentStrategyUser, limit?: string, page?: string): Promise<ResponseData<{
        products: Product[];
        totalCount: number;
        paginationPage: number;
    } | null>>;
    findByCategoryId(id: string): Promise<ResponseData<Product[] | null>>;
    findByBrandName(brand_name: string, page: string, limit: string, sort?: string, user?: CurrentStrategyUser): Promise<ResponseData<{
        products: Product[];
        totalCount: number;
        paginationPage: string;
    } | null>>;
    getFullPathCategories(id: string): Promise<ResponseData<Category[] | null>>;
    findOneAndIncrementView(id: string): Promise<ResponseData<Product | null>>;
    getTotalSold(id: string): Promise<ResponseData<number | null>>;
    findOne(id: string): Promise<ResponseData<Product | null>>;
    update(id: string, updateProductDto: UpdateProductDto): Promise<ResponseData<null>>;
    remove(id: string): Promise<ResponseData<null>>;
}
