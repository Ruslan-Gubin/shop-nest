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
exports.SearchService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const search_entity_1 = require("./entities/search.entity");
const GARBAGE_PATTERNS = [
    /^(.?)\1{4,}$/,
    /^[йцукенгшщзхъфывапролджэячсмитьбю]{10,}$/i,
    /^[a-z]{10,}$/i,
    /^[0-9]{5,}$/,
    /^[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]{3,}$/,
    /(http|https|www\.)/i,
    /[<>]/,
];
let SearchService = class SearchService {
    searchRepository;
    constructor(searchRepository) {
        this.searchRepository = searchRepository;
    }
    async getSuggestions(text, limit) {
        return this.searchRepository
            .createQueryBuilder('search')
            .where('search.text ILIKE :text', { text: `${text}%` })
            .andWhere('search.text != :exactText', { exactText: text })
            .andWhere('search.result_count > 0')
            .orderBy('search.views', 'DESC')
            .addOrderBy('search.updated_at', 'DESC')
            .take(limit)
            .getMany()
            .catch((error) => {
            throw `Не удалось получить подсказки, ${error.message}`;
        });
    }
    async updateOrCreate(updateDto) {
        if (this.isGarbage(updateDto.text)) {
            throw 'Не верный формат поискового запроса для записи';
        }
        const existing = await this.searchRepository.findOne({
            where: { text: updateDto.text },
        });
        if (existing) {
            await this.searchRepository
                .update(existing.id, {
                views: existing.views + 1,
                result_count: updateDto.result_count,
            })
                .catch((error) => {
                throw `Не удалось обновить поисковый запрос, ${error.message}`;
            });
        }
        else {
            await this.searchRepository
                .save({ ...updateDto, views: 1 })
                .catch((error) => {
                throw `Не удалось создать новый поисковый запрос, ${error.message}`;
            });
        }
        return 'success';
    }
    isGarbage(text) {
        const normalized = text.trim().toLowerCase();
        if (normalized.length < 3) {
            return true;
        }
        return GARBAGE_PATTERNS.some((pattern) => pattern.test(normalized));
    }
    async getPopular(limit) {
        return this.searchRepository
            .createQueryBuilder('search')
            .where('search.result_count > 0')
            .orderBy('search.views', 'DESC')
            .addOrderBy('search.updated_at', 'DESC')
            .take(limit)
            .getMany()
            .catch((error) => {
            throw `Не удалось получить популярные поисковые запросы, ${error.message}`;
        });
    }
    async findAll(page, limit, text) {
        const skip = (Number(page) - 1) * Number(limit);
        const whereCondition = {};
        if (text) {
            whereCondition.text = (0, typeorm_2.ILike)(`%${text}%`);
        }
        return this.searchRepository
            .find({
            skip,
            take: Number(limit),
            where: whereCondition,
            order: { views: 'DESC' },
        })
            .catch((error) => {
            throw `Не удалось получить список поисковых запросов, ${error.message}`;
        });
    }
    async getTotalCount(text) {
        const whereCondition = {};
        if (text) {
            whereCondition.text = (0, typeorm_2.ILike)(`%${text}%`);
        }
        return this.searchRepository
            .count({ where: whereCondition })
            .catch((error) => {
            throw `Не удалось получить общее количество поисковых запросов, ${error.message}`;
        });
    }
    async remove(id) {
        await this.searchRepository.delete(id).catch((error) => {
            throw `Не удалось удалить поисковый запрос, ${error.message}`;
        });
    }
};
exports.SearchService = SearchService;
exports.SearchService = SearchService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(search_entity_1.Search)),
    __metadata("design:paramtypes", [Function])
], SearchService);
//# sourceMappingURL=search.service.js.map