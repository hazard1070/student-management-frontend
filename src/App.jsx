import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import StudentsPage from './components/StudentsPage';
import StudentDetailsPage from './components/StudentDetailsPage';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [selectedStudent, setSelectedStudent] = useState(null);

  const handleNavigate = (page, student = null) => {
    setCurrentPage(page);
    if (student) setSelectedStudent(student);
  };

  return (
    <div>
      {currentPage === 'landing' && (
        <LandingPage onNavigate={handleNavigate} />
      )}
      {currentPage === 'students' && (
        <StudentsPage onNavigate={handleNavigate} />
      )}
      {currentPage === 'details' && selectedStudent && (
        <StudentDetailsPage 
          student={selectedStudent} 
          onNavigate={handleNavigate}
        />
      )}
    </div>
  );
}

export default App;