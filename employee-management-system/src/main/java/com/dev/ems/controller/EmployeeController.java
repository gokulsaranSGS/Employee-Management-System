package com.dev.ems.controller;

import com.dev.ems.dao.EmployeeDAO;
import com.dev.ems.model.Employee;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;


@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/api/employees")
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
    @DeleteMapping("/deleteEmployee/{id}")
    public String deleteEmployee(@PathVariable int id ){
      int result = employeeDAO.deleteEmployee(id);
      return result > 0?"Employee Deleted Successfully":"Failed to Delete Employee";
    }
    @PutMapping("/updateEmployee/{id}")
    public String updateEmployee(@PathVariable int id ,@RequestBody Employee e ){
      System.out.println("Update");
      e.setId(id);
      int result = employeeDAO.updateEmployee(e);
      // System.out.println("Function Called UpdateEmployeeDAO "+ result);
      return result > 0 ? "Employee updated Successfully":"Failed to Update Employee";
    }
}