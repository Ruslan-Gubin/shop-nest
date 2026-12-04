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
exports.WarehouseService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const warehouse_entity_1 = require("./entities/warehouse.entity");
const address_service_1 = require("../address/address.service");
const haversine_1 = require("../helpers/haversine");
let WarehouseService = class WarehouseService {
    warehouseRepository;
    addressRepository;
    constructor(warehouseRepository, addressRepository) {
        this.warehouseRepository = warehouseRepository;
        this.addressRepository = addressRepository;
    }
    async findPublic() {
        return this.warehouseRepository
            .find({
            where: { is_active: true, is_public: true },
            relations: ['address'],
        })
            .catch((error) => {
            throw `Не удалось получить склад, ${error.message}`;
        });
    }
    async create(payload) {
        if (payload.default_warehouse) {
            await this.clearDefaultWarehouse(payload.create_user_id);
        }
        const totalWarehouses = await this.getTotalCount(payload.create_user_id);
        if (typeof totalWarehouses === 'number' && totalWarehouses === 0) {
            payload.default_warehouse = true;
        }
        return this.warehouseRepository
            .save({
            name: payload.name,
            is_active: payload.is_active,
            is_public: payload.is_public,
            create_user_id: payload.create_user_id || 0,
            default_warehouse: payload.default_warehouse,
            description: payload.description,
            address: {
                entrance: payload.entrance,
                flat: payload.flat,
                floor: payload.floor,
                intercom: payload.intercom,
                name: payload.address_name,
                place: payload.place,
                lng: payload.lng,
                lat: payload.lat,
                type: 'pickup',
            },
        })
            .catch((error) => {
            throw `Не удалось добавить склад, ${error.message}`;
        });
    }
    async findAll(create_user_id, page, limit, name) {
        const skip = (Number(page) - 1) * Number(limit);
        const whereCondition = {
            create_user_id,
        };
        if (name) {
            whereCondition.name = (0, typeorm_2.ILike)(`%${name}%`);
        }
        return this.warehouseRepository
            .find({
            skip,
            take: Number(limit),
            where: whereCondition,
            order: { id: 'DESC' },
            relations: ['address'],
        })
            .catch((error) => {
            throw `Не удалось получить список складов, ${error.message}`;
        });
    }
    async getTotalCount(create_user_id, name) {
        const whereCondition = {
            create_user_id,
        };
        if (name) {
            whereCondition.name = (0, typeorm_2.ILike)(`%${name}%`);
        }
        return this.warehouseRepository
            .count({ where: whereCondition })
            .catch((error) => {
            throw `Не удалось получить общее количество складов, ${error.message}`;
        });
    }
    async findOne(id) {
        return this.warehouseRepository
            .findOne({ where: { id }, relations: ['address'] })
            .catch((error) => {
            throw `Не удалось получить склад, ${error.message}`;
        });
    }
    async findDefault() {
        return this.warehouseRepository
            .findOne({
            where: { default_warehouse: true },
            relations: ['address'],
        })
            .catch((error) => {
            throw `Не удалось получить склад по умолчанию, ${error.message}`;
        });
    }
    async findBaseWarehouseForOrder(lng, lat) {
        let baseWarehouse = null;
        if (typeof lng === 'number' && typeof lat === 'number') {
            const warehouses = await this.findPublic();
            if (warehouses.length > 0) {
                warehouses.sort((a, b) => {
                    const distA = (0, haversine_1.haversine)(lat, lng, a.address?.lat ?? 0, a.address?.lng ?? 0);
                    const distB = (0, haversine_1.haversine)(lat, lng, b.address?.lat ?? 0, b.address?.lng ?? 0);
                    return distA - distB;
                });
                if (warehouses[0]) {
                    baseWarehouse = warehouses[0];
                }
            }
        }
        if (!baseWarehouse) {
            const defaultWarehouse = await this.findDefault();
            if (defaultWarehouse) {
                baseWarehouse = defaultWarehouse;
            }
        }
        return baseWarehouse;
    }
    async update(id, payload) {
        const warehouse = await this.findOne(id);
        if (payload.default_warehouse && warehouse?.create_user_id) {
            await this.clearDefaultWarehouse(warehouse.create_user_id);
        }
        if (warehouse && warehouse.address) {
            await this.addressRepository.update(warehouse?.address.id, {
                name: payload.address_name,
                place: payload.place,
                entrance: payload.entrance,
                flat: payload.flat,
                floor: payload.floor,
                intercom: payload.intercom,
                lng: payload.lng,
                lat: payload.lat,
            });
        }
        return this.warehouseRepository
            .update(id, {
            name: payload.name,
            is_active: payload.is_active,
            is_public: payload.is_public,
            default_warehouse: payload.default_warehouse,
            description: payload.description,
        })
            .catch((error) => {
            throw `Не удалось изменить склад, ${error.message}`;
        });
    }
    async remove(id) {
        const warehouse = await this.warehouseRepository.findOne({
            where: { id },
            relations: ['address'],
        });
        await this.warehouseRepository.delete(id).catch((error) => {
            throw `Не удалось удалить склад, ${error.message}`;
        });
        if (warehouse?.address?.id) {
            await this.addressRepository.remove(warehouse.address.id);
        }
        return null;
    }
    async findNotDefaultWarehouse(create_user_id) {
        return this.warehouseRepository
            .findOneBy({ default_warehouse: false, create_user_id })
            .catch((error) => {
            throw `Не удалось получит склад не по умолчанию, ${error.message}`;
        });
    }
    async updateWarehouseDefault(id, create_user_id) {
        await this.warehouseRepository
            .update({ id, create_user_id }, { default_warehouse: true })
            .catch((error) => {
            throw `Не удалось обновить склад не по умолчанию, ${error.message}`;
        });
    }
    async clearDefaultWarehouse(create_user_id) {
        await this.warehouseRepository
            .update({ default_warehouse: true, create_user_id }, { default_warehouse: false })
            .catch((error) => {
            throw `Не удалось обновить склад по умолчанию, ${error.message}`;
        });
    }
};
exports.WarehouseService = WarehouseService;
exports.WarehouseService = WarehouseService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(warehouse_entity_1.Warehouse)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        address_service_1.AddressService])
], WarehouseService);
//# sourceMappingURL=warehouse.service.js.map