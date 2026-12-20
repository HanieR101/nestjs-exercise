import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PostModule } from './posts/posts.module.js'
import { CatsModule } from './cats/cats.module.js';

@Module({
  imports: [PostModule, CatsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
