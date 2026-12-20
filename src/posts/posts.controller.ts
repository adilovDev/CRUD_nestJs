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
import { PostService } from "./posts.service";

@Controller("posts")
export class PostController {
  constructor(private postService: PostService) {}

  @Get(":postId")
  getPostById(@Param("postId", ParseIntPipe) postId: number) {
    return this.postService.getPostById(postId);
  }

  @Get()
  getPosts(@Query() search: { teacherId: number }) {
    return this.postService.getPosts(search);
  }

  @Post()
  addNewPost(
    @Body() data: { title: string; description: string; teacherId: number },
  ) {
    return this.postService.addNewPost(data);
  }

  @Put(":postId")
  updatePost(
    @Param("postId", ParseIntPipe) postId: number,
    @Body() data: { title: string; description: string; teacherId: number },
  ) {
    return this.postService.updatePost(postId, data);
  }

  @Delete(":postId")
  deletePost(@Param("postId", ParseIntPipe) postId: number) {
    return this.postService.deletePost(postId);
  }
}
