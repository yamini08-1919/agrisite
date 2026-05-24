package com.agrimarket.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.agrimarket.dto.OrderRequest;
import com.agrimarket.entity.Order;
import com.agrimarket.entity.Product;
import com.agrimarket.entity.User;
import com.agrimarket.enums.OrderStatus;
import com.agrimarket.repository.OrderRepository;
import com.agrimarket.repository.ProductRepository;
import com.agrimarket.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public String placeOrder(OrderRequest request, String email) {

        User customer = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        if (product.getQuantity() < request.getQuantity()) {
            throw new RuntimeException("Insufficient quantity available");
        }

        product.setQuantity(
                product.getQuantity() - request.getQuantity()
        );

        Double totalPrice =
                product.getPrice() * request.getQuantity();

        Order order = new Order();

        order.setCustomer(customer);
        order.setProduct(product);
        order.setQuantity(request.getQuantity());
        order.setTotalPrice(totalPrice);
        order.setStatus(OrderStatus.PENDING);
        order.setOrderDate(LocalDateTime.now());

        orderRepository.save(order);

        return "Order Placed Successfully";
    }

    public List<Order> getMyOrders(String email) {

        return orderRepository.findByCustomerEmail(email);
    }

    public List<Order> getFarmerOrders(String email) {

    return orderRepository.findByProductFarmerEmail(email);
}

public String updateOrderStatus(Long orderId,
                                OrderStatus status,
                                String email) {

    Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));

    if (!order.getProduct()
            .getFarmer()
            .getEmail()
            .equals(email)) {

        throw new RuntimeException("Unauthorized");
    }

    order.setStatus(status);

    orderRepository.save(order);

    return "Order Status Updated";

}

}