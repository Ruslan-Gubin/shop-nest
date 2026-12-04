"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhotoModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const photo_controller_1 = require("./photo.controller");
const photo_service_1 = require("./photo.service");
const photo_entity_1 = require("./entities/photo.entity");
const storage_module_1 = require("../storage/storage.module");
let PhotoModule = class PhotoModule {
};
exports.PhotoModule = PhotoModule;
exports.PhotoModule = PhotoModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([photo_entity_1.Photo]), storage_module_1.StorageModule],
        controllers: [photo_controller_1.PhotoController],
        providers: [photo_service_1.PhotoService],
        exports: [photo_service_1.PhotoService],
    })
], PhotoModule);
//# sourceMappingURL=photo.module.js.map