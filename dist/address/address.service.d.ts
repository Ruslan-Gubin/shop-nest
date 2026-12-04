import { type Repository } from 'typeorm';
import type { CreateAddressDto } from './dto/create-address.dto';
import type { UpdateAddressDto } from './dto/update-address.dto';
import { Address } from './entities/address.entity';
export declare class AddressService {
    private addressRepository;
    constructor(addressRepository: Repository<Address>);
    create(createAddressDto: CreateAddressDto): Promise<CreateAddressDto & Address>;
    findAll(): Promise<Address[]>;
    findOne(id: number): Promise<Address | null>;
    findByOrder(order_id: number): Promise<Address[]>;
    findByWarehouse(warehouse_id: number): Promise<Address[]>;
    update(id: number, updateAddressDto: UpdateAddressDto): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
}
