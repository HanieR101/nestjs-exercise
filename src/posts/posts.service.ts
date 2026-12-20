import { Injectable } from '@nestjs/common';
import { POST_DATA } from './data.js';
import { CreatePostDto, UpdatePostDto } from './dto/create-post.dto.js';

@Injectable()
export class PostService {
  private data: Array<any> = [];

  constructor() {
    this.data = POST_DATA as Array<any>;
  }

  get(): object {
    return this.data;
  }

  getById(id: number): object {
    const foundItem = this.data.find(item => {
      if (item.id == id) {
        return item;
      }
    });
    if (!foundItem) {
      throw new Error(`No item found for id: ${id}`);
    }
    return foundItem
  }

  deleteById(id: number): boolean {
    const prevLength = this.data.length;
    this.data = this.data.filter(item => item.id != id);
    return (prevLength !== this.data.length);
  }

  createPost(post: CreatePostDto) {
    this.data.push(post);
  }

  findPostByUserId(userId: number): Object {

    const foundItem = this.data.find(item => {
      if (item.userId == userId) {
        return item;
      }
    });

    if (!foundItem) {
      throw new Error(`No item found for userId: ${userId}`);
    }

    return foundItem

  }

  updatePost(id : number, post: UpdatePostDto) {

    const foundItem = this.data.find(item => {
      if (item.id == id) {
        return item;
      }
    });

    if (!foundItem) {
      throw new Error(`No item found for userId: ${id}`);
    }
    
    this.data[this.data.indexOf(foundItem)] = post;
  }

}
