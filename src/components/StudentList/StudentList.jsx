 

 function StudentList() {
    const students = [
    { id: 1, name: "Rahul", course: "React" },
    { id: 2, name: "Aman", course: "Java" },
    { id: 3, name: "Priya", course: "Node.js" },
    { id: 4, name: "Rohan", course: "JavaScript" }
];
    return (
        <div>
            <h1>Student List</h1>
            <ul>
                {students.map((student,id)=>{
                    return <li key={student.id}>{student.name} - {student.course}</li>

                })}
            </ul>
        </div>
    
    );
 }

 export default StudentList;