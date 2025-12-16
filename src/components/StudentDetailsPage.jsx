import React, { useState } from 'react';
import { Search, ArrowLeft, Mail } from 'lucide-react';
import { api } from '../services/api';
import AddStudentModal from './AddStudentModal';

const StudentDetailsPage = ({ student, onNavigate }) => {
  const [showEditModal, setShowEditModal] = useState(false);
  const [currentStudent, setCurrentStudent] = useState(student);

  const handleEdit = async (updatedData) => {
    try {
      const result = await api.updateStudent(currentStudent.id, updatedData);
      setCurrentStudent(result.student);
      setShowEditModal(false);
    } catch (err) {
      throw err;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-8 py-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">S</span>
          </div>
          <span className="font-bold text-gray-800">STUDENTSYNC</span>
        </div>
      </header>

      <div className="px-8 py-8 max-w-5xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h1 className="text-2xl font-bold">Welcome</h1>
                <p className="text-gray-500 text-sm">
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    day: 'numeric', 
                    month: 'long', 
                    year: 'numeric' 
                  })}
                </p>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search"
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>
            <div className="h-16 bg-gradient-to-r from-green-400 to-green-300 rounded-lg"></div>
          </div>

          <div className="p-6">
            <div className="flex items-start gap-6 mb-8">
              {currentStudent.profile_picture ? (
                <img 
                  src={currentStudent.profile_picture} 
                  alt={`${currentStudent.first_name} ${currentStudent.last_name}`}
                  className="w-24 h-24 rounded-full object-cover border-4 border-gray-200 shadow-lg"
                />
              ) : (
                <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                  {currentStudent.first_name?.[0]}{currentStudent.last_name?.[0]}
                </div>
              )}
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold">
                      {currentStudent.first_name} {currentStudent.last_name}
                    </h2>
                    <p className="text-gray-500">{currentStudent.email}</p>
                  </div>
                  <button 
                    onClick={() => setShowEditModal(true)}
                    className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                  >
                    Edit
                  </button>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-gray-500 mb-1">First Name</label>
                <div className="px-4 py-3 bg-gray-50 rounded-lg">
                  {currentStudent.first_name}
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-500 mb-1">Last Name</label>
                <div className="px-4 py-3 bg-gray-50 rounded-lg">
                  {currentStudent.last_name}
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-500 mb-1">Student Id</label>
                <div className="px-4 py-3 bg-gray-50 rounded-lg">
                  {currentStudent.student_id}
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-500 mb-1">Email</label>
                <div className="px-4 py-3 bg-gray-50 rounded-lg">
                  {currentStudent.email}
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-500 mb-1">Date of Birth</label>
                <div className="px-4 py-3 bg-gray-50 rounded-lg">
                  {new Date(currentStudent.date_of_birth).toLocaleDateString()}
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-500 mb-1">Contact Number</label>
                <div className="px-4 py-3 bg-gray-50 rounded-lg">
                  {currentStudent.contact_number}
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm text-gray-500 mb-1">Enrollment Date</label>
                <div className="px-4 py-3 bg-gray-50 rounded-lg">
                  {new Date(currentStudent.enrollment_date).toLocaleDateString()}
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm text-gray-500 mb-1">Status</label>
                <div className="px-4 py-3 bg-gray-50 rounded-lg">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    currentStudent.status === 'Enrolled' || currentStudent.status === 'Active' 
                      ? 'bg-green-100 text-green-700' 
                      : currentStudent.status === 'Graduated'
                      ? 'bg-blue-100 text-blue-700'
                      : currentStudent.status === 'Suspended'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {currentStudent.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="font-bold mb-4">My email Address</h3>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <Mail className="w-5 h-5 text-green-500" />
                <div>
                  <p className="font-medium">{currentStudent.email}</p>
                  <p className="text-sm text-gray-500">1 month ago</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => onNavigate('students')}
              className="mt-8 flex items-center gap-2 text-green-500 hover:text-green-600"
            >
              <ArrowLeft className="w-4 h-4" />
              Go back
            </button>
          </div>
        </div>
      </div>

      {showEditModal && (
        <AddStudentModal 
          student={currentStudent}
          onClose={() => setShowEditModal(false)} 
          onAdd={handleEdit}
        />
      )}
    </div>
  );
};

export default StudentDetailsPage;