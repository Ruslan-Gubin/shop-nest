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
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const auth_service_1 = require("./auth.service");
const sign_in_dto_1 = require("./dto/sign-in.dto");
const sign_in_phone_dto_1 = require("./dto/sign-in-phone.dto");
const current_user_decorator_1 = require("./decorators/current-user.decorator");
const public_decorator_1 = require("./decorators/public.decorator");
const refresh_token_guard_1 = require("./guards/refresh-token.guard");
const response_1 = require("../helpers/response");
const create_user_dto_1 = require("../users/dto/create-user.dto");
const users_service_1 = require("../users/users.service");
const verify_otp_dto_1 = require("../sms/dto/verify-otp.dto");
let AuthController = class AuthController {
    authService;
    usersService;
    constructor(authService, usersService) {
        this.authService = authService;
        this.usersService = usersService;
    }
    async signUp(payload) {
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
            const tokens = await this.authService.signUp(payload);
            return (0, response_1.responseData)(tokens, "success", [], "Пользователь успешно создан");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async signIn(data) {
        try {
            const tokens = await this.authService.signIn(data);
            return (0, response_1.responseData)(tokens, "success", [], "Пользователь успешно вошел в систему");
        }
        catch (error) {
            if (error === "Неверный адрес электронной почты или пароль") {
                return (0, response_1.responseData)(null, "error", [{ key: "email", message: error }]);
            }
            else {
                return (0, response_1.responseData)(null, "error", [], error);
            }
        }
    }
    async signInByPhone(data) {
        try {
            const tokens = await this.authService.signInByPhone(data);
            return (0, response_1.responseData)(tokens, "success", [], "Пользователь успешно вошел в систему");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async logout(user) {
        try {
            await this.authService.logout(user.sub);
            return (0, response_1.responseData)(null, "success", [], "Пользователь успешно вышел");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async refreshToken(user) {
        try {
            const tokens = await this.authService.refreshToken(user.sub, user.refresh);
            return (0, response_1.responseData)(tokens, "success", [], "Токены обновлены");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async verifyOtp(dto) {
        try {
            const tokens = await this.authService.verifyOtp(dto);
            return (0, response_1.responseData)(tokens, "success", [], "Успешный вход по коду");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)("/sign-up"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_user_dto_1.CreateUserDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "signUp", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)("/sign-in"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [sign_in_dto_1.SignInDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "signIn", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)("/sign-in-phone"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [sign_in_phone_dto_1.SignInPhoneDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "signInByPhone", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.UseGuards)(refresh_token_guard_1.RefreshTokenGuard),
    (0, common_1.Post)("/logout"),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.UseGuards)(refresh_token_guard_1.RefreshTokenGuard),
    (0, common_1.Post)("/refresh-token"),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "refreshToken", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)("/verify-otp"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [verify_otp_dto_1.VerifyOtpDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "verifyOtp", null);
exports.AuthController = AuthController = __decorate([
    (0, common_1.Controller)("auth"),
    __metadata("design:paramtypes", [auth_service_1.AuthService,
        users_service_1.UsersService])
], AuthController);
//# sourceMappingURL=auth.controller.js.map