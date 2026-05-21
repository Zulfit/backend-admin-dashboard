import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { StudentsModule } from './students/students.module';
import { LecturersModule } from './lecturers/lecturers.module';

@Module({
  imports: [StudentsModule, LecturersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
