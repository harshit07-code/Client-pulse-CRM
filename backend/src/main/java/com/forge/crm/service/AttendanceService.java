package com.forge.crm.service;

import com.forge.crm.model.Attendance;
import com.forge.crm.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;

    @Autowired
    public AttendanceService(AttendanceRepository attendanceRepository) {
        this.attendanceRepository = attendanceRepository;
    }

    public List<Attendance> getAllAttendance() {
        return attendanceRepository.findAll();
    }

    public Optional<Attendance> getAttendanceById(Long id) {
        return attendanceRepository.findById(id);
    }

    public Attendance saveAttendance(Attendance attendance) {
        return attendanceRepository.save(attendance);
    }

    public Attendance updateAttendance(Long id, Attendance updated) {
        Optional<Attendance> existingOpt = attendanceRepository.findById(id);
        if (existingOpt.isPresent()) {
            Attendance existing = existingOpt.get();
            existing.setEmployeeName(updated.getEmployeeName());
            existing.setDate(updated.getDate());
            existing.setStatus(updated.getStatus());
            existing.setCheckInTime(updated.getCheckInTime());
            existing.setCheckOutTime(updated.getCheckOutTime());
            return attendanceRepository.save(existing);
        }
        return null;
    }

    public void deleteAttendance(Long id) {
        attendanceRepository.deleteById(id);
    }
}
