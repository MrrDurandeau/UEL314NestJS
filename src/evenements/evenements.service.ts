import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEvenementDto } from './dto/create-evenement.dto';
import { UpdateEvenementDto } from './dto/update-evenement.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Evenement } from './entities/evenement.entity';
import { Billet } from '../billets/entities/billet.entity';

@Injectable()
export class EvenementsService {
  constructor(@InjectModel(Evenement) private evenementModel: typeof Evenement) {}
  
  async create(createEvenementDto: CreateEvenementDto): Promise<Evenement> {
    const evenement = await this.evenementModel.create({...createEvenementDto});
	return evenement;
  }

  findAll(): Promise<Evenement[]> {
	return this.evenementModel.findAll();
  }

  async findOne(id: number): Promise<Evenement> {
    const evenement = await this.evenementModel.findByPk(id);
	if (evenement === null) {
		throw new NotFoundException('evenement not found');
	}
	return evenement;
  }

  async update(id: number, updateEvenementDto: UpdateEvenementDto): Promise<Evenement> {
    const evenement = await this.findOne(id);
	return evenement.update(updateEvenementDto);
  }

  async remove(id: number): Promise<void> {
    const evenement = await this.findOne(id);
	await evenement.destroy();
  }
  
  async findBillets(id: number): Promise<Billet[]> {
    const evenement = await this.evenementModel.findByPk(id, { include: Billet });
    if (!evenement) throw new NotFoundException('evenement not found');
    return evenement.billets;
  }
}
