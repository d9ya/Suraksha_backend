import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/greet')
  geHello(): string {
    return 'Welcome to Suraksha!';
  }

  @Get('/greet/:name')
  geGreetWithName(@Param('name') name: string) {
    return 'Hello ' + name + ', welcome to Suraksha!';
  }

  @Post('/create/new/:uuid')
  createSomething(
    @Param('uuid') anyId: string,
    @Body() body: { name: string; phoneNumber: string },
  ) {
    return {
      id: anyId,
      name: body.name,
      phoneNumber: body.phoneNumber,
      message: 'Suraksha user details received successfully',
    };
  }
}