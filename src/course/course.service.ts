import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class CoursesService {
    constructor(private prisma: PrismaService) { }

    getCourses() {
        return this.prisma.courses.findMany({
            include: {
                students: true,
            },
        });
    }

    createCourse(body: any) {
        return this.prisma.courses.create({
            data: body,
        });
    }
}
