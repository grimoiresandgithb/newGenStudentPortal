/**
 * File: students.ts
 * Author: Alyssa DaCosta
 * Date: November 27, 2026
 * This file defines the structure of a student record. It does not receive any external inputs.
 * It stores sample student records using the Student interface.
 * The interface and student array are exported for use in other components.
 */

// Student interface
export interface Student {
    id: number;
    firstName: string;
    lastName: string;
    grade: number;
    average: number;
}

// Initial student data
export const students: Student[] = [
    {
        id: 1,
        firstName: "Zara",
        lastName: "Ahmed",
        grade: 12,
        average: 92,
    },
    {
        id: 2,
        firstName: "Oliver",
        lastName: "Bennett",
        grade: 9,
        average: 76,
    },
    {
        id: 3,
        firstName: "Maya",
        lastName: "Chen",
        grade: 10,
        average: 88,
    },
    {
        id: 4,
        firstName: "Noah",
        lastName: "Clarke",
        grade: 11,
        average: 72,
    },
    {
        id: 5,
        firstName: "Amelia",
        lastName: "Patel",
        grade: 12,
        average: 68,
    },
    {
        id: 6,
        firstName: "Lucas",
        lastName: "Martin",
        grade: 9,
        average: 68,
    },
    {
        id: 7,
        firstName: "Isla",
        lastName: "Wilson",
        grade: 10,
        average: 68,
    },
    {
        id: 8,
        firstName: "Ethan",
        lastName: "Park",
        grade: 11,
        average: 80,
    },
];