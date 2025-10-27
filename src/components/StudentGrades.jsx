import React, { useState } from "react";
import "../App.css";

const StudentGrades = () => {
    // Step 1: Student data
    const studentsData = [
        { id: 1, name: "Chidi Okafor", subject: "Math", score: 75 },
        { id: 2, name: "Amaka Johnson", subject: "Math", score: 45 },
        { id: 3, name: "Tunde Adeyemi", subject: "Math", score: 88 },
        { id: 4, name: "Ngozi Obi", subject: "English", score: 53 },
        { id: 5, name: "Bola Akin", subject: "Science", score: 42 },
    ];

    // Step 2: Filter state
    const [filter, setFilter] = useState("All");

    // Step 3: Filter logic
    const filteredStudents = studentsData.filter((student) => {
        if (filter === "Passed") return student.score >= 50;
        if (filter === "Failed") return student.score < 50;
        return true;
    });

    const total = studentsData.length;
    const passed = studentsData.filter((s) => s.score >= 50).length;
    const failed = studentsData.filter((s) => s.score < 50).length;

    return (
        <div className="grade-container">
            <h2>Student Grades</h2>

            {/* Filter Buttons */}
            <div className="filter-btns">
                <button onClick={() => setFilter("All")}>All</button>
                <button onClick={() => setFilter("Passed")}>Passed</button>
                <button onClick={() => setFilter("Failed")}>Failed</button>
            </div>

            {/* Student List */}
            <ul className="student-list">
                {filteredStudents.map((student) => (
                    <li key={student.id}>
                        {student.name} - {student.subject}: {student.score}{" "}
                        {student.score >= 50 ? (
                            <span className="pass">PASS</span>
                        ) : (
                            <span className="fail"> FAIL</span>
                        )}
                    </li>
                ))}
            </ul>

            {/* Summary */}
            <p className="summary">
                Total Students: {total} | Passed: {passed} | Failed: {failed}
            </p>
        </div>
    );
};

export default StudentGrades;

