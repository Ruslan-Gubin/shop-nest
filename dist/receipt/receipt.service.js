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
exports.ReceiptService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const receipt_entity_1 = require("./entities/receipt.entity");
const product_service_1 = require("../product/product.service");
const product_stock_service_1 = require("../product-stock/product-stock.service");
const product_price_service_1 = require("../product-price/product-price.service");
let ReceiptService = class ReceiptService {
    receiptRepository;
    productService;
    productStockService;
    productPriceService;
    constructor(receiptRepository, productService, productStockService, productPriceService) {
        this.receiptRepository = receiptRepository;
        this.productService = productService;
        this.productStockService = productStockService;
        this.productPriceService = productPriceService;
    }
    async create(payload, userId) {
        if (payload.length === 0) {
            throw 'Добавьте хотя бы один товар';
        }
        const products = [];
        for (let i = 0; i < payload.length; i++) {
            const product = payload[i];
            let product_id = product.productId;
            if (typeof product_id === 'number') {
                if (typeof product.purchasePrice === 'number' &&
                    !Number.isNaN(product.purchasePrice)) {
                    await this.productService.update(product_id, {
                        purchase_price: product.purchasePrice,
                    });
                }
                for (const key in product.priceValues) {
                    const price = product.priceValues[key];
                    if (typeof price !== 'number')
                        continue;
                    const findPrice = await this.productPriceService.findByProductAndPriceType(product_id, Number(key));
                    if (findPrice) {
                        if (price === 0) {
                            await this.productPriceService.remove(findPrice.id);
                        }
                        else if (price > 0 && findPrice.price !== price) {
                            await this.productPriceService.update(findPrice.id, { price });
                        }
                    }
                    else {
                        if (price > 0) {
                            await this.productPriceService.create({
                                product_id,
                                price_type_id: Number(key),
                                price,
                            });
                        }
                    }
                }
                for (const key in product.stocks) {
                    const quantity = product.stocks[key];
                    if (typeof quantity !== 'number' || quantity <= 0)
                        continue;
                    const findStock = await this.productStockService.findByProductAndWarehouse(product_id, Number(key));
                    if (findStock) {
                        await this.productStockService.updateQuantity(findStock.id, findStock.quantity + quantity);
                    }
                    else {
                        await this.productStockService.create({
                            product_id,
                            warehouse_id: Number(key),
                            quantity,
                            reserved: 0,
                            in_stock: false,
                        });
                    }
                }
            }
            else {
                if (!product.name) {
                    throw 'Название товара обязательно для нового товара';
                }
                const newProduct = await this.productService.create({
                    name: product.name,
                    code: product.code || '',
                    purchase_price: typeof product.purchasePrice === 'number' &&
                        !Number.isNaN(product.purchasePrice)
                        ? product.purchasePrice
                        : 0,
                });
                product_id = newProduct.id;
                for (const key in product.priceValues) {
                    const price = product.priceValues[key];
                    if (typeof price === 'number' && price > 0) {
                        await this.productPriceService.create({
                            product_id,
                            price_type_id: Number(key),
                            price,
                        });
                    }
                }
                for (const key in product.stocks) {
                    const quantity = product.stocks[key];
                    if (typeof quantity === 'number' && quantity > 0) {
                        await this.productStockService.create({
                            product_id,
                            warehouse_id: Number(key),
                            quantity,
                            reserved: 0,
                            in_stock: false,
                        });
                    }
                }
            }
            products.push({
                product_id: product_id,
                stocks: product.stocks,
                prices: product.priceValues,
            });
        }
        return this.receiptRepository.save({
            user_id: userId,
            products,
        });
    }
    async findAll(page, limit, name) {
        const skip = (Number(page) - 1) * Number(limit);
        const queryBuilder = this.receiptRepository
            .createQueryBuilder('receipt')
            .skip(skip)
            .take(Number(limit))
            .orderBy('receipt.id', 'DESC');
        if (name) {
            const products = await this.productService.findBySearchQuery(name);
            const productIds = products.map((p) => p.id);
            if (!productIds.length) {
                return {
                    receipts: [],
                    totalCount: 0,
                    paginationPage: page,
                };
            }
            queryBuilder.andWhere(`EXISTS (
          SELECT 1 FROM jsonb_array_elements(receipt.products) AS p
          WHERE (p->>'product_id')::int IN (:...productIds)
        )`, { productIds });
        }
        const [receipts, totalCount] = await queryBuilder
            .getManyAndCount()
            .catch((error) => {
            throw `Не удалось получить список поступлений, ${error.message}`;
        });
        return { receipts, totalCount, paginationPage: page };
    }
    async findOne(id) {
        const receipt = await this.receiptRepository
            .findOne({
            where: { id },
        })
            .catch((error) => {
            throw `Не удалось получить поступление, ${error.message}`;
        });
        if (!receipt) {
            throw 'Не удалось получить поступление';
        }
        const ids = receipt.products.map((p) => p.product_id);
        const productInfoList = await this.productService.getReceiptProductInfo(ids);
        const productInfo = {};
        for (const p of productInfoList) {
            productInfo[p.id] = p.name;
        }
        return { receipt, productInfo };
    }
};
exports.ReceiptService = ReceiptService;
exports.ReceiptService = ReceiptService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(receipt_entity_1.Receipt)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        product_service_1.ProductService,
        product_stock_service_1.ProductStockService,
        product_price_service_1.ProductPriceService])
], ReceiptService);
//# sourceMappingURL=receipt.service.js.map