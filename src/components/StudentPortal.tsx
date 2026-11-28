/**
 * File: StudentPortal.tsx
 * Author: Alyssa DaCosta
 * Date: November 27, 2026
 * This component manages the main student portal.
 * It does not receive any props and imports the initial student data.
 * It uses state to manage the student list and callback functions to update it.
 * The output is the main portal containing the overview, student list and add student sections.
 */

"use client";

// Imports
import { useState } from "react";
import { Student, students } from "@/data/students";
import StudentList from "./StudentList";
import StatsPanel from "./StatsPanel";
import SearchBox from "./SearchBox";
import AddStudent from "./AddStudent";

// StudentPortal component
const StudentPortal = () => {

    // State
    const [studentList, setStudentList] = useState<Student[]>(students);
    const [searchText, setSearchText] = useState("");
    const [nextId, setNextId] = useState(9);

    // Remove an individual student
    const handleRemove = (id: number) => {
        setStudentList(
            studentList.filter((student) => student.id !== id)
        );
    };

    // Remove all students
    const handleClearAll = () => {
        setStudentList([]);
    };

    // Add a new student
    const handleAdd = (
        firstName: string,
        laseName: string,
        grade: number,
        average: number 
    ) => {
        const newStudent: Student = {
            id: nextId,
            firstName: firstName,
            lastName: laseName,
            grade: grade,
            average: average,
        };

        setStudentList([...studentList, newStudent]);
        setNextId(nextId + 1);
    }

    // Filter students by name
    const filteredStudents = studentList.filter((student) => {
        const fullName = `${student.firstName} ${student.lastName}`;

        return fullName.toLowerCase().includes(searchText.toLowerCase());
    });

    return (
        <main className="max-w-6xl mx-auto px-6 py-8 space-y-10">

            {/* Overview section */}
            <section id="overview">
                <h2 className="text-3xl font-bold">
                    Student Portal 
                </h2>

                <p className="text-slate-600 mt-2">
                    View and manage student information for New Generation High School 
                </p>

                <StatsPanel students={studentList} />
            </section>

            {/* Students section */}
            <section id="students">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <h2 className="text-2xl font-bold">
                        Students 
                    </h2>

                    <button
                        onClick={handleClearAll}
                        className="border border-red-700 text-red-700 hover:bg-red-50 px-4 py-2 rounded-md cursor-pointer"
                    >
                        Clear all 
                    </button>
                </div>
                <SearchBox
                    searchText={searchText}
                    onSearchChange={setSearchText}
                />

                <StudentList
                    students={filteredStudents}
                    onRemove={handleRemove}
                />
            </section>

            {/* Add student section */}
            <section id="add-student">
                <h2 className="text-2xl font-bold">
                    Add a student 
                </h2>

                <AddStudent onAdd={handleAdd} />
            </section>
        </main>
    );
};

export default StudentPortal;