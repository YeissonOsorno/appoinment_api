import { Module } from '@nestjs/common';
import { DoctorsModule } from './modules/doctors/doctors.module';
import { AppointmentsModule } from './modules/appointments/appointments.module';
import { SpecialtiesModule } from './modules/specialties/specialties.module';
import { PatientsModule } from './modules/patients/patients.module';
import { SchedulesModule } from './modules/schedules/schedules.module';
import { DatabaseModule } from './commons/db/database.module';

@Module({
  imports: [DatabaseModule,DoctorsModule, AppointmentsModule, SpecialtiesModule, PatientsModule, SchedulesModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
