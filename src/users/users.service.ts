import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

@Injectable()
export class UserService {
  private users = [
    { id: 1, name: "Ali", age: 12 },
    { id: 2, name: "Vali", age: 22 },
    { id: 3, name: "Alisher", age: 24 },
  ];

  getOneUser(userId: number) {
    let user = this.users.find((user) => user.id == userId);

    if (!user) {
      throw new NotFoundException(
        "Bu IDga ega bo'lgan foydalanuvchi topilmadi",
      );
    }

    return {
      success: true,
      data: user,
    };
  }

  getAllUsers(search: { name: string; age: number }) {
    let user = this.users;
    if (search.name) {
      user = this.users.filter((user) => user.name == search.name);
    }

    if (search.age) {
      user = this.users.filter((user) => user.age == search.age);
    }

    return { success: true, data: user };
  }

  updateUser(userId: number, payload: { name: string; age: number }) {
    let user = this.users.find((user) => user.id == userId);

    if (!user) {
      throw new NotFoundException(
        "Ushbu IDga ega bo'lgan foydalanuvchi topilmadi.",
      );
    }

    if (!payload.name) {
      throw new BadRequestException(
        "Siz ISM va YOSH kiritishingiz talab qilanadi.",
      );
    }

    if (+payload.name) {
      throw new BadRequestException("Iltimos ISM'ni yozuv formatida kiriting");
    }

    if (typeof payload.age != "number") {
      throw new BadRequestException("Iltimos YOSH'ni raqam formatida kiriting");
    }

    if (!+payload.age) {
      throw new BadRequestException("Iltimos YOSH'ni raqam formatida kiriting");
    }

    if (!payload.age) {
      throw new BadRequestException(
        "Siz ISM va YOSH kiritishingiz talab qilanadi.",
      );
    }

    user.name = payload.name;
    user.age = payload.age;

    return {
      success: true,
      message: "user updated",
    };
  }

  createUser(payload: { name: string; age: number }) {
    let newUser = {
      id: this.users.length ? this.users[this.users.length - 1].id + 1 : 1,
      ...payload,
    };

    if (!payload.name) {
      throw new BadRequestException(
        "Siz ISM va YOSH kiritishingiz talab qilanadi.",
      );
    }

    if (+payload.name) {
      throw new BadRequestException("Iltimos ISM'ni yozuv formatida kiriting");
    }

    if (typeof payload.age != "number") {
      throw new BadRequestException("Iltimos YOSH'ni raqam formatida kiriting");
    }

    if (!+payload.age) {
      throw new BadRequestException("Iltimos YOSH'ni raqam formatida kiriting");
    }

    if (!payload.age) {
      throw new BadRequestException(
        "Siz ISM va YOSH kiritishingiz talab qilanadi.",
      );
    }

    this.users.push(newUser);

    return {
      succes: true,
      message: " User created ! ",
    };
  }

  deleteUser(userId: number) {
    let user = this.users.find((user) => user.id == userId);

    if (!user) {
      throw new NotFoundException("Ushbu IDga ega foydalanuvchi topilmadi.");
    }

    this.users = this.users.filter((user) => user.id != userId);

    return {
      success: true,
      message: " User deleted! ",
    };
  }
}
