package com.aureya.store.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.aureya.store.dto.ProductRequest;
import com.aureya.store.dto.ProductResponse;
import com.aureya.store.mapper.ProductMapper;
import com.aureya.store.model.Product;
import com.aureya.store.repository.ProductRepository;

@Service
public class ProductService {

    private final ProductRepository repository;
    private final ProductMapper mapper;

    public ProductService(ProductRepository repository,
                          ProductMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    // Create Product
    public ProductResponse save(ProductRequest request) {

        Product product = mapper.toEntity(request);

        Product saved = repository.save(product);

        return mapper.toResponse(saved);
    }

    // Get All Products
    public List<ProductResponse> getAllProducts() {

        return repository.findAll()
                .stream()
                .map(mapper::toResponse)
                .collect(Collectors.toList());
    }

    // Get Product By Id
    public ProductResponse getProductById(String id) {

        Product product = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        return mapper.toResponse(product);
    }

    // Update Product
    public ProductResponse update(String id, ProductRequest request) {

    Product product = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Product not found"));

    mapper.updateProductFromRequest(request, product);

    Product updated = repository.save(product);

    return mapper.toResponse(updated);
}

    // Delete Product
    public void delete(String id) {

        Product product = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        repository.delete(product);
    }
}