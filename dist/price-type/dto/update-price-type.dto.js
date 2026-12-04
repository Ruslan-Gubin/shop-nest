"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdatePriceTypeDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_price_type_dto_1 = require("./create-price-type.dto");
class UpdatePriceTypeDto extends (0, mapped_types_1.PartialType)(create_price_type_dto_1.CreatePriceTypeDto) {
}
exports.UpdatePriceTypeDto = UpdatePriceTypeDto;
//# sourceMappingURL=update-price-type.dto.js.map