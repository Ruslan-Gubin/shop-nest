"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("./entities/user.entity");
const photo_service_1 = require("../photo/photo.service");
const storage_service_1 = require("../storage/storage.service");
const argon = __importStar(require("argon2"));
let UsersService = class UsersService {
    userRepository;
    photoService;
    storageService;
    constructor(userRepository, photoService, storageService) {
        this.userRepository = userRepository;
        this.photoService = photoService;
        this.storageService = storageService;
    }
    async create(payload) {
        const hashedPassword = await this.hash(payload.password ?? "");
        payload.password = hashedPassword;
        const user = await this.userRepository.save(payload).catch((error) => {
            throw `Не удалось создать пользователей, ${error.message}`;
        });
        await this.attachPhoto(user);
        return user;
    }
    async getAllUsers(page, limit, name) {
        const skip = (Number(page) - 1) * Number(limit);
        const whereCondition = {};
        if (name) {
            whereCondition.name = (0, typeorm_2.ILike)(`%${name}%`);
        }
        const users = await this.userRepository
            .find({
            skip,
            take: Number(limit),
            where: whereCondition,
            order: { id: "DESC" },
        })
            .catch((error) => {
            throw `Не удалось получить список пользователей, ${error.message}`;
        });
        await this.attachPhotos(users);
        return users;
    }
    async getTotalCount(name) {
        const whereCondition = {};
        if (name) {
            whereCondition.name = (0, typeorm_2.ILike)(`%${name}%`);
        }
        return this.userRepository.count({ where: whereCondition }).catch((error) => {
            throw `Не удалось получить общее количество пользователей, ${error.message}`;
        });
    }
    async findById(id) {
        const user = await this.userRepository
            .findOne({
            where: { id },
        })
            .catch((error) => {
            throw `Не удалось получить пользователя по id, ${error.message}`;
        });
        if (user)
            await this.attachPhoto(user);
        return user;
    }
    async findByEmail(email) {
        const user = await this.userRepository
            .findOne({
            where: { email },
        })
            .catch((error) => {
            throw `Не удалось получить пользователя, ${error.message}`;
        });
        if (user)
            await this.attachPhoto(user);
        return user;
    }
    async findByPhone(phone) {
        const user = await this.userRepository.findOne({ where: { phone } }).catch((error) => {
            throw `Не удалось получить пользователя по телефону, ${error.message}`;
        });
        if (user)
            await this.attachPhoto(user);
        return user;
    }
    async createPhoneUser(phone) {
        const user = await this.userRepository
            .save({
            phone,
            email: null,
            password: "",
            role: "user",
            refresh: "",
        })
            .catch((error) => {
            throw `Не удалось создать пользователя по телефону, ${error.message}`;
        });
        await this.attachPhoto(user);
        return user;
    }
    async update(id, updateUserDto) {
        if (updateUserDto.password) {
            updateUserDto.password = await this.hash(updateUserDto.password);
        }
        else {
            delete updateUserDto.password;
        }
        return this.userRepository.update(id, updateUserDto).catch((error) => {
            throw `Не удалось изменить пользователя, ${error.message}`;
        });
    }
    async updateProfile(id, payload) {
        const currentUser = await this.findById(id);
        if (!currentUser) {
            throw "Пользователь не найден";
        }
        await this.userRepository
            .update(id, {
            name: payload.name,
            email: payload.email === "" ? null : payload.email,
        })
            .catch((error) => {
            throw `Не удалось изменить пользователя, ${error}`;
        });
    }
    async updatePassword(id, payload) {
        const currentUser = await this.findById(id);
        if (!currentUser) {
            throw "Пользователь не найден";
        }
        const hashedPassword = await this.hash(payload.password);
        await this.userRepository
            .update(id, {
            password: hashedPassword,
        })
            .catch((error) => {
            throw `Не удалось изменить пароль, ${error}`;
        });
    }
    async upsertAvatar(user_id, file) {
        const user = await this.userRepository.findOne({ where: { id: user_id } });
        if (!user) {
            throw "Пользователь не найден";
        }
        const existing = await this.getAvatarPhoto(user_id);
        const url = await this.storageService.saveImage(file, {
            folder: "avatars",
            width: 512,
            height: 512,
            fit: "cover",
            withoutEnlargement: false,
            quality: 82,
        });
        if (existing) {
            await this.storageService.deleteByUrl(existing.url);
            await this.photoService.update(existing.id, { url });
            return existing;
        }
        return await this.photoService.createAndSetPosition({
            url,
            parent_type: "user",
            parent_id: user_id,
            position: 1,
        });
    }
    async removeAvatar(userId) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw "Пользователь не найден";
        }
        const existing = await this.getAvatarPhoto(userId);
        if (!existing) {
            return;
        }
        await this.photoService.remove(existing.id);
    }
    async getAvatarPhoto(userId) {
        const photos = await this.photoService.findByParent("user", userId);
        return photos[0] ?? null;
    }
    async attachPhoto(user) {
        user.photo = await this.getAvatarPhoto(user.id);
    }
    async attachPhotos(users) {
        if (users.length === 0)
            return;
        const ids = users.map((u) => u.id);
        const photos = await this.photoService.findForParents("user", ids);
        const byParent = new Map();
        for (const photo of photos) {
            if (!byParent.has(photo.parent_id)) {
                byParent.set(photo.parent_id, photo);
            }
        }
        for (const user of users) {
            user.photo = byParent.get(user.id) ?? null;
        }
    }
    async hash(data) {
        return argon.hash(data);
    }
    async delete(id) {
        return this.userRepository.delete(id).catch((error) => {
            throw `Не удалось удалить пользователя, ${error.message}`;
        });
    }
    async updateRefresh(id, refresh) {
        return this.userRepository.update(id, { refresh }).catch((error) => {
            throw `Не удалось обновить токен, ${error.message}`;
        });
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [Function, photo_service_1.PhotoService,
        storage_service_1.StorageService])
], UsersService);
//# sourceMappingURL=users.service.js.map