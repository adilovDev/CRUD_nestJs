import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
} from "@nestjs/common";
import { UserService } from "./users.service";

@Controller("users")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get(":userId")
  getOneUser(@Param("userId", ParseIntPipe) userId: number) {
    return this.userService.getOneUser(userId);
  }

  @Get()
  getAllUsers(@Query() search: { name: string; age: number }) {
    return this.userService.getAllUsers(search);
  }

  @Put(":userId")
  updateUser(
    @Param("userId", ParseIntPipe) userId: number,
    @Body() payload: { name: string; age: number },
  ) {
    return this.userService.updateUser(userId, payload);
  }

  @Post()
  createUser(@Body() payload: { name: string; age: number }) {
    return this.userService.createUser(payload);
  }

  @Delete(":userId")
  deleteUser(@Param("userId", ParseIntPipe) userId: number) {
    return this.userService.deleteUser(userId);
  }
}
