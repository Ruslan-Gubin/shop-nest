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
exports.ProductQuestionController = void 0;
const common_1 = require("@nestjs/common");
const product_question_service_1 = require("./product-question.service");
const create_product_question_dto_1 = require("./dto/create-product-question.dto");
const update_product_question_dto_1 = require("./dto/update-product-question.dto");
const response_1 = require("../helpers/response");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const public_decorator_1 = require("../auth/decorators/public.decorator");
const optional_jwt_auth_guard_1 = require("../auth/guards/optional-jwt-auth.guard");
let ProductQuestionController = class ProductQuestionController {
    productQuestionService;
    constructor(productQuestionService) {
        this.productQuestionService = productQuestionService;
    }
    async create(createDto, user) {
        try {
            const question = await this.productQuestionService.create({
                ...createDto,
                create_user_id: user ? user.sub : undefined,
            });
            return (0, response_1.responseData)(question, 'success', [], 'Вопрос успешно добавлен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async getByProduct(product_id, limit, page, user) {
        try {
            const limitNum = limit ? parseInt(limit, 10) : 10;
            const pageNum = page ? parseInt(page, 10) : 1;
            const [questions, totalCount] = await this.productQuestionService.findByProductId(Number(product_id), pageNum, limitNum, user?.sub);
            return (0, response_1.responseData)({ questions, totalCount, paginationPage: pageNum }, 'success', [], 'Вопросы получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async getAll(limit, page) {
        try {
            const limitNum = limit ? parseInt(limit, 10) : 10;
            const pageNum = page ? parseInt(page, 10) : 1;
            const [questions, totalCount] = await this.productQuestionService.findAll(pageNum, limitNum);
            return (0, response_1.responseData)({ questions, totalCount, paginationPage: pageNum }, 'success', [], 'Все вопросы получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async getUnanswered(limit, page) {
        try {
            const limitNum = limit ? parseInt(limit, 10) : 10;
            const pageNum = page ? parseInt(page, 10) : 1;
            const [questions, totalCount] = await this.productQuestionService.findAllUnanswered(pageNum, limitNum);
            return (0, response_1.responseData)({ questions, totalCount, paginationPage: pageNum }, 'success', [], 'Неотвеченные вопросы получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findMyByProduct(product_id, user, page, limit) {
        try {
            const limitNum = limit ? parseInt(limit, 10) : 10;
            const pageNum = page ? parseInt(page, 10) : 1;
            const [questions, totalCount] = await this.productQuestionService.findByProductAndUserId(Number(product_id), Number(user.sub), pageNum, limitNum);
            return (0, response_1.responseData)({ questions, totalCount, paginationPage: pageNum }, 'success', [], 'Вопросы по товару получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findByUser(user_id, page, limit) {
        try {
            const limitNum = limit ? parseInt(limit, 10) : 10;
            const pageNum = page ? parseInt(page, 10) : 1;
            const [questions, totalCount] = await this.productQuestionService.findByUserId(Number(user_id), pageNum, limitNum);
            return (0, response_1.responseData)({ questions, totalCount, paginationPage: pageNum }, 'success', [], 'Вопросы пользователя получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async getOne(id) {
        try {
            const question = await this.productQuestionService.findOne(Number(id));
            return (0, response_1.responseData)(question, 'success', [], 'Вопрос получен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async update(id, updateDto) {
        try {
            await this.productQuestionService.update(Number(id), updateDto);
            return (0, response_1.responseData)(null, 'success', [], 'Вопрос успешно обновлен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async remove(id) {
        try {
            await this.productQuestionService.remove(Number(id));
            return (0, response_1.responseData)(null, 'success', [], 'Вопрос успешно удален');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
};
exports.ProductQuestionController = ProductQuestionController;
__decorate([
    (0, common_1.Post)('create'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_product_question_dto_1.CreateProductQuestionDto, Object]),
    __metadata("design:returntype", Promise)
], ProductQuestionController.prototype, "create", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    (0, common_1.Get)('product/:product_id'),
    __param(0, (0, common_1.Param)('product_id')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Object]),
    __metadata("design:returntype", Promise)
], ProductQuestionController.prototype, "getByProduct", null);
__decorate([
    (0, common_1.Get)('all'),
    (0, roles_decorator_1.Roles)('admin', 'moderator'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Query)('limit')),
    __param(1, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ProductQuestionController.prototype, "getAll", null);
__decorate([
    (0, common_1.Get)('unanswered'),
    (0, roles_decorator_1.Roles)('admin', 'moderator'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Query)('limit')),
    __param(1, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ProductQuestionController.prototype, "getUnanswered", null);
__decorate([
    (0, common_1.Get)('my-questions-from-product/:product_id'),
    __param(0, (0, common_1.Param)('product_id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, String, String]),
    __metadata("design:returntype", Promise)
], ProductQuestionController.prototype, "findMyByProduct", null);
__decorate([
    (0, common_1.Get)('user/:user_id'),
    __param(0, (0, common_1.Param)('user_id')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], ProductQuestionController.prototype, "findByUser", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductQuestionController.prototype, "getOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_product_question_dto_1.UpdateProductQuestionDto]),
    __metadata("design:returntype", Promise)
], ProductQuestionController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductQuestionController.prototype, "remove", null);
exports.ProductQuestionController = ProductQuestionController = __decorate([
    (0, common_1.Controller)('product-question'),
    __metadata("design:paramtypes", [product_question_service_1.ProductQuestionService])
], ProductQuestionController);
//# sourceMappingURL=product-question.controller.js.map