# 📋 BÁO CÁO REVIEW PULL REQUEST: PR #315 — Feat/warehouse dispatch clean

- **Repository:** `SEP490-Team3-FA26/SEP490-SE06`
- **Pull Request:** [#315](https://github.com/SEP490-Team3-FA26/SEP490-SE06/pull/315)
- **Người tạo (Author):** `@NguyenDat1110`
- **Nhánh:** `feat/warehouse-dispatch-clean` ➔ `demo`
- **Phạm vi (sau commit `c3527eb`):** `+3,178` / `-587` dòng trong `31` files (`5,242` dòng diff)
- **Phương pháp:** Harness Two-Axis Parallel Agent Review (`Standards & Playbook Re-Reviewer` + `Spec & Pharma Domain Re-Reviewer`)
- **Lưu ý kiểm chứng local:** Bước chạy build/test local được bỏ qua để tránh checkout đè lên các thay đổi uncommitted hiện có trong working tree.

---

## 🔄 TỔNG HỢP KHẮC PHỤC SAU COMMIT `c3527eb`

Commit `c3527eb` (`fix(warehouse): address pr-315 review blockers and quarantined status`) đã xử lý **toàn bộ 2 BLOCKERs** và **4 lỗi nghiệp vụ/cross-layer** từ vòng review trước:

| Hạng mục vòng 1 | Trạng thái | Chi tiết khắc phục trong `c3527eb` |
| :--- | :--- | :--- |
| 🔴 **Thiếu unit test `warehouse-map-cache.helper.ts`** | ✅ **RESOLVED** | Đã thêm `backend/apps/api-gateway/src/common/warehouse-map-cache.helper.spec.ts` (101 dòng, comment Tiếng Việt, đủ 3 nhóm `[Normal Values]`, `[Boundary Values]`, `[Abnormal Values]`). |
| 🔴 **Query `targetBatches` thiếu `.limit()`/`.lean()`** | ✅ **RESOLVED** | Đã thêm `.select('medicineId').limit(100).lean().exec()` cho `targetBatches`, `.limit(500).lean().exec()` cho `sourceBatches`, và giới hạn `.limit()` cho các query ở `getShelfLayout`, `getReserveBatches`, `getBinDetail`, `purchase.service.ts`. |
| 🟠 **`relocateBin` ghi đè `MedicineLocation` `MAIN` từ `RESERVE`** | ✅ **RESOLVED** | Kiểm tra `plannedSourceOwner` và `activeAtCurrentMain` (`stock > 0`, `slotType !== 'RESERVE'`, loại trừ `REMOVED/DELETED/DISPOSED`); ném `RpcException({ statusCode: 409 })` nếu thuốc đang còn hàng tại một ô `MAIN` khác. |
| 🟡 **`getShelfLayout` thiếu trạng thái `QUARANTINED`** | ✅ **RESOLVED** | Trả về `status: 'QUARANTINED'` khi `hasQuarantined && activeNonQuarantinedStock === 0`, loại trừ `QUARANTINED` khỏi `nearestExpDate`, khớp với `WarehouseMap2D.tsx` & `inventoryMap.service.ts`. |
| 🟡 **Frontend 3D thiếu `QUARANTINED`** | ✅ **RESOLVED** | Đã bổ sung `QUARANTINED` đồng bộ vào `constants.ts`, `materials.ts`, `Hud.tsx`, và `RackModel.tsx` (màu `#a855f7`, tooltip `'Đang cách ly'` / `'Có lô cách ly'`). |
| 🔵 **`getWarehouseMap` cộng `QUARANTINED` vào `nearExpiryStock`** | ✅ **RESOLVED** | Cả `nearExpiryBatchCount` và `nearExpiryStock` đã lọc `{ $ne: ['$status', 'QUARANTINED'] }`. |
| 🔵 **Magic number `< 50` & dead export `DEFAULT_GSP_ZONES`** | ✅ **RESOLVED** | Thay `< 50` bằng `Math.round(DEFAULT_BIN_CAPACITY * LOW_STOCK_RATIO)` và xóa `DEFAULT_GSP_ZONES` khỏi `mobile/src/services/api.service.ts`. |

---

## 🏛️ TRỤC 1: TIÊU CHUẨN KỸ THUẬT (STANDARDS REVIEW)

### ✅ Điểm Tốt & Tuân Thủ (Pass)
- **Zero Mock Data Policy:** Sạch 100% ở production code (mock chỉ nằm trong `*.spec.ts`).
- **Ngôn ngữ chú thích mã nguồn (100% Tiếng Việt):** Toàn bộ comment mới/sửa đổi trên cả 31 files đều viết bằng Tiếng Việt.
- **Fullstack Playbook v2.0:** Cache versioning + delayed re-bump `1000ms` cho Kafka async events; mọi `RpcException` đều kèm `statusCode` (`400`, `404`, `409`); toàn bộ query mới trong diff đều có `.limit()` và `.lean()`; `sync-locations` có `JwtAuthGuard`, `RolesGuard`, `@Roles(...)`.
- **Test-Coupled Mandate:** Đầy đủ `*.spec.ts` cho `warehouse-map-cache.helper.ts`, `warehouse-map.spec.ts` (bổ sung test 409 reserve-to-main và `QUARANTINED` shelf layout), và `reconcile-warehouse-locations.spec.ts`.

### 🔴 Vi Phạm Cứng (BLOCKERs)
- **Không còn BLOCKER nào.**

### 🟡 Cảnh Báo & Code Smells (Non-Blocking)
- **Duplicated Code / Long Method (Minor):** `resolveCategoryZone` và `pickLeastLoadedReserveSlot` vẫn lặp giữa `warehouse-location.helper.ts` và `backend/scripts/reconcile-warehouse-locations.js`; `MedicineService.relocateBin` / `getShelfLayout` và vòng lặp putaway ở `purchase.service.ts` còn khá dài.

---

## 🎯 TRỤC 2: ĐÁP ỨNG NGHIỆP VỤ & YÊU CẦU (SPEC & DOMAIN REVIEW)

### ✅ Tính Năng & Nghiệp Vụ Đã Đáp Ứng (Implemented)
- **Phân lập Kho Tổng (`CENTRAL_WH`):** Lọc `branchId: 'CENTRAL_WH'` xuyên suốt `medicine.service.ts`, `sales.service.ts` và cache invalidation ở API Gateway.
- **Single-SKU Bin Integrity & 960 ô `MAIN` ➔ `RESERVE`:** Ngăn gán trùng ô/chuyển đè ô khác SKU (409), ngăn `relocateBin` từ `RESERVE` tạo thêm ô `MAIN` thứ 2 khi ô `MAIN` cũ còn hàng (409), và đồng bộ trạng thái `QUARANTINED` trên cả Backend, Web 2D, Web 3D, và Mobile.

### 🔵 Lưu Ý Nhỏ (Minor / Non-Blocking)
- **Chuyển lẻ theo `batchId` từ `MAIN` ➔ `MAIN`:** Kiểm tra `activeAtCurrentMain > 0` chỉ chạy khi `isSourceReserve = true`. Nếu caller truyền `batchId` để chuyển 1 lô từ ô `MAIN` này sang ô `MAIN` khác khi ô nguồn vẫn còn lô (`remainingAtSource > 0`), 1 SKU có thể tạm thời nằm ở 2 ô `MAIN` (rủi ro thấp vì `ShelfDetailModal.tsx` luôn đặt `batchId: undefined` với ô không phải `RESERVE`).
- **Thứ tự ưu tiên hiển thị 2D vs 3D:** `WarehouseMap2D.tsx` (`getRackWorstStatus`) xếp `NEAR_EXPIRY` cao hơn `QUARANTINED`, trong khi 3D (`Hud.tsx`, `RackModel.tsx`) xếp `QUARANTINED` cao hơn `NEAR_EXPIRY`. Có thể chuẩn hóa thống nhất ở PR sau nếu cần.
- **PR Description:** PR body trên GitHub vẫn đang trống; nên bổ sung tóm tắt ngắn trước khi bấm merge.

---

## 🏁 PHÁN QUYẾT CUỐI CÙNG (FINAL VERDICT)

- **Standards Axis:** `0` BLOCKERs, `1` Minor Smell (duplicated helper / long method).
- **Spec Axis:** `0` High/Medium bugs, `2` Minor/Non-blocking notes.

👉 **APPROVE ✅**

Toàn bộ 2 BLOCKERs và 4 lỗi nghiệp vụ từ vòng review trước đã được khắc phục đầy đủ trong commit `c3527eb`. PR #315 đạt chuẩn Fullstack Playbook v2.0, Zero Mock Data, Test-Coupled Mandate và nghiệp vụ kho GSP/FEFO, sẵn sàng để merge vào `demo` (khuyến nghị bổ sung mô tả ngắn cho PR trên GitHub khi merge).
