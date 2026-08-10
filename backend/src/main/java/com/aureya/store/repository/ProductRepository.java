package com.aureya.store.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.aureya.store.model.Product;

public interface ProductRepository extends MongoRepository<Product, String> {

}