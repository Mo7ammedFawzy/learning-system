package org.example.minishop.mapper;

import org.example.minishop.dto.*;
import org.example.minishop.entity.Product;

public class ProductMapper
{
	public static ProductResponse toResponse(Product product)
	{
		ProductResponse response = new ProductResponse();
		response.setId(product.getId());
		response.setName(product.getName());
		response.setPrice(product.getPrice());
		return response;
	}

	public static Product toEntity(ProductRequest request)
	{
		Product product = new Product();
		product.setName(request.getName());
		product.setPrice(request.getPrice());
		return product;
	}
}
