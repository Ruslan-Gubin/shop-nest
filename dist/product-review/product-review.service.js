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
exports.ProductReviewService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const product_review_entity_1 = require("./entities/product-review.entity");
let ProductReviewService = class ProductReviewService {
    productReviewRepository;
    constructor(productReviewRepository) {
        this.productReviewRepository = productReviewRepository;
    }
    async create(createProductReviewDto) {
        return this.productReviewRepository
            .save({
            product: { id: createProductReviewDto.product_id },
            create_user_id: createProductReviewDto.create_user_id,
            rating: createProductReviewDto.rating,
            dignities: createProductReviewDto.dignities ?? '',
            disadvantages: createProductReviewDto.disadvantages ?? '',
            comment: createProductReviewDto.comment ?? '',
        })
            .catch((error) => {
            throw `Не удалось добавить отзыв, ${error.message}`;
        });
    }
    async findByProductId(id, page, limit) {
        const skip = (Number(page) - 1) * Number(limit);
        return this.productReviewRepository
            .findAndCount({
            skip,
            take: Number(limit),
            where: { product: { id } },
            order: { id: 'DESC' },
        })
            .catch((error) => {
            throw `Не удалось получить отзывы товара, ${error.message}`;
        });
    }
    async findByUserId(create_user_id, page, limit) {
        const skip = (page - 1) * limit;
        return this.productReviewRepository
            .findAndCount({
            where: { create_user_id },
            relations: ['product'],
            order: { id: 'DESC' },
            skip,
            take: limit,
        })
            .catch((error) => {
            throw `Не удалось получить отзывы пользователя, ${error.message}`;
        });
    }
    async findAll(page, limit) {
        const skip = (Number(page) - 1) * Number(limit);
        return this.productReviewRepository
            .createQueryBuilder('pr')
            .addSelect("CASE WHEN COALESCE(pr.answer, '') = '' THEN 0 ELSE 1 END", 'answer_order')
            .orderBy('answer_order', 'ASC')
            .addOrderBy('pr.id', 'DESC')
            .skip(skip)
            .take(Number(limit))
            .getManyAndCount()
            .catch((error) => {
            throw `Не удалось получить отзывы, ${error.message}`;
        });
    }
    async findOne(id) {
        return this.productReviewRepository
            .findOne({
            where: { id },
            relations: ['product'],
        })
            .catch((error) => {
            throw `Не удалось получить отзыв, ${error.message}`;
        });
    }
    async update(id, updateProductReviewDto) {
        return this.productReviewRepository
            .update(id, updateProductReviewDto)
            .catch((error) => {
            throw `Не удалось изменить отзыв, ${error.message}`;
        });
    }
    async answerReview(id, answer) {
        return this.productReviewRepository
            .update(id, { answer })
            .catch((error) => {
            throw `Не удалось добавить ответ на отзыв, ${error.message}`;
        });
    }
    async remove(id) {
        return this.productReviewRepository.delete(id).catch((error) => {
            throw `Не удалось удалить отзыв, ${error.message}`;
        });
    }
    async findMyReview(product_id, user_id) {
        return this.productReviewRepository
            .findOne({
            where: { product: { id: product_id }, create_user_id: user_id },
        })
            .catch((error) => {
            throw `Не удалось получить отзыв, ${error.message}`;
        });
    }
    async attachReviewStats(products) {
        const ids = products.map((p) => p.id);
        if (!ids.length)
            return;
        const stats = await this.productReviewRepository
            .createQueryBuilder('pr')
            .select('pr.product_id', 'product_id')
            .addSelect('COALESCE(AVG(pr.rating), 0)', 'rating')
            .addSelect('COUNT(pr.id)', 'review_count')
            .where('pr.product_id IN (:...ids)', { ids })
            .groupBy('pr.product_id')
            .getRawMany()
            .catch((error) => {
            throw `Не удалось получить рейтинг товаров, ${error.message}`;
        });
        const statsMap = new Map(stats.map((s) => [
            s.product_id,
            {
                rating: Math.round(Number(s.rating) * 10) / 10,
                review_count: Number(s.review_count),
            },
        ]));
        for (const product of products) {
            const s = statsMap.get(product.id);
            if (s) {
                product.rating = s.rating;
                product.review_count = s.review_count;
            }
            else {
                product.rating = 0;
                product.review_count = 0;
            }
        }
    }
    async findAllUnanswered(page, limit) {
        const skip = (Number(page) - 1) * Number(limit);
        return this.productReviewRepository
            .findAndCount({
            skip,
            take: Number(limit),
            where: { answer: '' },
            order: { id: 'DESC' },
        })
            .catch((error) => {
            throw `Не удалось получить неотвеченные отзывы, ${error.message}`;
        });
    }
};
exports.ProductReviewService = ProductReviewService;
exports.ProductReviewService = ProductReviewService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(product_review_entity_1.ProductReview)),
    __metadata("design:paramtypes", [Function])
], ProductReviewService);
//# sourceMappingURL=product-review.service.js.map