package com.aureya.store.dto;

public class ProductRequest {

    private String name;

    private String category;

    private Double price;

    private String image;

    private String status;

    private String payment;

    public ProductRequest() {
    }

    public ProductRequest(
            String name,
            String category,
            Double price,
            String image,
            String status,
            String payment) {

        this.name = name;
        this.category = category;
        this.price = price;
        this.image = image;
        this.status = status;
        this.payment = payment;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getPayment() {
        return payment;
    }

    public void setPayment(String payment) {
        this.payment = payment;
    }
}