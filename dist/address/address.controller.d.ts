import { AddressService } from './address.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';
import { ResponseData } from 'src/helpers/response';
import { Address } from './entities/address.entity';
export declare class AddressController {
    private readonly addressService;
    constructor(addressService: AddressService);
    create(createAddressDto: CreateAddressDto): Promise<ResponseData<Address | null>>;
    findAll(): Promise<ResponseData<Address[] | null>>;
    findByOrder(order_id: string): Promise<ResponseData<Address[] | null>>;
    findByWarehouse(warehouse_id: string): Promise<ResponseData<Address[] | null>>;
    findOne(id: string): Promise<ResponseData<Address | null>>;
    update(id: string, updateAddressDto: UpdateAddressDto): Promise<ResponseData<null>>;
    remove(id: string): Promise<ResponseData<null>>;
}
