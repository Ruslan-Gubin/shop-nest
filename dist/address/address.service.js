"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddressService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const address_entity_1 = require("./entities/address.entity");
let AddressService = class AddressService {
    addressRepository;
    constructor(addressRepository) {
        this.addressRepository = addressRepository;
    }
    async create(createAddressDto) {
        return this.addressRepository.save(createAddressDto).catch((error) => {
            throw `Не удалось добавить адрес, ${error.message}`;
        });
    }
    async findAll() {
        return this.addressRepository.find().catch((error) => {
            throw `Не удалось получить список адресов, ${error.message}`;
        });
    }
    async findOne(id) {
        return this.addressRepository.findOneBy({ id }).catch((error) => {
            throw `Не удалось получить адрес, ${error.message}`;
        });
    }
    async findByOrder(order_id) {
        return this.addressRepository
            .find({
            where: { order_id },
        })
            .catch((error) => {
            throw `Не удалось получить адреса заказа, ${error.message}`;
        });
    }
    async findByWarehouse(warehouse_id) {
        return this.addressRepository
            .find({
            where: { warehouse_id },
        })
            .catch((error) => {
            throw `Не удалось получить адреса склада, ${error.message}`;
        });
    }
    async update(id, updateAddressDto) {
        return this.addressRepository
            .update(id, updateAddressDto)
            .catch((error) => {
            throw `Не удалось изменить адрес, ${error.message}`;
        });
    }
    async remove(id) {
        return this.addressRepository.delete(id).catch((error) => {
            throw `Не удалось удалить адрес, ${error.message}`;
        });
    }
};
exports.AddressService = AddressService;
exports.AddressService = AddressService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(address_entity_1.Address)),
    __metadata("design:paramtypes", [Function])
], AddressService);
//# sourceMappingURL=address.service.js.map