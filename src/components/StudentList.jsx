import React from 'react';
import { Eye, Trash2 } from 'lucide-react';
import ProfileAvatar from '../pages/ProfileAvatar';

const StudentList = ({ students, onDelete, onView }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr>
            <th>Name</th>
            <th>Student ID</th>
            <th>Enrollment</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td>
                <div className="flex items-center gap-3">
                  <ProfileAvatar 
                    src={student.profile_picture} 
                    firstName={student.first_name} 
                    lastName={student.last_name} 
                  />
                  <span>{student.first_name} {student.last_name}</span>
                </div>
              </td>
              <td>{student.student_id}</td>
              <td>{new Date(student.enrollment_date).toLocaleDateString()}</td>
              <td>{student.status}</td>
              <td className="flex gap-2">
                <button onClick={() => onView(student)}>
                  <Eye />
                </button>
                <button onClick={() => onDelete(student.id)}>
                  <Trash2 />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;
