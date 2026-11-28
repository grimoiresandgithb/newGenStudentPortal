/**
 * File: StudentList.tsx
 * Author: Alyssa DaCosta
 * Date: November 27, 2026
 * This component displays a collection of student cards.
 * It receives an array of students and an onRemove callback through props.
 * It uses map to create a StudentCard for each student in the array.
 * The output is a responsive grid of student cards or a message when the list is empty.
 */

// Imports
import { Student } from "@/data/students";
import StudentCard from "@/components/StudentCard";

// Props interface
interface StudentListProps {
    students: Student[];
    onRemove: (id: number) => void;
}

// StudentList component
const StudentList = ({ students, onRemove }: StudentListProps) => {
    // Empty list message
    if (students.length === 0) {
        return (
            <div className="bg-white border border-slate-200 rounded-lg p-8 text-center">
                <p className="text-slate-500">
                    No students to display.
                </p>
            </div>
        );
    }

    // Student card grid
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
            {students.map((student) => (
                <StudentCard
                    key={student.id}
                    student={student}
                    onRemove={onRemove}
                />
            ))}
        </div>
    );
};

export default StudentList;