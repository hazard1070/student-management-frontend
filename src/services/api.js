// API Configuration

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const api = {
  async getAllStudents(page = 1, limit = 7, search = '') {
    const response = await fetch(`${API_BASE}/students?page=${page}&limit=${limit}&search=${search}`);
    if (!response.ok) throw new Error('Failed to fetch students');
    return response.json();
  },
  
  async getStudent(id) {
    const response = await fetch(`${API_BASE}/students/${id}`);
    if (!response.ok) throw new Error('Student not found');
    return response.json();
  },
  
  async createStudent(studentData) {
    const response = await fetch(`${API_BASE}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(studentData)
    });
    const data = await response.json();
    if (!response.ok) throw data;
    return data;
  },
  
  async updateStudent(id, studentData) {
    const response = await fetch(`${API_BASE}/students/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(studentData)
    });
    const data = await response.json();
    if (!response.ok) throw data;
    return data;
  },
  
  async deleteStudent(id) {
    const response = await fetch(`${API_BASE}/students/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete student');
    return response.json();
  }
};