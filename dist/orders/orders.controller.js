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
exports.OrdersController = void 0;
const common_1 = require("@nestjs/common");
const orders_service_1 = require("./orders.service");
const create_order_dto_1 = require("./dto/create-order.dto");
const update_order_dto_1 = require("./dto/update-order.dto");
const ship_order_dto_1 = require("./dto/ship-order.dto");
const set_shortage_dto_1 = require("../order-product/dto/set-shortage.dto");
const reject_order_dto_1 = require("./dto/reject-order.dto");
const sales_by_payment_dto_1 = require("./dto/sales-by-payment.dto");
const response_1 = require("../helpers/response");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const roles_guard_1 = require("../auth/guards/roles.guard");
const public_decorator_1 = require("../auth/decorators/public.decorator");
const optional_jwt_auth_guard_1 = require("../auth/guards/optional-jwt-auth.guard");
let OrdersController = class OrdersController {
    ordersService;
    constructor(ordersService) {
        this.ordersService = ordersService;
    }
    async create(createOrderDto, user) {
        try {
            const order = await this.ordersService.create({
                ...createOrderDto,
                create_user_id: user.sub,
                user_role: user.role,
            });
            return (0, response_1.responseData)(order, 'success', [], 'Заказ успешно создан');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findAll(page, limit, order_number, status) {
        try {
            const [orders, totalCount] = await this.ordersService.findAll(page, limit, 0, order_number, status);
            return (0, response_1.responseData)({ orders, totalCount, paginationPage: page }, 'success', [], 'Список заказов получен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findAllClient(page, limit, user, view, order_number) {
        try {
            if (!user || !user.role) {
                throw 'Не удалось распознать пользователя';
            }
            const statuses = orders_service_1.VIEW_STATUSES[view ?? 'orders'] || orders_service_1.VIEW_STATUSES[0];
            const [orders, totalCount] = await this.ordersService.findAll(page, limit, user.sub, order_number, undefined, statuses);
            return (0, response_1.responseData)({ orders, totalCount, paginationPage: page }, 'success', [], 'Список заказов получен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async getClientCounts(user) {
        try {
            if (!user || !user.role) {
                throw 'Не удалось распознать пользователя';
            }
            const counts = await this.ordersService.getClientCounts(user.sub);
            return (0, response_1.responseData)({
                orders: counts?.orders_count ?? 0,
                purchases: counts?.purchases_count ?? 0,
                waiting: counts?.waiting_count ?? 0,
            }, 'success', [], 'Количество заказов получено');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async getStats() {
        try {
            const stats = await this.ordersService.getStats();
            return (0, response_1.responseData)(stats, 'success', [], 'Статистика получена');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async getSalesByPayment(dto) {
        try {
            const result = await this.ordersService.getSalesByPayment(dto.from, dto.to);
            return (0, response_1.responseData)(result, 'success', [], 'Продажи по способам оплаты получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findByUser(user_id, page, limit) {
        try {
            const limitNum = limit ? parseInt(limit, 10) : 10;
            const pageNum = page ? parseInt(page, 10) : 1;
            const [orders, totalCount] = await this.ordersService.findByUserId(Number(user_id), pageNum, limitNum);
            return (0, response_1.responseData)({ orders, totalCount, paginationPage: pageNum }, 'success', [], 'Заказы пользователя получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findOne(id) {
        try {
            const order = await this.ordersService.findOne(Number(id));
            return (0, response_1.responseData)(order, 'success', [], 'Заказ получен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async ship(shipOrderDto) {
        try {
            await this.ordersService.ship(shipOrderDto);
            return (0, response_1.responseData)(null, 'success', [], 'Перемещение для заказа успешно сформированы');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async setShortageStocks(id, dto) {
        try {
            await this.ordersService.setShortageStocks(Number(id), dto.items);
            return (0, response_1.responseData)(null, 'success', [], 'Запрос на изменение остатков обновлен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async acceptShortage(id, user) {
        try {
            await this.ordersService.acceptShortage(Number(id), user.sub, user.role);
            return (0, response_1.responseData)(null, 'success', [], 'Изменения по остаткам приняты');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async changeStatus(id) {
        try {
            await this.ordersService.changeStatus(Number(id));
            return (0, response_1.responseData)(null, 'success', [], 'Статус заказа изменён');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async rejectOrder(id, payload, user) {
        try {
            await this.ordersService.rejectOrder(Number(id), payload.rejected_reason, user.sub, user.role);
            return (0, response_1.responseData)(null, 'success', [], 'Заказ отменён');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async update(id, updateOrderDto) {
        try {
            await this.ordersService.update(Number(id), updateOrderDto);
            return (0, response_1.responseData)(null, 'success', [], 'Заказ успешно изменен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async delete(id) {
        try {
            await this.ordersService.delete(Number(id));
            return (0, response_1.responseData)(null, 'success', [], 'Заказ успешно удален');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
};
exports.OrdersController = OrdersController;
__decorate([
    (0, common_1.Post)('create'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_order_dto_1.CreateOrderDto, Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, roles_decorator_1.Roles)('admin', 'moderator'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('order_number')),
    __param(3, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "findAll", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    (0, common_1.Get)('all-client'),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __param(3, (0, common_1.Query)('view')),
    __param(4, (0, common_1.Query)('order_number')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, String, String]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "findAllClient", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('order-client-counts'),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "getClientCounts", null);
__decorate([
    (0, common_1.Get)('stats'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "getStats", null);
__decorate([
    (0, common_1.Get)('sales-by-payment'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [sales_by_payment_dto_1.SalesByPaymentDto]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "getSalesByPayment", null);
__decorate([
    (0, common_1.Get)('user/:user_id'),
    __param(0, (0, common_1.Param)('user_id')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "findByUser", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)('ship'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ship_order_dto_1.ShipOrderDto]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "ship", null);
__decorate([
    (0, common_1.Patch)('shortage/:id'),
    (0, roles_decorator_1.Roles)('admin', 'moderator'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, set_shortage_dto_1.SetShortageDto]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "setShortageStocks", null);
__decorate([
    (0, common_1.Post)('accept-shortage/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "acceptShortage", null);
__decorate([
    (0, common_1.Post)('change-status/:id'),
    (0, roles_decorator_1.Roles)('admin', 'moderator'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "changeStatus", null);
__decorate([
    (0, common_1.Patch)('reject/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, reject_order_dto_1.RejectOrderDto, Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "rejectOrder", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_order_dto_1.UpdateOrderDto]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "delete", null);
exports.OrdersController = OrdersController = __decorate([
    (0, common_1.Controller)('orders'),
    __metadata("design:paramtypes", [orders_service_1.OrdersService])
], OrdersController);
//# sourceMappingURL=orders.controller.js.map