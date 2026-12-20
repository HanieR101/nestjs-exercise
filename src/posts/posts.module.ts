import { Module } from '@nestjs/common';
import { PostController } from './posts.controller.js';
import { PostService } from './posts.service.js';

@Module({
  imports: [],
  controllers: [PostController],
  providers: [PostService],
})
export class PostModule {}