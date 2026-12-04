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
exports.SectorService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const sector_entity_1 = require("./entities/sector.entity");
const haversine_1 = require("../helpers/haversine");
let SectorService = class SectorService {
    sectorRepository;
    constructor(sectorRepository) {
        this.sectorRepository = sectorRepository;
    }
    async findByWarehouseId(warehouse_id) {
        return this.sectorRepository
            .find({
            where: { warehouse: { id: warehouse_id } },
            order: { id: 'ASC' },
        })
            .catch((error) => {
            throw `Не удалось получить сектора склада, ${error.message}`;
        });
    }
    async getAllDelivery() {
        return this.sectorRepository
            .find({
            where: { warehouse: { is_active: true, is_public: true } },
            order: { id: 'ASC' },
        })
            .catch((error) => {
            throw `Не удалось получить сектора склада, ${error.message}`;
        });
    }
    async findDeliverySectors() {
        return this.sectorRepository
            .find({
            where: { warehouse: { is_active: true, is_public: true } },
            relations: { warehouse: { address: true } },
            order: { id: 'ASC' },
        })
            .catch((error) => {
            throw `Не удалось получить сектора доставки, ${error.message}`;
        });
    }
    async updateSectors(warehouse_id, sectors) {
        const prevSelectors = await this.findByWarehouseId(warehouse_id);
        const prevSelectorsIds = prevSelectors.map((el) => el.id);
        for (let i = 0; i < sectors.length; i++) {
            const sector = sectors[i];
            if (typeof sector.id !== 'number') {
                await this.sectorRepository.save({
                    color: sector.color,
                    coordinates: sector.coordinates,
                    price: sector.price,
                    min_sum: sector.min_sum,
                    warehouse: { id: warehouse_id },
                });
            }
            else if (typeof sector.id === 'number') {
                await this.sectorRepository.update(sector.id, {
                    color: sector.color,
                    coordinates: sector.coordinates,
                    price: sector.price,
                    min_sum: sector.min_sum,
                });
                if (prevSelectorsIds.includes(sector.id)) {
                    prevSelectorsIds.filter((el) => el !== sector.id);
                }
            }
        }
        for (let i = 0; i < prevSelectorsIds.length; i++) {
            const id = prevSelectorsIds[i];
            await this.sectorRepository.delete(id);
        }
    }
    async getMainDeliveryWarehouseFromOrder(lng, lat) {
        const sectors = await this.findDeliverySectors();
        let result = null;
        let distance = 0;
        for (let i = 0; i < sectors.length; i++) {
            const sector = sectors[i];
            const isPointInSector = this.isPointInSector(sector.coordinates, lng, lat);
            if (isPointInSector &&
                sector?.warehouse?.address?.lng &&
                sector?.warehouse?.address?.lat) {
                const sectorDistance = (0, haversine_1.haversine)(lat, lng, sector.warehouse.address.lat, sector.warehouse.address.lng);
                if (result === null ||
                    (result && result.price > sector.price) ||
                    (result && result.price === sector.price && distance > sectorDistance)) {
                    result = sector;
                    distance = sectorDistance;
                }
            }
        }
        return result;
    }
    isPointInSector(coordinates, lng, lat) {
        let isInside = false;
        for (let i = 0, j = coordinates.length - 1; i < coordinates.length; j = i++) {
            const pointI = coordinates[i];
            const pointJ = coordinates[j];
            if (!Array.isArray(pointI) ||
                pointI.length !== 2 ||
                !Array.isArray(pointJ) ||
                pointJ.length !== 2)
                continue;
            const [xi, yi] = pointI;
            const [xj, yj] = pointJ;
            if (typeof xi !== 'number' || typeof yi !== 'number')
                continue;
            if (typeof xj !== 'number' || typeof yj !== 'number')
                continue;
            const isCrossing = yi > lat !== yj > lat;
            const intersectLng = ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
            if (isCrossing && lng < intersectLng) {
                isInside = !isInside;
            }
        }
        return isInside;
    }
};
exports.SectorService = SectorService;
exports.SectorService = SectorService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(sector_entity_1.Sector)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], SectorService);
//# sourceMappingURL=sector.service.js.map