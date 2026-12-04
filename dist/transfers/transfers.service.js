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
exports.TransfersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const transfer_entity_1 = require("./entities/transfer.entity");
let TransfersService = class TransfersService {
    transfersRepository;
    constructor(transfersRepository) {
        this.transfersRepository = transfersRepository;
    }
    async create(payload) {
        return this.transfersRepository
            .save({
            type: payload.type,
            order_id: payload.order_id,
            from_warehouse: { id: payload.from_warehouse_id },
            to_warehouse: payload.to_warehouse_id
                ? { id: payload.to_warehouse_id }
                : undefined,
            to_address: payload.address_id ? { id: payload.address_id } : undefined,
        })
            .catch((error) => {
            throw `Не удалось создать перемещение, ${error.message}`;
        });
    }
    async findAll(page, limit, status) {
        const skip = (Number(page) - 1) * Number(limit);
        const query = this.transfersRepository
            .createQueryBuilder('tr')
            .addSelect("CASE WHEN tr.status = 'processing' THEN 0 ELSE 1 END", 'in_transit_sort')
            .orderBy('in_transit_sort', 'ASC')
            .addOrderBy('tr.id', 'DESC')
            .skip(skip)
            .take(Number(limit))
            .leftJoinAndSelect('tr.from_warehouse', 'from_warehouse')
            .leftJoinAndSelect('from_warehouse.address', 'from_warehouse_address')
            .leftJoinAndSelect('tr.to_warehouse', 'to_warehouse')
            .leftJoinAndSelect('to_warehouse.address', 'to_warehouse_address')
            .leftJoinAndSelect('tr.to_address', 'to_address');
        if (status) {
            query.andWhere('tr.status = :status', { status });
        }
        return query.getManyAndCount().catch((error) => {
            throw `Не удалось получить список перемещений, ${error.message}`;
        });
    }
    async findAllInTransit(page, limit) {
        const skip = (page - 1) * limit;
        return this.transfersRepository
            .findAndCount({
            skip,
            take: limit,
            where: { status: 'processing' },
            order: { id: 'DESC' },
        })
            .catch((error) => {
            throw `Не удалось получить перемещения в пути, ${error.message}`;
        });
    }
    async findOne(id) {
        return this.transfersRepository
            .findOne({
            where: { id },
            relations: [
                'from_warehouse',
                'from_warehouse.address',
                'to_warehouse',
                'to_warehouse.address',
                'to_address',
            ],
        })
            .catch((error) => {
            throw `Не удалось получить перемещение, ${error.message}`;
        });
    }
    async update(id, updateTransferDto) {
        return this.transfersRepository
            .update(id, updateTransferDto)
            .catch((error) => {
            throw `Не удалось изменить перемещение, ${error.message}`;
        });
    }
    async findByOrderId(order_id) {
        return this.transfersRepository
            .find({
            where: { order_id, type: 'transfer' },
            relations: [
                'from_warehouse',
                'from_warehouse.address',
                'to_warehouse',
                'to_warehouse.address',
                'to_address',
            ],
        })
            .catch((error) => {
            throw `Не удалось получить перемещения заказа, ${error.message}`;
        });
    }
    async findDeliveryByOrderId(order_id) {
        return this.transfersRepository
            .find({
            where: { order_id, type: 'delivery' },
            relations: ['from_warehouse', 'from_warehouse.address', 'to_address'],
        })
            .catch((error) => {
            throw `Не удалось получить перемещения доставки заказа, ${error.message}`;
        });
    }
    async updateStatusByOrderAndType(order_id, type, status) {
        return this.transfersRepository
            .update({ order_id, type }, { status })
            .catch((error) => {
            throw `Не удалось обновить статус перемещений, ${error.message}`;
        });
    }
    async remove(id) {
        await this.transfersRepository.delete(id).catch((error) => {
            throw `Не удалось удалить перемещение, ${error.message}`;
        });
    }
};
exports.TransfersService = TransfersService;
exports.TransfersService = TransfersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(transfer_entity_1.Transfer)),
    __metadata("design:paramtypes", [Function])
], TransfersService);
//# sourceMappingURL=transfers.service.js.map