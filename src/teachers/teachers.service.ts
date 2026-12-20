import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

@Injectable()
export class TeacherService {
  private teachers = [
    { id: 1, name: "Atham", age: 34 },
    { id: 2, name: "Akbar", age: 54 },
    { id: 3, name: "Anvar", age: 76 },
    { id: 4, name: "Abror", age: 43 },
    { id: 5, name: "Azim", age: 22 },
  ];

  getTeacherById(teacherId: number) {
    let teacher = this.teachers.find((teacher) => teacher.id == teacherId);

    console.log(teacher);

    if (!teacher) {
      throw new NotFoundException("Ushbu IDga ega bo'lgan teacher topilmadi");
    }

    return {
      success: true,
      data: teacher,
    };
  }

  getTeachers(search: { name: string; age: number }) {
    let teacher = this.teachers;

    if (search.name) {
      teacher = this.teachers.filter((teacher) => teacher.name == search.name);
    }

    if (search.age) {
      teacher = this.teachers.filter((teacher) => teacher.age == search.age);
    }

    return {
      success: true,
      data: teacher,
    };
  }

  addTeacher(data: { name: string; age: number }) {
    let newTeacher = {
      id: this.teachers.length
        ? this.teachers[this.teachers.length - 1].id + 1
        : 1,
      ...data,
    };

    if (!data.name) {
      throw new BadRequestException(
        "Siz ISM va YOSH kiritishingiz talab qilanadi.",
      );
    }

    if (+data.name) {
      throw new BadRequestException("Iltimos ISM'ni yozuv formatida kiriting");
    }

    if (typeof data.age != "number") {
      throw new BadRequestException("Iltimos YOSH'ni raqam formatida kiriting");
    }

    if (!+data.age) {
      throw new BadRequestException("Iltimos YOSH'ni raqam formatida kiriting");
    }

    if (!data.age) {
      throw new BadRequestException(
        "Siz ISM va YOSH kiritishingiz talab qilanadi.",
      );
    }

    this.teachers.push(newTeacher);

    return {
      success: true,
      message: "Teacher Added",
    };
  }

  updateTeacher(teacherId: number, data: { name: string; age: number }) {
    let teacher = this.teachers.find((teacher) => teacher.id == teacherId);

    if (!teacher) {
      throw new NotFoundException("Ushbu IDga ega bo'lgan teacher topilmadi.");
    }

    if (!data.name) {
      throw new BadRequestException(
        "Siz ISM va YOSH kiritishingiz talab qilanadi.",
      );
    }

    if (+data.name) {
      throw new BadRequestException("Iltimos ISM'ni yozuv formatida kiriting");
    }

    if (typeof data.age != "number") {
      throw new BadRequestException("Iltimos YOSH'ni raqam formatida kiriting");
    }

    if (!+data.age) {
      throw new BadRequestException("Iltimos YOSH'ni raqam formatida kiriting");
    }

    if (!data.age) {
      throw new BadRequestException(
        "Siz ISM va YOSH kiritishingiz talab qilanadi.",
      );
    }

    teacher.name = data.name;
    teacher.age = data.age;

    return {
      success: true,
      message: "teacher updated",
    };
  }

  deleteTeacher(teacherId: number) {
    let teacher = this.teachers.find((teacher) => teacher.id == teacherId);

    if (!teacher) {
      throw new NotFoundException("Ushbu IDga ega bo'lgan teacher topilmadi");
    }

    this.teachers = this.teachers.filter((teacher) => teacher.id != teacherId);

    return {
      success: true,
      message: "Teacher deleted !!!",
    };
  }
}
