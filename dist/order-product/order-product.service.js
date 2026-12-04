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
exports.OrderProductService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const order_product_entity_1 = require("./entities/order-product.entity");
let OrderProductService = class OrderProductService {
    orderProductRepository;
    constructor(orderProductRepository) {
        this.orderProductRepository = orderProductRepository;
    }
    async create(payload) {
        return this.orderProductRepository
            .save({
            ...payload,
            reservations: payload.reservations ?? [],
        })
            .catch((error) => {
            throw `Не удалось добавить товар в заказ, ${error.message}`;
        });
    }
    async getAll() {
        return this.orderProductRepository.find().catch((error) => {
            throw `Не удалось получить список товаров заказа, ${error.message}`;
        });
    }
    async findAll(order_id) {
        return this.orderProductRepository
            .find({
            order: { id: "DESC" },
            where: { order_id: Number(order_id) },
        })
            .catch((error) => {
            throw `Не удалось получить список товаров заказа, ${error.message}`;
        });
    }
    async findOne(id) {
        return this.orderProductRepository
            .findOne({
            where: { id },
        })
            .catch((error) => {
            throw `Не удалось получить товар заказа, ${error.message}`;
        });
    }
    async update(id, updateOrderProductDto) {
        return this.orderProductRepository.update(id, updateOrderProductDto).catch((error) => {
            throw `Не удалось изменить товар заказа, ${error.message}`;
        });
    }
    async setShortageStocks(shortage_stocks) {
        const productsUpdate = new Map();
        for (const item of shortage_stocks) {
            let orderProduct = null;
            if (productsUpdate.has(item.id)) {
                orderProduct = productsUpdate.get(item.id);
            }
            else {
                const product = await this.findOne(item.id);
                if (product) {
                    productsUpdate.set(product.id, product);
                    orderProduct = productsUpdate.get(product.id);
                }
            }
            if (!orderProduct) {
                throw `Товар заказа с ID ${item.id} не найден.`;
            }
            if (item.quantity > orderProduct.quantity) {
                throw `Количество ${item.quantity} для товара заказа ${item.id} не может превышать заказанное ${orderProduct.quantity}`;
            }
            const reservation = orderProduct.reservations.find((el) => el.stock_id === item.stock_id && el.warehouse_id === item.warehouse_id);
            if (!reservation) {
                throw `Остаток ${item.stock_id} на складе ${item.warehouse_id} не участвует в резервациях товара заказа ${item.id}`;
            }
            const prevShortageItem = orderProduct.shortage_stocks.find((el) => el.stock_id === item.stock_id && el.warehouse_id === item.warehouse_id);
            if (prevShortageItem && item.quantity === reservation.quantity) {
                orderProduct.shortage_stocks = orderProduct.shortage_stocks.filter((el) => el.stock_id !== item.stock_id && el.warehouse_id !== item.warehouse_id);
            }
            else if (!prevShortageItem) {
                orderProduct.shortage_stocks.push({
                    stock_id: item.stock_id,
                    warehouse_id: item.warehouse_id,
                    quantity: item.quantity,
                });
            }
            else {
                prevShortageItem.quantity = item.quantity;
            }
        }
        for (const product of productsUpdate.values()) {
            await this.update(product.id, {
                shortage_stocks: product.shortage_stocks,
            });
        }
    }
    async remove(id) {
        await this.orderProductRepository.delete(id).catch((error) => {
            throw `Не удалось удалить товар заказа, ${error.message}`;
        });
    }
    async hasShortage(order_id) {
        return this.findAll(order_id)
            .then((response) => response.some((el) => Array.isArray(el.shortage_stocks) && el.shortage_stocks.length > 0))
            .catch(() => false);
    }
};
exports.OrderProductService = OrderProductService;
exports.OrderProductService = OrderProductService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_product_entity_1.OrderProduct)),
    __metadata("design:paramtypes", [Function])
], OrderProductService);
//# sourceMappingURL=order-product.service.js.map