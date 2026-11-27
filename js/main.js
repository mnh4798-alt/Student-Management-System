let studentsList = [];
let studentName = document.getElementById("studentName");

let subject1 = document.getElementById("subject1");

let subject2 = document.getElementById("subject2");

let subject3 = document.getElementById("subject3");

let attendance = document.getElementById("attendance");

let addStudent = document.getElementById("addStudent");

let mercyCommittee = document.getElementById("mercyCommittee");

let errorBox = document.getElementById("errorBox");

let studentsDisplay = document.getElementById("studentsDisplay");

let reportDisplay = document.getElementById("reportDisplay");


class Student {

    #subject1;
    #subject2;
    #subject3;
    #attendance;

    constructor(name, subject1, subject2, subject3, attendance) {

        this.name = name;

        this.subject1 = subject1;
        this.subject2 = subject2;
        this.subject3 = subject3;
        this.attendance = attendance;

    }

    set subject1(value) {
        if (value === "" || value === null || !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("درجة المادة الأولى يجب أن تكون من 0 إلى 100");
        }
        this.#subject1 = Number(value);
    }

    get subject1() {
        return this.#subject1;
    }

    set subject2(value) {
        if (value === "" || value === null || !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("درجة المادة الثانية يجب أن تكون من 0 إلى 100");
        }
        this.#subject2 = Number(value);
    }

    get subject2() {
        return this.#subject2;
    }

    set subject3(value) {
        if (value === "" || value === null || !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("درجة المادة الثالثة يجب أن تكون من 0 إلى 100");
        }
        this.#subject3 = Number(value);
    }

    get subject3() {
        return this.#subject3;
    }

    set attendance(value) {
        if (value === "" || value === null || !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("نسبة الحضور يجب أن تكون من 0 إلى 100");
        }
        this.#attendance = Number(value);
    }

    get attendance() {
        return this.#attendance;
    }

    get average() {
        return (this.#subject1 + this.#subject2 + this.#subject3) / 3;
    }
}


addStudent.onclick = function () {

    try {

        // قراءة البيانات من الخانات
        let name = studentName.value.trim();

        let grade1 = subject1.value;
        let grade2 = subject2.value;
        let grade3 = subject3.value;
        let attendanceValue = attendance.value;

        // التأكد من كتابة اسم الطالب
        if (name === "") {
            throw new Error("من فضلك اكتبي اسم الطالب");
        }

        // إنشاء كائن جديد
        let student = new Student(
            name,
            grade1,
            grade2,
            grade3,
            attendanceValue
        );

        // إضافة الطالب للمصفوفة
        studentsList.push(student);

        // عرض الطالب على الشاشة
        studentsDisplay.innerHTML += `
            <div class="alert alert-success mt-2">
                اسم الطالب: ${student.name}
                <br>
                متوسط الدرجات: ${student.average.toFixed(2)}
            </div>
        `;

        // مسح الخانات بعد الإضافة
        studentName.value = "";
        subject1.value = "";
        subject2.value = "";
        subject3.value = "";
        attendance.value = "";

        // إخفاء رسالة الخطأ
        errorBox.style.display = "none";

    } catch (error) {

        // عرض رسالة الخطأ
        errorBox.textContent = error.message;
        errorBox.style.display = "block";

    }

};



mercyCommittee.onclick = function () {

    // استخراج الطلاب المتعثرين
    let strugglingStudents = studentsList.filter(student => {
        return student.average >= 40 && student.average <= 49;
    });

    // إضافة 5 درجات رأفة
    let studentsAfterMercy = strugglingStudents.map(student => {
        return {
            name: student.name,
            average: student.average + 5
        };
    });

    // التأكد من وجود طلاب متعثرين
    if (studentsAfterMercy.length === 0) {

        reportDisplay.innerHTML = `
            <p class="text-danger">
                لا يوجد طلاب متعثرون في لجنة الرأفة.
            </p>
        `;

        return;
    }

    // جمع المتوسطات الجديدة
    let total = studentsAfterMercy.reduce((sum, student) => {
        return sum + student.average;
    }, 0);

    // حساب المتوسط العام
    let generalAverage = total / studentsAfterMercy.length;

    // عرض أسماء الطلاب
    let names = studentsAfterMercy.map(student => {
        return `
            <li>
                ${student.name} - المتوسط بعد الرأفة:
                ${student.average.toFixed(2)}
            </li>
        `;
    }).join("");

    // عرض التقرير النهائي
    reportDisplay.innerHTML = `
        <h4 class="text-success">تقرير لجنة الرأفة</h4>

        <p>
            عدد الطلاب المتعثرين:
            ${studentsAfterMercy.length}
        </p>

        <h5>أسماء الطلاب:</h5>

        <ul>
            ${names}
        </ul>

        <h5>
            المتوسط العام بعد الرأفة:
            ${generalAverage.toFixed(2)}
        </h5>
    `;
};

