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
exports.SpecificationsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const specification_entity_1 = require("./entities/specification.entity");
let SpecificationsService = class SpecificationsService {
    specificationRepository;
    constructor(specificationRepository) {
        this.specificationRepository = specificationRepository;
    }
    async create(createSpecificationDto) {
        return this.specificationRepository
            .save(createSpecificationDto)
            .catch((error) => {
            throw `Не удалось добавить характеристику, ${error.message}`;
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
        return this.specificationRepository
            .find({
            skip,
            take: Number(limit),
            where: whereCondition,
            order: { id: 'DESC' },
        })
            .catch((error) => {
            throw `Не удалось получить список характеристик, ${error.message}`;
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
        return this.specificationRepository
            .count({ where: whereCondition })
            .catch((error) => {
            throw `Не удалось получить общее количество характеристик, ${error.message}`;
        });
    }
    async findByName(name) {
        return this.specificationRepository
            .findOne({ where: { name } })
            .catch((error) => {
            throw `Не удалось получить характеристику, ${error.message}`;
        });
    }
    async findOne(id) {
        return this.specificationRepository
            .findOne({ where: { id } })
            .catch((error) => {
            throw `Не удалось получить характеристику, ${error.message}`;
        });
    }
    async update(id, updateSpecificationDto) {
        return this.specificationRepository
            .update(id, {
            ...updateSpecificationDto,
        })
            .catch((error) => {
            throw `Не удалось изменить характеристику, ${error.message}`;
        });
    }
    async remove(id) {
        await this.specificationRepository.delete(id).catch((error) => {
            throw `Не удалось удалить характеристику, ${error.message}`;
        });
    }
};
exports.SpecificationsService = SpecificationsService;
exports.SpecificationsService = SpecificationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(specification_entity_1.Specification)),
    __metadata("design:paramtypes", [Function])
], SpecificationsService);
//# sourceMappingURL=specifications.service.js.map