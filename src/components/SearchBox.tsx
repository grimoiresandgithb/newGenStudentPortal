/**
 * File: SearchBox.tsx
 * Author: Alyssa DaCosta
 * Date: November 28, 2026
 * This component provides a search input for finding students.
 * It receives the current search text and an onSearchChange callback through props.
 * It passes changes in the input value back to the parent component.
 * The output is a controlled text input for searching by student name.
 */

"use client";

// Props interface
interface SearchBoxProps {
    searchText: string;
    onSearchChange: (value: string) => void;
}

// SearchBox component
const SearchBox = ({ searchText, onSearchChange }: SearchBoxProps) => {
    return (
        <div className="mb-4">
            {/* Search label */}
            <label 
                htmlFor="student-search"
                className="block text-sm font-mediummb-2"
            >
                Search students 
            </label>

            {/* Controlled search input */}
            <input 
                id="student-search"
                type="text"
                value={searchText}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search by student name..."
                className="w-full bg-white border-slate-300 rounded-md px-4 py-3 focus:outline-none focus:border-teal-700"
            />
        </div>
    );
};

export default SearchBox;