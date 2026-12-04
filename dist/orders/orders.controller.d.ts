import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { ShipOrderDto } from './dto/ship-order.dto';
import { SetShortageDto } from 'src/order-product/dto/set-shortage.dto';
import { RejectOrderDto } from './dto/reject-order.dto';
import { SalesByPaymentDto } from './dto/sales-by-payment.dto';
import { ResponseData } from 'src/helpers/response';
import { Order } from './entities/order.entity';
import { CurrentStrategyUser } from 'src/auth/types/current-user';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    create(createOrderDto: CreateOrderDto, user: CurrentStrategyUser): Promise<ResponseData<any | null>>;
    findAll(page: string, limit: string, order_number?: string, status?: string): Promise<ResponseData<{
        orders: Order[];
        totalCount: number;
        paginationPage: string;
    } | null>>;
    findAllClient(page: string, limit: string, user: CurrentStrategyUser, view?: string, order_number?: string): Promise<ResponseData<{
        orders: Order[];
        totalCount: number;
        paginationPage: string;
    } | null>>;
    getClientCounts(user: CurrentStrategyUser): Promise<ResponseData<{
        orders: number;
        purchases: number;
        waiting: number;
    } | null>>;
    getStats(): Promise<ResponseData<{
        total: number;
        totalCart: number;
        totalCash: number;
        averageCheck: number;
        ordersCount: number;
        discount: number;
    } | null>>;
    getSalesByPayment(dto: SalesByPaymentDto): Promise<ResponseData<{
        date: string;
        card: string;
        cash: string;
    }[] | null>>;
    findByUser(user_id: string, page?: string, limit?: string): Promise<ResponseData<{
        orders: Order[];
        totalCount: number;
        paginationPage: number;
    } | null>>;
    findOne(id: string): Promise<ResponseData<Order | null>>;
    ship(shipOrderDto: ShipOrderDto): Promise<ResponseData<null>>;
    setShortageStocks(id: string, dto: SetShortageDto): Promise<ResponseData<null>>;
    acceptShortage(id: string, user: CurrentStrategyUser): Promise<ResponseData<null>>;
    changeStatus(id: string): Promise<ResponseData<null>>;
    rejectOrder(id: string, payload: RejectOrderDto, user: CurrentStrategyUser): Promise<ResponseData<null>>;
    update(id: string, updateOrderDto: UpdateOrderDto): Promise<ResponseData<null>>;
    delete(id: string): Promise<ResponseData<null>>;
}
