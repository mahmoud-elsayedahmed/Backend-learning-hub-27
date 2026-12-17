
import { Injectable, NotFoundException } from '@nestjs/common';
import { Course } from './interfaces/course.interface.js';
import { CreateCourseDto } from './dto/create-course.dto.js';
import { UpdateCourseDto } from './dto/update-course.dto.js';

@Injectable()
export class CoursesService {
  private courses: Course[] = [];
  private nextId = 1;

  createCourse(createCourseDto: CreateCourseDto): Course {
    const course: Course = {
      id: this.nextId++,
      ...createCourseDto,
    };

    this.courses.push(course);

    return course;
  }
  getAllCourses(): Course[] {
    return this.courses;
  }

  getCourseById(id: number): Course {
    const course = this.courses.find((item) => item.id === id);
    if (!course) {
      throw new NotFoundException(`Course with ID ${id} not found`);
    }
    return course;
  }

  searchCourses(search: string): Course[] {
    const query = search.trim().toLowerCase();
    return this.courses.filter((course) =>
      course.title.toLowerCase().includes(query),
    );
  }

  updateCourse(id: number, updateCourseDto: UpdateCourseDto): Course {
    const course = this.getCourseById(id);
    Object.assign(course, updateCourseDto);
    return course;
  }
}
