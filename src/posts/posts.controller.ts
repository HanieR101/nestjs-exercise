import { Body, Controller, Delete, Get, Logger, Param, Put, Post, Query } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto.js';
import { PostService } from './posts.service.js';

@Controller("/posts")
export class PostController {
  constructor(private readonly appService: PostService) { }

  @Get()
  get(): Object {
    return this.appService.get();
  }

  @Get(':id')
  getBtId(@Param('id') id: number): Object {
    Logger.log(`GET /posts/${id}`);
    return this.appService.getById(id);
  }

  @Get()
  getUserByUserId(@Query('userId') userId: number): Object {
    Logger.log(`GET /posts?userId=${userId}`);
    return this.appService.findPostByUserId(userId);
  }

  @Delete(':id')
  deleteById(@Param('id') id: number): boolean {
    Logger.log(`DELETE /posts/${id}`);
    return this.appService.deleteById(id);

  }

  @Post()
  createPost(@Body() post: CreatePostDto) {
    Logger.log(`POST /posts`, post);
    this.appService.createPost(post);
  }

  @Put(':id')
  updatePost(@Param('id') id: number, @Body() post: CreatePostDto){
    Logger.log(`PUT /posts`, post);
    this.appService.updatePost(id,post);
  }
}

