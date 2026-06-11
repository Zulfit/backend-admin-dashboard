import { Injectable } from '@nestjs/common';
import { CreateLecturerDto } from './dto/create-lecturer.dto';
import { UpdateLecturerDto } from './dto/update-lecturer.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LecturersService {
  constructor(private readonly prisma: PrismaService) {}

  create(createLecturerDto: CreateLecturerDto) {
    return this.prisma.lecturer.create({
      data: createLecturerDto,
    });
  }

  findAll() {
    return this.prisma.lecturer.findMany({
      orderBy: { idNumber: 'asc' },
    });
  }

  findOne(id: number) {
    return `This action returns a #${id} lecturer`;
  }

  update(id: number, updateLecturerDto: UpdateLecturerDto) {
    return `This action updates a #${id} lecturer`;
  }

  remove(id: number) {
    return `This action removes a #${id} lecturer`;
  }
}
