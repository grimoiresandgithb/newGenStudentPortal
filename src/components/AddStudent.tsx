/**
 * File: AddStudent.tsx
 * Author: Alyssa DaCosta
 * Date: November 28, 2026
 * This component displays inputs for adding a new student.
 * It receives an onAdd callback through props.
 * It manages the four input values using state and checks that both names are provided.
 * The output is an input panel that passes new student information to the parent component.
 */

"use client";

// Imports
import { useState } from "react";

// Props interface
interface AddStudentProps {
    onAdd: (
        firstName: string,
        lastName: string,
        grade: number,
        average: number,
    ) => void;
}

// AddStudent component
const AddStudent = ({ onAdd }: AddStudentProps) => {
    // Input state
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [grade, setGrade] = useState(9);
    const [average, setAverage] = useState(70);

    // Add student and reset inputs
    const handleAdd = () => {
        if (firstName.trim() === "" || lastName.trim() === "") return;

        if (average < 0 || average > 100) return;

        onAdd(firstName.trim(), lastName.trim(), grade, average);

        setFirstName("");
        setLastName("");
        setGrade(9);
        setAverage(70);
    };

    // Display student input panel
    return (
        <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm mt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {/* First name input */}
                <div>
                    <label 
                        htmlFor="first-name"
                        className="block text-sm font-medium mb-2"
                    >
                        First name 
                    </label>

                    <input 
                        id="first-name"
                        type="text"
                        value={firstName}
                        onChange={(event) => setFirstName(event.target.value)}
                        className="w-full border border-slate-300 rounded-md px-4 py-2 focus:outline-none focus:border-teal-700"
                    />
                </div>

                {/* Last name input */}
                <div>
                    <label 
                        htmlFor="last-name"
                        className="block text-sm font-medium mb-2"
                    >
                        Last name 
                    </label>

                    <input 
                        id="last-name"
                        type="text"
                        value={lastName}
                        onChange={(event) => setLastName(event.target.value)}
                        className="w-full border border-slate-300 rounded-md px-4 py-2 focus:outline-none focus:border-teal-700"
                    />
                </div>

                {/* Grade input */}
                <div>
                    <label 
                        htmlFor="grade"
                        className="block text-sm font-medium mb-2"
                    >
                        Grade 
                    </label>

                    <select
                        id="grade"
                        value={grade}
                        onChange={(event) => setGrade(Number(event.target.value))}
                        className="w-full border border-slate-300 rounded-md px-4 py-2 focus:outline-none focus:border-teal-700"
                    >
                        <option value={9}>9</option>
                        <option value={10}>10</option>
                        <option value={11}>11</option>
                        <option value={12}>12</option>
                    </select>
                </div>

                {/* Average input */}
                <div>
                    <label 
                        htmlFor="average"
                        className="block text-sm font-medium mb-2"
                    >
                        Average (%)
                    </label>

                    <input 
                        id="average"
                        type="number"
                        min={0}
                        max={100}
                        value={average}
                        onChange={(event) => setAverage(Number(event.target.value))}
                        className="w-full border border-slate-300 rounded-md px-4 py-2 focus:outline-none focus:border-teal-700"
                    />
                </div>
            </div>

            {/* Add student button */}
            <button 
                onClick={handleAdd}
                className="mt-6 bg-teal-700 hover:bg-teal-800 text-white px-4 py-2 rounded-md cursor-pointer"
            >
                Add student 
            </button>
        </div>
    );
};

export default AddStudent;