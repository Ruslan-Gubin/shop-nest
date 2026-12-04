import { CartDiscountsService } from './cart-discounts.service';
import { ResponseData } from 'src/helpers/response';
import { CartDiscount } from './entities/cart-discount.entity';
import { CreateCartDiscountDto } from './dto/create-cart-discount.dto';
import type { CurrentStrategyUser } from 'src/auth/types/current-user';
export declare class CartDiscountsController {
    private readonly cartDiscountsService;
    constructor(cartDiscountsService: CartDiscountsService);
    create(createCartDiscountDto: CreateCartDiscountDto, user: CurrentStrategyUser): Promise<ResponseData<CartDiscount | null>>;
    findAll(page: string, limit: string, name: string): Promise<ResponseData<{
        cartDiscounts: CartDiscount[];
        totalCount: number;
        paginationPage: string;
    } | null>>;
    findActive(user?: CurrentStrategyUser): Promise<ResponseData<CartDiscount[] | null>>;
    findOne(id: string): Promise<ResponseData<CartDiscount | null>>;
    update(id: string, updateCartDiscountDto: CreateCartDiscountDto): Promise<ResponseData<null>>;
    remove(id: string): Promise<ResponseData<null>>;
}
