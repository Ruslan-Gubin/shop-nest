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
exports.CartDiscountsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const cart_discount_entity_1 = require("./entities/cart-discount.entity");
let CartDiscountsService = class CartDiscountsService {
    cartDiscountRepository;
    constructor(cartDiscountRepository) {
        this.cartDiscountRepository = cartDiscountRepository;
    }
    async getCartDiscountForOrder(total, role) {
        const cartDiscounts = await this.findActive(role);
        let discount_percent = 0;
        let discount_name = '';
        for (let i = 0; i < cartDiscounts.length; i++) {
            const minSum = cartDiscounts[i].min_sum;
            const percent = cartDiscounts[i].percent;
            if (total >= minSum && discount_percent < percent) {
                discount_percent = percent;
                discount_name = cartDiscounts[i].name;
            }
        }
        return { discount_name, discount_percent };
    }
    async create(createCartDiscountDto) {
        return this.cartDiscountRepository
            .save(createCartDiscountDto)
            .catch((error) => {
            throw `Не удалось добавить скидку на корзину, ${error.message}`;
        });
    }
    async findAll(page, limit, name, created_user_id) {
        const skip = (Number(page) - 1) * Number(limit);
        const whereCondition = {};
        if (name) {
            whereCondition.name = (0, typeorm_2.ILike)(`%${name}%`);
        }
        if (created_user_id) {
            whereCondition.created_user_id = created_user_id;
        }
        return this.cartDiscountRepository
            .find({
            skip,
            take: Number(limit),
            where: whereCondition,
            order: { id: 'DESC' },
        })
            .catch((error) => {
            throw `Не удалось получить список скидок на корзину, ${error.message}`;
        });
    }
    async getTotalCount(name, created_user_id) {
        const whereCondition = {};
        if (name) {
            whereCondition.name = (0, typeorm_2.ILike)(`%${name}%`);
        }
        if (created_user_id) {
            whereCondition.created_user_id = created_user_id;
        }
        return this.cartDiscountRepository
            .count({ where: whereCondition })
            .catch((error) => {
            throw `Не удалось получить общее количество скидок на корзину, ${error.message}`;
        });
    }
    async findOne(id) {
        return this.cartDiscountRepository
            .findOne({ where: { id } })
            .catch((error) => {
            throw `Не удалось получить скидку на корзину, ${error.message}`;
        });
    }
    async findActive(role) {
        const applyToValues = role === 'user'
            ? ['all', 'retail']
            : role === 'admin' || role === 'moderator' || role === 'wholesaler'
                ? ['all', 'wholesale']
                : ['all'];
        return this.cartDiscountRepository
            .find({ where: { is_active: true, apply_to: (0, typeorm_2.In)(applyToValues) } })
            .catch((error) => {
            throw `Не удалось получить активные скидки на корзину, ${error.message}`;
        });
    }
    async update(id, updateCartDiscountDto) {
        return this.cartDiscountRepository
            .update(id, {
            ...updateCartDiscountDto,
        })
            .catch((error) => {
            throw `Не удалось изменить скидку на корзину, ${error.message}`;
        });
    }
    async remove(id) {
        await this.cartDiscountRepository.delete(id).catch((error) => {
            throw `Не удалось удалить скидку на корзину, ${error.message}`;
        });
    }
};
exports.CartDiscountsService = CartDiscountsService;
exports.CartDiscountsService = CartDiscountsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(cart_discount_entity_1.CartDiscount)),
    __metadata("design:paramtypes", [Function])
], CartDiscountsService);
//# sourceMappingURL=cart-discounts.service.js.map