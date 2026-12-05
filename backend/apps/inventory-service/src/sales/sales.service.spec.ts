import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { RpcException } from '@nestjs/microservices';
import { SalesService } from './sales.service';
import { SalesOrder } from './schemas/sales-order.schema';
import { Prescription } from './schemas/prescription.schema';
import { Medicine } from '../medicine/schemas/medicine.schema';
import { MedicineBatch } from '../medicine/schemas/medicine-batch.schema';
import { BranchInventory } from '../medicine/schemas/branch-inventory.schema';
import { BranchStockBalance } from '../medicine/schemas/branch-stock-balance.schema';
import { InventoryTransaction } from '../purchase/schemas/inventory-transaction.schema';
import { PricingService } from '../pricing/pricing.service';
import { NationalPharmaService } from './national-pharma.service';

// Bộ kiểm thử đơn vị cho SalesService.getRevenueReportData
describe('SalesService - getRevenueReportData', () => {
  let service: SalesService;
  let mockSaleModel: any;

  const createQueryChain = (result: any[]) => ({
    select: jest.fn().mockReturnThis(),
    sort: jest.fn().mockReturnThis(),
    lean: jest.fn().mockReturnThis(),
    exec: jest.fn().mockResolvedValue(result),
  });

  beforeEach(async () => {
    mockSaleModel = {
      find: jest.fn().mockReturnValue(createQueryChain([])),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SalesService,
        { provide: getModelToken(SalesOrder.name), useValue: mockSaleModel },
        { provide: getModelToken(Prescription.name), useValue: {} },
        { provide: getModelToken(Medicine.name), useValue: {} },
        { provide: getModelToken(MedicineBatch.name), useValue: {} },
        { provide: getModelToken(BranchInventory.name), useValue: {} },
        { provide: getModelToken(BranchStockBalance.name), useValue: {} },
        { provide: getModelToken(InventoryTransaction.name), useValue: {} },
        { provide: PricingService, useValue: {} },
        { provide: NationalPharmaService, useValue: {} },
        { provide: 'KAFKA_CLIENT', useValue: { connect: jest.fn() } },
      ],
    }).compile();

    service = module.get<SalesService>(SalesService);
  });

  // 1. Nhóm giá trị chuẩn (Normal Values)
  describe('[Normal Values]', () => {
    it('Tính tổng doanh thu và trả về danh sách đơn hàng khi summaryOnly = false', async () => {
      const sampleOrders = [
        {
          _id: '65f000000000000000000001',
          orderCode: 1001,
          patientName: 'Nguyen Van A',
          patientPhone: '0901234567',
          type: 'RETAIL',
          paymentMethod: 'CASH',
          soldBy: 'NV01',
          createdAt: new Date('2026-05-10T08:00:00Z'),
          branchId: 'BR01',
          totalAmount: 200000,
          returns: [{ items: [{ quantity: 1, price: 50000 }] }],
          exchanges: [],
        },
        {
          _id: '65f000000000000000000002',
          orderCode: 1002,
          patientName: 'Tran Thi B',
          patientPhone: '0909876543',
          type: 'RETAIL',
          paymentMethod: 'QR_PAY',
          soldBy: 'NV02',
          createdAt: new Date('2026-05-11T09:00:00Z'),
          branchId: 'BR02',
          totalAmount: 300000,
          returns: [],
          exchanges: [],
        },
      ];

      mockSaleModel.find.mockReturnValue(createQueryChain(sampleOrders));

      const result = await service.getRevenueReportData('all', 'month', '2026-05-15', false);

      expect(result.summary.totalOrders).toBe(2);
      expect(result.summary.totalGrossRevenue).toBe(500000);
      expect(result.summary.totalReturnedAmount).toBe(50000);
      expect(result.summary.netRevenue).toBe(450000);
      expect(result.orders).toHaveLength(2);
      expect(result.orders[0].net).toBe(150000);
    });

    it('Trả về orders rỗng nhưng giữ nguyên summary chính xác khi summaryOnly = true', async () => {
      const sampleOrders = [
        {
          _id: '65f000000000000000000003',
          totalAmount: 120000,
          paymentMethod: 'CARD',
          returns: [],
          exchanges: [],
        },
      ];

      mockSaleModel.find.mockReturnValue(createQueryChain(sampleOrders));

      const result = await service.getRevenueReportData('all', 'month', '2026-05-15', true);

      expect(result.summary.totalOrders).toBe(1);
      expect(result.summary.netRevenue).toBe(120000);
      expect(result.orders).toEqual([]);
    });
  });

  // 2. Nhóm giá trị biên (Boundary Values)
  describe('[Boundary Values]', () => {
    it('Trả về 0 đơn hàng và doanh thu 0 khi không có giao dịch trong kỳ', async () => {
      mockSaleModel.find.mockReturnValue(createQueryChain([]));

      const result = await service.getRevenueReportData('BR01', 'day', '2026-05-15', true);

      expect(result.summary.totalOrders).toBe(0);
      expect(result.summary.netRevenue).toBe(0);
      expect(result.orders).toEqual([]);
    });

    it('Giới hạn tối đa 500 đơn hàng chi tiết qua Kafka để tránh tràn tải 1MB', async () => {
      const manyOrders = Array.from({ length: 650 }, (_, idx) => ({
        _id: `65f00000000000000000${String(idx).padStart(4, '0')}`,
        orderCode: 2000 + idx,
        totalAmount: 10000,
        paymentMethod: 'CASH',
        returns: [],
        exchanges: [],
      }));

      mockSaleModel.find.mockReturnValue(createQueryChain(manyOrders));

      const result = await service.getRevenueReportData('all', 'month', '2026-05-15', false);

      expect(result.summary.totalOrders).toBe(650);
      expect(result.summary.netRevenue).toBe(6500000);
      expect(result.orders).toHaveLength(500);
    });
  });

  // 3. Nhóm giá trị dị thường / lỗi (Abnormal Values)
  describe('[Abnormal Values]', () => {
    it('Ném RpcException kèm statusCode 400 khi period không hợp lệ', async () => {
      await expect(
        service.getRevenueReportData('all', 'invalid_period', '2026-05-15'),
      ).rejects.toThrow(RpcException);

      try {
        await service.getRevenueReportData('all', 'invalid_period', '2026-05-15');
      } catch (err: any) {
        expect(err.getError()).toEqual(
          expect.objectContaining({ statusCode: 400 }),
        );
      }
    });
  });
});
