import React from "react";

function Student(props) {
  return (
    <div className="w-64 bg-white rounded-2xl shadow-lg p-4 border border-purple-200">

      <h2 className="text-2xl font-bold text-purple-700 text-center mb-4">
        Student Details
      </h2>

      <p className="bg-purple-50 rounded-lg p-3 mb-3">
        <strong>Name: </strong>
        {props.name}
      </p>

      <p className="bg-blue-50 rounded-lg p-3 mb-3">
        <strong>Roll No: </strong>
        {props.rollno}
      </p>

      <p className="bg-green-50 rounded-lg p-3 mb-3">
        <strong>Course: </strong>
        {props.course}
      </p>

      <p className="bg-pink-50 rounded-lg p-3">
        <strong>Marks: </strong>
        {props.marks}
      </p>

    </div>
  );
}

export default Student;