/// <reference types="jest" />
import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { RpcException } from '@nestjs/microservices';
import { MedicineService } from '../../../apps/inventory-service/src/medicine/medicine.service';
import { Medicine } from '../../../apps/inventory-service/src/medicine/schemas/medicine.schema';
import { MedicineBatch } from '../../../apps/inventory-service/src/medicine/schemas/medicine-batch.schema';
import { MedicineLocation } from '../../../apps/inventory-service/src/medicine/schemas/medicine-location.schema';
import { BranchInventory } from '../../../apps/inventory-service/src/medicine/schemas/branch-inventory.schema';
import { BranchStockBalance } from '../../../apps/inventory-service/src/medicine/schemas/branch-stock-balance.schema';
import { InventoryCheck } from '../../../apps/inventory-service/src/medicine/schemas/inventory-check.schema';
import { InventoryTransaction } from '../../../apps/inventory-service/src/purchase/schemas/inventory-transaction.schema';
import { NationalPharmaService } from '../../../apps/inventory-service/src/national-pharma/national-pharma.service';

/**
 * =========================================================================
 * BỘ KIỂM THỬ TỐI ƯU HÓA THỐNG KÊ TỒN KHO & BÁO CÁO (CHỐNG OOM / 504)
 * Đầy đủ 3 nhóm giá trị chuẩn: [Normal Values], [Boundary Values], [Abnormal Values]
 * =========================================================================
 */
describe('Kiểm thử Tối ưu Thống kê & Báo cáo Tồn kho (MedicineService)', () => {
  let service: MedicineService;

  const mockMedicineModel = {
    find: jest.fn(),
  };

  const mockBatchModel = {
    aggregate: jest.fn(),
    find: jest.fn(),
  };

  const mockBranchInvModel = {
    find: jest.fn(),
  };

  const createQueryChain = (resolvedValue: any) => ({
    select: jest.fn().mockReturnThis(),
    sort: jest.fn().mockReturnThis(),
    limit: jest.fn().mockReturnThis(),
    lean: jest.fn().mockReturnThis(),
    exec: jest.fn().mockResolvedValue(resolvedValue),
  });

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MedicineService,
        { provide: getModelToken(Medicine.name), useValue: mockMedicineModel },
        { provide: getModelToken(MedicineBatch.name), useValue: mockBatchModel },
        { provide: getModelToken(MedicineLocation.name), useValue: {} },
        { provide: getModelToken(BranchInventory.name), useValue: mockBranchInvModel },
        { provide: getModelToken(BranchStockBalance.name), useValue: {} },
        { provide: getModelToken(InventoryCheck.name), useValue: {} },
        { provide: getModelToken(InventoryTransaction.name), useValue: {} },
        { provide: NationalPharmaService, useValue: { syncTransaction: jest.fn() } },
        { provide: 'KAFKA_SERVICE', useValue: { emit: jest.fn() } },
      ],
    }).compile();

    service = module.get<MedicineService>(MedicineService);
    jest.clearAllMocks();
  });

  describe('1. [Normal Values] Tính toán thống kê & báo cáo chuẩn xác bằng Aggregation', () => {
    it('[Normal Values] TC-01: getInventoryStats tính đúng tổng tồn kho, giá trị, sắp hết hàng và hết hàng qua $facet', async () => {
      mockMedicineModel.find.mockReturnValueOnce(
        createQueryChain([
          { _id: 'med-1', price: 10000 },
          { _id: 'med-2', price: 20000 },
          { _id: 'med-3', price: 50000 },
        ]),
      );

      mockBatchModel.aggregate.mockReturnValueOnce({
        exec: jest.fn().mockResolvedValue([
          {
            activeByMed: [
              { _id: 'med-1', stock: 30 },  // lowStock (<= 50)
              { _id: 'med-2', stock: 100 }, // bình thường
            ],
            expiryStats: [{ expiredCount: 2, soonToExpireCount: 5 }],
          },
        ]),
      });

      const stats = await service.getInventoryStats('CENTRAL_WH');

      expect(stats.totalMedicines).toBe(3);
      expect(stats.totalStock).toBe(130);
      expect(stats.totalValue).toBe(30 * 10000 + 100 * 20000);
      expect(stats.lowStockCount).toBe(1);
      expect(stats.outOfStockCount).toBe(1); // med-3 không có tồn
      expect(stats.expiredCount).toBe(2);
      expect(stats.soonToExpireCount).toBe(5);
      expect(mockBatchModel.aggregate).toHaveBeenCalledTimes(1);
    });

    it('[Normal Values] TC-02: getLowStockReport dùng aggregate gom tổng tồn và trả danh sách thuốc sắp hết hàng', async () => {
      mockBatchModel.aggregate.mockReturnValueOnce({
        exec: jest.fn().mockResolvedValue([
          { _id: 'med-1', totalStock: 5 },
          { _id: 'med-2', totalStock: 200 },
        ]),
      });

      mockMedicineModel.find.mockReturnValueOnce(
        createQueryChain([
          { _id: 'med-1', name: 'Paracetamol', safetyStock: 20, price: 15000, unit: 'Hộp' },
          { _id: 'med-2', name: 'Vitamin C', safetyStock: 50, price: 30000, unit: 'Lọ' },
        ]),
      );

      mockBatchModel.find.mockReturnValueOnce(
        createQueryChain([
          { medicineId: 'med-1', batchNo: 'B01', expDate: new Date('2027-01-01'), stock: 5, status: 'ACTIVE' },
        ]),
      );

      const report = await service.getLowStockReport('all');

      expect(report).toHaveLength(1);
      expect(report[0].id).toBe('med-1');
      expect(report[0].stock).toBe(5);
      expect(report[0].batches).toHaveLength(1);
    });
  });

  describe('2. [Boundary Values] Giá trị biên: Kho rỗng hoặc vượt trần giới hạn bản ghi', () => {
    it('[Boundary Values] TC-03: getInventoryStats khi kho hoàn toàn rỗng (0 thuốc, 0 lô)', async () => {
      mockMedicineModel.find.mockReturnValueOnce(createQueryChain([]));
      mockBatchModel.aggregate.mockReturnValueOnce({
        exec: jest.fn().mockResolvedValue([]),
      });

      const stats = await service.getInventoryStats();

      expect(stats).toEqual({
        totalMedicines: 0,
        totalStock: 0,
        totalValue: 0,
        lowStockCount: 0,
        outOfStockCount: 0,
        expiredCount: 0,
        soonToExpireCount: 0,
      });
    });

    it('[Boundary Values] TC-04: getLowStockReport giới hạn tối đa 200 thuốc sắp hết hàng để tránh tràn gói tin Kafka 1MB', async () => {
      const manyMeds = Array.from({ length: 250 }, (_, i) => ({
        _id: `med-${i}`,
        name: `Thuốc ${i}`,
        safetyStock: 10,
      }));

      mockBatchModel.aggregate.mockReturnValueOnce({
        exec: jest.fn().mockResolvedValue([]),
      });
      mockMedicineModel.find.mockReturnValueOnce(createQueryChain(manyMeds));
      mockBatchModel.find.mockReturnValueOnce(createQueryChain([]));

      const report = await service.getLowStockReport();

      expect(report).toHaveLength(200);
    });

    it('[Boundary Values] TC-05: getExpirationReport áp dụng sort theo hạn dùng và limit(500) chống tràn RAM', async () => {
      const chain = createQueryChain([]);
      mockBatchModel.find.mockReturnValueOnce(chain);
      mockMedicineModel.find.mockReturnValueOnce(createQueryChain([]));

      const report = await service.getExpirationReport('all');

      expect(report).toEqual([]);
      expect(chain.sort).toHaveBeenCalledWith({ expDate: 1 });
      expect(chain.limit).toHaveBeenCalledWith(500);
    });
  });

  describe('3. [Abnormal Values] Lỗi truy vấn CSDL ném RpcException chuẩn hóa', () => {
    it('[Abnormal Values] TC-06: getInventoryStats ném RpcException kèm statusCode 500 khi MongoDB gặp sự cố', async () => {
      mockMedicineModel.find.mockReturnValueOnce({
        select: jest.fn().mockReturnThis(),
        lean: jest.fn().mockReturnThis(),
        exec: jest.fn().mockRejectedValue(new Error('Mongo connection timeout')),
      });
      mockBatchModel.aggregate.mockReturnValueOnce({
        exec: jest.fn().mockResolvedValue([]),
      });

      await expect(service.getInventoryStats()).rejects.toThrow(RpcException);
    });

    it('[Abnormal Values] TC-07: getLowStockReport ném RpcException khi aggregation lỗi', async () => {
      mockBatchModel.aggregate.mockReturnValueOnce({
        exec: jest.fn().mockRejectedValue(new Error('Aggregation memory limit exceeded')),
      });
      mockMedicineModel.find.mockReturnValueOnce(createQueryChain([]));

      await expect(service.getLowStockReport('BR-001')).rejects.toThrow(RpcException);
    });
  });
});
