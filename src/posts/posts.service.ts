import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

@Injectable()
export class PostService {
  private posts = [
    {
      id: 1,
      title: "Massivlar",
      description: "Ro‘yxat bilan ishlash.",
      teacherId: 1,
    },
    {
      id: 2,
      title: "Obyektlar",
      description: "Nomlangan maydonlarni saqlash.",
      teacherId: 1,
    },
    {
      id: 3,
      title: "Funksiyalar",
      description: "Kodga qiymat berish va natija olish.",
      teacherId: 2,
    },
    {
      id: 4,
      title: "TypeScript",
      description: "O‘zgaruvchilarga tip berish.",
      teacherId: 2,
    },
    {
      id: 5,
      title: "NestJS",
      description: "Birinchi API’ni yaratish.",
      teacherId: 3,
    },
    {
      id: 6,
      title: "Postman",
      description: "API so‘rovlarini sinash.",
      teacherId: 3,
    },
    {
      id: 7,
      title: "PostgreSQL",
      description: "Jadval yaratish va ma’lumot qo‘shish.",
      teacherId: 4,
    },
  ];

  getPostById(postId: number) {
    let post = this.posts.find((post) => post.id == postId);

    if (!post) {
      throw new NotFoundException("Ushbu IDga ega bo'lgan post topilmadi.");
    }

    return {
      success: true,
      data: post,
    };
  }

  getPosts(search: { teacherId: number }) {
    let post = this.posts;

    if (search.teacherId) {
      let post = this.posts.find((post) => post.teacherId == search.teacherId);

      if (!post) {
        throw new NotFoundException("Bu teacherga tegishli postlar topilmadi.");
      }
    }

    return {
      success: true,
      data: post,
    };
  }

  addNewPost(data: { title: string; description: string; teacherId: number }) {
    let newPost = {
      id: this.posts.length ? this.posts[this.posts.length - 1].id + 1 : 1,
      ...data,
    };

    if (typeof data.title != "string") {
      throw new BadRequestException("title string tipida yozilishi shart");
    }

    if (typeof data.description != "string") {
      throw new BadRequestException(
        "description string tipida yozilishi shart",
      );
    }

    if (typeof data.teacherId != "number") {
      throw new BadRequestException("teacherId number tipida yozilishi shart");
    }

    if (!+data.teacherId) {
      throw new BadRequestException("teacherId number formatida kiriting");
    }

    this.posts.push(newPost);

    return {
      success: true,
      message: "Post added !!!",
    };
  }

  updatePost(
    postId: number,
    data: { title: string; description: string; teacherId: number },
  ) {
    let post = this.posts.find((post) => post.id == postId);

    if (!post) {
      throw new NotFoundException("Ushbu ID'ga ega bo'lgan post topilmadi.");
    }

    ((post.title = data.title),
      (post.description = data.description),
      (post.teacherId = data.teacherId));

    return {
      success: true,
      message: "Post Updated !!! ",
    };
  }

  deletePost(postId: number) {
    let post = this.posts.find((post) => post.id == postId);

    if (!post) {
      throw new NotFoundException("Post topilmadi.");
    }

    this.posts = this.posts.filter((post) => post.id != postId);

    return {
      success: true,
      message: "Post deleted",
    };
  }
}
