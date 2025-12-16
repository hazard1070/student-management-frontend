import React, { useState, useEffect } from 'react';
import { Search, Eye, Trash2, Plus } from 'lucide-react';
import { api } from '../services/api';
import Header from './Header';
import Footer from './Footer';
import AddStudentModal from './AddStudentModal';

const StudentsPage = ({ onNavigate }) => {
  const [students, setStudents] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, [currentPage, searchTerm]);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const data = await api.getAllStudents(currentPage, 7, searchTerm);
      setStudents(data.students);
      setTotalPages(data.pagination.totalPages);
      setError(null);
    } catch (err) {
      setError('Failed to load students. Please check if the backend server is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await api.deleteStudent(id);
        fetchStudents();
      } catch (err) {
        alert('Failed to delete student');
        console.error(err);
      }
    }
  };

  const handleAddStudent = async (newStudent) => {
    try {
      await api.createStudent(newStudent);
      setShowAddModal(false);
      fetchStudents();
    } catch (err) {
      throw err;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onNavigate={onNavigate} 
        showNavigation={true} 
        showGetStarted={false}
        onAddStudent={() => setShowAddModal(true)}
      />

      <div className="px-8 py-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-green-500">All students</h1>
            <div className="flex gap-4 items-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="pl-10 pr-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent w-64"
                />
              </div>
              <button 
                onClick={() => setShowAddModal(true)}
                className="px-6 py-2.5 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center gap-2 font-medium shadow-lg shadow-green-200 transition-all"
              >
                <Plus className="w-5 h-5" />
                Add Student
              </button>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              {error}
            </div>
          )}

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
              <p className="mt-4 text-gray-600">Loading students...</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-4 px-4 font-semibold text-gray-700">User name</th>
                      <th className="text-left py-4 px-4 font-semibold text-gray-700">Student ID</th>
                      <th className="text-left py-4 px-4 font-semibold text-gray-700">Enrollment date</th>
                      <th className="text-left py-4 px-4 font-semibold text-gray-700">Status</th>
                      <th className="text-left py-4 px-4 font-semibold text-gray-700">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student, index) => (
                      <tr key={student.id} className={`border-b border-gray-100 hover:bg-green-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            {student.profile_picture ? (
                              <img 
                                src={student.profile_picture} 
                                alt={`${student.first_name} ${student.last_name}`}
                                className="w-12 h-12 rounded-full object-cover border-2 border-gray-200 shadow-sm"
                              />
                            ) : (
                              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold shadow-sm">
                                {student.first_name?.[0]}{student.last_name?.[0]}
                              </div>
                            )}
                            <span className="font-medium text-gray-800">{student.first_name} {student.last_name}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-gray-600 font-medium">{student.student_id}</td>
                        <td className="py-4 px-4 text-gray-600">
                          {new Date(student.enrollment_date).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                            student.status === 'Enrolled' || student.status === 'Active'
                              ? 'bg-green-100 text-green-700'
                              : student.status === 'Graduated'
                              ? 'bg-blue-100 text-blue-700'
                              : student.status === 'Suspended'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-red-100 text-red-700'
                          }`}>
                            {student.status}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex gap-2">
                            <button 
                              onClick={() => onNavigate('details', student)}
                              className="p-2 hover:bg-green-100 rounded-lg transition-colors group"
                              title="View Details"
                            >
                              <Eye className="w-5 h-5 text-green-500 group-hover:text-green-600" />
                            </button>
                            <button 
                              onClick={() => handleDelete(student.id)}
                              className="p-2 hover:bg-red-100 rounded-lg transition-colors group"
                              title="Delete Student"
                            >
                              <Trash2 className="w-5 h-5 text-red-500 group-hover:text-red-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-10 h-10 rounded-lg font-medium transition-all ${
                        currentPage === page
                          ? 'bg-green-500 text-white shadow-lg shadow-green-200'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <Footer />

      {showAddModal && (
        <AddStudentModal 
          onClose={() => setShowAddModal(false)} 
          onAdd={handleAddStudent}
        />
      )}
    </div>
  );
};

export default StudentsPage;