import React from "react";
import Student from "./Student";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-8">

      <h1 className="text-4xl font-bold text-center text-purple-700 mb-10">
        Student Details
      </h1>

      <div className="flex flex-wrap justify-center gap-6">

        <Student
          name="Rahul Sharma"
          rollno="101"
          course="BCA"
          marks="85"
        /> 

        <Student
          name="Priya Singh"
          rollno="102"
          course="BCA"
          marks="90"
        />

        <Student
          name="Ankit Sharma"
          rollno="103"
          course="BCA"
          marks="75"
        />

      </div>

    </div>
  );
}

export default App;

