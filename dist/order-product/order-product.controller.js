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
exports.OrderProductController = void 0;
const common_1 = require("@nestjs/common");
const order_product_service_1 = require("./order-product.service");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const response_1 = require("../helpers/response");
const update_order_product_dto_1 = require("./dto/update-order-product.dto");
let OrderProductController = class OrderProductController {
    orderProductService;
    constructor(orderProductService) {
        this.orderProductService = orderProductService;
    }
    async findAll(order_id) {
        try {
            const id = typeof Number(order_id) === "number" && !Number.isNaN(Number(order_id))
                ? Number(order_id)
                : 0;
            const orderProducts = await this.orderProductService.findAll(id);
            return (0, response_1.responseData)(orderProducts, "success", [], "Список товаров заказа получен");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async findOne(id) {
        try {
            const orderProduct = await this.orderProductService.findOne(Number(id));
            return (0, response_1.responseData)(orderProduct, "success", [], "Товар заказа получен");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async update(id, updateOrderProductDto) {
        try {
            await this.orderProductService.update(Number(id), updateOrderProductDto);
            return (0, response_1.responseData)(null, "success", [], "Товар заказа успешно обновлен");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async remove(id) {
        try {
            await this.orderProductService.remove(Number(id));
            return (0, response_1.responseData)(null, "success", [], "Товар заказа успешно удален");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
};
exports.OrderProductController = OrderProductController;
__decorate([
    (0, common_1.Get)("order/:order_id"),
    __param(0, (0, common_1.Param)("order_id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], OrderProductController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(":id"),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], OrderProductController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(":id"),
    (0, roles_decorator_1.Roles)("admin"),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_order_product_dto_1.UpdateOrderProductDto]),
    __metadata("design:returntype", Promise)
], OrderProductController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, roles_decorator_1.Roles)("admin"),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], OrderProductController.prototype, "remove", null);
exports.OrderProductController = OrderProductController = __decorate([
    (0, common_1.Controller)("order-product"),
    __metadata("design:paramtypes", [order_product_service_1.OrderProductService])
], OrderProductController);
//# sourceMappingURL=order-product.controller.js.map