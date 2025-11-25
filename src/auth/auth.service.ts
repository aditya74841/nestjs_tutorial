import { Injectable, NotFoundException } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/registerUser.dto';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/loginUser.dto';
@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}
  async registerUser(registeruserDto: RegisterDto) {
    // console.log('The Register Dto', registeruserDto);

    const hash = await bcrypt.hash(registeruserDto.password, 10);

    // Logic for user register
    /**
     * 1.Check if email  exists
     * 2. hash the password
     * 3. store the user into db
     * 4. generate jwt token
     * 5. send token in response
     
     */
    const user = await this.userService.createUser({
      ...registeruserDto,
      password: hash,
    });

    const payload = { sub: user._id, username: user.fname, role: user.role };

    const token = await this.jwtService.signAsync(payload);

    return { accessToken: token, message: 'User Register successfullyyyy' };
  }

  async loginUser(loginuserDto: LoginDto) {
    const user: any = await this.userService.getUser({ ...loginuserDto });

    if (!user) {
      throw new NotFoundException('User not found');
    }
    // console.log('The user of login is ', user.password);
    // console.log('The user of password is ', loginuserDto.password);

    const isCorrectPassword = await bcrypt.compare(
      loginuserDto.password,
      user?.password,
    );

    if (!isCorrectPassword) {
      // return { statuscode: 404, message: 'Email and password not valid' };
      throw new NotFoundException('Email and password not valid');
    }

    const payload = { sub: user._id, username: user.fname, role: user.role };

    const token = await this.jwtService.signAsync(payload);

    return { accessToken: token, message: 'User Login successfullyyyy' };

    // console.log('The is correct password', isCorrectPassword);
    // return user;
    // const isCorrectPassword=await bcrypt
    /**
     * if User is not present throw error user not present find first how to throw error using documentation
     * 1.Receive email and password
     * 2.Match the email and password
     * 3.Generate the JWT token
     * 4.Set the cokiee
     */
  }
}
