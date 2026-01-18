import { Controller, Post, Body } from '@nestjs/common';
import { VehiculeService } from './vehicule.service';
import { Vehicule } from './vehicule.model';

@Controller('vehicules')
export class VehiculeController {
  constructor(private readonly vehiculeService: VehiculeService) {}

  @Post('create')
  async createVehicule(@Body() vehiculeData: Partial<Vehicule>): Promise<Vehicule> {
    return this.vehiculeService.createVehicule(vehiculeData);
  }
}
