import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { Vehicule } from './vehicule.model';

@Injectable()
export class VehiculeService {
  constructor(
    @InjectRepository(Vehicule)
    private readonly vehiculeRepository: MongoRepository<Vehicule>,
  ) {}

  async createVehicule(vehiculeData: Partial<Vehicule>): Promise<Vehicule> {
    const newVehicule = this.vehiculeRepository.create(vehiculeData);
    return this.vehiculeRepository.save(newVehicule);
  }
}
