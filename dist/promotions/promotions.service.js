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
exports.PromotionsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const promotion_entity_1 = require("./entities/promotion.entity");
let PromotionsService = class PromotionsService {
    promotionRepository;
    constructor(promotionRepository) {
        this.promotionRepository = promotionRepository;
    }
    async getPromotionForOrder() {
        const promotions = await this.findActive();
        let discount_percent = 0;
        let discount_name = '';
        for (let i = 0; i < promotions.length; i++) {
            const percent = promotions[i].percent;
            if (discount_percent < percent) {
                discount_percent = percent;
                discount_name = promotions[i].name;
            }
        }
        return { discount_name, discount_percent };
    }
    async create(createPromotionDto) {
        const dateFrom = new Date(createPromotionDto.date_from);
        const dateTo = new Date(createPromotionDto.date_to);
        const overlappingPromotions = await this.promotionRepository
            .createQueryBuilder('promotion')
            .where('promotion.date_from <= :dateTo', { dateTo })
            .andWhere('promotion.date_to >= :dateFrom', { dateFrom })
            .getMany();
        if (overlappingPromotions.length > 0) {
            throw 'Даты акции перекрываются с существующей активной акцией';
        }
        return this.promotionRepository.save(createPromotionDto).catch((error) => {
            throw `Не удалось добавить акцию, ${error.message}`;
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
        return this.promotionRepository
            .find({
            skip,
            take: Number(limit),
            where: whereCondition,
            order: { created_at: 'DESC' },
        })
            .catch((error) => {
            throw `Не удалось получить список акций, ${error.message}`;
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
        return this.promotionRepository
            .count({ where: whereCondition })
            .catch((error) => {
            throw `Не удалось получить общее количество акций, ${error.message}`;
        });
    }
    async findOne(id) {
        return this.promotionRepository
            .findOne({ where: { id } })
            .catch((error) => {
            throw `Не удалось получить акцию, ${error.message}`;
        });
    }
    async findActive() {
        const now = new Date();
        return this.promotionRepository
            .find({
            where: {
                date_from: (0, typeorm_2.LessThanOrEqual)(now),
                date_to: (0, typeorm_2.MoreThanOrEqual)(now),
            },
        })
            .catch((error) => {
            throw `Не удалось получить активные акции, ${error.message}`;
        });
    }
    async update(id, updatePromotionDto) {
        const dateFrom = updatePromotionDto.date_from
            ? new Date(updatePromotionDto.date_from)
            : null;
        const dateTo = updatePromotionDto.date_to
            ? new Date(updatePromotionDto.date_to)
            : null;
        if (dateFrom && dateTo) {
            const overlappingPromotions = await this.promotionRepository
                .createQueryBuilder('promotion')
                .where('promotion.id != :id', { id })
                .andWhere('promotion.date_from <= :dateTo', { dateTo })
                .andWhere('promotion.date_to >= :dateFrom', { dateFrom })
                .getMany();
            if (overlappingPromotions.length > 0) {
                throw 'Даты акции перекрываются с существующей активной акцией';
            }
        }
        return this.promotionRepository
            .update(id, {
            ...updatePromotionDto,
        })
            .catch((error) => {
            throw `Не удалось изменить акцию, ${error.message}`;
        });
    }
    async remove(id) {
        await this.promotionRepository.delete(id).catch((error) => {
            throw `Не удалось удалить акцию, ${error.message}`;
        });
    }
};
exports.PromotionsService = PromotionsService;
exports.PromotionsService = PromotionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(promotion_entity_1.Promotion)),
    __metadata("design:paramtypes", [Function])
], PromotionsService);
//# sourceMappingURL=promotions.service.js.map