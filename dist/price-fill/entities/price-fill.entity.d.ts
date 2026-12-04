import { PriceType } from 'src/price-type/entities/price-type.entity';
import { PriceRange } from 'src/price-range/entities/price-range.entity';
export declare class PriceFill {
    id: number;
    price_type: PriceType;
    price_type_id: number;
    price_range: PriceRange;
    price_range_id: number;
    percent: number;
    created_at: Date;
    updated_at: Date | null;
}
