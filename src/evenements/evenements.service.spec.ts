import { Test } from '@nestjs/testing';
import { getModelToken } from '@nestjs/sequelize';
import { NotFoundException } from '@nestjs/common';
import { EvenementsService } from './evenements.service';
import { Evenement } from './entities/evenement.entity';

describe('EvenementsService', () => {
  let service: EvenementsService;
  const evenementModel = { findAll: jest.fn(), findByPk: jest.fn(), create: jest.fn() };

  const dto = {
    nom: 'Concert',
    categorie: 'musique',
    date: '2026-12-20T20:00:00Z',
    lieu: 'Zénith',
    ville: 'Metz',
    description: 'Soirée de lancement',
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        EvenementsService,
        { provide: getModelToken(Evenement), useValue: evenementModel },
      ],
    }).compile();

    service = module.get(EvenementsService);
    jest.clearAllMocks();
  });

  describe('findAll', () => {
    it('should return an array with all evenements', async () => {
      evenementModel.findAll.mockResolvedValue([{ id: 1 }, { id: 2 }]);
      await expect(service.findAll()).resolves.toEqual([{ id: 1 }, { id: 2 }]);
    });

    it('should throw an error if the db is down', async () => {
      evenementModel.findAll.mockRejectedValue(new Error('db down'));
      await expect(service.findAll()).rejects.toThrow('db down');
    });
  });

  describe('findOne', () => {
    it('should return an evenement', async () => {
      evenementModel.findByPk.mockResolvedValue({ id: 1, nom: 'Concert' });
      await expect(service.findOne(1)).resolves.toEqual({ id: 1, nom: 'Concert' });
    });

    it('should throw a not found exception if the id isn\'t found', async () => {
      evenementModel.findByPk.mockResolvedValue(null);
      await expect(service.findOne(0)).rejects.toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    it('should return the created evenement', async () => {
      evenementModel.create.mockResolvedValue({ id: 1, ...dto });
      await expect(service.create(dto)).resolves.toEqual({ id: 1, ...dto });
    });

    it('should throw if the database is down', async () => {
      evenementModel.create.mockRejectedValue(new Error('db down'));
      await expect(service.create(dto)).rejects.toThrow('db down');
    });
  });

  describe('update', () => {
    it('should return the updated evenement', async () => {
      const updated = { id: 1, ...dto, ville: 'Nancy' };
      const instance = { update: jest.fn().mockResolvedValue(updated) };
      evenementModel.findByPk.mockResolvedValue(instance);

      await expect(service.update(1, { ville: 'Nancy' })).resolves.toEqual(updated);
    });

    it('should throw not found exception if evenement doesn\'t exist', async () => {
      evenementModel.findByPk.mockResolvedValue(null);
      await expect(service.update(0, { ville: 'Nancy' })).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('should delete the evenement', async () => {
      const instance = { destroy: jest.fn().mockResolvedValue(undefined) };
      evenementModel.findByPk.mockResolvedValue(instance);

      await expect(service.remove(1)).resolves.toBeUndefined();
    });

    it('should throw not found exception if the id doesn\'t exist', async () => {
      evenementModel.findByPk.mockResolvedValue(null);
      await expect(service.remove(0)).rejects.toThrow(NotFoundException);
    });
  });

  describe('findBillets', () => {
    it('should return the billets of the evenement', async () => {
      evenementModel.findByPk.mockResolvedValue({ id: 1, billets: [{ id: 1 }, { id: 2 }] });

      await expect(service.findBillets(1)).resolves.toEqual([{ id: 1 }, { id: 2 }]);
    });

    it('should throw not found exception if the id was not found', async () => {
      evenementModel.findByPk.mockResolvedValue(null);
      await expect(service.findBillets(0)).rejects.toThrow(NotFoundException);
    });
  });
});