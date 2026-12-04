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
exports.PriceTypeService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const price_type_entity_1 = require("./entities/price-type.entity");
let PriceTypeService = class PriceTypeService {
    priceTypeRepository;
    constructor(priceTypeRepository) {
        this.priceTypeRepository = priceTypeRepository;
    }
    async create(createPriceTypeDto) {
        return this.priceTypeRepository.save(createPriceTypeDto).catch((error) => {
            throw `Не удалось добавить тип цены, ${error.message}`;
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
        return this.priceTypeRepository
            .find({
            skip,
            take: Number(limit),
            where: whereCondition,
            order: { id: 'DESC' },
        })
            .catch((error) => {
            throw `Не удалось получить список типов цен, ${error.message}`;
        });
    }
    async getAll() {
        return this.priceTypeRepository.find().catch((error) => {
            throw `Не удалось получить список типов цен, ${error.message}`;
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
        return this.priceTypeRepository
            .count({ where: whereCondition })
            .catch((error) => {
            throw `Не удалось получить общее количество типов цен, ${error.message}`;
        });
    }
    async findOne(id) {
        return this.priceTypeRepository
            .findOne({ where: { id } })
            .catch((error) => {
            throw `Не удалось получить тип цены, ${error.message}`;
        });
    }
    async update(id, updatePriceTypeDto) {
        return this.priceTypeRepository
            .update(id, {
            ...updatePriceTypeDto,
        })
            .catch((error) => {
            throw `Не удалось изменить тип цены, ${error.message}`;
        });
    }
    async remove(id) {
        await this.priceTypeRepository.delete(id).catch((error) => {
            throw `Не удалось удалить тип цены, ${error.message}`;
        });
    }
};
exports.PriceTypeService = PriceTypeService;
exports.PriceTypeService = PriceTypeService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(price_type_entity_1.PriceType)),
    __metadata("design:paramtypes", [Function])
], PriceTypeService);
//# sourceMappingURL=price-type.service.js.map