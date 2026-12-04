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
exports.ProductPriceService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const product_price_entity_1 = require("./entities/product-price.entity");
let ProductPriceService = class ProductPriceService {
    productPriceRepository;
    constructor(productPriceRepository) {
        this.productPriceRepository = productPriceRepository;
    }
    async create(createProductPriceDto) {
        return this.productPriceRepository
            .save(createProductPriceDto)
            .catch((error) => {
            throw `Не удалось добавить цену товара, ${error.message}`;
        });
    }
    async findAll(product_id) {
        return this.productPriceRepository
            .find({
            order: { id: 'DESC' },
            where: { product_id: Number(product_id) },
        })
            .catch((error) => {
            throw `Не удалось получить список цен товаров, ${error.message}`;
        });
    }
    async getProductPricesForUser(user_role, product_id) {
        const prices = await this.productPriceRepository
            .find({
            order: { id: 'DESC' },
            where: { product_id: Number(product_id) },
            select: ['price_type_id', 'price', 'price_type'],
            relations: ['price_type'],
        })
            .catch((error) => {
            throw `Не удалось получить список цен товаров, ${error.message}`;
        });
        return this.getProductUserPrices(prices, user_role);
    }
    getProductUserPrices(prices, user_role) {
        const pricesData = [];
        let bestPrice = 0;
        let bestPriceIndex = null;
        const isRoleForBestPrice = user_role === 'admin' ||
            user_role === 'moderator' ||
            user_role === 'wholesaler';
        for (let i = 0; i < prices.length; i++) {
            const item = prices[i];
            const itemPrice = item.price;
            if (isRoleForBestPrice) {
                if ((itemPrice && !bestPrice) ||
                    (itemPrice && bestPrice && itemPrice < bestPrice)) {
                    bestPrice = itemPrice;
                    bestPriceIndex = i;
                }
            }
            else {
                if (itemPrice && prices[i].price_type.isPublic) {
                    pricesData.push({
                        price: item.price,
                        minQuantity: item.price_type.minQuantity,
                    });
                }
            }
        }
        if (isRoleForBestPrice && typeof bestPriceIndex === 'number') {
            if (prices[bestPriceIndex]) {
                pricesData.push({
                    price: prices[bestPriceIndex].price,
                    minQuantity: prices[bestPriceIndex].price_type.minQuantity,
                });
            }
        }
        return pricesData;
    }
    async findOne(id) {
        return this.productPriceRepository
            .findOne({
            where: { id },
        })
            .catch((error) => {
            throw `Не удалось получить цену товара, ${error.message}`;
        });
    }
    async findByProductAndPriceType(productId, priceTypeId) {
        return this.productPriceRepository
            .findOne({
            where: { product_id: productId, price_type_id: priceTypeId },
        })
            .catch((error) => {
            throw `Не удалось получить цену товара, ${error.message}`;
        });
    }
    async update(id, updateProductPriceDto) {
        return this.productPriceRepository
            .update(id, {
            ...updateProductPriceDto,
        })
            .catch((error) => {
            throw `Не удалось изменить цену товара, ${error.message}`;
        });
    }
    async remove(id) {
        await this.productPriceRepository.delete(id).catch((error) => {
            throw `Не удалось удалить цену товара, ${error.message}`;
        });
    }
    async getCurrentPrice(product_id, quantity, user_role) {
        let price = 0;
        const prices = await this.productPriceRepository
            .find({
            where: { product_id },
            select: ['price_type_id', 'price', 'price_type'],
            relations: ['price_type'],
        })
            .catch((error) => {
            throw `Не удалось получить список цен товаров, ${error.message}`;
        });
        for (let i = 0; i < prices.length; i++) {
            const itemPrice = prices[i].price ?? 0;
            if (user_role === 'admin' ||
                user_role === 'moderator' ||
                user_role === 'wholesaler') {
                if ((itemPrice && !price) ||
                    (itemPrice && price && itemPrice < price)) {
                    price = itemPrice;
                }
            }
            else {
                const minQuantity = prices[i].price_type.minQuantity ?? 1;
                if (prices[i].price_type.isPublic &&
                    quantity >= minQuantity &&
                    ((itemPrice && !price) || (itemPrice && price && itemPrice < price))) {
                    price = itemPrice;
                }
            }
        }
        return price;
    }
};
exports.ProductPriceService = ProductPriceService;
exports.ProductPriceService = ProductPriceService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(product_price_entity_1.ProductPrice)),
    __metadata("design:paramtypes", [Function])
], ProductPriceService);
//# sourceMappingURL=product-price.service.js.map