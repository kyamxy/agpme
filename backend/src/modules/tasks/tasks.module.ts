import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { CommentsService } from './comments.service';
import { CommentsController } from './comments.controller';

@Module({
  providers: [TasksService, CommentsService],
  controllers: [TasksController, CommentsController],
  exports: [TasksService, CommentsService],
})
export class TasksModule {}
