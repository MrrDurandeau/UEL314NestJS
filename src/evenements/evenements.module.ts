import { Module } from '@nestjs/common';
import { EvenementsService } from './evenements.service';
import { EvenementsController } from './evenements.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Evenement } from './entities/evenement.entity';

@Module({
  imports: [SequelizeModule.forFeature([Evenement])],
  controllers: [EvenementsController],
  providers: [EvenementsService],
})
export class EvenementsModule {}
