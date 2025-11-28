import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { Course } from './schemas/course.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class CourseService {
  constructor(@InjectModel(Course.name) private courseModel: Model<Course>) {}
  async create(createCourseDto: CreateCourseDto) {
    return await this.courseModel.create({
      name: createCourseDto.name,
      description: createCourseDto.description,
      level: createCourseDto.level,
      price: createCourseDto.price,
    });
    return 'This action adds a new course';
  }

  async findAll() {
    return await this.courseModel.find();
  }

  async findOne(id: string) {
    try {
      return await this.courseModel.findOne({ _id: id });
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async update(id: string, updateCourseDto: UpdateCourseDto) {
    try {
      return await this.courseModel.findByIdAndUpdate(id, updateCourseDto, {
        new: true,
      });
    } catch (error) {
      throw new BadRequestException('Something bad happened', {
        cause: new Error(),
        description: 'Some error description',
      });
    }

    return `This action updates a #${id} course`;
  }

  async remove(id: string) {
    try {
      return await this.courseModel.deleteOne({ _id: id });
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
}
