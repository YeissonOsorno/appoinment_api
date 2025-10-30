
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Patient } from './patient.entity';
import { Schedule } from './schedule.entity';
import { Doctor } from './doctor.entity';

@Entity('appointments')
export class Appointment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  lugar: string;

  @ManyToOne(() => Patient, (paciente) => paciente.appointments)
  @JoinColumn({ name: 'paciente_id' })
  patient: Patient;

  @ManyToOne(() => Schedule, { eager: true })
  @JoinColumn({ name: 'horario_id' })
  schedule: Schedule;

  @ManyToOne(() => Doctor, (doctor) => doctor.appointments)
  @JoinColumn({ name: 'doctor_id' })
  doctor: Doctor;
}
