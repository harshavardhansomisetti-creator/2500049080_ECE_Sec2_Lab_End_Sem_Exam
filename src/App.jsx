
import React from 'react';
import Student from './Student';
import './App.css';

const App = () => {
  return (
    <div className="container">
      <h1>Student Information System</h1>

      <Student
        studentName="Harsha Vardhan"
        studentCourse="B.Tech Electronics and Communication Engineering"
        facultyName="G. Tagore Sai Prasad"
      />
    </div>
  );
};

export default App;
