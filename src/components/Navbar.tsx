/**
 * File: Navbar.tsx
 * Author: Alyssa DaCosta
 * Date November 27, 2026
 * This component displays the school's navigation bar. 
 * It does not receive any props.
 * It uses anchor links to navigate between sections of the page.
 * The output is a responsive navigation bar containing the school name and three links.
 */

// Navbar component
const Navbar = () => {
    return (
        <nav className="bg-slate-800 text-white px-6 py-4">
            <div className="max-w-6xl mx-auto flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                {/* School branding */}
                <div>
                    <h1 className="text-xl font-bold">
                        New Generation High School 
                    </h1>
                    <p className="text-sm text-slate-300">
                        Student Administration Portal 
                    </p>
                </div>

                {/* Navigation links */}
                <div className="flex flex-wrap gap-4 text-sm">
                    <a href="#overview" className="hover:text-amber-200">
                        Overview 
                    </a>
                    
                    <a href="#students" className="hover:text-amber-200">
                        Students 
                    </a>

                    <a href="#add-student" className="hover:text-amber-200">
                        Add a student 
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;