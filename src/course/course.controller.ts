import { Body, Controller, Get, Post } from '@nestjs/common';
import { CoursesService } from './course.service';

@Controller('courses')
export class CoursesController {
    constructor(private coursesService: CoursesService) { }

    @Get()
    getCourses() {
        return this.coursesService.getCourses();
    }

    @Post()
    createCourse(@Body() body: any) {
        return this.coursesService.createCourse(body);
    }
}