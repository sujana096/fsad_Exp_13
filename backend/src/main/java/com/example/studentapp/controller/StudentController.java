
package com.example.studentapp.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.studentapp.model.Student;
import com.example.studentapp.service.StudentService;

@RestController
@RequestMapping("/api/students")
@CrossOrigin("*")
public class StudentController{

@Autowired
StudentService service;

@GetMapping
public List<Student> getAll(){
return service.getAll();
}

@PostMapping
public ResponseEntity<Student> add(@RequestBody Student s){
return ResponseEntity.ok(service.save(s));
}

@PutMapping("/{id}")
public ResponseEntity<Student> update(@PathVariable Long id,@RequestBody Student s){
return ResponseEntity.ok(service.update(id,s));
}

@DeleteMapping("/{id}")
public ResponseEntity<String> delete(@PathVariable Long id){
service.delete(id);
return ResponseEntity.ok("Deleted");
}
}
