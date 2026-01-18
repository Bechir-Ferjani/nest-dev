import { Injectable, NestMiddleware, BadRequestException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';
import { Vehicule } from './vehicule.model';

@Injectable()
export class VehiculeValidationMiddleware implements NestMiddleware {
  async use(req: Request, res: Response, next: NextFunction) {
    if (req.method === 'POST' && req.body) {
      // Convertir le body en instance de Vehicule et valider
      const vehiculeInstance = plainToClass(Vehicule, req.body);
      const errors = await validate(vehiculeInstance);

      if (errors.length > 0) {
        const messages = errors.map(error => 
          Object.values(error.constraints || {}).join(', ')
        ).join('; ');
        
        throw new BadRequestException(`Validation failed: ${messages}`);
      }
    }
    next();
  }
}
