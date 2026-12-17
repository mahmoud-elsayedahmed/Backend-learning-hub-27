import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Lesson } from './interfaces/lesson.interface.js';
import { CreateLessonDto } from './dto/create-lesson.dto.js';
import { CoursesService } from '../courses/courses.service.js';

@Injectable()
export class LessonsService {
  private lessons: Lesson[] = [];
  private nextId = 1;

  constructor(private readonly coursesService: CoursesService) {}

  createLesson(courseId: number, createLessonDto: CreateLessonDto): Lesson {
    this.coursesService.getCourseById(courseId);

    const lesson: Lesson = {
      id: this.nextId++,
      courseId,
      ...createLessonDto,
    };

    this.lessons.push(lesson);
    return lesson;
  }

  getLessonsByCourse(courseId: number): Lesson[] {
    this.coursesService.getCourseById(courseId);

    return this.lessons.filter(lesson => lesson.courseId === courseId);
  }

  deleteLesson(id: number): { message: string } {
    const index = this.lessons.findIndex(lesson => lesson.id === id);

    if (index === -1) {
      throw new NotFoundException(`Lesson ${id} not found`);
    }

    this.lessons.splice(index, 1);
    return { message: `Lesson ${id} deleted successfully` };
  }

  reorderLessons(courseId: number, lessonIds: number[]): Lesson[] {
    const courseLessons = this.getLessonsByCourse(courseId);

    if (!Array.isArray(lessonIds)) {
      throw new BadRequestException('lessonIds must be an array of lesson IDs');
    }

    if (
      lessonIds.length !== courseLessons.length ||
      new Set(lessonIds).size !== lessonIds.length ||
      !lessonIds.every(id => courseLessons.some(lesson => lesson.id === id))
    ) {
      throw new BadRequestException('Invalid lesson IDs for this course');
    }

    lessonIds.forEach((id, index) => {
      const lesson = courseLessons.find(item => item.id === id);
      if (lesson) lesson.order = index + 1;
    });

    return this.getLessonsByCourse(courseId);
  }
}
