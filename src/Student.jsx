
import React from 'react';

const Student = (props) => {
  return (
    <div className="student-card">
      <h2>Student Details</h2>

      <p>
        <strong>Student Name:</strong> {props.studentName}
      </p>

      <p>
        <strong>Student Course:</strong> {props.studentCourse}
      </p>

      <p>
        <strong>Faculty Name:</strong> {props.facultyName}
      </p>
    </div>
  );
};

export default Student;
