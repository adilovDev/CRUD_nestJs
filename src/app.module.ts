import { Module } from "@nestjs/common";
import { UsersModule } from "./users/users.module";
import { StudentsModul } from "./students/students.module";
import { TeacherModule } from "./teachers/teachers.module";
import { PostModule } from "./posts/post.module";

@Module({
  imports: [UsersModule, StudentsModul, TeacherModule, PostModule],
})
export class AppModule {}
