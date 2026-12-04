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
exports.UsersController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const users_service_1 = require("./users.service");
const public_decorator_1 = require("../auth/decorators/public.decorator");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const roles_guard_1 = require("../auth/guards/roles.guard");
const optional_jwt_auth_guard_1 = require("../auth/guards/optional-jwt-auth.guard");
const response_1 = require("../helpers/response");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
const update_user_dto_1 = require("./dto/update-user-dto");
const update_profile_dto_1 = require("./dto/update-profile.dto");
const update_password_dto_1 = require("./dto/update-password.dto");
const create_user_dto_1 = require("./dto/create-user.dto");
let UsersController = class UsersController {
    usersService;
    constructor(usersService) {
        this.usersService = usersService;
    }
    async create(payload) {
        if (typeof payload.email === "string" && payload.email.length > 0) {
            const userEmail = await this.usersService.findByEmail(payload.email);
            if (userEmail) {
                return (0, response_1.responseData)(null, "error", [{ key: "email", message: "Эта почта уже зарегистрирована" }], "Эта почта уже зарегистрирована");
            }
        }
        const findUserByPhone = await this.usersService.findByPhone(payload.phone);
        if (findUserByPhone) {
            return (0, response_1.responseData)(null, "error", [{ key: "phone", message: "Номер телефона уже занят" }], "Номер телефона уже занят");
        }
        try {
            const user = await this.usersService.create(payload);
            return (0, response_1.responseData)(user, "success", [], "Пользователь успешно добавлен");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async getAllUsers(page, limit, name) {
        try {
            const users = await this.usersService.getAllUsers(page, limit, name);
            const publicUsers = users.map(({ password, refresh, ...rest }) => rest);
            const totalCount = await this.usersService.getTotalCount(name);
            return (0, response_1.responseData)({ users: publicUsers, totalCount, paginationPage: page }, "success", [], "Список пользователей получен");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async getMe(user) {
        try {
            if (!user) {
                throw "Пользователь не найден";
            }
            const currentUser = await this.usersService.findById(user.sub);
            return (0, response_1.responseData)(currentUser
                ? {
                    id: currentUser.id,
                    name: currentUser.name,
                    phone: currentUser.phone,
                    email: currentUser.email,
                    role: currentUser.role,
                    photo: currentUser.photo ?? null,
                    has_password: currentUser.password.length > 0,
                }
                : null, currentUser ? "success" : "error", [], currentUser ? "Пользователь получен" : "Не удалось получить пользователя");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async upsertAvatar(file, user) {
        try {
            if (!file) {
                throw "Файл изображения не найден";
            }
            if (!file.mimetype?.startsWith("image/")) {
                throw "Доступно к загрузке  только изображение";
            }
            const photo = await this.usersService.upsertAvatar(user.sub, file);
            return (0, response_1.responseData)(photo, "success", [], "Аватар успешно сохранён");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async removeAvatar(user) {
        try {
            await this.usersService.removeAvatar(user.sub);
            return (0, response_1.responseData)(null, "success", [], "Аватар успешно удалён");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async findOne(id) {
        try {
            const user = await this.usersService.findById(Number(id));
            if (!user) {
                throw "Пользователь не найден";
            }
            const { password, refresh, ...rest } = user;
            return (0, response_1.responseData)(rest, "success", [], "Пользователь получен");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async updateProfile(payload, user) {
        try {
            if (payload.email) {
                const findUserByEmail = await this.usersService.findByEmail(payload.email);
                if (findUserByEmail && findUserByEmail.id !== user.sub) {
                    return (0, response_1.responseData)(null, "error", [{ key: "email", message: "Эта почта уже зарегистрирована" }], "Эта почта уже зарегистрирована");
                }
            }
            await this.usersService.updateProfile(user.sub, payload);
            return (0, response_1.responseData)(null, "success", [], "Пользователь успешно изменен");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async updatePassword(payload, user) {
        try {
            await this.usersService.updatePassword(user.sub, payload);
            return (0, response_1.responseData)(null, "success", [], "Пароль успешно изменен");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async update(id, updateUserDto) {
        const findUserByEmail = await this.usersService.findByEmail(updateUserDto.email);
        const findUserByPhone = await this.usersService.findByPhone(updateUserDto.phone);
        if (findUserByEmail && findUserByEmail.id !== Number(id)) {
            return (0, response_1.responseData)(null, "error", [{ key: "email", message: "Эта почта уже зарегистрирована" }], "Эта почта уже зарегистрирована");
        }
        if (findUserByPhone && findUserByPhone.id !== Number(id)) {
            return (0, response_1.responseData)(null, "error", [{ key: "phone", message: "Номер телефона уже занят" }], "Номер телефона уже занят");
        }
        try {
            await this.usersService.update(Number(id), updateUserDto);
            return (0, response_1.responseData)(null, "success", [], "Пользователь успешно изменен");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async delete(id, user) {
        try {
            if (user.sub === Number(id)) {
                throw "Нельзя удалить пользователя";
            }
            await this.usersService.delete(Number(id));
            return (0, response_1.responseData)(null, "success", [], "Пользователь успешно удален");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
};
exports.UsersController = UsersController;
__decorate([
    (0, common_1.Post)("create"),
    (0, roles_decorator_1.Roles)("admin", "moderator"),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_user_dto_1.CreateUserDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)("/users"),
    (0, roles_decorator_1.Roles)("admin"),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Query)("page")),
    __param(1, (0, common_1.Query)("limit")),
    __param(2, (0, common_1.Query)("name")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "getAllUsers", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    (0, common_1.Get)("me"),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "getMe", null);
__decorate([
    (0, common_1.Patch)("avatar"),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)("file")),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "upsertAvatar", null);
__decorate([
    (0, common_1.Delete)("avatar"),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "removeAvatar", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)(":id"),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)("update-profile"),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [update_profile_dto_1.UpdateProfileDto, Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "updateProfile", null);
__decorate([
    (0, common_1.Patch)("update-password"),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [update_password_dto_1.UpdatePasswordDto, Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "updatePassword", null);
__decorate([
    (0, common_1.Patch)(":id"),
    (0, roles_decorator_1.Roles)("admin", "moderator"),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_user_dto_1.UpdateUserDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, roles_decorator_1.Roles)("admin"),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "delete", null);
exports.UsersController = UsersController = __decorate([
    (0, common_1.Controller)("users"),
    __metadata("design:paramtypes", [users_service_1.UsersService])
], UsersController);
//# sourceMappingURL=users.controller.js.map