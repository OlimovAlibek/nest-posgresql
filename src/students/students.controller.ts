import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { StudentsService } from './students.service';

@Controller('students')
export class StudentsController {
    constructor(private studentsService: StudentsService) { }

    @Get()
    getStudents() {
        return this.studentsService.getStudents();
    }

    @Post()
    createStudent(@Body() body: any) {
        return this.studentsService.createStudent(body);
    }

    @Patch(':studentId/courses/:courseId')
    addCourse(
        @Param('studentId') studentId: string,
        @Param('courseId') courseId: string,
    ) {
        return this.studentsService.addCourse(Number(studentId), Number(courseId));
    }

    @Patch(':studentId/remove-courses/:courseId')
    removeCourse(
        @Param('studentId') studentId: string,
        @Param('courseId') courseId: string,
    ) {
        return this.studentsService.removeCourse(Number(studentId), Number(courseId));
    }
}
