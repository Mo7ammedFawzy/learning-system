package org.example.minishop.service.impl;

import org.example.minishop.dto.*;
import org.example.minishop.entity.Product;
import org.example.minishop.mapper.ProductMapper;
import org.example.minishop.repository.ProductRepository;
import org.example.minishop.service.ProductService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductServiceImpl implements ProductService
{
	private final ProductRepository productRepository;

	public ProductServiceImpl(ProductRepository productRepository)
	{
		this.productRepository = productRepository;
	}

	@Override
	public List<ProductResponse> getAll()
	{
		List<Product> products = productRepository.findAll();
		return products.stream().map(ProductMapper::toResponse).toList();
	}

	@Override
	public ProductResponse create(ProductRequest request)
	{
		Product product = ProductMapper.toEntity(request);
		return ProductMapper.toResponse(product);
	}

	@Override
	public ProductResponse getById(Long id)
	{
		Product productIsNotFound = productRepository.findById(id).orElseThrow(() -> new RuntimeException("Product is not found"));
		return ProductMapper.toResponse(productIsNotFound);
	}
}
