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
exports.PriceRangeService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const price_range_entity_1 = require("./entities/price-range.entity");
let PriceRangeService = class PriceRangeService {
    priceRangeRepository;
    constructor(priceRangeRepository) {
        this.priceRangeRepository = priceRangeRepository;
    }
    async create(createDto) {
        if (createDto.price_to < createDto.price_from) {
            throw "Цена 'до' должна быть больше цены 'от'";
        }
        const existingRanges = await this.findAll();
        for (const range of existingRanges) {
            const a = createDto.price_from;
            const b = createDto.price_to;
            const c = range.price_from;
            const d = range.price_to;
            if (a <= d && b >= c) {
                throw `Диапазон пересекается с существующим [${c} - ${d}]`;
            }
        }
        return this.priceRangeRepository.save(createDto).catch((error) => {
            throw `Не удалось добавить диапазон, ${error.message}`;
        });
    }
    async findAll(range) {
        const queryBuilder = this.priceRangeRepository
            .createQueryBuilder('priceRange')
            .orderBy('priceRange.price_from', 'ASC');
        if (range !== undefined) {
            queryBuilder.where('priceRange.price_from <= :range AND priceRange.price_to >= :range', {
                range,
            });
        }
        return queryBuilder.getMany().catch((error) => {
            throw `Не удалось получить список диапазонов, ${error.message}`;
        });
    }
    async findOne(id) {
        return this.priceRangeRepository
            .findOne({ where: { id } })
            .catch((error) => {
            throw `Не удалось получить диапазон, ${error.message}`;
        });
    }
    async update(id, updateDto) {
        if (updateDto.price_from !== undefined ||
            updateDto.price_to !== undefined) {
            const existingRanges = await this.findAll();
            const currentRange = existingRanges.find((r) => r.id === id);
            if (currentRange) {
                const newFrom = updateDto.price_from ?? currentRange.price_from;
                const newTo = updateDto.price_to ?? currentRange.price_to;
                for (const range of existingRanges) {
                    if (range.id === id)
                        continue;
                    const a = newFrom;
                    const b = newTo;
                    const c = range.price_from;
                    const d = range.price_to;
                    if (a <= d && b >= c) {
                        throw `Диапазон пересекается с существующим [${c} - ${d}]`;
                    }
                }
            }
        }
        return this.priceRangeRepository.update(id, updateDto).catch((error) => {
            throw `Не удалось изменить диапазон, ${error.message}`;
        });
    }
    async remove(id) {
        await this.priceRangeRepository.delete(id).catch((error) => {
            throw `Не удалось удалить диапазон, ${error.message}`;
        });
    }
};
exports.PriceRangeService = PriceRangeService;
exports.PriceRangeService = PriceRangeService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(price_range_entity_1.PriceRange)),
    __metadata("design:paramtypes", [Function])
], PriceRangeService);
//# sourceMappingURL=price-range.service.js.map