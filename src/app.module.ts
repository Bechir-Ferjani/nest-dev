import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { VehiculeModule } from './vehicule/vehicule.module';
import { Vehicule } from './vehicule/vehicule.model';

@Module({
  imports: [
    VehiculeModule,
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
      serveRoot: '/chat',
    }),
    TypeOrmModule.forRoot({
    type: "mongodb",
    url:"mongodb://root:bechir@localhost:27017/locationA?authSource=admin",
    entities: [Vehicule],
    synchronize: true
  })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
