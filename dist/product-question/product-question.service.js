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
exports.ProductQuestionService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const product_question_entity_1 = require("./entities/product-question.entity");
let ProductQuestionService = class ProductQuestionService {
    productQuestionRepository;
    constructor(productQuestionRepository) {
        this.productQuestionRepository = productQuestionRepository;
    }
    async create(createDto) {
        return this.productQuestionRepository
            .save({
            product: { id: createDto.product_id },
            question: createDto.question,
            create_user_id: createDto.create_user_id
                ? createDto.create_user_id
                : null,
        })
            .catch((error) => {
            throw `Не удалось добавить вопрос, ${error.message}`;
        });
    }
    async findByProductId(id, page, limit, create_user_id) {
        const skip = (Number(page) - 1) * Number(limit);
        const query = this.productQuestionRepository
            .createQueryBuilder('pq')
            .where('pq.product_id = :id', { id })
            .andWhere(new typeorm_2.Brackets((qb) => {
            qb.where("pq.answer != ''");
            if (create_user_id) {
                qb.orWhere('pq.create_user_id = :create_user_id', {
                    create_user_id,
                });
            }
        }))
            .orderBy('pq.id', 'DESC')
            .skip(skip)
            .take(Number(limit));
        return query.getManyAndCount().catch((error) => {
            throw `Не удалось получить вопросы, ${error.message}`;
        });
    }
    async findByUserId(userId, page, limit) {
        const skip = (page - 1) * limit;
        return this.productQuestionRepository
            .findAndCount({
            where: { create_user_id: userId },
            relations: ['product'],
            order: { id: 'DESC' },
            skip,
            take: limit,
        })
            .catch((error) => {
            throw `Не удалось получить вопросы пользователя, ${error.message}`;
        });
    }
    async findByProductAndUserId(product_id, create_user_id, page, limit) {
        const skip = (page - 1) * limit;
        return this.productQuestionRepository
            .findAndCount({
            where: { product: { id: product_id }, create_user_id },
            order: { id: 'DESC' },
            skip,
            take: limit,
        })
            .catch((error) => {
            throw `Не удалось получить вопросы пользователя по товару, ${error.message}`;
        });
    }
    async findAll(page, limit) {
        const skip = (Number(page) - 1) * Number(limit);
        return this.productQuestionRepository
            .createQueryBuilder('pq')
            .orderBy("CASE WHEN COALESCE(pq.answer, '') = '' THEN 0 ELSE 1 END", 'ASC')
            .addOrderBy('pq.id', 'DESC')
            .skip(skip)
            .take(Number(limit))
            .getManyAndCount()
            .catch((error) => {
            throw `Не удалось получить вопросы, ${error.message}`;
        });
    }
    async findAllUnanswered(page, limit) {
        const skip = (Number(page) - 1) * Number(limit);
        return this.productQuestionRepository
            .findAndCount({
            skip,
            take: Number(limit),
            where: { answer: '' },
            relations: ['product'],
            order: { id: 'DESC' },
        })
            .catch((error) => {
            throw `Не удалось получить неотвеченные вопросы, ${error.message}`;
        });
    }
    async findOne(id) {
        return this.productQuestionRepository
            .findOne({ where: { id }, relations: ['product'] })
            .catch((error) => {
            throw `Не удалось получить вопрос, ${error.message}`;
        });
    }
    async update(id, updateDto) {
        return this.productQuestionRepository
            .update(id, updateDto)
            .catch((error) => {
            throw `Не удалось обновить вопрос, ${error.message}`;
        });
    }
    async remove(id) {
        return this.productQuestionRepository.delete(id).catch((error) => {
            throw `Не удалось удалить вопрос, ${error.message}`;
        });
    }
};
exports.ProductQuestionService = ProductQuestionService;
exports.ProductQuestionService = ProductQuestionService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(product_question_entity_1.ProductQuestion)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ProductQuestionService);
//# sourceMappingURL=product-question.service.js.map