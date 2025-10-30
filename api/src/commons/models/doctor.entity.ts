import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { Specialty } from './specialty.entity';
import { Schedule } from './schedule.entity';
import { Appointment } from './appointment.entity';

@Entity('doctors')
export class Doctor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  // Relación con especialidad
  @ManyToOne(() => Specialty, (specialty) => specialty.doctors, { nullable: true })
  @JoinColumn({ name: 'especialidad_id' })
  specialty: Specialty;

  // Relación con citas
  @OneToMany(() => Appointment, (appointment) => appointment.doctor)
  appointments: Appointment[];

  // Relación con horarios
  @OneToMany(() => Schedule, (schedule) => schedule.doctor)
  schedules: Schedule[];
}
