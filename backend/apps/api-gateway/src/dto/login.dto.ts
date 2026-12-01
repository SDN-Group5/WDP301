import { IsOptional, IsString, MinLength, MaxLength, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'admin@vinapharmacy.com', description: 'Email hoặc số điện thoại đăng nhập', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(254, { message: 'Email hoặc định danh không được vượt quá 254 ký tự' })
  email?: string;

  @ApiProperty({ example: '0988123456', description: 'Số điện thoại Việt Nam (10 số)', required: false })
  @IsOptional()
  @IsString()
  @Matches(/^(0|\+84|84)(3|5|7|8|9)\d{8}$/, {
    message: 'Số điện thoại Việt Nam không hợp lệ (phải gồm 10 chữ số, đầu 03, 05, 07, 08 hoặc 09)',
  })
  phone?: string;

  @ApiProperty({ example: 'abccamon', description: 'Mật khẩu người dùng (tối thiểu 6 ký tự)' })
  @IsString()
  @MinLength(6, { message: 'Mật khẩu phải có ít nhất 6 ký tự' })
  @MaxLength(100)
  password: string;
}

