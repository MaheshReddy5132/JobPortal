package com.jobportal.controller;

import com.jobportal.entity.User;
import com.jobportal.payload.ApiResponse;
import com.jobportal.payload.LoginRequest;
import com.jobportal.payload.RegisterRequest;
import com.jobportal.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse> register(@Valid @RequestBody RegisterRequest request) {
        return userService.register(request)
                .map(user -> ResponseEntity.ok(new ApiResponse(true, "Registration successful")))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.CONFLICT)
                        .body(new ApiResponse(false, "Email already in use")));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse> login(@Valid @RequestBody LoginRequest request) {
        return userService.login(request)
                .map(user -> ResponseEntity.ok(new ApiResponse(true, "Login successful")))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(new ApiResponse(false, "Invalid email or password")));
    }
}
