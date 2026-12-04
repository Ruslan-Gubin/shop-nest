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
exports.PriceFillService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const price_fill_entity_1 = require("./entities/price-fill.entity");
let PriceFillService = class PriceFillService {
    priceFillRepository;
    constructor(priceFillRepository) {
        this.priceFillRepository = priceFillRepository;
    }
    async create(createPriceFillDto) {
        return this.priceFillRepository.save(createPriceFillDto).catch((error) => {
            throw `Не удалось добавить правило автозаполнения, ${error.message}`;
        });
    }
    async findAll() {
        return this.priceFillRepository
            .find({
            order: { id: 'DESC' },
        })
            .catch((error) => {
            throw `Не удалось получить список правил автозаполнения, ${error.message}`;
        });
    }
    async findOne(id) {
        return this.priceFillRepository
            .findOne({
            where: { id },
        })
            .catch((error) => {
            throw `Не удалось получить правило автозаполнения, ${error.message}`;
        });
    }
    async update(id, updatePriceFillDto) {
        return this.priceFillRepository
            .update(id, {
            ...updatePriceFillDto,
        })
            .catch((error) => {
            throw `Не удалось изменить правило автозаполнения, ${error.message}`;
        });
    }
    async remove(id) {
        await this.priceFillRepository.delete(id).catch((error) => {
            throw `Не удалось удалить правило автозаполнения, ${error.message}`;
        });
    }
};
exports.PriceFillService = PriceFillService;
exports.PriceFillService = PriceFillService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(price_fill_entity_1.PriceFill)),
    __metadata("design:paramtypes", [Function])
], PriceFillService);
//# sourceMappingURL=price-fill.service.js.map