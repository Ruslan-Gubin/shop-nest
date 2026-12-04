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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const argon = __importStar(require("argon2"));
const users_service_1 = require("../users/users.service");
const sms_service_1 = require("../sms/sms.service");
let AuthService = class AuthService {
    jwt;
    usersService;
    smsService;
    constructor(jwt, usersService, smsService) {
        this.jwt = jwt;
        this.usersService = usersService;
        this.smsService = smsService;
    }
    async signUp(createUserDto) {
        const user = await this.usersService.create(createUserDto);
        const tokens = await this.getAccessAndRefreshToken(user);
        return tokens;
    }
    async signIn(data) {
        const user = await this.usersService.findByEmail(data.email);
        if (user) {
            const passwordsMatch = await argon.verify(user.password, data.password);
            if (passwordsMatch) {
                return await this.getAccessAndRefreshToken(user);
            }
        }
        throw 'Неверный адрес электронной почты или пароль';
    }
    async signInByPhone(data) {
        const user = await this.usersService.findByPhone(data.phone);
        if (user) {
            const passwordsMatch = await argon.verify(user.password, data.password);
            if (passwordsMatch) {
                return await this.getAccessAndRefreshToken(user);
            }
        }
        throw 'Неверный телефон или пароль';
    }
    async logout(id) {
        return this.usersService.updateRefresh(id, '');
    }
    async refreshToken(id, refresh) {
        const user = await this.usersService.findById(id);
        if (user) {
            const refreshTokensMatch = await argon.verify(user.refresh, refresh);
            if (!refreshTokensMatch) {
                throw 'Токены не совпали';
            }
            return await this.getAccessAndRefreshToken(user);
        }
        return null;
    }
    async hash(data) {
        return argon.hash(data);
    }
    async getAccessAndRefreshToken(user) {
        const tokens = await this.generateTokens(user.id, user.email, user.password, user.role, user.name, user.phone);
        await this.updateRefreshToken(user.id, tokens.refresh);
        return tokens;
    }
    async generateTokens(id, email, password, role, name, phone) {
        const payload = {
            sub: id,
            password,
            role,
            email,
            name,
            phone,
        };
        return new Promise((res) => {
            this.jwt
                .signAsync(payload, {
                secret: process.env.JWT_SECRET,
                expiresIn: 60 * 60,
            })
                .then((token) => {
                this.jwt
                    .signAsync(payload, {
                    secret: process.env.REFRESH_TOKEN_SECRET,
                    expiresIn: 60 * 60 * 24 * 30,
                })
                    .then((refresh) => {
                    res({ token, refresh });
                })
                    .catch(() => {
                    throw 'Не удалось создать токен';
                });
            })
                .catch(() => {
                throw 'Не удалось создать токен';
            });
        });
    }
    async getHashedRefreshToken(refresh) {
        return this.hash(refresh).catch(() => {
            throw 'Не удалось обработать токен';
        });
    }
    async verifyOtp(dto) {
        await this.smsService.verifyOtp(dto);
        let user = await this.usersService.findByPhone(dto.phone);
        if (!user) {
            user = await this.usersService.createPhoneUser(dto.phone);
        }
        return this.getAccessAndRefreshToken(user);
    }
    async updateRefreshToken(id, refresh) {
        const hashedRefreshToken = await this.getHashedRefreshToken(refresh);
        await this.usersService.updateRefresh(id, hashedRefreshToken);
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        users_service_1.UsersService,
        sms_service_1.SmsService])
], AuthService);
//# sourceMappingURL=auth.service.js.map