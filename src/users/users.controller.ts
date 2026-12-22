import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
} from '@nestjs/common';

import { UsersService } from './users.service.js';
import { CreateUserDTO } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('/show')
  getSomething() {
    return 'Welcome to Suraksha users module';
  }

  @Get('/')
  getAllUsers() {
    return this.usersService.getUser();
  }

  @Post('/')
  createUser(@Body() userData: CreateUserDTO) {
    return this.usersService.createUser(userData);
  }

  @Get('/:id')
  getUserById(@Param('id') id: string) {
    return this.usersService.getUserById(id);
  }

  @Patch('/:id')
  updateUser(
    @Param('id') id: string,
    @Body() userData: UpdateUserDto,
  ) {
    return this.usersService.updateUser(id, userData);
  }

  @Delete('/:id')
  deleteUser(@Param('id') id: string) {
    return this.usersService.deleteUser(id);
  }
}