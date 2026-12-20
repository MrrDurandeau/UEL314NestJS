import { Module } from '@nestjs/common';
import { BilletsService } from './billets.service';
import { BilletsController } from './billets.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Billet } from './entities/billet.entity';
import { Evenement } from '../evenements/entities/evenement.entity';

@Module({
  imports: [SequelizeModule.forFeature([Billet, Evenement])],
  controllers: [BilletsController],
  providers: [BilletsService],
})
export class BilletsModule {}
