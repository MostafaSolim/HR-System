import { Body, Controller, HttpStatus, Post, HttpException, Res, Req } from '@nestjs/common';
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

      // Cookie settings for cross-origin requests
      // For localhost development: try sameSite: 'none' with secure: false (some browsers allow this for localhost)
      // For production with HTTPS: use sameSite: 'none' and secure: true
      const isProduction = process.env.NODE_ENV === 'production';
      
      // For localhost, try 'none' to allow cross-origin POST requests
      // Note: Some browsers may reject sameSite: 'none' without secure: true
      // If this doesn't work, use the token from the response in Authorization header
      res.cookie('token', result.access_token, {
          httpOnly: true,
          maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
          sameSite: 'none', // 'none' allows cross-origin requests (required for POST from different port)
          secure: false, // false for localhost HTTP, true for HTTPS in production
          path: '/',
      });
      
      console.log('Cookie set successfully');
      return {
        statusCode: HttpStatus.OK,
        message: 'Login successful',
        user: result.payload,
        access_token: result.access_token, // Also return token so frontend can use it in Authorization header if cookies don't work
      };
    } catch (error) {
        console.log(error)
      if (error instanceof HttpException) {
        throw error; // Pass through known exceptions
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

  


}
