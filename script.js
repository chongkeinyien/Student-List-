let students=[]
function addStudent(){
  const studentName = prompt("Enter student name: ")
  const studentClass = prompt("Enter student class: ")
  const studentMark = parseInt(prompt("Enter student mark: "))
  const newStudent={
    name:studentName,
    class:studentClass,
    mark:studentMark,
  }
  students.push(newStudent)
  alert(`${newStudent.name} in ${newStudent.class} class had been added! `)
}

function viewStudents(){
  let studentList = "Student List: \n"
  for (const student of students){
    studentList+=`- ${student.name} (${student.class}): ${student.mark} \n`
  }
  alert(studentList)
}