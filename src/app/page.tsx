/**
 * File: page.tsx
 * Author: Alyssa DaCosta
 * Date: November 27, 2026
 * This file defines the main page of the student portal. 
 * The component does not receive any props. 
 * It imports and renders the StudentPortal component
 * The output is the application's single main page.
 */

// Imports
import StudentPortal from "@/components/StudentPortal";

// Page component
const Home = () => {
  return (
    <StudentPortal />
  );
};

export default Home;