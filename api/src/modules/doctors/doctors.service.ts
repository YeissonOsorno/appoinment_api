import { Injectable ,Inject} from '@nestjs/common';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';
import { DataSource, Repository } from 'typeorm';
import { Doctor } from 'src/commons/models/doctor.entity';

@Injectable()
export class DoctorsService {
  private doctorRepo: Repository<Doctor>;

  constructor(@Inject('DATA_SOURCE') private dataSource: DataSource) {
    this.doctorRepo = this.dataSource.getRepository(Doctor);
  }

  async create(createDoctorDto: CreateDoctorDto) {
    const doctor = this.doctorRepo.create({
      nombre: createDoctorDto.name,
      specialty: createDoctorDto.specialtyId ? { id: createDoctorDto.specialtyId } : undefined,
    });
    return this.doctorRepo.save(doctor);
  }

  findAll() {
    return this.doctorRepo.find();
  }

  findOne(id: number) {
     return this.doctorRepo.findOneBy({ id });
  }

  async update(id: number, updateDoctorDto: UpdateDoctorDto) {
   const updateData: any = { ...updateDoctorDto };

    if (updateDoctorDto.specialtyId) {
      updateData.specialty = { id: updateDoctorDto.specialtyId };
      delete updateData.specialtyId;
    }

    await this.doctorRepo.update(id, updateData);
    return this.findOne(id);
  }

  remove(id: number) {
   return this.doctorRepo.delete(id);
  }
}
