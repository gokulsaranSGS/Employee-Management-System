package com.dev.ems.controller;

import com.dev.ems.dao.EmployeeDAO;
import com.dev.ems.model.Employee;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "http://localhost:3000")
public class EmployeeController {

    //    @GetMapping("/")
    //    public String home() {
    //        return "Employee Management System API is running!";
    //    }

    @Autowired
    private EmployeeDAO employeeDAO;
    @GetMapping
    public List<Employee> getAllEmployees(){
        return employeeDAO.getAllEmployees();
    }
    @PostMapping("/addEmployee")
    public String addEmployee(@RequestBody Employee e){
        int result = employeeDAO.addEmployee(e);
        return result > 0?"Employee added Successfully":"Failed to Add Employee";
    }

//@RestController
//public class EmployeeController {
//
//    @GetMapping("/")
//    public String home() {
//        return "✅ Employee Management System API is running!";
//    }
}


