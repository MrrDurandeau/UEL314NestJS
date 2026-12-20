import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateBilletDto } from './dto/create-billet.dto';
import { UpdateBilletDto } from './dto/update-billet.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Billet } from './entities/billet.entity';
import { Evenement } from '../evenements/entities/evenement.entity';

@Injectable()
export class BilletsService {
  constructor(
    @InjectModel(Billet) private billetModel: typeof Billet,
    @InjectModel(Evenement) private evenementModel: typeof Evenement,
  ) {}

  async create(createBilletDto: CreateBilletDto): Promise<Billet> {
    await this.checkEvenementExists(createBilletDto.eventId);
    const billet = await this.billetModel.create({...createBilletDto});
	return billet;
  }

  findAll(): Promise<Billet[]> {
	return this.billetModel.findAll();
  }

  async findOne(id: number): Promise<Billet> {
    const billet = await this.billetModel.findByPk(id);
	if (billet === null) {
		throw new NotFoundException('billet not found');
	}
	return billet;
  }

  async update(id: number, updateBilletDto: UpdateBilletDto): Promise<Billet> {
    const billet = await this.findOne(id);
	if (updateBilletDto.eventId !== undefined) {
		await this.checkEvenementExists(updateBilletDto.eventId);
	}
	return billet.update(updateBilletDto);
  }

  async remove(id: number): Promise<void> {
    const billet = await this.findOne(id);
	await billet.destroy();
  }

  private async checkEvenementExists(eventId: number): Promise<void> {
    const evenement = await this.evenementModel.findByPk(eventId);
    if (evenement === null) {
		throw new BadRequestException(`eventId does not exist`);
	}
  }
}