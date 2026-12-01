/// <reference types="jest" />
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import mongoose from 'mongoose';
import { LoginDto } from '../../apps/api-gateway/src/dto/login.dto';
import { RegisterDto } from '../../apps/api-gateway/src/dto/register.dto';
import { User, UserSchema } from '../../apps/auth-service/src/auth/user.schema';
import {
  validateEmail,
  validatePhoneVN,
  validateLoginIdentifier,
  normalizePhoneVN,
} from '../../../frontend/src/utils/validation';

/**
 * =========================================================================
 * BỘ KIỂM THỬ VALIDATION EMAIL, SỐ ĐIỆN THOẠI & ĐĂNG NHẬP / ĐĂNG KÝ
 * Đầy đủ 3 nhóm giá trị chuẩn: [Normal Values], [Boundary Values], [Abnormal Values]
 * =========================================================================
 */
describe('Kiểm thử Validation Email, Số điện thoại & Auth DTO', () => {
  describe('1. [Normal Values] Dữ liệu hợp lệ chuẩn', () => {
    it('[Normal Values] TC-N01: validateEmail chấp nhận các định dạng email hợp lệ', () => {
      expect(validateEmail('user@gmail.com').valid).toBe(true);
      expect(validateEmail('nguyen.van-a+test@abcpharmacy.store').valid).toBe(true);
    });

    it('[Normal Values] TC-N02: validatePhoneVN chấp nhận đủ 5 đầu mạng di động VN (03, 05, 07, 08, 09)', () => {
      for (const phone of ['0381234567', '0561234567', '0701234567', '0881234567', '0901234567']) {
        const res = validatePhoneVN(phone);
        expect(res.valid).toBe(true);
        expect(res.normalized).toBe(phone);
      }
    });

    it('[Normal Values] TC-N03: normalizePhoneVN & validatePhoneVN chuẩn hóa +84901234567 -> 0901234567', () => {
      expect(normalizePhoneVN('+84901234567')).toBe('0901234567');
      const res = validatePhoneVN('+84901234567');
      expect(res.valid).toBe(true);
      expect(res.normalized).toBe('0901234567');
    });

    it('[Normal Values] TC-N04: validateLoginIdentifier nhận diện đúng cả Email lẫn SĐT và LoginDto pass với abccamon', async () => {
      expect(validateLoginIdentifier('admin@vinapharmacy.com').valid).toBe(true);
      expect(validateLoginIdentifier('0901111222').valid).toBe(true);

      const dto = plainToInstance(LoginDto, {
        email: 'admin@vinapharmacy.com',
        password: 'abccamon',
      });
      const errors = await validate(dto);
      expect(errors).toHaveLength(0);
    });
  });

  describe('2. [Boundary Values] Giá trị biên', () => {
    it('[Boundary Values] TC-B01: Email có khoảng trắng & chữ hoa tự động trim + lowercase', () => {
      const res = validateEmail('  USER@GMAIL.COM  ');
      expect(res.valid).toBe(true);
      expect(res.normalized).toBe('user@gmail.com');
    });

    it('[Boundary Values] TC-B02: Email dài 254 ký tự hợp lệ và 255 ký tự bị chặn', () => {
      const domain = '@gmail.com';
      const local254 = 'a'.repeat(254 - domain.length);
      const local255 = 'a'.repeat(255 - domain.length);
      expect(validateEmail(`${local254}${domain}`).valid).toBe(true);
      expect(validateEmail(`${local255}${domain}`).valid).toBe(false);
    });

    it('[Boundary Values] TC-B03: SĐT thiếu 1 số (9 số) hoặc dư 1 số (11 số) bị chặn', () => {
      expect(validatePhoneVN('090123456').valid).toBe(false);
      expect(validatePhoneVN('09012345678').valid).toBe(false);
    });

    it('[Boundary Values] TC-B04: SĐT có khoảng trắng/gạch ngang (0901 234 567) tự chuẩn hóa về 10 số hợp lệ', () => {
      const res = validatePhoneVN('0901 234 567');
      expect(res.valid).toBe(true);
      expect(res.normalized).toBe('0901234567');
    });

    it('[Boundary Values] TC-B05: Login identifier rỗng hoặc chỉ chứa khoảng trắng bị chặn', () => {
      expect(validateLoginIdentifier('').valid).toBe(false);
      expect(validateLoginIdentifier('   ').valid).toBe(false);
    });
  });

  describe('3. [Abnormal Values] Dữ liệu sai định dạng & tấn công', () => {
    it('[Abnormal Values] TC-A01: Email sai định dạng (thiếu @, thiếu TLD, 2 dấu chấm liên tiếp) bị chặn', () => {
      expect(validateEmail('abcgmail.com').valid).toBe(false);
      expect(validateEmail('user@').valid).toBe(false);
      expect(validateEmail('@gmail.com').valid).toBe(false);
      expect(validateEmail('user@domain').valid).toBe(false);
      expect(validateEmail('user..name@gmail.com').valid).toBe(false);
      expect(validateEmail('user name@gmail.com').valid).toBe(false);
    });

    it('[Abnormal Values] TC-A02: SĐT sai đầu số (01, 02, 12) hoặc chứa chữ cái/ký tự đặc biệt bị chặn', () => {
      expect(validatePhoneVN('0123456789').valid).toBe(false);
      expect(validatePhoneVN('0281234567').valid).toBe(false);
      expect(validatePhoneVN('09012345ab').valid).toBe(false);
      expect(validatePhoneVN('09012345@#').valid).toBe(false);
    });

    it('[Abnormal Values] TC-A03: Payload XSS / SQLi bị chặn ở cả client helper và Backend DTO', async () => {
      expect(validateLoginIdentifier('<script>alert(1)</script>').valid).toBe(false);
      expect(validateLoginIdentifier("' OR 1=1 --").valid).toBe(false);

      const badRegister = plainToInstance(RegisterDto, {
        fullName: 'Test User',
        email: 'bad-email',
        phone: '0123456789',
        password: '123',
      });
      const errors = await validate(badRegister);
      expect(errors.length).toBeGreaterThanOrEqual(3);
    });
  });

  describe('4. Kiểm thử Validation Tầng DB (Mongoose UserSchema)', () => {
    const UserModel =
      mongoose.models.UserValidationTest ||
      mongoose.model(User.name, UserSchema, 'users_validation_test');

    it('[Normal Values] TC-DB01: UserSchema chấp nhận email, phone chuẩn VN và tự chuẩn hóa +84 -> 0', () => {
      const doc = new UserModel({
        email: '  Nguyen.Van.A@Gmail.com ',
        passwordHash: 'hashed_pw',
        fullName: '  Nguyễn Văn A  ',
        phone: '+84 901-234-567',
      });

      const err = doc.validateSync();
      expect(err).toBeUndefined();
      expect(doc.email).toBe('nguyen.van.a@gmail.com');
      expect(doc.fullName).toBe('Nguyễn Văn A');
      expect(doc.phone).toBe('0901234567');
    });

    it('[Boundary Values] TC-DB02: UserSchema cho phép bỏ trống phone (null/empty) và chặn email vượt quá 254 ký tự', () => {
      const docNoPhone = new UserModel({
        email: 'customer@abcpharmacy.vn',
        passwordHash: 'hashed_pw',
        fullName: 'Khách hàng',
        phone: '   ',
      });
      expect(docNoPhone.validateSync()).toBeUndefined();
      expect(docNoPhone.phone).toBeUndefined();

      const domain = '@gmail.com';
      const tooLongEmail = `${'a'.repeat(255 - domain.length)}${domain}`;
      const docLongEmail = new UserModel({
        email: tooLongEmail,
        passwordHash: 'hashed_pw',
        fullName: 'Khách hàng',
      });
      const err = docLongEmail.validateSync();
      expect(err?.errors?.email).toBeDefined();
    });

    it('[Abnormal Values] TC-DB03: UserSchema chặn email sai định dạng (2 dấu chấm, thiếu TLD) và SĐT sai đầu số VN', () => {
      const badEmailDoc = new UserModel({
        email: 'user..name@gmail.com',
        passwordHash: 'hashed_pw',
        fullName: 'Test',
      });
      expect(badEmailDoc.validateSync()?.errors?.email).toBeDefined();

      const badDomainDoc = new UserModel({
        email: 'user@domain',
        passwordHash: 'hashed_pw',
        fullName: 'Test',
      });
      expect(badDomainDoc.validateSync()?.errors?.email).toBeDefined();

      const badPhoneDoc = new UserModel({
        email: 'valid@gmail.com',
        passwordHash: 'hashed_pw',
        fullName: 'Test',
        phone: '0123456789',
      });
      expect(badPhoneDoc.validateSync()?.errors?.phone).toBeDefined();
    });
  });
});
