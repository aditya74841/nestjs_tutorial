import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/registerUser.dto';
import { LoginDto } from './dto/loginUser.dto';
import { AuthGuard } from './auth.guard';
import { UserService } from 'src/user/user.service';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
  ) {}
  @Post('register')
  async register(@Body() registeruserDto: RegisterDto) {
    const token = await this.authService.registerUser(registeruserDto);
    return token;
  }

  @Post('login')
  async login(@Body() loginuserDto: LoginDto) {
    const user = await this.authService.loginUser(loginuserDto);
    return user;
  }
  @UseGuards(AuthGuard)
  @Get('profile')
  async getProfile(@Request() req) {
    const userId = req.user.sub;
    const user = await this.userService.getUserById(userId);
    console.log(user);
    return { id: user?._id, name: user?.fname, email: user?.email };
  }
}
