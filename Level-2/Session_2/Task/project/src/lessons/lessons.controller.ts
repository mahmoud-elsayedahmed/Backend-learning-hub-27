
import {
  Controller,
  Get,
  Post,
  Delete,
  Patch,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';

import { LessonsService } from './lessons.service';
import { CreateLessonDto } from './dto/create-lesson.dto';

@Controller()
export class LessonsController {
  constructor(private readonly lessonsService: LessonsService) {}

  // Create Lesson
  @Post('courses/:courseId/lessons')
  createLesson(
    @Param('courseId', ParseIntPipe) courseId: number,
    @Body() createLessonDto: CreateLessonDto,
  ) {
    return this.lessonsService.createLesson(courseId, createLessonDto);
  }

  // Get all lessons of a course
  @Get('courses/:courseId/lessons')
  getLessonsByCourse(
    @Param('courseId', ParseIntPipe) courseId: number,
  ) {
    return this.lessonsService.getLessonsByCourse(courseId);
  }

  // Delete Lesson
  @Delete('lessons/:id')
  deleteLesson(@Param('id', ParseIntPipe) id: number) {
    return this.lessonsService.deleteLesson(id);
  }

  // Reorder Lessons
  @Patch('courses/:courseId/lessons/reorder')
  reorderLessons(
    @Param('courseId', ParseIntPipe) courseId: number,
    @Body('lessonIds') lessonIds: number[],
  ) {
    return this.lessonsService.reorderLessons(courseId, lessonIds);
  }
}
