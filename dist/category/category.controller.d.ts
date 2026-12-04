import { CategoryService } from "./category.service";
import { ResponseData } from "src/helpers/response";
import { Category } from "./entities/category.entity";
import { CreateCategoryDto } from "./dto/create-category.dto";
import type { CurrentStrategyUser } from "src/auth/types/current-user";
import { UpdatePositionCategoryDto } from "./dto/update-position-category-dto";
export declare class CategoryController {
    private readonly categoryService;
    constructor(categoryService: CategoryService);
    create(createCategoryDto: CreateCategoryDto, user: CurrentStrategyUser): Promise<ResponseData<Category | null>>;
    applySuggestCategory(payload: {
        name: string;
        parent_id: number | null;
    }[]): Promise<ResponseData<number | null>>;
    update(id: string, updateCategoryDto: CreateCategoryDto): Promise<ResponseData<null>>;
    updatePosition(id: string, updatePositionCategoryDto: UpdatePositionCategoryDto): Promise<ResponseData<null>>;
    findAll(user?: CurrentStrategyUser): Promise<ResponseData<Category[] | null>>;
    findAllAdmin(): Promise<ResponseData<Category[] | null>>;
    getCategory(id: string): Promise<ResponseData<Category | null>>;
    getFullPathFromCategory(id: string, user?: CurrentStrategyUser): Promise<ResponseData<{
        categories: Category[];
        childrenCategories: Category[];
    } | null>>;
    remove(id: string, parent_id: string): Promise<ResponseData<null>>;
}
