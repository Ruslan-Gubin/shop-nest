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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateOrderDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const create_address_dto_1 = require("../../address/dto/create-address.dto");
const create_order_product_dto_1 = require("../../order-product/dto/create-order-product.dto");
const roles_const_1 = require("../../auth/constants/roles.const");
class CreateOrderDto {
    create_user_id;
    user_role;
    phone;
    phoneCode;
    recipient_name;
    comment;
    payment_method;
    method_receipt;
    date_from;
    date_to;
    address;
    products;
}
exports.CreateOrderDto = CreateOrderDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'ID пользователя должно быть числом' }),
    (0, class_validator_1.Min)(1, { message: 'ID пользователя должен быть положительным' }),
    __metadata("design:type", Number)
], CreateOrderDto.prototype, "create_user_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Роль пользователя должна быть строкой' }),
    (0, class_validator_1.IsIn)(roles_const_1.USER_ROLES, {
        message: 'Некорректная роль пользователя',
    }),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "user_role", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((o) => typeof o.phone === 'string' && o.phone.length > 0),
    (0, class_validator_1.IsString)({ message: 'Телефон должен быть строкой' }),
    (0, class_validator_1.MinLength)(10, {
        message: 'Телефон получателя должен состоять минимум из 10 символов',
    }),
    (0, class_validator_1.Matches)(/^(\+?\d{1,3})?[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}|\d{10,15}$/, {
        message: 'Некорректный формат номера телефона',
    }),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "phoneCode", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((o) => typeof o.recipient_name === 'string' && o.recipient_name.length > 0),
    (0, class_validator_1.IsString)({ message: 'Имя получателя должно быть строкой' }),
    (0, class_validator_1.MinLength)(3, {
        message: 'Имя получателя должно содержать минимум 3 символа',
    }),
    (0, class_validator_1.MaxLength)(50, { message: 'Максимум 50 символов' }),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "recipient_name", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((o) => typeof o.comment === 'string' && o.comment.length > 0),
    (0, class_validator_1.IsString)({ message: 'Комментарий должен быть строкой' }),
    (0, class_validator_1.MaxLength)(1000, {
        message: 'Комментарий должен содержать максимум 1000 символов',
    }),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "comment", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(['cash', 'card'], {
        message: 'Способ оплаты должен быть или наличными или банковской картой',
    }),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "payment_method", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(['pickup', 'courier'], {
        message: 'Способ получения должен быть самовывозом или доставкой',
    }),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "method_receipt", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(undefined, {
        message: 'Дата доставки от должна быть корректной датой',
    }),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "date_from", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(undefined, {
        message: 'Дата доставки до должна быть корректной датой',
    }),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "date_to", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => create_address_dto_1.CreateAddressDto),
    __metadata("design:type", create_address_dto_1.CreateAddressDto)
], CreateOrderDto.prototype, "address", void 0);
__decorate([
    (0, class_validator_1.IsArray)({ message: 'Товары должны быть массивом' }),
    (0, class_validator_1.ArrayMinSize)(1, { message: 'Должен быть хотя бы один товар' }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => create_order_product_dto_1.OrderProductDto),
    __metadata("design:type", Array)
], CreateOrderDto.prototype, "products", void 0);
//# sourceMappingURL=create-order.dto.js.map