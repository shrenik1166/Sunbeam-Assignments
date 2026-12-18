const students = [
  {
    id: 1,
    name: "Rahul Patil",
    email: "rahul@gmail.com",
    course: "MERN Stack",
    marks: 85,
    city: "Pune",
    isActive: true,
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    course: "Java",
    marks: 92,
    city: "Mumbai",
    isActive: true,
  },
  {
    id: 3,
    name: "Amit Deshmukh",
    email: "amit@gmail.com",
    course: "Python",
    marks: 68,
    city: "Pune",
    isActive: false,
  },
  {
    id: 4,
    name: "Sneha Joshi",
    email: "sneha@gmail.com",
    course: "MERN Stack",
    marks: 75,
    city: "Nashik",
    isActive: true,
  },
  {
    id: 5,
    name: "Rohan Shinde",
    email: "rohan@gmail.com",
    course: "Java",
    marks: 55,
    city: "Mumbai",
    isActive: true,
  },
  {
    id: 6,
    name: "Neha Pawar",
    email: "neha@gmail.com",
    course: "Python",
    marks: 88,
    city: "Pune",
    isActive: true,
  },
];

// 1. Display all student records
console.log("1. All Student Records:");
console.table(students);

// 2. Display only name, email, and course using map()
const studentSummaries = students.map(({ name, email, course }) => ({
  name,
  email,
  course,
}));
console.log("\n2. Name, Email, and Course:");
console.table(studentSummaries);

// 3. Display all students enrolled in MERN Stack using filter()
const mernStudents = students.filter((student) => student.course === "MERN Stack");
console.log("\n3. MERN Stack Students:");
console.table(mernStudents);

// 4. Display all students who scored more than 75 marks using filter()
const above75Students = students.filter((student) => student.marks > 75);
console.log("\n4. Students with Marks > 75:");
console.table(above75Students);

// 5. Find the student whose ID is 3 using find()
const studentById3 = students.find((student) => student.id === 3);
console.log("\n5. Student with ID 3:");
console.log(studentById3);

// 6. Sort students by marks in descending order using sort()
// Using [...students] avoids mutating the original array in place
const sortedByMarksDesc = [...students].sort((a, b) => b.marks - a.marks);
console.log("\n6. Students Sorted by Marks (Descending):");
console.table(sortedByMarksDesc);

// 7. Display names of all students in uppercase using map()
const uppercaseNames = students.map((student) => student.name.toUpperCase());
console.log("\n7. Student Names in Uppercase:");
console.log(uppercaseNames);