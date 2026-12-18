import { Controller, Get } from '@nestjs/common';

@Controller()
export class UserController {
  @Get('users')
  getAllUsers() {
    return [{ id: 1, name: 'ali' }];
  }
}
