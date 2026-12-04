"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StorageService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
const fs_1 = require("fs");
const path_1 = require("path");
const sharp_1 = __importDefault(require("sharp"));
let StorageService = class StorageService {
    uploadsRoot = (0, path_1.join)(process.cwd(), "uploads");
    async saveImage(file, options) {
        if (!file?.buffer) {
            throw "Файл не получен";
        }
        if (!options?.folder) {
            throw "Не указана папка для сохранения файла";
        }
        const targetDir = (0, path_1.join)(this.uploadsRoot, options.folder);
        await fs_1.promises.mkdir(targetDir, { recursive: true });
        const fileName = `${(0, crypto_1.randomUUID)()}.jpg`;
        const filePath = (0, path_1.join)(targetDir, fileName);
        let pipeline = (0, sharp_1.default)(file.buffer).rotate();
        if (options.width || options.height) {
            pipeline = pipeline.resize(options.width, options.height, {
                fit: options.fit ?? "inside",
                withoutEnlargement: options.withoutEnlargement ?? true,
            });
        }
        const image = await pipeline
            .jpeg({ mozjpeg: true, quality: options.quality ?? 82 })
            .toBuffer()
            .catch((error) => {
            throw `Не удалось обработать изображение, ${error.message}`;
        });
        await fs_1.promises.writeFile(filePath, image).catch((error) => {
            throw `Не удалось сохранить файл, ${error.message}`;
        });
        return `uploads/${options.folder}/${fileName}`;
    }
    async deleteByUrl(url) {
        const filePath = typeof url === "string" ? (0, path_1.resolve)(process.cwd(), url) : null;
        if (typeof url === "string" &&
            filePath &&
            url.includes("uploads") &&
            filePath.startsWith((0, path_1.resolve)(this.uploadsRoot) + path_1.sep) &&
            (await this.isExistingFile(filePath))) {
            await fs_1.promises.unlink(filePath).catch((error) => {
                if (error.code !== "ENOENT") {
                    throw `Не удалось удалить файл, ${error.message}`;
                }
            });
        }
    }
    async isExistingFile(filePath) {
        const stats = await fs_1.promises.stat(filePath).catch((error) => {
            if (error.code === "ENOENT") {
                return null;
            }
            throw `Не удалось проверить файл, ${error.message}`;
        });
        return stats?.isFile() ?? false;
    }
};
exports.StorageService = StorageService;
exports.StorageService = StorageService = __decorate([
    (0, common_1.Injectable)()
], StorageService);
//# sourceMappingURL=storage.service.js.map