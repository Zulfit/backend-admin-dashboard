import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LecturersService } from './lecturers.service';
import { CreateLecturerDto } from './dto/create-lecturer.dto';
import { UpdateLecturerDto } from './dto/update-lecturer.dto';

@Controller('lecturers')
export class LecturersController {
  constructor(private readonly lecturersService: LecturersService) {}

  @Post()
  async create(@Body() createLecturerDto: CreateLecturerDto) {
    console.log('Received data from frontend: ', createLecturerDto);
    return this.lecturersService.create(createLecturerDto);
  }

  @Get()
  findAll() {
    console.log('Fetching all lecturers: ', this.lecturersService.findAll());
    return this.lecturersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.lecturersService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateLecturerDto: UpdateLecturerDto) {
    return this.lecturersService.update(+id, updateLecturerDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.lecturersService.remove(+id);
  }
}
