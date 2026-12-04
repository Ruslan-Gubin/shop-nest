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
exports.CreateOrderProductDto = exports.OrderProductDto = exports.ReservationItemDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class ReservationItemDto {
    stock_id;
    warehouse_id;
    quantity;
}
exports.ReservationItemDto = ReservationItemDto;
__decorate([
    (0, class_validator_1.IsInt)({ message: "ID остатка должен быть числом" }),
    __metadata("design:type", Number)
], ReservationItemDto.prototype, "stock_id", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: "ID склада должен быть числом" }),
    __metadata("design:type", Number)
], ReservationItemDto.prototype, "warehouse_id", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: "Количество должно быть числом" }),
    (0, class_validator_1.Min)(1, { message: "Количество должно быть минимум 1" }),
    __metadata("design:type", Number)
], ReservationItemDto.prototype, "quantity", void 0);
class OrderProductDto {
    product_id;
    quantity;
}
exports.OrderProductDto = OrderProductDto;
__decorate([
    (0, class_validator_1.IsInt)({ message: "ID товара должно быть целым числом" }),
    (0, class_validator_1.Min)(1, { message: "ID товара должен быть положительным" }),
    __metadata("design:type", Number)
], OrderProductDto.prototype, "product_id", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: "Количество должно быть целым числом" }),
    (0, class_validator_1.Min)(1, { message: "Количество должно быть минимум 1" }),
    __metadata("design:type", Number)
], OrderProductDto.prototype, "quantity", void 0);
class CreateOrderProductDto {
    product_id;
    order_id;
    name;
    code;
    brand_name;
    category_id;
    description;
    country;
    product_type;
    equipment;
    weight;
    height;
    length;
    width;
    purchase_price;
    price;
    quantity;
    reservations;
}
exports.CreateOrderProductDto = CreateOrderProductDto;
__decorate([
    (0, class_validator_1.IsInt)({ message: "ID товара должно быть числом" }),
    (0, class_validator_1.IsNotEmpty)({ message: "Необходимо ID товара" }),
    __metadata("design:type", Number)
], CreateOrderProductDto.prototype, "product_id", void 0);
__decorate([
    (0, class_validator_1.Min)(0, { message: "ID Не может быть отрицательным" }),
    (0, class_validator_1.IsInt)({ message: "ID заказа должно быть числом" }),
    __metadata("design:type", Number)
], CreateOrderProductDto.prototype, "order_id", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: "Название товара должно быть строкой" }),
    (0, class_validator_1.IsNotEmpty)({ message: "Необходимо название товара" }),
    __metadata("design:type", String)
], CreateOrderProductDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: "Код товара должен быть строкой" }),
    __metadata("design:type", String)
], CreateOrderProductDto.prototype, "code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: "Бренд должен быть строкой" }),
    __metadata("design:type", String)
], CreateOrderProductDto.prototype, "brand_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)((value) => typeof value === "number"),
    (0, class_validator_1.Min)(0, { message: "Не может быть отрицательным" }),
    (0, class_validator_1.IsInt)({ message: "Категория ID должна быть числом" }),
    __metadata("design:type", Object)
], CreateOrderProductDto.prototype, "category_id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateOrderProductDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: "Страна должна быть строкой" }),
    (0, class_validator_1.MaxLength)(100, { message: "Максимум 100 символов" }),
    __metadata("design:type", String)
], CreateOrderProductDto.prototype, "country", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: "Вид товара должен быть строкой" }),
    (0, class_validator_1.MaxLength)(100, { message: "Максимум 100 символов" }),
    __metadata("design:type", String)
], CreateOrderProductDto.prototype, "product_type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: "Состав товара должен быть строкой" }),
    (0, class_validator_1.MaxLength)(100, { message: "Максимум 100 символов" }),
    __metadata("design:type", String)
], CreateOrderProductDto.prototype, "equipment", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)((value) => typeof value === "number"),
    (0, class_validator_1.Min)(0, { message: "Значение не может быть отрицательным" }),
    (0, class_validator_1.IsInt)({ message: "Вес должен быть числом" }),
    __metadata("design:type", Object)
], CreateOrderProductDto.prototype, "weight", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)((value) => typeof value === "number"),
    (0, class_validator_1.Min)(0, { message: "Значение не может быть отрицательным" }),
    (0, class_validator_1.IsInt)({ message: "Высота должна быть числом" }),
    __metadata("design:type", Object)
], CreateOrderProductDto.prototype, "height", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)((value) => typeof value === "number"),
    (0, class_validator_1.Min)(0, { message: "Значение не может быть отрицательным" }),
    (0, class_validator_1.IsInt)({ message: "Длина должна быть числом" }),
    __metadata("design:type", Object)
], CreateOrderProductDto.prototype, "length", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)((value) => typeof value === "number"),
    (0, class_validator_1.Min)(0, { message: "Значение не может быть отрицательным" }),
    (0, class_validator_1.IsInt)({ message: "Ширина должна быть числом" }),
    __metadata("design:type", Object)
], CreateOrderProductDto.prototype, "width", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(0, { message: "Закупочная цена не может быть отрицательной" }),
    (0, class_validator_1.IsInt)({ message: "Закупочная цена должна быть числом" }),
    __metadata("design:type", Number)
], CreateOrderProductDto.prototype, "purchase_price", void 0);
__decorate([
    (0, class_validator_1.Min)(0, { message: "Цена не может быть отрицательной" }),
    (0, class_validator_1.IsInt)({ message: "Цена должна быть числом" }),
    __metadata("design:type", Number)
], CreateOrderProductDto.prototype, "price", void 0);
__decorate([
    (0, class_validator_1.Min)(1, { message: "Количество не может быть отрицательной" }),
    (0, class_validator_1.IsInt)({ message: "Количество должна быть числом" }),
    __metadata("design:type", Number)
], CreateOrderProductDto.prototype, "quantity", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)({ message: "Резервации должны быть массивом" }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => ReservationItemDto),
    __metadata("design:type", Object)
], CreateOrderProductDto.prototype, "reservations", void 0);
//# sourceMappingURL=create-order-product.dto.js.map