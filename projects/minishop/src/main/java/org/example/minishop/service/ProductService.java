package org.example.minishop.service;

import org.example.minishop.dto.*;

import java.util.List;

public interface ProductService
{
	List<ProductResponse> getAll();

	ProductResponse create(ProductRequest request);

	ProductResponse getById(Long id);
}
