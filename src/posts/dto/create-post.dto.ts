import { IsNumber, IsString, IsNotEmpty} from 'class-validator';
import { Transform } from 'class-transformer';


export class CreatePostDto {

    @IsNotEmpty()
    @IsNumber()
    readonly userId: number;

    @IsNotEmpty()
    @IsNumber()
    readonly id: number;

    @IsNotEmpty()
    @IsString()
    readonly title: string;

    @IsNotEmpty()
    @IsString()
    readonly body: string;
}

export class UpdatePostDto {

    @IsNumber()
    readonly userId: number;

    @IsNumber()
    readonly id: number;

    @IsString()
    readonly title: string;

    @IsString()
    readonly body: string;
}