
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';

import { ProductsService } from './products.service';
import { Product } from './entities/product.entity';

// Mock product repository
const mockProductRepository = {
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOneBy: jest.fn(),
  findOne: jest.fn(),
  delete: jest.fn(),
};

describe('ProductsService', () => {

  let service: ProductsService;
  let repository: typeof mockProductRepository;

  // Sample product for testing
  const mockProduct = {
  id: 1,
  name: 'MacBook Pro',
  description: 'Apple laptop',
  price: 1500.00,
  stock: 10,
  quantity: 10, // Add this property
  createdAt: new Date(),
  updatedAt: new Date(),
} as Product;
  // Setup before every test
  beforeEach(async () => {

    const module: TestingModule =
      await Test.createTestingModule({
        providers: [
          ProductsService,
          {
            provide: getRepositoryToken(Product),
            useValue: mockProductRepository,
          },
        ],
      }).compile();

    service = module.get<ProductsService>(ProductsService);

    repository = mockProductRepository;

    jest.clearAllMocks();
  });

  // CREATE PRODUCT
  describe('create', () => {

    it('should create a product successfully', async () => {

      const createProductDto = {
        name: 'MacBook Pro',
        description: 'Apple laptop',
        price: 1500,
        stock: 10,
      };

      repository.create.mockReturnValue(mockProduct);
      repository.save.mockResolvedValue(mockProduct);

      const result = await service.create(createProductDto);

      expect(repository.create).toHaveBeenCalledWith(
        createProductDto,
      );

      expect(repository.save).toHaveBeenCalledWith(mockProduct);

      expect(result).toEqual(mockProduct);

    });

  });

  // GET ALL PRODUCTS
  describe('findAll', () => {

    it('should return all products', async () => {

      const products = [mockProduct];

      repository.find.mockResolvedValue(products);

      const result = await service.findAll();

      expect(repository.find).toHaveBeenCalled();

      expect(result).toEqual(products);

    });

  });

  // GET PRODUCT BY ID
  describe('findOne', () => {

    it('should return a product by ID', async () => {

      repository.findOneBy.mockResolvedValue(mockProduct);

      const result = await service.findOne(1);

      expect(repository.findOneBy).toHaveBeenCalledWith({
        id: 1,
      });

      expect(result).toEqual(mockProduct);

    });

    it('should throw NotFoundException if product does not exist', async () => {

      repository.findOneBy.mockResolvedValue(null);

      await expect(
        service.findOne(100),
      ).rejects.toThrow(NotFoundException);

    });

  });

  // UPDATE PRODUCT
  describe('update', () => {

    it('should update a product successfully', async () => {

      const updateProductDto = {
        name: 'MacBook Air',
      };

      repository.findOne.mockResolvedValue(mockProduct);
      repository.save.mockImplementation(async (product) => product);

      const result = await service.update(1, updateProductDto);

      expect(repository.findOne).toHaveBeenCalledWith({
        where: { id: 1 },
      });

      expect(repository.save).toHaveBeenCalled();

      expect(result.name).toBe('MacBook Air');

    });

    it('should throw NotFoundException if product does not exist', async () => {

      repository.findOne.mockResolvedValue(null);

      await expect(
        service.update(100, { name: 'New product' }),
      ).rejects.toThrow(NotFoundException);

    });

  });

  // DELETE PRODUCT
  describe('remove', () => {

    it('should delete a product successfully', async () => {

      repository.delete.mockResolvedValue({
        affected: 1,
        raw: [],
      });

      const result = await service.remove(1);

      expect(repository.delete).toHaveBeenCalledWith(1);

      expect(result).toEqual({
        message: 'Product with ID 1 deleted successfully',
      });

    });

    it('should throw NotFoundException if product does not exist', async () => {

      repository.delete.mockResolvedValue({
        affected: 0,
        raw: [],
      });

      await expect(
        service.remove(100),
      ).rejects.toThrow(NotFoundException);

    });

  });

});
