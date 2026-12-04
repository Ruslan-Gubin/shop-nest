"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateCartDiscountDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_cart_discount_dto_1 = require("./create-cart-discount.dto");
class UpdateCartDiscountDto extends (0, mapped_types_1.PartialType)(create_cart_discount_dto_1.CreateCartDiscountDto) {
}
exports.UpdateCartDiscountDto = UpdateCartDiscountDto;
//# sourceMappingURL=update-cart-discount.dto.js.map