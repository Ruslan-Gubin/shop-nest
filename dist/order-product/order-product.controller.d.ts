import { OrderProductService } from "./order-product.service";
import { ResponseData } from "src/helpers/response";
import { OrderProduct } from "./entities/order-product.entity";
import { UpdateOrderProductDto } from "./dto/update-order-product.dto";
export declare class OrderProductController {
    private readonly orderProductService;
    constructor(orderProductService: OrderProductService);
    findAll(order_id: string): Promise<ResponseData<OrderProduct[] | null>>;
    findOne(id: string): Promise<ResponseData<OrderProduct | null>>;
    update(id: string, updateOrderProductDto: UpdateOrderProductDto): Promise<ResponseData<null>>;
    remove(id: string): Promise<ResponseData<null>>;
}
