import { CreateAddressDto } from 'src/address/dto/create-address.dto';
import { OrderProductDto } from 'src/order-product/dto/create-order-product.dto';
import { UserRole } from 'src/users/entities/user.entity';
export declare class CreateOrderDto {
    create_user_id: number;
    user_role: UserRole;
    phone: string;
    phoneCode: string;
    recipient_name: string;
    comment: string;
    payment_method: 'cash' | 'card';
    method_receipt: 'pickup' | 'courier';
    date_from: string;
    date_to: string;
    address: CreateAddressDto;
    products: OrderProductDto[];
}
