package com.jobportal.config;

import com.jobportal.entity.Job;
import com.jobportal.repository.JobRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initializeJobs(JobRepository jobRepository) {
        return args -> {
            if (jobRepository.count() == 0) {
                jobRepository.save(new Job("Senior Product Designer", "PixelWave", "Remote", "Full-time", "Design and launch intuitive products for global brands."));
                jobRepository.save(new Job("Software Engineer", "BrightPath Labs", "New York, NY", "Hybrid", "Build scalable applications in a collaborative engineering team."));
                jobRepository.save(new Job("Marketing Manager", "TalentSpring", "San Francisco, CA", "Full-time", "Drive growth through digital marketing, campaigns, and brand strategy."));
                jobRepository.save(new Job("Data Analyst", "NovaTech", "Austin, TX", "Remote", "Analyze performance metrics and generate actionable insights."));
                jobRepository.save(new Job("HR Business Partner", "Workstream", "Chicago, IL", "Contract", "Support recruiting, employee experience, and culture initiatives."));
                jobRepository.save(new Job("Frontend Developer", "Luma Agency", "Seattle, WA", "Full-time", "Create beautiful interfaces with modern web technologies."));
            }
        };
    }
}
