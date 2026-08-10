package com.aureya.store.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

import com.aureya.store.dto.ProductRequest;
import com.aureya.store.dto.ProductResponse;
import com.aureya.store.model.Product;

@Mapper(componentModel = "spring")
public interface ProductMapper {

    Product toEntity(ProductRequest request);

    ProductResponse toResponse(Product saved);

    void updateProductFromRequest(ProductRequest request,
                                  @MappingTarget Product product);
}