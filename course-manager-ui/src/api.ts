import type { Course, Student } from './types';

const API = import.meta.env.VITE_API_URL;

export interface CourseInput {
  title: string;
  credits: number;
}

export interface StudentInput {
  firstName: string;
  lastName: string;
  email: string;
  courseId: number;
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed: ${res.status}`);
  }
  return res.status === 204 ? (undefined as T) : res.json();
}

export const getCourses = () => request<Course[]>('/courses');
export const createCourse = (c: CourseInput) =>
  request<Course>('/courses', { method: 'POST', body: JSON.stringify(c) });
export const updateCourse = (id: number, c: CourseInput) =>
  request<void>(`/courses/${id}`, { method: 'PUT', body: JSON.stringify(c) });
export const deleteCourse = (id: number) =>
  request<void>(`/courses/${id}`, { method: 'DELETE' });

export const getStudents = () => request<Student[]>('/students');
export const createStudent = (s: StudentInput) =>
  request<Student>('/students', { method: 'POST', body: JSON.stringify(s) });
export const updateStudent = (id: number, s: StudentInput) =>
  request<void>(`/students/${id}`, { method: 'PUT', body: JSON.stringify(s) });
export const deleteStudent = (id: number) =>
  request<void>(`/students/${id}`, { method: 'DELETE' });