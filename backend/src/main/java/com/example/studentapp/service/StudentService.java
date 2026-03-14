
package com.example.studentapp.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.studentapp.model.Student;
import com.example.studentapp.repository.StudentRepository;

@Service
public class StudentService{

@Autowired
StudentRepository repo;

public List<Student> getAll(){
return repo.findAll();
}

public Student save(Student s){
return repo.save(s);
}

public Student update(Long id,Student s){
Student st=repo.findById(id).orElseThrow();
st.setName(s.getName());
st.setEmail(s.getEmail());
st.setCourse(s.getCourse());
return repo.save(st);
}

public void delete(Long id){
repo.deleteById(id);
}
}
