package com.forge.crm.service;

import com.forge.crm.model.Project;
import com.forge.crm.repository.ProjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;

    @Autowired
    public ProjectService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    public List<Project> getAllProjects() {
        return projectRepository.findAll();
    }

    public Optional<Project> getProjectById(Long id) {
        return projectRepository.findById(id);
    }

    public Project saveProject(Project project) {
        return projectRepository.save(project);
    }

    public Project updateProject(Long id, Project updatedProject) {
        Optional<Project> existingOpt = projectRepository.findById(id);
        if (existingOpt.isPresent()) {
            Project existing = existingOpt.get();
            existing.setTitle(updatedProject.getTitle());
            existing.setDescription(updatedProject.getDescription());
            existing.setCustomerName(updatedProject.getCustomerName());
            existing.setBudget(updatedProject.getBudget());
            existing.setStatus(updatedProject.getStatus());
            existing.setStartDate(updatedProject.getStartDate());
            existing.setEndDate(updatedProject.getEndDate());
            return projectRepository.save(existing);
        }
        return null;
    }

    public void deleteProject(Long id) {
        projectRepository.deleteById(id);
    }
}
