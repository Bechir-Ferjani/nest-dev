import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VehiculeService } from './vehicule.service';
import { VehiculeController } from './vehicule.controller';
import { VehiculeValidationMiddleware } from './vehicule.validation.middleware';
import { Vehicule } from './vehicule.model';

@Module({
  imports: [TypeOrmModule.forFeature([Vehicule])],
  providers: [VehiculeService],
  controllers: [VehiculeController],
})
export class VehiculeModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(VehiculeValidationMiddleware)
      .forRoutes('vehicules');
  }
}
