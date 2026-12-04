import { type Repository } from 'typeorm';
import { CreateCartDiscountDto } from './dto/create-cart-discount.dto';
import { UpdateCartDiscountDto } from './dto/update-cart-discount.dto';
import { CartDiscount } from './entities/cart-discount.entity';
export declare class CartDiscountsService {
    private cartDiscountRepository;
    constructor(cartDiscountRepository: Repository<CartDiscount>);
    getCartDiscountForOrder(total: number, role: string): Promise<{
        discount_name: string;
        discount_percent: number;
    }>;
    create(createCartDiscountDto: CreateCartDiscountDto): Promise<CreateCartDiscountDto & CartDiscount>;
    findAll(page: string, limit: string, name: string, created_user_id?: number): Promise<CartDiscount[]>;
    getTotalCount(name?: string, created_user_id?: number): Promise<number>;
    findOne(id: number): Promise<CartDiscount | null>;
    findActive(role: string): Promise<CartDiscount[]>;
    update(id: number, updateCartDiscountDto: UpdateCartDiscountDto): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<void>;
}
