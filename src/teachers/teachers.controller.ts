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
import { TeacherService } from "./teachers.service";

@Controller("teachers")
export class TeacherController {
  constructor(private teacherService: TeacherService) {}

  @Get(":teacherId")
  getTeacherById(@Param("teacherId", ParseIntPipe) teacherId: number) {
    return this.teacherService.getTeacherById(teacherId);
  }

  @Get()
  getTeachers(@Query() search: { name: string; age: number }) {
    return this.teacherService.getTeachers(search);
  }

  @Post()
  addTeacher(@Body() data: { name: string; age: number }) {
    this.teacherService.addTeacher(data);
  }

  @Put(":teacherId")
  updateTeacher(
    @Param("teacherId", ParseIntPipe) teacherId: number,
    @Body() data: { name: string; age: number },
  ) {
    return this.teacherService.updateTeacher(teacherId, data);
  }

  @Delete(":teacherId")
  deleteTeacher(@Param("teacherId", ParseIntPipe) teacherId: number) {
    return this.teacherService.deleteTeacher(teacherId);
  }
}
