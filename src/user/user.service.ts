import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { RegisterDto } from 'src/auth/dto/registerUser.dto';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import { LoginDto } from 'src/auth/dto/loginUser.dto';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}
  async createUser(registeruserDto: RegisterDto) {
    try {
      return await this.userModel.create({
        fname: registeruserDto.fname,
        lname: registeruserDto.lname,
        email: registeruserDto.email,
        password: registeruserDto.password,
      });
    } catch (error) {
      // console.log('The Error message is  ', error.keyPattern.email);

      const e = error as { code?: number };

      const DUPLICATE_KEY_ERROR_CODE = 11000;
      if (e.code === DUPLICATE_KEY_ERROR_CODE && error.keyPattern.email) {
        throw new ConflictException('Email is already taken');
      }
      throw error;
    }
  }

  async getUser(loginuserDto: LoginDto) {
    try {
      return await this.userModel.findOne({ email: loginuserDto.email });
    } catch (error) {
      throw new NotFoundException('User not foundddddd');
      throw error;
    }
  }
  async getUserById(userId: string) {
    try {
      return await this.userModel.findOne({ _id: userId });
    } catch (error) {
      throw new NotFoundException('User not found');
    }
  }
}
