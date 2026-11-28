/**
 * File: Footer.tsx
 * Author: Alyssa DaCosta
 * Date: November 27, 2026
 * This component displays the school's contact information.
 * It does not receive any props.
 * It organizes the school name and contact details using Tailwind CSS.
 * The output is a responsive footer displayed at the bottom of the page.
 */

// Footer component
const Footer = () => {
    return (
        <footer className="bg-slate-800 text-white px-6 py-8">
            <div className="max-w-6xl mx-auto flex flex-col gap-4 md:flex-row md:justify-between">

                {/* School information */}
                <div>
                    <h2 className="text-lg font-bold">
                        New Generation High School 
                    </h2>

                    <p className="text-sm text-slate-300">
                        Student Administration Portal 
                    </p>
                </div>

                {/* Contact information */}
                <div className="text-sm text-slate-300">
                    <p>123 Learning Avenue</p>
                    <p>Calgary, Alberta</p>
                    <p>Phone: 403-555-0100</p>
                    <p>Email: office@example.com</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;