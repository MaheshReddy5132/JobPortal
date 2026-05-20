package com.jobportal.controller;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobRepository jobRepository;

    public JobController(JobRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    @GetMapping
    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<ApiResponse> createJob(@Valid @RequestBody Job job) {
        jobRepository.save(job);
        return ResponseEntity.ok(new ApiResponse(true, "Job created successfully"));
    }
}
