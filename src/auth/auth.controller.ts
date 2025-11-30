import {Body, Controller, HttpStatus, Post, HttpException, Res, Req, Get, Param} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterRequestDto } from './dto/RegisterRequestDto';
import { SignInDto } from './dto/SignInDto';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {}
  @Post('login')
  async signIn(@Body() signInDto: SignInDto, @Res({ passthrough: true }) res) {
      try {
          const result = await this.authService.signIn(signInDto.email, signInDto.password);

          res.cookie('jwt', result.access_token, {
              httpOnly: true,
              maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
              sameSite: 'none',
              secure: false,
              path: '/',
          });

          console.log('Cookie set successfully');
          console.log(res.cookie)
          return {
              statusCode: HttpStatus.OK,
              message: 'Login successful',
              user: result.payload,
              access_token: result.access_token,
          };
      } catch (error) {
          console.log(error)
          if (error instanceof HttpException) {
              throw error;
          }

          throw new HttpException(
              {
                  statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
                  message: 'An error occurred during login',
              },
              HttpStatus.INTERNAL_SERVER_ERROR,
          );
      }
  }


    @Post('register')
  async signup(@Body() registerRequestDto: RegisterRequestDto) {
    try {
      const result = await this.authService.register(registerRequestDto);

      return {
        statusCode: HttpStatus.CREATED,
        message: 'User registered successfully',
        data: result,
      };
    } catch (error) {
      if (error.status === 409) {
        throw new HttpException(
          {
            statusCode: HttpStatus.CONFLICT,
            message: 'User already exists',
          },
          HttpStatus.CONFLICT,
        );
      }

      throw new HttpException(
        {
          statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
          message: 'An error occurred during registration',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

    @Get('user')
    async getAllUsers() {
        return this.authService.getAllUsers();
    }

    @Get('user/:type')
    async getUserType(@Param('type') id:string) {
        return this.authService.getUserType(id);
    }
}
