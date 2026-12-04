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
exports.ProductStockService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const product_stock_entity_1 = require("./entities/product-stock.entity");
const order_product_entity_1 = require("../order-product/entities/order-product.entity");
const haversine_1 = require("../helpers/haversine");
let ProductStockService = class ProductStockService {
    productStockRepository;
    constructor(productStockRepository) {
        this.productStockRepository = productStockRepository;
    }
    async reservedProductsForOrder(product_id, quantity, lng, lat) {
        const stocks = await this.findByFromReservedOrder(product_id);
        if (typeof lng === 'number' && typeof lat === 'number') {
            stocks.sort((a, b) => {
                const distA = (0, haversine_1.haversine)(lat, lng, a.warehouse.address?.lat ?? 0, a.warehouse.address?.lng ?? 0);
                const distB = (0, haversine_1.haversine)(lat, lng, b.warehouse.address?.lat ?? 0, b.warehouse.address?.lng ?? 0);
                return distA - distB;
            });
        }
        let needQuantity = quantity;
        const reservations = [];
        for (let i = 0; i < stocks.length; i++) {
            const stock = stocks[i];
            const available = stock ? stock.quantity - stock.reserved : 0;
            if (needQuantity === 0)
                break;
            if (stock && stock.in_stock) {
                reservations.push({
                    stock_id: stock.id,
                    warehouse_id: stock.warehouse.id,
                    quantity: needQuantity,
                });
                await this.productStockRepository.update(stock.id, {
                    reserved: stock.reserved + needQuantity,
                });
                needQuantity = 0;
                break;
            }
            if (stock && needQuantity > 0 && available > 0) {
                if (available >= needQuantity) {
                    reservations.push({
                        stock_id: stock.id,
                        warehouse_id: stock.warehouse.id,
                        quantity: needQuantity,
                    });
                    await this.productStockRepository.update(stock.id, {
                        reserved: stock.reserved + needQuantity,
                    });
                    needQuantity = 0;
                    break;
                }
                else {
                    needQuantity -= available;
                    reservations.push({
                        stock_id: stock.id,
                        warehouse_id: stock.warehouse.id,
                        quantity: available,
                    });
                    await this.productStockRepository.update(stock.id, {
                        reserved: stock.reserved + available,
                    });
                }
            }
        }
        return reservations;
    }
    async create(payload) {
        return await this.productStockRepository
            .save({
            quantity: payload.quantity,
            in_stock: payload.in_stock,
            reserved: payload.reserved || 0,
            warehouse: { id: payload.warehouse_id },
            product: { id: payload.product_id },
        })
            .catch((error) => {
            throw `Не удалось добавить остатки товара, ${error.message}`;
        });
    }
    async findAll(page, limit, product_id, warehouse_id) {
        const skip = (Number(page) - 1) * Number(limit);
        const whereCondition = {};
        if (product_id) {
            whereCondition.product = {
                id: product_id,
            };
        }
        if (warehouse_id) {
            whereCondition.warehouse = {
                id: warehouse_id,
            };
        }
        return this.productStockRepository
            .find({
            skip,
            take: Number(limit),
            relations: ['warehouse', 'product'],
            where: whereCondition,
            order: { id: 'DESC' },
        })
            .catch((error) => {
            throw `Не удалось получить список остатков товаров, ${error.message}`;
        });
    }
    async getTotalCount(product_id, warehouse_id) {
        const whereCondition = {};
        if (product_id) {
            whereCondition.product = {
                id: product_id,
            };
        }
        if (warehouse_id) {
            whereCondition.warehouse = {
                id: warehouse_id,
            };
        }
        return this.productStockRepository
            .count({ where: whereCondition })
            .catch((error) => {
            throw `Не удалось получить общее количество остатков товаров, ${error.message}`;
        });
    }
    async findOne(id) {
        return this.productStockRepository
            .findOne({
            where: { id },
        })
            .catch((error) => {
            throw `Не удалось получить остатки товара, ${error.message}`;
        });
    }
    async findByProductId(product_id) {
        return this.productStockRepository
            .find({
            relations: ['product', 'warehouse'],
            where: { product: { id: product_id } },
        })
            .catch((error) => {
            throw `Не удалось получить остатки товара по ID продукта, ${error.message}`;
        });
    }
    async findByFromReservedOrder(product_id) {
        return this.productStockRepository
            .find({
            relations: ['warehouse', 'warehouse.address'],
            where: { product: { id: product_id } },
        })
            .catch((error) => {
            throw `Не удалось получить остатки товара по ID продукта, ${error.message}`;
        });
    }
    async findByProductAndWarehouse(product_id, warehouse_id) {
        return this.productStockRepository
            .findOne({
            where: {
                product: { id: product_id },
                warehouse: { id: warehouse_id },
            },
            relations: ['warehouse'],
        })
            .catch((error) => {
            throw `Не удалось получить остаток товара на складе, ${error.message}`;
        });
    }
    async checkStockAvailability(items) {
        const availability = [];
        for (const item of items) {
            const { available, accounting } = await this.getProductAvailable(item.product_id);
            if (accounting && available < item.quantity) {
                availability.push({
                    product_id: item.product_id,
                    available: available,
                });
            }
        }
        return availability;
    }
    async getProductAvailable(product_id) {
        const stocks = await this.findByProductId(product_id);
        return this.getStockParams(stocks);
    }
    getStockParams(stocks) {
        let available = 0;
        let accounting = true;
        for (const stock of stocks) {
            if (stock.in_stock) {
                accounting = false;
                continue;
            }
            available += stock.quantity - stock.reserved;
        }
        return { available, accounting };
    }
    async getManyProductAvailable(products) {
        const stocks = {};
        for (const product_id of products) {
            stocks[String(product_id)] = await this.getProductAvailable(product_id);
        }
        return stocks;
    }
    async getStocksByOrderId(orderId) {
        return this.productStockRepository
            .createQueryBuilder('ps')
            .innerJoin(order_product_entity_1.OrderProduct, 'op', 'op.product_id = ps.product_id')
            .where('op.order_id = :orderId', { orderId })
            .leftJoinAndSelect('ps.warehouse', 'warehouse')
            .leftJoinAndSelect('ps.product', 'product')
            .getMany()
            .catch((error) => {
            throw `Не удалось получить остатки товаров по заказу, ${error.message}`;
        });
    }
    async findByWarehouseId(warehouse_id) {
        return this.productStockRepository
            .find({
            where: { warehouse: { id: warehouse_id } },
        })
            .catch((error) => {
            throw `Не удалось получить остатки товара по ID склада, ${error.message}`;
        });
    }
    async decrementQuantityAndReserved(id, amount) {
        const stock = await this.findOne(id);
        if (!stock)
            throw 'Остатки товара не найдены';
        return this.productStockRepository
            .update(id, {
            quantity: stock.quantity - amount,
            reserved: stock.reserved - amount,
        })
            .catch((error) => {
            throw `Не удалось уменьшить количество и резерв товара, ${error.message}`;
        });
    }
    async incrementQuantityAndReserved(id, amount) {
        const stock = await this.findOne(id);
        if (!stock)
            throw 'Остатки товара не найдены';
        return this.productStockRepository
            .update(id, {
            quantity: stock.quantity + amount,
            reserved: stock.reserved + amount,
        })
            .catch((error) => {
            throw `Не удалось увеличить количество и резерв товара, ${error.message}`;
        });
    }
    async update(id, updateProductStockDto) {
        return this.productStockRepository
            .update(id, updateProductStockDto)
            .catch((error) => {
            throw `Не удалось обновить остатки товара, ${error.message}`;
        });
    }
    async updateQuantity(id, quantity) {
        return this.productStockRepository
            .update(id, { quantity })
            .catch((error) => {
            throw `Не удалось обновить количество остатков товара, ${error.message}`;
        });
    }
    async incrementReserved(id, amount) {
        const stock = await this.findOne(id);
        if (!stock) {
            throw 'Остатки товара не найдены';
        }
        const reserved = stock.reserved;
        const quantity = stock.quantity;
        if (!stock.in_stock && quantity - reserved < amount) {
            throw `Недостаточно свободных остатков для резервирования для остатка (${id})`;
        }
        return this.productStockRepository
            .update(id, {
            reserved: reserved + amount,
        })
            .catch((error) => {
            throw `Не удалось зарезервировать товар, ${error.message}`;
        });
    }
    async changeReserved(id, reserved) {
        await this.productStockRepository.update(id, { reserved });
    }
    async decrementReserved(id, amount) {
        const stock = await this.findOne(id);
        if (!stock) {
            throw 'Остатки товара не найдены';
        }
        const reserved = stock.reserved;
        if (reserved < amount) {
            throw `Невозможно снять с резерва больше, чем зарезервировано для остатка ${id}`;
        }
        return this.productStockRepository
            .update(id, {
            reserved: reserved - amount,
        })
            .catch((error) => {
            throw `Не удалось снять резерв с товара, ${error.message}`;
        });
    }
    async remove(id) {
        return this.productStockRepository.delete(id).catch((error) => {
            throw `Не удалось удалить остатки товара, ${error.message}`;
        });
    }
};
exports.ProductStockService = ProductStockService;
exports.ProductStockService = ProductStockService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(product_stock_entity_1.ProductStock)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ProductStockService);
//# sourceMappingURL=product-stock.service.js.map