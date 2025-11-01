package com.dev.ems.dao;
import com.dev.ems.model.Employee;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class EmployeeDAO {
    @Autowired
    private JdbcTemplate jdbcTemplate;
    public List<Employee  > getAllEmployees(){
        String sql = "Select * from Employees";
        return jdbcTemplate.query(sql,new BeanPropertyRowMapper<>(Employee.class));
    }
    public int addEmployee(Employee e ){
        String sql = "Insert into Employees (first_name,last_name,email,department,salary) values(? , ?,?,?,?)";
        return jdbcTemplate.update(sql,e.getFirstName(),e.getLastName(),e.getEmail(),e.getDepartment(),e.getSalary());
    }
    public int deleteEmployee(int id){
        String sql = "Delete from Employees where id = ?";
        return jdbcTemplate.update(sql, id);
    }

    public int updateEmployee(Employee e){
      String sql = "Update Employees set first_name = ? , last_name = ? , email = ? , department = ? , salary = ? where id = ?";
      return jdbcTemplate.update(sql, e.getFirstName(),e.getLastName(),e.getEmail(),e.getDepartment(),e.getSalary(),e.getId());
    }
}
