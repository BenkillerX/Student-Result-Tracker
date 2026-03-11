import { formatScore } from "./averageScore.js";
let editingIndex = null;
const studentData = [
    {
        studentName:"Ben",
        studentId:"Sen123",
        mathScore:80,
        englishScore:83,
        scienceScore:76,
        historyScore:88
    },
]
document.querySelector('.form-box').addEventListener('keydown', (event)=>{
    if (event.key === 'Enter') {
        addStudent();
    }
})
const addBtn = document.querySelector('.js-add-btn');
addBtn.addEventListener('click', ()=>{
    addStudent()
})
function renderStudents() {
    let stuDataHTML = ""
    studentData.forEach((student, index)=>{
        stuDataHTML += `
        <tr class="js-student-info">
        <td>${student.studentId}</td>
        <td>${student.studentName}</td>
        <td>${student.mathScore}</td>
        <td>${student.englishScore}</td>
        <td>${student.scienceScore}</td>
        <td>${student.historyScore}</td>
        <td class="average">${formatScore(student.mathScore, student.englishScore, student.scienceScore, student.historyScore)}</td>
        <td><button class="delete-Btn js-delete-btn" data-index="${index}">Delete</button></td>
        <td><button class="edit-Btn js-edit-btn" data-index="${index}">Edit</button></td>
        
      </tr>
        `;
    })
    document.querySelector('.js-student-display').innerHTML = stuDataHTML;
}
function deleteStudent(index) {
    studentData.splice(index, 1)
    renderStudents()
    saveToStorage() 
    
}
function editStudent(index) {
    editingIndex = index;
    
    document.querySelector('.js-stu-name-input').value = studentData[index].studentName;

    document.querySelector('.js-stu-id-input').value = studentData[index].studentId;

    document.querySelector('.js-math-input').value = studentData[index].mathScore;

    document.querySelector('.js-eng-input').value = studentData[index].englishScore;

    document.querySelector('.js-sci-input').value = studentData[index].scienceScore;
    
    document.querySelector('.js-his-input').value = studentData[index].historyScore
}
function saveToStorage() {
    localStorage.setItem('Students', JSON.stringify(studentData))
}
function addStudent() {
    
    const stuName = document.querySelector('.js-stu-name-input').value;
    
    const stuId = document.querySelector('.js-stu-id-input').value;
    const mthScoreValue =document.querySelector('.js-math-input').value;
    const engScoreValue =document.querySelector('.js-eng-input').value;
    const sciScoreValue =document.querySelector('.js-sci-input').value;
    const hisScoreValue =document.querySelector('.js-his-input').value;

    if (stuName === "" || 
        stuId === "" || 
        mthScoreValue === "" || 
        engScoreValue === "" || 
        sciScoreValue === "" || 
        hisScoreValue === "") return;


        const mthScore = Number(mthScoreValue);
        const engScore = Number(engScoreValue);
        const sciScore = Number(sciScoreValue);
        const hisScore = Number(hisScoreValue);

    if (editingIndex !== null) {
        studentData[editingIndex].studentName = stuName;
        studentData[editingIndex].studentId = stuId;
        studentData[editingIndex].mathScore = mthScore;
        studentData[editingIndex].englishScore = engScore;
        studentData[editingIndex].scienceScore = sciScore;
        studentData[editingIndex].historyScore = hisScore;
        editingIndex = null;
    }else{
         studentData.push({
        studentName:stuName,
        studentId:stuId,
        mathScore:mthScore,
        englishScore:engScore,
        scienceScore:sciScore,
        historyScore:hisScore
    })
    }
    renderStudents()
    saveToStorage()
    console.log(studentData);
    document.querySelector('.js-stu-name-input').value = "";
    document.querySelector('.js-stu-id-input').value = "";
    document.querySelector('.js-math-input').value = "";
    document.querySelector('.js-eng-input').value = "";
    document.querySelector('.js-sci-input').value = "";
    document.querySelector('.js-his-input').value = "";
}
renderStudents()
 const studentInfo = document.querySelector('.js-student-display');

 studentInfo.addEventListener('click', (event)=>{
    if (event.target.classList.contains('js-delete-btn')) {
        const index = Number(event.target.dataset.index)
        deleteStudent(index)
    }else if (event.target.classList.contains('js-edit-btn')) {
        const index = Number( event.target.dataset.index)
        editStudent(index)
    }
  
})
