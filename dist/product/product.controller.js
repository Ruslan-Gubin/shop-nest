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
exports.ProductController = void 0;
const common_1 = require("@nestjs/common");
const product_service_1 = require("./product.service");
const create_product_dto_1 = require("./dto/create-product.dto");
const update_product_dto_1 = require("./dto/update-product.dto");
const roles_guard_1 = require("../auth/guards/roles.guard");
const optional_jwt_auth_guard_1 = require("../auth/guards/optional-jwt-auth.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const response_1 = require("../helpers/response");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
const public_decorator_1 = require("../auth/decorators/public.decorator");
const platform_express_1 = require("@nestjs/platform-express");
const photo_upload_dto_1 = require("./dto/photo-upload.dto");
let ProductController = class ProductController {
    productService;
    constructor(productService) {
        this.productService = productService;
    }
    async uploadPhoto(file, body) {
        try {
            if (!file) {
                throw "Файл изображения не найден";
            }
            if (!file.mimetype?.startsWith("image/")) {
                throw "Доступно к загрузке  только изображение";
            }
            const photo = await this.productService.uploadPhoto(file, body);
            return (0, response_1.responseData)(photo, "success", [], "Изображение сохранено");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async getFilters(user, category_id, search, product_types, specifications, country, price_from, price_to) {
        try {
            const filters = await this.productService.getFilters({
                role: user?.role ?? "user",
                category_id,
                search,
                product_types,
                specifications,
                country,
                price_from,
                price_to,
            });
            return (0, response_1.responseData)(filters, "success", [], "Фильтры получены");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async getCatalog(page, limit, user, category_id, search, sort, price_from, price_to, specifications, country, product_types) {
        try {
            const catalog = await this.productService.getCatalog({
                page,
                limit,
                role: user?.role || "user",
                category_id,
                search,
                sort,
                price_from,
                price_to,
                specifications,
                country,
                product_types,
            });
            return (0, response_1.responseData)(catalog, "success", [], "Товары получены");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async findForMainPage(page, limit, user) {
        try {
            const data = await this.productService.findForMainPage(page, limit, user && user.role ? user.role : "user");
            return (0, response_1.responseData)({ products: data[0], totalCount: data[1], paginationPage: page }, "success", [], "Товары для главной страницы получены");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async findByIds(ids, user) {
        try {
            const user_role = user?.role || "user";
            const products = await this.productService.findByIds(ids, user_role);
            return (0, response_1.responseData)(products, "success", [], "Товары получены");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async findSimilar(id, limit, user) {
        try {
            const products = await this.productService.findSimilar(Number(id), Number(limit) || 30, user?.role ?? "user");
            return (0, response_1.responseData)(products, "success", [], "Похожие товары получены");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async findBoughtTogether(ids, limit, user) {
        try {
            const products = await this.productService.findBoughtTogether(ids, Number(limit) || 30, user?.role ?? "user");
            return (0, response_1.responseData)(products, "success", [], "Товары для блока «покупают вместе» получены");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async findRecommended(favoriteIds, cartIds, viewedIds, limit, user) {
        try {
            const parseIds = (str) => str
                ? str
                    .split(",")
                    .map(Number)
                    .filter((id) => !Number.isNaN(id))
                : [];
            const products = await this.productService.findRecommended(parseIds(favoriteIds), parseIds(cartIds), parseIds(viewedIds), Number(limit) || 30, user?.role ? user.role : "user");
            return (0, response_1.responseData)(products, "success", [], "Рекомендованные товары получены");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async findRunningLow() {
        try {
            const products = await this.productService.findRunningLow();
            return (0, response_1.responseData)(products, "success", [], "Товары с малым остатком получены");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async getIncomplete(page, limit) {
        try {
            const pageNum = page ? parseInt(page, 10) : 1;
            const limitNum = limit ? parseInt(limit, 10) : 10;
            const products = await this.productService.getIncompleteProducts(pageNum, limitNum);
            return (0, response_1.responseData)(products, "success", [], "Список товаров с неполными данными получен");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async create(createProductDto) {
        try {
            const product = await this.productService.create(createProductDto);
            return (0, response_1.responseData)(product, "success", [], "Товар успешно добавлен");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async findAll(page, limit, name) {
        try {
            const products = await this.productService.findAll(page, limit, name);
            const totalCount = await this.productService.getTotalCount(name);
            return (0, response_1.responseData)({ products, totalCount, paginationPage: page }, "success", [], "Список товаров получен");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async findBySearchQuery(q) {
        try {
            const products = await this.productService.findBySearchQuery(q);
            return (0, response_1.responseData)(products, "success", [], "Товары получены");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async getProductsCanReview(user, limit, page) {
        try {
            const limitNum = limit ? parseInt(limit, 10) : 10;
            const pageNum = page ? parseInt(page, 10) : 1;
            const [products, totalCount] = await this.productService.findProductsCanReview(user.sub, pageNum, limitNum);
            return (0, response_1.responseData)({ products, totalCount, paginationPage: pageNum }, "success", [], "Товары для отзыва получены");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async canReview(product_id, user) {
        try {
            let canReview = false;
            if (typeof user?.sub === "number") {
                canReview = await this.productService.canReview(Number(product_id), user.sub);
            }
            return (0, response_1.responseData)(canReview, "success", [], "Получено значение - может пользователь оставлять отзыв для товара");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async getReviewedProducts(user, limit, page) {
        try {
            const limitNum = limit ? parseInt(limit, 10) : 10;
            const pageNum = page ? parseInt(page, 10) : 1;
            const [products, totalCount] = await this.productService.findProductsWithReviews(user.sub, pageNum, limitNum);
            return (0, response_1.responseData)({ products, totalCount, paginationPage: pageNum }, "success", [], "Товары с отзывами получены");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async getProductsWithQuestions(user, limit, page) {
        try {
            const limitNum = limit ? parseInt(limit, 10) : 10;
            const pageNum = page ? parseInt(page, 10) : 1;
            const [products, totalCount] = await this.productService.findProductsWithQuestions(user.sub, pageNum, limitNum);
            return (0, response_1.responseData)({ products, totalCount, paginationPage: pageNum }, "success", [], "Товары с вопросами получены");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async findByCategoryId(id) {
        try {
            const products = await this.productService.findByCategoryId(Number(id));
            return (0, response_1.responseData)(products, "success", [], "Товары для категории получены");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async findByBrandName(brand_name, page, limit, sort, user) {
        try {
            const catalog = await this.productService.findByBrandName({
                brand_name,
                page,
                limit,
                sort,
                role: user?.role ?? "user",
            });
            return (0, response_1.responseData)(catalog, "success", [], "Товары по бренду получены");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async getFullPathCategories(id) {
        try {
            const categories = await this.productService.getFullPathCategories(Number(id));
            return (0, response_1.responseData)(categories, "success", [], "Полный путь категорий для товара получен");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async findOneAndIncrementView(id) {
        try {
            const product = await this.productService.findOne(Number(id));
            await this.productService.incrementView(Number(id));
            return (0, response_1.responseData)(product, "success", [], "Товар получен");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async getTotalSold(id) {
        try {
            const totalSold = await this.productService.getTotalSold(Number(id));
            return (0, response_1.responseData)(totalSold, "success", [], "Общее количество проданного товара получено");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async findOne(id) {
        try {
            const product = await this.productService.findOne(Number(id));
            return (0, response_1.responseData)(product, "success", [], "Товар получен");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async update(id, updateProductDto) {
        try {
            await this.productService.update(Number(id), updateProductDto);
            return (0, response_1.responseData)(null, "success", [], "Товар успешно изменен");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async remove(id) {
        try {
            await this.productService.remove(Number(id));
            return (0, response_1.responseData)(null, "success", [], "Товар успешно удален");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
};
exports.ProductController = ProductController;
__decorate([
    (0, common_1.Post)("upload-photo"),
    (0, roles_decorator_1.Roles)("admin", "moderator"),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)("file")),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, photo_upload_dto_1.PhotoUploadDto]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "uploadPhoto", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    (0, common_1.Get)("filters"),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)("category_id")),
    __param(2, (0, common_1.Query)("search")),
    __param(3, (0, common_1.Query)("product_types")),
    __param(4, (0, common_1.Query)("specifications")),
    __param(5, (0, common_1.Query)("country")),
    __param(6, (0, common_1.Query)("price_from")),
    __param(7, (0, common_1.Query)("price_to")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "getFilters", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    (0, common_1.Get)("catalog"),
    __param(0, (0, common_1.Query)("page")),
    __param(1, (0, common_1.Query)("limit")),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __param(3, (0, common_1.Query)("category_id")),
    __param(4, (0, common_1.Query)("search")),
    __param(5, (0, common_1.Query)("sort")),
    __param(6, (0, common_1.Query)("price_from")),
    __param(7, (0, common_1.Query)("price_to")),
    __param(8, (0, common_1.Query)("specifications")),
    __param(9, (0, common_1.Query)("country")),
    __param(10, (0, common_1.Query)("product_types")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, String, String, String, String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "getCatalog", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    (0, common_1.Get)("main-page"),
    __param(0, (0, common_1.Query)("page")),
    __param(1, (0, common_1.Query)("limit")),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "findForMainPage", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)("by-ids"),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    __param(0, (0, common_1.Query)("ids", new common_1.ParseArrayPipe({ items: Number, separator: "," }))),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "findByIds", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    (0, common_1.Get)("similar/:id"),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Query)("limit")),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "findSimilar", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    (0, common_1.Get)("buy-together"),
    __param(0, (0, common_1.Query)("ids", new common_1.ParseArrayPipe({ items: Number, separator: "," }))),
    __param(1, (0, common_1.Query)("limit")),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, String, Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "findBoughtTogether", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    (0, common_1.Get)("recommended"),
    __param(0, (0, common_1.Query)("favorite_ids")),
    __param(1, (0, common_1.Query)("cart_ids")),
    __param(2, (0, common_1.Query)("viewed_ids")),
    __param(3, (0, common_1.Query)("limit")),
    __param(4, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "findRecommended", null);
__decorate([
    (0, common_1.Get)("running-low"),
    (0, roles_decorator_1.Roles)("admin", "moderator"),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "findRunningLow", null);
__decorate([
    (0, common_1.Get)("incomplete"),
    (0, roles_decorator_1.Roles)("admin", "moderator"),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Query)("page")),
    __param(1, (0, common_1.Query)("limit")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "getIncomplete", null);
__decorate([
    (0, common_1.Post)("create"),
    (0, roles_decorator_1.Roles)("admin"),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_product_dto_1.CreateProductDto]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "create", null);
__decorate([
    (0, common_1.Get)("products"),
    __param(0, (0, common_1.Query)("page")),
    __param(1, (0, common_1.Query)("limit")),
    __param(2, (0, common_1.Query)("name")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)("search-for-receipt"),
    __param(0, (0, common_1.Query)("q")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "findBySearchQuery", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    (0, common_1.Get)("can-review"),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)("limit")),
    __param(2, (0, common_1.Query)("page")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "getProductsCanReview", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    (0, common_1.Get)("can-review/:product_id"),
    __param(0, (0, common_1.Param)("product_id")),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "canReview", null);
__decorate([
    (0, common_1.Get)("reviewed"),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)("limit")),
    __param(2, (0, common_1.Query)("page")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "getReviewedProducts", null);
__decorate([
    (0, common_1.Get)("questions"),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)("limit")),
    __param(2, (0, common_1.Query)("page")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "getProductsWithQuestions", null);
__decorate([
    (0, common_1.Get)("category/:id"),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "findByCategoryId", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)("brand/:brand_name"),
    __param(0, (0, common_1.Param)("brand_name")),
    __param(1, (0, common_1.Query)("page")),
    __param(2, (0, common_1.Query)("limit")),
    __param(3, (0, common_1.Query)("sort")),
    __param(4, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "findByBrandName", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)("full-path-categories/:id"),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "getFullPathCategories", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)("increment-view/:id"),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "findOneAndIncrementView", null);
__decorate([
    (0, common_1.Get)("total-sold/:id"),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "getTotalSold", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)(":id"),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(":id"),
    (0, roles_decorator_1.Roles)("admin"),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_product_dto_1.UpdateProductDto]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, roles_decorator_1.Roles)("admin"),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "remove", null);
exports.ProductController = ProductController = __decorate([
    (0, common_1.Controller)("product"),
    __metadata("design:paramtypes", [product_service_1.ProductService])
], ProductController);
//# sourceMappingURL=product.controller.js.map