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
exports.ProductSpecificationService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const product_specification_entity_1 = require("./entities/product-specification.entity");
let ProductSpecificationService = class ProductSpecificationService {
    productSpecificationRepository;
    constructor(productSpecificationRepository) {
        this.productSpecificationRepository = productSpecificationRepository;
    }
    async create(createProductSpecificationDto) {
        return this.productSpecificationRepository
            .save(createProductSpecificationDto)
            .catch((error) => {
            throw `Не удалось добавить значение характеристики товара, ${error.message}`;
        });
    }
    async createMany(items) {
        const entities = items.map((item) => this.productSpecificationRepository.create(item));
        return this.productSpecificationRepository.save(entities).catch((error) => {
            throw `Не удалось добавить значения характеристик товара, ${error.message}`;
        });
    }
    async findAll(productId, specificationId) {
        const whereCondition = {};
        if (productId) {
            whereCondition.product_id = productId;
        }
        if (specificationId) {
            whereCondition.specification_id = specificationId;
        }
        return this.productSpecificationRepository
            .find({ where: whereCondition })
            .catch((error) => {
            throw `Не удалось получить список значений характеристик товара, ${error.message}`;
        });
    }
    async findOne(id) {
        return this.productSpecificationRepository
            .findOne({ where: { id } })
            .catch((error) => {
            throw `Не удалось получить значение характеристики товара, ${error.message}`;
        });
    }
    async findByProductId(productId) {
        return this.productSpecificationRepository
            .find({
            where: { product_id: productId },
            relations: ['specification'],
        })
            .catch((error) => {
            throw `Не удалось получить характеристики товара, ${error.message}`;
        });
    }
    async update(id, updateProductSpecificationDto) {
        return this.productSpecificationRepository
            .update(id, updateProductSpecificationDto)
            .catch((error) => {
            throw `Не удалось изменить значение характеристики товара, ${error.message}`;
        });
    }
    async remove(id) {
        await this.productSpecificationRepository.delete(id).catch((error) => {
            throw `Не удалось удалить значение характеристики товара, ${error.message}`;
        });
    }
    async deleteByProductId(productId) {
        await this.productSpecificationRepository
            .delete({ product_id: productId })
            .catch((error) => {
            throw `Не удалось удалить характеристики товара, ${error.message}`;
        });
    }
    async deleteByProductIdAndSpecificationIds(productId, specificationIds) {
        await this.productSpecificationRepository
            .createQueryBuilder()
            .delete()
            .where('product_id = :productId', { productId })
            .andWhere('specification_id NOT IN (:...specificationIds)', {
            specificationIds,
        })
            .execute()
            .catch((error) => {
            throw `Не удалось удалить характеристики товара, ${error.message}`;
        });
    }
};
exports.ProductSpecificationService = ProductSpecificationService;
exports.ProductSpecificationService = ProductSpecificationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(product_specification_entity_1.ProductSpecification)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ProductSpecificationService);
//# sourceMappingURL=product-specification.service.js.map