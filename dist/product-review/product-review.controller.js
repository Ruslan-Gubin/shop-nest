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
exports.ProductReviewController = void 0;
const common_1 = require("@nestjs/common");
const product_review_service_1 = require("./product-review.service");
const create_product_review_dto_1 = require("./dto/create-product-review.dto");
const update_product_review_dto_1 = require("./dto/update-product-review.dto");
const answer_product_review_dto_1 = require("./dto/answer-product-review.dto");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const response_1 = require("../helpers/response");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
const public_decorator_1 = require("../auth/decorators/public.decorator");
const optional_jwt_auth_guard_1 = require("../auth/guards/optional-jwt-auth.guard");
let ProductReviewController = class ProductReviewController {
    productReviewService;
    constructor(productReviewService) {
        this.productReviewService = productReviewService;
    }
    async create(createDto, user) {
        try {
            if (user) {
                Object.assign(createDto, { create_user_id: user.sub });
            }
            const review = await this.productReviewService.create(createDto);
            return (0, response_1.responseData)(review, 'success', [], 'Отзыв успешно добавлен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findByProductId(product_id, limit, page) {
        try {
            const limitNum = limit ? parseInt(limit, 10) : 10;
            const pageNum = page ? parseInt(page, 10) : 1;
            const [reviews, totalCount] = await this.productReviewService.findByProductId(Number(product_id), pageNum, limitNum);
            return (0, response_1.responseData)({ reviews, totalCount, paginationPage: pageNum }, 'success', [], 'Отзывы товара получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async getMyReview(product_id, user) {
        try {
            let review = null;
            if (user && typeof Number(user.sub) === 'number') {
                review = await this.productReviewService.findMyReview(Number(product_id), Number(user?.sub));
            }
            return (0, response_1.responseData)(review, 'success', [], review ? 'Отзыв получен' : 'Отзыв не найден');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async getAll(limit, page) {
        try {
            const limitNum = limit ? parseInt(limit, 10) : 10;
            const pageNum = page ? parseInt(page, 10) : 1;
            const [reviews, totalCount] = await this.productReviewService.findAll(pageNum, limitNum);
            return (0, response_1.responseData)({ reviews, totalCount, paginationPage: pageNum }, 'success', [], 'Все отзывы получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findByUser(user_id, page, limit) {
        try {
            const limitNum = limit ? parseInt(limit, 10) : 10;
            const pageNum = page ? parseInt(page, 10) : 1;
            const [reviews, totalCount] = await this.productReviewService.findByUserId(Number(user_id), pageNum, limitNum);
            return (0, response_1.responseData)({ reviews, totalCount, paginationPage: pageNum }, 'success', [], 'Отзывы пользователя получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findOne(id) {
        try {
            const review = await this.productReviewService.findOne(Number(id));
            return (0, response_1.responseData)(review, 'success', [], 'Отзыв получен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async answer(id, answerDto) {
        try {
            await this.productReviewService.answerReview(Number(id), answerDto.answer);
            return (0, response_1.responseData)(null, 'success', [], 'Ответ на отзыв успешно добавлен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async update(id, updateDto) {
        try {
            await this.productReviewService.update(Number(id), updateDto);
            return (0, response_1.responseData)(null, 'success', [], 'Отзыв успешно изменен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async remove(id) {
        try {
            await this.productReviewService.remove(Number(id));
            return (0, response_1.responseData)(null, 'success', [], 'Отзыв успешно удален');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async getUnanswered(limit, page) {
        try {
            const limitNum = limit ? parseInt(limit, 10) : 10;
            const pageNum = page ? parseInt(page, 10) : 1;
            const [reviews, totalCount] = await this.productReviewService.findAllUnanswered(pageNum, limitNum);
            return (0, response_1.responseData)({ reviews, totalCount, paginationPage: pageNum }, 'success', [], 'Неотвеченные отзывы получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
};
exports.ProductReviewController = ProductReviewController;
__decorate([
    (0, common_1.Post)('create'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_product_review_dto_1.CreateProductReviewDto, Object]),
    __metadata("design:returntype", Promise)
], ProductReviewController.prototype, "create", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('product/:product_id'),
    __param(0, (0, common_1.Param)('product_id')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], ProductReviewController.prototype, "findByProductId", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    (0, common_1.Get)('my/:product_id'),
    __param(0, (0, common_1.Param)('product_id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ProductReviewController.prototype, "getMyReview", null);
__decorate([
    (0, common_1.Get)('all'),
    (0, roles_decorator_1.Roles)('admin', 'moderator'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Query)('limit')),
    __param(1, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ProductReviewController.prototype, "getAll", null);
__decorate([
    (0, common_1.Get)('user/:user_id'),
    __param(0, (0, common_1.Param)('user_id')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], ProductReviewController.prototype, "findByUser", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductReviewController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)('answer/:id'),
    (0, roles_decorator_1.Roles)('admin', 'moderator'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, answer_product_review_dto_1.AnswerProductReviewDto]),
    __metadata("design:returntype", Promise)
], ProductReviewController.prototype, "answer", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_product_review_dto_1.UpdateProductReviewDto]),
    __metadata("design:returntype", Promise)
], ProductReviewController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductReviewController.prototype, "remove", null);
__decorate([
    (0, common_1.Get)('unanswered/list'),
    (0, roles_decorator_1.Roles)('admin', 'moderator'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Query)('limit')),
    __param(1, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ProductReviewController.prototype, "getUnanswered", null);
exports.ProductReviewController = ProductReviewController = __decorate([
    (0, common_1.Controller)('product-review'),
    __metadata("design:paramtypes", [product_review_service_1.ProductReviewService])
], ProductReviewController);
//# sourceMappingURL=product-review.controller.js.map