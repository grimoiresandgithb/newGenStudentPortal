/**
 * File: StatsPanel.tsx
 * Author: Alyssa DaCosta
 * Date: November 28, 2026
 * This component displays summary statistics for the student portal.
 * It receives the complete array of students through props.
 * It calculates the total, honour roll, and graduating student counts.
 * The output is a responsive panel containing three statistics.
 */

// Imports
import { Student } from "@/data/students";

// Props interface
interface StatsPanelProps {
    students: Student[];
}

// StatsPanel component
const StatsPanel = ({ students }: StatsPanelProps) => {
    // Calculate student statistics
    const totalStudents = students.length;

    const honourRoll = students.filter((student) => student.average >= 80).length;

    const graduating = students.filter((student) => student.grade === 12).length;

    // Display statistics
    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">

            {/* Total students */}
            <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
                <p className="text-sm text-slate-500">
                    Students 
                </p>
                <p className="text-3xl font-bold text-teal-700 mt-2">
                    {totalStudents}
                </p>
            </div>

            {/* Honour roll students */}
            <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
                <p className="text-sm text-slate-500">
                    Honour roll 
                </p>
                <p className="text-3xl font-bold text-teal-700 mt-2">
                    {honourRoll}
                </p>
            </div>

            {/* Graduating students */}
            <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
                <p className="text-sm text-slate-500">
                    Graduating
                </p>
                <p className="text-3xl font-bold text-teal-700 mt-2">
                    {graduating}
                </p> 
            </div>
        </div>
    );
};

export default StatsPanel;