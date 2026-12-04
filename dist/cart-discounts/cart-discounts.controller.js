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
exports.CartDiscountsController = void 0;
const common_1 = require("@nestjs/common");
const cart_discounts_service_1 = require("./cart-discounts.service");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const response_1 = require("../helpers/response");
const create_cart_discount_dto_1 = require("./dto/create-cart-discount.dto");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
const public_decorator_1 = require("../auth/decorators/public.decorator");
const optional_jwt_auth_guard_1 = require("../auth/guards/optional-jwt-auth.guard");
let CartDiscountsController = class CartDiscountsController {
    cartDiscountsService;
    constructor(cartDiscountsService) {
        this.cartDiscountsService = cartDiscountsService;
    }
    async create(createCartDiscountDto, user) {
        try {
            const cartDiscount = await this.cartDiscountsService.create({
                ...createCartDiscountDto,
                created_user_id: user.sub,
            });
            return (0, response_1.responseData)(cartDiscount, 'success', [], 'Скидка на корзину успешно добавлена');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findAll(page, limit, name) {
        try {
            const cartDiscounts = await this.cartDiscountsService.findAll(page, limit, name);
            const totalCount = await this.cartDiscountsService.getTotalCount(name);
            return (0, response_1.responseData)({ cartDiscounts, totalCount, paginationPage: page }, 'success', [], 'Список скидок на корзину получен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findActive(user) {
        try {
            const cartDiscounts = await this.cartDiscountsService.findActive(user?.role ? user.role : 'user');
            return (0, response_1.responseData)(cartDiscounts, 'success', [], 'Список активных скидок на корзину получен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findOne(id) {
        try {
            const cartDiscount = await this.cartDiscountsService.findOne(Number(id));
            return (0, response_1.responseData)(cartDiscount, 'success', [], 'Скидка на корзину получена');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async update(id, updateCartDiscountDto) {
        try {
            await this.cartDiscountsService.update(Number(id), updateCartDiscountDto);
            return (0, response_1.responseData)(null, 'success', [], 'Скидка на корзину успешно обновлена');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async remove(id) {
        try {
            await this.cartDiscountsService.remove(Number(id));
            return (0, response_1.responseData)(null, 'success', [], 'Скидка на корзину успешно удалена');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
};
exports.CartDiscountsController = CartDiscountsController;
__decorate([
    (0, common_1.Post)('create'),
    (0, roles_decorator_1.Roles)('admin'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_cart_discount_dto_1.CreateCartDiscountDto, Object]),
    __metadata("design:returntype", Promise)
], CartDiscountsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(''),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('name')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], CartDiscountsController.prototype, "findAll", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    (0, common_1.Get)('active'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CartDiscountsController.prototype, "findActive", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CartDiscountsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, roles_decorator_1.Roles)('admin'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_cart_discount_dto_1.CreateCartDiscountDto]),
    __metadata("design:returntype", Promise)
], CartDiscountsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, roles_decorator_1.Roles)('admin'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CartDiscountsController.prototype, "remove", null);
exports.CartDiscountsController = CartDiscountsController = __decorate([
    (0, common_1.Controller)('cart-discounts'),
    __metadata("design:paramtypes", [cart_discounts_service_1.CartDiscountsService])
], CartDiscountsController);
//# sourceMappingURL=cart-discounts.controller.js.map