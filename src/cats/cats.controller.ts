import { Body, Controller, HttpCode, Post } from '@nestjs/common';

export class CreateCatDto {
  name: string;
  age: number;
  breed: string;
}


@Controller('cats')
export class CatsController {
    @Post()
    @HttpCode(204)
    create(@Body() createCatDto: CreateCatDto): string {
        console.log(createCatDto);
        return 'This action adds a new cat';
    }
}
