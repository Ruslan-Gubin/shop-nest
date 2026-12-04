import { type Repository } from "typeorm";
import { CreateCategoryDto } from "./dto/create-category.dto";
import { UpdateCategoryDto } from "./dto/update-category.dto";
import { UpdatePositionCategoryDto } from "./dto/update-position-category-dto";
import { Category } from "./entities/category.entity";
import { UserRole } from "src/users/entities/user.entity";
export declare class CategoryService {
    private categoryRepository;
    constructor(categoryRepository: Repository<Category>);
    findAll(): Promise<Category[]>;
    findAllAvailableCategories(role: UserRole): Promise<Category[]>;
    findCategoriesWithProducts(role: UserRole): Promise<Category[]>;
    getFullPathFromCategory(id: number | null): Promise<Category[]>;
    getCategoryAndAllChildrenIds(parentId: number): Promise<number[]>;
    create(createCategoryDto: CreateCategoryDto): Promise<CreateCategoryDto & Category>;
    getCategory(id: number): Promise<Category | null>;
    sortedCategories(categories: Category[]): Promise<Category[]>;
    updateCategoriesGroupPosition(childrenList: Category[]): Promise<Category[]>;
    changePosition(id: number, position: number): Promise<import("typeorm").UpdateResult>;
    private checkIsNeedUpdatePosition;
    update(id: number, updateCategoryDto: UpdateCategoryDto): Promise<import("typeorm").UpdateResult>;
    updatePosition(id: number, updatePositionCategoryDto: UpdatePositionCategoryDto): Promise<import("typeorm").UpdateResult>;
    delete(id: number): Promise<void>;
    changeChildrenParentId(parent_id: number | null, new_parent_id: number | null): Promise<void>;
    getChildren(parent_id: number | null, role: UserRole): Promise<Category[]>;
    changeParent(id: number, parent_id: number | null): Promise<import("typeorm").UpdateResult>;
    validateCategoryChain(categories: {
        name: string;
        parent_id: number | null;
    }[]): Promise<boolean>;
    applySuggestCategory(create_categories: {
        name: string;
        parent_id: number | null;
    }[]): Promise<number | null>;
}
