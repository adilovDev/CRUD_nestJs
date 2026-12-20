import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

@Injectable()
export class StudentService {
  private students = [
    { id: 1, name: "Shaxriyor", age: 43 },
    { id: 2, name: "Shoxazin", age: 32 },
    { id: 3, name: "Shaxboz", age: 22 },
    { id: 4, name: "Shoxrux", age: 16 },
    { id: 5, name: "Shaxzod", age: 27 },
  ];

  getOneStudent(studentId: number) {
    let student = this.students.find((student) => student.id == studentId);

    if (!student) {
      throw new NotFoundException("Bu IDga ega bo'lgan student topilmadi.");
    }

    return {
      success: true,
      data: student,
    };
  }

  getStudents(search: { name: string; age: number }) {
    let student = this.students;

    if (search.name) {
      student = this.students.filter((student) => student.name == search.name);
    }
    if (search.age) {
      student = this.students.filter((student) => student.age == search.age);
    }

    return { success: true, data: student };
  }

  addNewStudent(data: { name: string; age: number }) {
    let newStudent = {
      id: this.students.length
        ? this.students[this.students.length - 1].id + 1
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

    this.students.push(newStudent);

    return {
      success: true,
      message: "Student Added !!!",
    };
  }

  updateStudent(studentId: number, data: { name: string; age: number }) {
    let student = this.students.find((student) => student.id == studentId);

    if (!student) {
      throw new NotFoundException("Ushbu IDga ega bo'lgan student topilmadi.");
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

    student.name = data.name;
    student.age = data.age;

    return {
      success: true,
      message: "student updated",
    };
  }

  deleteStudent(studentId: number) {
    let student = this.students.find((student) => student.id == studentId);

    if (!student) {
      throw new NotFoundException("Ushbu IDga ega bo'lgan student topilmadi.");
    }

    this.students = this.students.filter((student) => student.id != studentId);

    return {
      success: true,
      message: "Student deleted !!!",
    };
  }
}
