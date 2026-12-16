import type { GradeBook, Score, Student, Subject, SubjectScore } from '../types';
import { getSummativeFields } from './assessments';

export function roundScore(value: number): number {
  return Math.round(value * 10) / 10;
}

export function average(values: Array<Score | undefined>): number | null {
  const valid = values.filter((value): value is number => typeof value === 'number' && Number.isFinite(value));
  if (!valid.length) return null;
  return roundScore(valid.reduce((total, value) => total + value, 0) / valid.length);
}

export function getFormativeAverage(score?: SubjectScore): number | null {
  return average(Object.values(score?.formative ?? {}));
}

export function getSummativeAverage(score?: SubjectScore): number | null {
  return average(Object.values(score?.summative ?? {}));
}

export function getFinalGrade(score?: SubjectScore): number | null {
  if (!score) return null;
  const result = average([getFormativeAverage(score), getSummativeAverage(score)]);
  return result === 0 ? null : result;
}

export function getSubjectNarrative(subject: Subject, score?: SubjectScore) {
  if (!score) return null;
  const assessed = subject.objectives
    .map((objective) => ({ objective, value: score.formative[objective.id] }))
    .filter((item): item is { objective: Subject['objectives'][number]; value: number } => typeof item.value === 'number');

  if (!assessed.length) return null;

  const highest = assessed.reduce((best, item) => (item.value > best.value ? item : best));
  const lowest = assessed.reduce((lowestItem, item) => (item.value < lowestItem.value ? item : lowestItem));
  const highestDescription = highest.objective.description.replace(/\.+$/, '');
  const lowestDescription = lowest.objective.description.replace(/\.+$/, '');

  return {
    strength: `Menunjukkan penguasaan dalam ${highestDescription.charAt(0).toLowerCase()}${highestDescription.slice(1)}`,
    improvement: `Perlu bimbingan dalam ${lowestDescription.charAt(0).toLowerCase()}${lowestDescription.slice(1)}`,
  };
}

export function getStudentAverage(studentId: string, subjects: Subject[], grades: GradeBook): number | null {
  return average(subjects.map((subject) => getFinalGrade(grades[studentId]?.[subject.id])));
}

export function getClassSubjectAverage(subjectId: string, students: Student[], grades: GradeBook): number | null {
  return average(students.map((student) => getFinalGrade(grades[student.id]?.[subjectId])));
}

export interface RankedStudent {
  studentId: string;
  total: number;
  average: number | null;
  rank: number | null;
}

export function getClassRanking(students: Student[], subjects: Subject[], grades: GradeBook): RankedStudent[] {
  const rows = students.map((student) => {
    const finals = subjects
      .map((subject) => getFinalGrade(grades[student.id]?.[subject.id]))
      .filter((value): value is number => value !== null);
    const total = roundScore(finals.reduce((sum, value) => sum + value, 0));
    return { studentId: student.id, total, average: average(finals), hasGrades: total > 0 };
  });

  return rows
    .map((row) => ({
      studentId: row.studentId,
      total: row.total,
      average: row.average,
      rank: row.hasGrades ? rows.filter((candidate) => candidate.total > row.total).length + 1 : null,
    }))
    .sort((a, b) => b.total - a.total);
}

export function getGradeCompletion(students: Student[], subjects: Subject[], grades: GradeBook): number {
  let filled = 0;
  let expected = 0;

  students.forEach((student) => {
    subjects.forEach((subject) => {
      const score = grades[student.id]?.[subject.id];
      const fields = [...subject.objectives.map((objective) => objective.id), ...getSummativeFields(subject).map((field) => field.key)];
      fields.forEach((key) => {
        expected += 1;
        const value = score?.formative[key] ?? score?.summative[key];
        if (typeof value === 'number') filled += 1;
      });
    });
  });

  return expected ? Math.round((filled / expected) * 100) : 0;
}

export function formatScore(value: number | null | undefined): string {
  return value === null || value === undefined ? '—' : value.toFixed(1).replace('.0', '');
}
