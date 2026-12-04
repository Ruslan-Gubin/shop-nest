"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdatePriceRangeDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_price_range_dto_1 = require("./create-price-range.dto");
class UpdatePriceRangeDto extends (0, mapped_types_1.PartialType)(create_price_range_dto_1.CreatePriceRangeDto) {
}
exports.UpdatePriceRangeDto = UpdatePriceRangeDto;
//# sourceMappingURL=update-price-range.dto.js.map