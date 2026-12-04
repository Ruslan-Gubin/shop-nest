"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductQuestionModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const product_question_entity_1 = require("./entities/product-question.entity");
const product_question_controller_1 = require("./product-question.controller");
const product_question_service_1 = require("./product-question.service");
let ProductQuestionModule = class ProductQuestionModule {
};
exports.ProductQuestionModule = ProductQuestionModule;
exports.ProductQuestionModule = ProductQuestionModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([product_question_entity_1.ProductQuestion])],
        controllers: [product_question_controller_1.ProductQuestionController],
        providers: [product_question_service_1.ProductQuestionService],
        exports: [product_question_service_1.ProductQuestionService],
    })
], ProductQuestionModule);
//# sourceMappingURL=product-question.module.js.map