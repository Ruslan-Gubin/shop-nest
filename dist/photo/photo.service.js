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
exports.PhotoService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const photo_entity_1 = require("./entities/photo.entity");
const storage_service_1 = require("../storage/storage.service");
let PhotoService = class PhotoService {
    photoRepository;
    storageService;
    constructor(photoRepository, storageService) {
        this.photoRepository = photoRepository;
        this.storageService = storageService;
    }
    async create(createPhotoDto) {
        const photo = {
            ...createPhotoDto,
            position: await this.getNextPosition(createPhotoDto.parent_type, createPhotoDto.parent_id),
        };
        return this.photoRepository.save(photo).catch((error) => {
            throw `Не удалось добавить фото, ${error.message}`;
        });
    }
    async getNextPosition(parentType, parentId) {
        const count = await this.photoRepository.count({
            where: { parent_type: parentType, parent_id: parentId },
        });
        return count + 1;
    }
    async createAndSetPosition(createPhotoDto) {
        return this.photoRepository.save(createPhotoDto).catch((error) => {
            throw `Не удалось добавить фото, ${error.message}`;
        });
    }
    async findAll(parent_type, parent_id) {
        const whereCondition = {};
        if (parent_type) {
            whereCondition.parent_type = parent_type;
        }
        if (parent_id) {
            whereCondition.parent_id = parent_id;
        }
        return this.photoRepository
            .find({
            where: whereCondition,
            order: { position: "ASC", id: "ASC" },
        })
            .catch((error) => {
            throw `Не удалось получить список фото, ${error.message}`;
        });
    }
    async findByParent(parentType, parentId) {
        return this.findAll(parentType, parentId);
    }
    async findForParents(parentType, parentIds) {
        if (parentIds.length === 0)
            return [];
        return this.photoRepository
            .find({
            where: { parent_type: parentType, parent_id: (0, typeorm_2.In)(parentIds) },
            order: { position: "ASC", id: "ASC" },
        })
            .catch((error) => {
            throw `Не удалось получить список фото, ${error.message}`;
        });
    }
    async findOne(id) {
        return this.photoRepository.findOne({ where: { id } }).catch((error) => {
            throw `Не удалось получить фото, ${error.message}`;
        });
    }
    async update(id, updatePhotoDto) {
        return this.photoRepository
            .update(id, {
            ...updatePhotoDto,
        })
            .catch((error) => {
            throw `Не удалось изменить фото, ${error.message}`;
        });
    }
    async remove(id) {
        const photo = await this.findOne(id);
        if (!photo) {
            throw "Не удалось найти фото";
        }
        if (photo.url.includes("uploads/")) {
            await this.storageService.deleteByUrl(photo.url);
        }
        await this.photoRepository.delete(id).catch((error) => {
            throw `Не удалось удалить фото, ${error.message}`;
        });
    }
    async deleteByParent(parentType, parentId) {
        await this.photoRepository
            .delete({ parent_type: parentType, parent_id: parentId })
            .catch((error) => {
            throw `Не удалось удалить фото, ${error.message}`;
        });
    }
};
exports.PhotoService = PhotoService;
exports.PhotoService = PhotoService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(photo_entity_1.Photo)),
    __metadata("design:paramtypes", [Function, storage_service_1.StorageService])
], PhotoService);
//# sourceMappingURL=photo.service.js.map