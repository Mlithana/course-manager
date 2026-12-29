export interface Course {
  id: number;
  title: string;
  credits: number;
  studentCount: number;
}

export interface Student {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  courseId: number;
  courseTitle: string | null;
}