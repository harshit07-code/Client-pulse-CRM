package com.forge.crm.service;

import com.forge.crm.model.Task;
import com.forge.crm.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TaskService {

    private final TaskRepository taskRepository;

    @Autowired
    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    public Optional<Task> getTaskById(Long id) {
        return taskRepository.findById(id);
    }

    public Task saveTask(Task task) {
        return taskRepository.save(task);
    }

    public Task updateTask(Long id, Task updatedTask) {
        Optional<Task> existingOpt = taskRepository.findById(id);
        if (existingOpt.isPresent()) {
            Task existing = existingOpt.get();
            existing.setTitle(updatedTask.getTitle());
            existing.setDescription(updatedTask.getDescription());
            existing.setAssignedTo(updatedTask.getAssignedTo());
            existing.setProjectTitle(updatedTask.getProjectTitle());
            existing.setPriority(updatedTask.getPriority());
            existing.setStatus(updatedTask.getStatus());
            existing.setDueDate(updatedTask.getDueDate());
            return taskRepository.save(existing);
        }
        return null;
    }

    public void deleteTask(Long id) {
        taskRepository.deleteById(id);
    }
}
