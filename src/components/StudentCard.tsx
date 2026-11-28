/**
 * File: StudentCard.tsx
 * Author: Alyssa DaCosta
 * Date: November 27, 2026
 * This component displays information about an individual student.
 * It receives a student object and an onRemove callback through props.
 * It uses local state to control the visibility of additional student details.
 * The output is a student card with Show details and Remove buttons
 */

"use client";

// Imports
import { useState } from "react";
import { Student } from "@/data/students";

// Props interface
interface StudentCardProps {
    student: Student;
    onRemove: (id: number) => void;
}

// StudentCard component
const StudentCard = ({ student, onRemove }: StudentCardProps) => {

    // State
    const [showDetails, setShowDetails] = useState(false);

    return (
        <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
            {/* Basic student information */}
            <h3 className="text-lg font-bold">
                {student.firstName} {student.lastName}
            </h3>

            <p className="text-slate-500">
                Grade {student.grade}
            </p>

            {/* Additional student details */}
            {showDetails && (
                <div className="mt-4 border-t border-slate-200 pt-4">
                    <p>Average: {student.average}%</p>

                    {student.average >= 80 && (
                        <span className="inline-block mt-2 bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm">
                            Honour roll 
                        </span>
                    )}
                </div>
            )}

            {/* Card actions */}
            <div className="flex flex-wrap gap-2 mt-4">
                <button 
                    onClick={() => setShowDetails(!showDetails)}
                    className="bg-teal-700 hover:bg-teal-800 text-white px-3 py-2 rounded-md text-sm cursor-pointer"
                >
                    {showDetails ? "Hide details" : "Show details"}
                </button>

                <button
                    onClick={() => onRemove(student.id)}
                    className="border border-red-700 hover:bg-red-50 px-3 py-2 rounded-md text-sm cursor-pointer"
                >
                    Remove 
                </button>
            </div>
        </div>
    );
};

export default StudentCard;