import { Test } from '@nestjs/testing';
import { getModelToken } from '@nestjs/sequelize';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { BilletsService } from './billets.service';
import { Billet } from './entities/billet.entity';
import { Evenement } from '../evenements/entities/evenement.entity';

describe('BilletsService', () => {
  let service: BilletsService;
  const billetModel = { findAll: jest.fn(), findByPk: jest.fn(), create: jest.fn() };
  const evenementModel = { findByPk: jest.fn() };

  const dto = {
    eventId: 1,
    client: 'Alice',
    prix: 45.5,
    dateAchat: '2026-12-12T14:30:00Z',
    classe: 'standard',
    type: 'plein tarif',
    numeroPlace: 42,
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        BilletsService,
        { provide: getModelToken(Billet), useValue: billetModel },
        { provide: getModelToken(Evenement), useValue: evenementModel },
      ],
    }).compile();

    service = module.get(BilletsService);
    jest.clearAllMocks();
  });

  describe('findAll', () => {
    it('should return an array with all billets', async () => {
      billetModel.findAll.mockResolvedValue([{ id: 1 }, { id: 2 }]);
      await expect(service.findAll()).resolves.toEqual([{ id: 1 }, { id: 2 }]);
    });

    it('should throw an error if the db is down', async () => {
      billetModel.findAll.mockRejectedValue(new Error('db down'));
      await expect(service.findAll()).rejects.toThrow('db down');
    });
  });

  describe('findOne', () => {
    it('should return a billet', async () => {
      billetModel.findByPk.mockResolvedValue({ id: 1, client: 'Alice' });
      await expect(service.findOne(1)).resolves.toEqual({ id: 1, client: 'Alice' });
    });

    it('should throw a not found exception if the id isn\'t found', async () => {
      billetModel.findByPk.mockResolvedValue(null);
      await expect(service.findOne(0)).rejects.toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    it('should return the created billet', async () => {
      evenementModel.findByPk.mockResolvedValue({ id: 1 });
      billetModel.create.mockResolvedValue({ id: 1, ...dto });
      await expect(service.create(dto)).resolves.toEqual({ id: 1, ...dto });
    });

    it('should throw a bad request exception if the evenement doesn\'t exist', async () => {
      evenementModel.findByPk.mockResolvedValue(null);
      await expect(service.create(dto)).rejects.toThrow(BadRequestException);
    });
  });

  describe('update', () => {
    it('should return the updated billet', async () => {
      const updated = { id: 1, ...dto, client: 'Bob' };
      const instance = { update: jest.fn().mockResolvedValue(updated) };
      billetModel.findByPk.mockResolvedValue(instance);

      await expect(service.update(1, { client: 'Bob' })).resolves.toEqual(updated);
    });

    it('should throw a not found exception if the billet doesn\'t exist', async () => {
      billetModel.findByPk.mockResolvedValue(null);
      await expect(service.update(0, { client: 'Bob' })).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('should delete the billet', async () => {
      const instance = { destroy: jest.fn().mockResolvedValue(undefined) };
      billetModel.findByPk.mockResolvedValue(instance);

      await expect(service.remove(1)).resolves.toBeUndefined();
    });

    it('should throw a not found exception if the id doesn\'t exist', async () => {
      billetModel.findByPk.mockResolvedValue(null);
      await expect(service.remove(0)).rejects.toThrow(NotFoundException);
    });
  });
});