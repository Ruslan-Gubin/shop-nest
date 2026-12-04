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
exports.OrdersService = exports.VIEW_STATUSES = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const order_entity_1 = require("./entities/order.entity");
const address_service_1 = require("../address/address.service");
const order_product_service_1 = require("../order-product/order-product.service");
const product_service_1 = require("../product/product.service");
const cart_discounts_service_1 = require("../cart-discounts/cart-discounts.service");
const promotions_service_1 = require("../promotions/promotions.service");
const product_stock_service_1 = require("../product-stock/product-stock.service");
const warehouse_service_1 = require("../warehouse/warehouse.service");
const transfers_service_1 = require("../transfers/transfers.service");
const payments_service_1 = require("../payments/payments.service");
const sector_service_1 = require("../sector/sector.service");
exports.VIEW_STATUSES = {
    orders: [
        'new',
        'processing',
        'cancelled_new',
        'cancelled_assembly',
        'cancelled_customer',
        'cancelled_ready',
        'cancelled_delivery',
    ],
    purchases: ['completed'],
    waiting: ['ready', 'in_delivery'],
};
let OrdersService = class OrdersService {
    ordersRepository;
    addressRepository;
    orderProductRepository;
    productRepository;
    cartDiscountsRepository;
    promotionsRepository;
    productStockRepository;
    warehouseService;
    transfersService;
    paymentsService;
    sectorService;
    constructor(ordersRepository, addressRepository, orderProductRepository, productRepository, cartDiscountsRepository, promotionsRepository, productStockRepository, warehouseService, transfersService, paymentsService, sectorService) {
        this.ordersRepository = ordersRepository;
        this.addressRepository = addressRepository;
        this.orderProductRepository = orderProductRepository;
        this.productRepository = productRepository;
        this.cartDiscountsRepository = cartDiscountsRepository;
        this.promotionsRepository = promotionsRepository;
        this.productStockRepository = productStockRepository;
        this.warehouseService = warehouseService;
        this.transfersService = transfersService;
        this.paymentsService = paymentsService;
        this.sectorService = sectorService;
    }
    async ship(payload) {
        const orderId = payload.transfers.find((el) => el.order_id)?.order_id;
        if (orderId) {
            if (await this.orderProductRepository.hasShortage(orderId)) {
                throw `Заказ ${orderId} ожидает решения клиента по изменению количества товаров в заказе`;
            }
        }
        else {
            throw `Заказ ${orderId} не найден`;
        }
        const createdTransferIds = [];
        try {
            for (const transfer of payload.transfers) {
                const created = await this.transfersService.create(transfer);
                createdTransferIds.push(created.id);
            }
            for (const item of payload.reservations) {
                await this.syncReservationsForOrderProduct(item);
            }
            const findTransfer = payload.transfers.find((el) => el.order_id);
            if (findTransfer) {
                await this.ordersRepository.update(findTransfer.order_id, {
                    status: 'processing',
                });
            }
        }
        catch (error) {
            for (const id of createdTransferIds) {
                await this.transfersService.remove(id);
            }
            throw error;
        }
    }
    async syncReservationsForOrderProduct(item) {
        const orderProduct = await this.orderProductRepository.findOne(item.id);
        if (!orderProduct) {
            throw `Товар заказа с ID ${item.id} не найден`;
        }
        const reservations = orderProduct.reservations || [];
        const newReservations = item.reservations;
        const oldMap = new Map(reservations.map((r) => [r.stock_id, r]));
        const newMap = new Map(newReservations.map((r) => [r.stock_id, r]));
        for (const [stockId, old] of oldMap) {
            if (!newMap.has(stockId)) {
                await this.productStockRepository.decrementReserved(stockId, old.quantity);
            }
        }
        for (const [stockId, newRes] of newMap) {
            const old = oldMap.get(stockId);
            if (old && newRes.quantity < old.quantity) {
                await this.productStockRepository.decrementReserved(stockId, old.quantity - newRes.quantity);
            }
        }
        for (const [stockId, newRes] of newMap) {
            const old = oldMap.get(stockId);
            const oldQty = old?.quantity ?? 0;
            if (newRes.quantity > oldQty) {
                await this.productStockRepository.incrementReserved(stockId, newRes.quantity - oldQty);
            }
        }
        await this.orderProductRepository.update(item.id, {
            reservations: newReservations,
        });
    }
    async setShortageStocks(id, shortage_stocks) {
        const order = await this.getOrderSelect(id, [
            'status',
        ]);
        if (!order) {
            throw `Заказ ${id} не найден`;
        }
        if (order.status !== 'new' && order.status !== 'processing') {
            throw `Невозможно установить дефицит для заказа в статусе ${order.status}`;
        }
        await this.orderProductRepository.setShortageStocks(shortage_stocks);
    }
    async acceptShortage(id, userId, userRole) {
        const order = await this.getOrderSelect(id, [
            'id',
            'status',
            'create_user_id',
            'subtotal',
            'discount_percent',
            'discount_total',
            'discount_name',
            'discount_quantity',
            'total',
            'method_receipt',
            'delivery_price',
        ]);
        if (!order) {
            throw `Заказ ${id} не найден`;
        }
        if (userId !== order.create_user_id &&
            userRole !== 'admin' &&
            userRole !== 'moderator') {
            throw `Недостаточно прав для принятия изменений в заказе ${id}`;
        }
        if (order.status !== 'new' && order.status !== 'processing') {
            throw `Невозможно принять изменения для заказа в статусе ${order.status}`;
        }
        const orderProducts = await this.orderProductRepository.findAll(id);
        if (!orderProducts || orderProducts.length === 0) {
            throw 'Не удалось найти список товаров для этого заказа';
        }
        const hasShortageStocks = orderProducts.some((op) => op.shortage_stocks.length > 0);
        if (!hasShortageStocks) {
            throw 'Нет изменений по остаткам для принятия';
        }
        let newSubtotal = 0;
        for (const orderProduct of orderProducts) {
            const shortage_stocks = orderProduct.shortage_stocks || [];
            if (shortage_stocks.length > 0) {
                let diff = 0;
                for (let i = 0; i < shortage_stocks.length; i++) {
                    const shortage = shortage_stocks[i];
                    const findReservation = orderProduct.reservations.find((el) => el.stock_id === shortage.stock_id &&
                        el.warehouse_id === shortage.warehouse_id);
                    if (findReservation && shortage.quantity < findReservation.quantity) {
                        diff += findReservation.quantity - shortage.quantity;
                    }
                }
                if (diff === orderProduct.quantity) {
                    await this.releaseExcessReservations(orderProduct.reservations, orderProduct.shortage_stocks);
                    await this.orderProductRepository.remove(orderProduct.id);
                    continue;
                }
                const updateOrderProduct = {
                    quantity: orderProduct.quantity - diff,
                    shortage_stocks: [],
                };
                if (diff > 0) {
                    const reservations = await this.releaseExcessReservations(orderProduct.reservations, orderProduct.shortage_stocks);
                    updateOrderProduct.reservations = reservations;
                }
                await this.orderProductRepository.update(orderProduct.id, updateOrderProduct);
                newSubtotal += updateOrderProduct.quantity * orderProduct.price;
            }
            else {
                newSubtotal += orderProduct.quantity * orderProduct.price;
            }
        }
        const deliveryPrice = order.delivery_price || 0;
        const newDiscountTotal = Math.round((newSubtotal * order.discount_percent) / 100);
        const newTotal = Math.floor(newSubtotal - newDiscountTotal + deliveryPrice);
        const oldOpticSum = order.total + order.discount_total - deliveryPrice;
        const newDiscountQuantity = oldOpticSum > 0 && newSubtotal > 0
            ? Math.round(order.discount_quantity * (newSubtotal / oldOpticSum))
            : 0;
        if (order.status === 'processing') {
            await this.cleanupTransfers(id, orderProducts);
        }
        await this.ordersRepository
            .update(id, {
            subtotal: Math.floor(newSubtotal),
            discount_total: newDiscountTotal,
            discount_quantity: newDiscountQuantity,
            total: newTotal,
        })
            .catch((error) => {
            throw `Не удалось принять изменения по остаткам, ${error.message}`;
        });
    }
    async releaseExcessReservations(reservations, shortage_stocks) {
        for (let i = 0; i < shortage_stocks.length; i++) {
            const shortage = shortage_stocks[i];
            const reservation = reservations.find((el) => el.stock_id === shortage.stock_id &&
                el.warehouse_id === shortage.warehouse_id);
            if (reservation && reservation.quantity > shortage.quantity) {
                const diff = reservation.quantity - shortage.quantity;
                if (diff > 0) {
                    await this.productStockRepository.decrementReserved(reservation.stock_id, diff);
                    reservation.quantity = shortage.quantity;
                }
            }
        }
        return reservations.filter((r) => r.quantity > 0);
    }
    async cleanupTransfers(orderId, orderProducts) {
        const transfers = await this.transfersService.findByOrderId(orderId);
        const processingTransfers = transfers.filter((t) => t.status === 'processing' && t.type === 'transfer');
        if (processingTransfers.length === 0)
            return;
        const activeWarehouseIds = new Set();
        for (const op of orderProducts) {
            if (!Array.isArray(op.reservations))
                continue;
            for (const res of op.reservations) {
                if (res.quantity > 0) {
                    activeWarehouseIds.add(res.warehouse_id);
                }
            }
        }
        for (const transfer of processingTransfers) {
            if (transfer.from_warehouse &&
                !activeWarehouseIds.has(transfer.from_warehouse.id)) {
                await this.transfersService.remove(transfer.id);
            }
        }
    }
    async create(payload) {
        const { total, subtotal, discount_quantity, products, productOptionsMap } = await this.productRepository.calculatePricesForOrder(payload.products, payload.user_role);
        let discount_total = 0;
        let discount_percent = 0;
        let discount_name = '';
        let delivery_price = 0;
        let warehouse = null;
        if (payload.method_receipt === 'courier') {
            if (!payload.address.lng || !payload.address.lat) {
                throw 'Не удалось получить координаты адреса доставки';
            }
            const sector = await this.sectorService.getMainDeliveryWarehouseFromOrder(payload.address.lng, payload.address.lat);
            const orderSumForMinCheck = Math.floor(subtotal);
            if (!sector) {
                throw 'Доставка по указанному адресу не осуществляется, выберите другой адрес или способ получения';
            }
            else if (sector &&
                sector.min_sum > 0 &&
                orderSumForMinCheck < sector.min_sum) {
                throw `Минимальная сумма заказа для доставки в этот район составляет ${sector.min_sum} ₽`;
            }
            else {
                delivery_price = sector.price || 0;
                warehouse = sector.warehouse;
            }
        }
        else {
            warehouse = await this.warehouseService.findBaseWarehouseForOrder(payload?.address?.lng, payload?.address?.lat);
        }
        if (!warehouse) {
            throw 'Не удалось назначить ответственный склад для заказа';
        }
        const cartDiscount = await this.cartDiscountsRepository.getCartDiscountForOrder(total, payload.user_role);
        const promotion = await this.promotionsRepository.getPromotionForOrder();
        if (cartDiscount.discount_percent > 0 &&
            cartDiscount.discount_percent > promotion.discount_percent) {
            discount_total = Math.round((total * cartDiscount.discount_percent) / 100);
            discount_percent = cartDiscount.discount_percent;
            discount_name = cartDiscount.discount_name;
        }
        else if (promotion.discount_percent > 0 &&
            promotion.discount_percent >= cartDiscount.discount_percent) {
            discount_total = Math.round((total * promotion.discount_percent) / 100);
            discount_percent = promotion.discount_percent;
            discount_name = promotion.discount_name;
        }
        const order = await this.ordersRepository
            .save({
            comment: payload.comment,
            create_user_id: payload.create_user_id,
            date_from: payload.date_from,
            date_to: payload.date_to,
            phone: payload.phone,
            phoneCode: payload.phoneCode,
            recipient_name: payload.recipient_name,
            payment_method: payload.payment_method,
            method_receipt: payload.method_receipt,
            delivery_price,
            discount_name,
            discount_quantity: Math.floor(discount_quantity),
            discount_percent: Math.floor(discount_percent),
            discount_total: Math.round(discount_total),
            subtotal: Math.floor(subtotal),
            total: Math.floor(total - discount_total + delivery_price),
            order_number: '',
            warehouse,
            address: {
                entrance: payload.address.entrance,
                flat: payload.address.flat,
                floor: payload.address.floor,
                intercom: payload.address.intercom,
                name: payload.address.name,
                place: payload.address.place,
                lng: payload.address.lng,
                lat: payload.address.lat,
                type: payload.method_receipt,
            },
        })
            .catch((error) => {
            throw `Не удалось создать заказ, ${error.message}`;
        });
        order.order_number = await this.generateOrderNumber(order.id);
        for (let i = 0; i < products.length; i++) {
            const product = products[i];
            const quantity = productOptionsMap.get(product.id)?.quantity || 0;
            const reservations = await this.productStockRepository.reservedProductsForOrder(products[i].id, quantity, warehouse?.address?.lng, warehouse?.address?.lat);
            await this.orderProductRepository.create({
                reservations,
                order_id: order.id,
                price: productOptionsMap.get(product.id)?.price || 0,
                quantity,
                product_id: product.id,
                name: product.name,
                code: product.code,
                category_id: product.category_id,
                description: product.description,
                country: product.country,
                product_type: product.product_type,
                equipment: product.equipment,
                weight: product.weight,
                height: product.height,
                length: product.length,
                width: product.width,
                purchase_price: 0,
                brand_name: product.brand_name,
            });
        }
        return order;
    }
    async generateOrderNumber(orderId) {
        const now = new Date();
        const y = now.getFullYear();
        const m = (now.getMonth() + 1).toString().padStart(2, '0');
        const d = now.getDate().toString().padStart(2, '0');
        const orderNumber = `${y}${m}${d}${orderId}`;
        await this.ordersRepository
            .update(orderId, { order_number: orderNumber })
            .catch((error) => {
            throw `Не удалось сгенерировать номер заказа, ${error.message}`;
        });
        return orderNumber;
    }
    async findByUserId(userId, page, limit) {
        const skip = (page - 1) * limit;
        return this.ordersRepository
            .findAndCount({
            where: { create_user_id: userId },
            order: { id: 'DESC' },
            skip,
            take: limit,
        })
            .catch((error) => {
            throw `Не удалось получить заказы пользователя, ${error.message}`;
        });
    }
    async findAll(page, limit, create_user_id, order_number, status, statuses) {
        const skip = (Number(page) - 1) * Number(limit);
        const query = this.ordersRepository
            .createQueryBuilder('o')
            .addSelect('COALESCE(o.updated_at, o.created_at)', 'last_activity')
            .orderBy('last_activity', 'DESC')
            .addOrderBy('o.id', 'DESC')
            .skip(skip)
            .take(Number(limit));
        if (order_number) {
            query.andWhere('o.order_number ILIKE :order_number', {
                order_number: `%${order_number}%`,
            });
        }
        if (statuses && statuses.length > 0) {
            query.andWhere('o.status IN (:...statuses)', { statuses });
        }
        else if (status) {
            query.andWhere('o.status = :status', { status });
        }
        if (typeof create_user_id === 'number' && create_user_id > 0) {
            query.andWhere('o.create_user_id = :create_user_id', { create_user_id });
        }
        return query.getManyAndCount().catch((error) => {
            throw `Не удалось получить список заказов, ${error.message}`;
        });
    }
    async getClientCounts(create_user_id) {
        return this.ordersRepository
            .createQueryBuilder('o')
            .select('COUNT(*) FILTER (WHERE o.status IN (:...ordersStatuses))::int', 'orders_count')
            .addSelect("COUNT(*) FILTER (WHERE o.status = 'completed')::int", 'purchases_count')
            .addSelect('COUNT(*) FILTER (WHERE o.status IN (:...waitingStatuses))::int', 'waiting_count')
            .where('o.create_user_id = :create_user_id', { create_user_id })
            .setParameters({
            ordersStatuses: exports.VIEW_STATUSES.orders,
            waitingStatuses: exports.VIEW_STATUSES.waiting,
        })
            .getRawOne()
            .catch((error) => {
            throw `Не удалось получить количество заказов, ${error.message}`;
        });
    }
    async findOne(id) {
        return this.ordersRepository
            .findOne({
            where: { id },
            relations: ['address', 'warehouse'],
        })
            .catch((error) => {
            throw `Не удалось получить заказ, ${error.message}`;
        });
    }
    async getOrderSelect(id, select) {
        return this.ordersRepository
            .findOne({
            where: { id },
            select: select ? select : [],
        })
            .catch((error) => {
            throw `Не удалось получить заказ, ${error.message}`;
        });
    }
    async update(id, updateOrderDto) {
        return this.ordersRepository.update(id, updateOrderDto).catch((error) => {
            throw `Не удалось изменить заказ, ${error.message}`;
        });
    }
    async rejectOrder(id, rejected_reason, user_id, user_role) {
        if (!user_id || !user_role) {
            throw 'Не найдена информация о пользователе который совершает действие';
        }
        const order = await this.findOne(id);
        if (!order) {
            throw `Заказ ${id} не найден`;
        }
        if (user_id !== order.create_user_id &&
            user_role !== 'admin' &&
            user_role !== 'moderator') {
            throw `Недостаточно прав для отмены заказа ${id}`;
        }
        const statusMap = {
            new: user_id === order.create_user_id
                ? 'cancelled_customer'
                : 'cancelled_new',
            processing: user_id === order.create_user_id
                ? 'cancelled_customer'
                : 'cancelled_assembly',
            ready: user_id === order.create_user_id
                ? 'cancelled_customer'
                : 'cancelled_ready',
            in_delivery: user_id === order.create_user_id
                ? 'cancelled_customer'
                : 'cancelled_delivery',
        };
        const status = statusMap[order.status];
        if (!status) {
            throw `Невозможно отменить заказ в статусе ${order.status}`;
        }
        await this.ordersRepository
            .update(id, {
            status,
            rejected_reason,
        })
            .catch((error) => {
            throw `Не удалось отменить заказ, ${error.message}`;
        });
        await this.releaseReservations(order.id);
        if (order.status === 'processing') {
            await this.transfersService.updateStatusByOrderAndType(id, 'transfer', 'rejected');
        }
        if (order.status === 'in_delivery') {
            await this.transfersService.updateStatusByOrderAndType(id, 'delivery', 'rejected');
        }
    }
    async releaseReservations(order_id) {
        const orderProducts = await this.orderProductRepository.findAll(order_id);
        for (let i = 0; i < orderProducts.length; i++) {
            const reservations = orderProducts[i].reservations;
            if (!Array.isArray(reservations))
                continue;
            for (let j = 0; j < reservations.length; j++) {
                const reservation = reservations[j];
                await this.productStockRepository.decrementReserved(reservation.stock_id, reservation.quantity);
            }
        }
    }
    async changeStatus(id) {
        const order = await this.findOne(id);
        if (!order) {
            throw `Заказ ${id} не найден`;
        }
        const statusMap = {
            new: 'processing',
            processing: 'ready',
            ready: order.method_receipt === 'courier' ? 'in_delivery' : 'completed',
            in_delivery: 'completed',
        };
        const status = statusMap[order.status] || '';
        if (!status) {
            throw `Невозможно перевести заказ в следующий статус из статуса ${order.status}`;
        }
        if (await this.orderProductRepository.hasShortage(id)) {
            throw `Заказ ожидает решения клиента по изменению количества товара в заказе`;
        }
        if (order.status === 'processing' && status === 'ready') {
            await this.handleReadyTransfers(order.id, order.warehouse?.id || 0);
        }
        if (order.status === 'ready' && status === 'in_delivery') {
            await this.handleInDeliveryTransfer(order.id, order.warehouse?.id || 0, order.address?.id || 0);
        }
        if ((order.status === 'in_delivery' || order.status === 'ready') &&
            status === 'completed') {
            await this.handleCompletedTransfers(order.id);
        }
        if (order.status === 'in_delivery' && status === 'completed') {
            await this.transfersService.updateStatusByOrderAndType(order.id, 'delivery', 'completed');
        }
        await this.ordersRepository
            .update(id, { status: status })
            .catch((error) => {
            throw `Не удалось изменить статус заказа, ${error.message}`;
        });
    }
    async handleCompletedTransfers(order_id) {
        const orderProducts = await this.orderProductRepository.findAll(order_id);
        for (let i = 0; i < orderProducts.length; i++) {
            const reservations = orderProducts[i].reservations;
            if (!reservations || reservations.length === 0)
                continue;
            for (let j = 0; j < reservations.length; j++) {
                await this.productStockRepository.decrementQuantityAndReserved(reservations[j].stock_id, reservations[j].quantity);
            }
        }
    }
    async handleInDeliveryTransfer(order_id, from_warehouse_id, address_id) {
        if (!from_warehouse_id) {
            throw `У заказа ${order_id} не указан склад отправки`;
        }
        if (!address_id) {
            throw `У заказа ${order_id} не указан адрес доставки`;
        }
        await this.transfersService.create({
            type: 'delivery',
            order_id,
            from_warehouse_id,
            address_id,
        });
    }
    async handleReadyTransfers(order_id, warehouse_id) {
        const transfers = await this.transfersService.findByOrderId(order_id);
        if (Array.isArray(transfers)) {
            let baseWarehouseId = warehouse_id;
            if (!baseWarehouseId) {
                for (let i = 0; i < transfers.length; i++) {
                    if (transfers[i]?.to_warehouse &&
                        typeof transfers[i]?.to_warehouse?.id === 'number') {
                        baseWarehouseId = transfers[i]?.to_warehouse?.id || 0;
                        break;
                    }
                }
            }
            if (!baseWarehouseId) {
                throw `У заказа ${order_id} не найден склад выдачи`;
            }
            const orderProducts = await this.orderProductRepository.findAll(order_id);
            for (let i = 0; i < orderProducts.length; i++) {
                const reservations = orderProducts[i].reservations;
                if (reservations.length === 0)
                    continue;
                let baseStock = null;
                const transfersHistory = [];
                let needAddQuantity = 0;
                for (let j = 0; j < reservations.length; j++) {
                    if (reservations[j].warehouse_id === baseWarehouseId) {
                        baseStock = reservations[j];
                    }
                    else {
                        needAddQuantity += reservations[j].quantity;
                        transfersHistory.push(reservations[j]);
                    }
                }
                if (baseStock && baseStock.stock_id) {
                    await this.productStockRepository.incrementQuantityAndReserved(baseStock.stock_id, needAddQuantity);
                    baseStock.quantity += needAddQuantity;
                }
                else {
                    const stock = await this.productStockRepository.findByProductAndWarehouse(orderProducts[i].product_id, baseWarehouseId);
                    if (stock) {
                        await this.productStockRepository.incrementQuantityAndReserved(stock.id, needAddQuantity);
                        baseStock = {
                            stock_id: stock.id,
                            quantity: stock.quantity + needAddQuantity,
                            warehouse_id: baseWarehouseId,
                        };
                    }
                    else {
                        const newStock = await this.productStockRepository.create({
                            warehouse_id: baseWarehouseId,
                            product_id: orderProducts[i].product_id,
                            in_stock: false,
                            quantity: needAddQuantity,
                            reserved: needAddQuantity,
                        });
                        baseStock = {
                            stock_id: newStock.id,
                            quantity: needAddQuantity,
                            warehouse_id: baseWarehouseId,
                        };
                    }
                }
                for (let k = 0; k < transfersHistory.length; k++) {
                    await this.productStockRepository.decrementQuantityAndReserved(transfersHistory[k].stock_id, transfersHistory[k].quantity);
                }
                await this.orderProductRepository.update(orderProducts[i].id, {
                    reservations: [baseStock],
                    transfers: transfersHistory,
                });
            }
            await this.transfersService.updateStatusByOrderAndType(order_id, 'transfer', 'completed');
        }
    }
    async getSalesByPayment(from, to) {
        const today = new Date();
        let startDate;
        let endDate;
        if (!from && !to) {
            startDate = new Date(today.getFullYear(), today.getMonth(), 1);
            endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0, 23, 59, 59, 999);
        }
        else {
            if (from) {
                const fromDate = new Date(from);
                startDate = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate(), 0, 0, 0);
            }
            else {
                startDate = new Date(today.getFullYear(), today.getMonth(), 1);
            }
            if (to) {
                const toDate = new Date(to);
                endDate = new Date(toDate.getFullYear(), toDate.getMonth(), toDate.getDate(), 23, 59, 59, 999);
            }
            else {
                endDate = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59, 999);
            }
        }
        const fromStr = startDate.toISOString();
        const toStr = endDate.toISOString();
        const query = this.ordersRepository
            .createQueryBuilder('order')
            .select([
            'DATE(order.created_at) AS "date"',
            'COALESCE(SUM(CASE WHEN order.payment_method = \'card\' THEN order.total ELSE 0 END), 0) AS "card"',
            'COALESCE(SUM(CASE WHEN order.payment_method = \'cash\' THEN order.total ELSE 0 END), 0) AS "cash"',
        ])
            .where("order.status = 'completed'")
            .andWhere('order.created_at BETWEEN :from AND :to', {
            from: fromStr,
            to: toStr,
        });
        return await query
            .groupBy('DATE(order.created_at)')
            .orderBy('DATE(order.created_at)', 'ASC')
            .getRawMany()
            .catch((error) => {
            throw `Не удалось получить список продаж, ${error}`;
        });
    }
    async getStats() {
        const result = await this.ordersRepository
            .createQueryBuilder('order')
            .select([
            'COALESCE(SUM(order.total), 0) AS "total"',
            'COALESCE(SUM(CASE WHEN order.payment_method = \'card\' THEN order.total ELSE 0 END), 0) AS "totalCart"',
            'COALESCE(SUM(CASE WHEN order.payment_method = \'cash\' THEN order.total ELSE 0 END), 0) AS "totalCash"',
            'COUNT(order.id) AS "ordersCount"',
            'COALESCE(SUM(order.discount_total), 0) AS "discount"',
        ])
            .where("order.status = 'completed'")
            .getRawOne();
        const total = Number(result.total);
        const ordersCount = Number(result.ordersCount);
        return {
            total,
            totalCart: Number(result.totalCart),
            totalCash: Number(result.totalCash),
            averageCheck: ordersCount > 0 ? Math.round(total / ordersCount) : 0,
            ordersCount,
            discount: Number(result.discount),
        };
    }
    async delete(id) {
        const order = await this.ordersRepository.findOne({
            where: { id },
            relations: ['address'],
        });
        await this.ordersRepository.delete(id).catch((error) => {
            throw `Не удалось удалить заказ, ${error.message}`;
        });
        if (order?.address?.id) {
            await this.addressRepository.remove(order.address.id);
        }
        return null;
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __metadata("design:paramtypes", [Function, address_service_1.AddressService,
        order_product_service_1.OrderProductService,
        product_service_1.ProductService,
        cart_discounts_service_1.CartDiscountsService,
        promotions_service_1.PromotionsService,
        product_stock_service_1.ProductStockService,
        warehouse_service_1.WarehouseService,
        transfers_service_1.TransfersService,
        payments_service_1.PaymentsService,
        sector_service_1.SectorService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map