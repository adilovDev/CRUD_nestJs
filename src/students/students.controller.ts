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
import { StudentService } from "./students.service";

@Controller("students")
export class StudentController {
  constructor(private studentService: StudentService) {}

  @Get(":studentId")
  getOneStudent(@Param("studentId", ParseIntPipe) studentId: number) {
    return this.studentService.getOneStudent(studentId);
  }

  @Get()
  getStudents(@Query() search: { name: string; age: number }) {
    return this.studentService.getStudents(search);
  }

  @Post()
  addNewStudent(@Body() data: { name: string; age: number }) {
    return this.studentService.addNewStudent(data);
  }

  @Put(":studentId")
  updateStudent(
    @Param("studentId", ParseIntPipe) studentId: number,
    @Body() data: { name: string; age: number },
  ) {
    return this.studentService.updateStudent(studentId, data);
  }

  @Delete(":studentId")
  deleteStudent(@Param("studentId", ParseIntPipe) studentId: number) {
    return this.studentService.deleteStudent(studentId);
  }
}
