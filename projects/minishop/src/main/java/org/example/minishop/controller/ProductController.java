package org.example.minishop.controller;

import org.example.minishop.dto.*;
import org.example.minishop.service.impl.ProductServiceImpl;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController
{
	private final ProductServiceImpl productServiceImpl;

	public ProductController(ProductServiceImpl productServiceImpl)
	{
		this.productServiceImpl = productServiceImpl;
	}

	@GetMapping
	public ResponseEntity<List<ProductResponse>> getProducts()
	{
		List<ProductResponse> products = productServiceImpl.getAll();
		return ResponseEntity.status(HttpStatus.OK).body(products);
	}

	@PostMapping
	public ResponseEntity<ProductResponse> createProduct(@RequestBody ProductRequest request)
	{
		ProductResponse createdProduct = productServiceImpl.create(request);
		return ResponseEntity.status(HttpStatus.CREATED).body(createdProduct);
	}

	@GetMapping("/{id}")
	public ResponseEntity<ProductResponse> getProduct(@PathVariable Long id)
	{
		ProductResponse response = productServiceImpl.getById(id);
		return ResponseEntity.ok(response);
	}
}
