"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryController = void 0;
const common_1 = require("@nestjs/common");
const category_service_1 = require("./category.service");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const response_1 = require("../helpers/response");
const create_category_dto_1 = require("./dto/create-category.dto");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
const update_position_category_dto_1 = require("./dto/update-position-category-dto");
const public_decorator_1 = require("../auth/decorators/public.decorator");
const optional_jwt_auth_guard_1 = require("../auth/guards/optional-jwt-auth.guard");
let CategoryController = class CategoryController {
    categoryService;
    constructor(categoryService) {
        this.categoryService = categoryService;
    }
    async create(createCategoryDto, user) {
        try {
            const category = await this.categoryService.create({
                ...createCategoryDto,
                created_user_id: user.sub,
            });
            return (0, response_1.responseData)(category, "success", [], "Категория успешно добавлена");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async applySuggestCategory(payload) {
        try {
            const id = await this.categoryService.applySuggestCategory(payload);
            return (0, response_1.responseData)(id, 'success', [], 'Категории успешно добавлены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async update(id, updateCategoryDto) {
        try {
            await this.categoryService.update(Number(id), updateCategoryDto);
            return (0, response_1.responseData)(null, "success", [], "Категория успешно обновлена");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async updatePosition(id, updatePositionCategoryDto) {
        try {
            await this.categoryService.updatePosition(Number(id), updatePositionCategoryDto);
            return (0, response_1.responseData)(null, "success", [], "Изменения успешно сохранены");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async findAll(user) {
        try {
            const categories = await this.categoryService.findCategoriesWithProducts(user?.role || "user");
            return (0, response_1.responseData)(categories, "success", [], "Список категорий получен");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async findAllAdmin() {
        try {
            const categories = await this.categoryService.findAll();
            const updateCategories = await this.categoryService.sortedCategories(categories);
            return (0, response_1.responseData)(updateCategories, "success", [], "Список категорий получен");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async getCategory(id) {
        try {
            const category = await this.categoryService.getCategory(Number(id));
            return (0, response_1.responseData)(category, "success", [], "Категория получена");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async getFullPathFromCategory(id, user) {
        try {
            const user_role = user?.role || "user";
            const categories = await this.categoryService.getFullPathFromCategory(!isNaN(Number(id)) ? Number(id) : null);
            const childrenCategories = !isNaN(Number(id))
                ? await this.categoryService.getChildren(Number(id), user_role)
                : [];
            const allCategory = await this.categoryService.findAllAvailableCategories(user_role);
            const transitionCategories = await this.categoryService.sortedCategories(allCategory);
            return (0, response_1.responseData)({ categories, childrenCategories, transitionCategories }, "success", [], "Весь путь категорий от родительской к указанной получен");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async remove(id, parent_id) {
        try {
            const new_parent_id = !isNaN(Number(parent_id)) ? Number(parent_id) : null;
            await this.categoryService.delete(Number(id));
            await this.categoryService.changeChildrenParentId(Number(id), new_parent_id);
            return (0, response_1.responseData)(null, "success", [], "Категория успешно удалена");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
};
exports.CategoryController = CategoryController;
__decorate([
    (0, common_1.Post)("create"),
    (0, roles_decorator_1.Roles)("admin"),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_category_dto_1.CreateCategoryDto, Object]),
    __metadata("design:returntype", Promise)
], CategoryController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('apply-suggestion'),
    (0, roles_decorator_1.Roles)('admin', 'moderator'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", Promise)
], CategoryController.prototype, "applySuggestCategory", null);
__decorate([
    (0, common_1.Patch)(":id"),
    (0, roles_decorator_1.Roles)("admin"),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_category_dto_1.CreateCategoryDto]),
    __metadata("design:returntype", Promise)
], CategoryController.prototype, "update", null);
__decorate([
    (0, common_1.Patch)("sort/:id"),
    (0, roles_decorator_1.Roles)("admin"),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_position_category_dto_1.UpdatePositionCategoryDto]),
    __metadata("design:returntype", Promise)
], CategoryController.prototype, "updatePosition", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    (0, common_1.Get)("categories"),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CategoryController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)("categories-admin"),
    (0, roles_decorator_1.Roles)("admin", "moderator"),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CategoryController.prototype, "findAllAdmin", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)(":id"),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CategoryController.prototype, "getCategory", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)("fullPathCategories/:id"),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], CategoryController.prototype, "getFullPathFromCategory", null);
__decorate([
    (0, common_1.Delete)(":id/:parent_id"),
    (0, roles_decorator_1.Roles)("admin"),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Param)("parent_id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], CategoryController.prototype, "remove", null);
exports.CategoryController = CategoryController = __decorate([
    (0, common_1.Controller)("category"),
    __metadata("design:paramtypes", [category_service_1.CategoryService])
], CategoryController);
//# sourceMappingURL=category.controller.js.map