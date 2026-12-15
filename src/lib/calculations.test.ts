import { describe, expect, it } from 'vitest';
import { average, getClassRanking, getFinalGrade, getGradeCompletion, getSubjectNarrative } from './calculations';
import { getSummativeFields } from './assessments';
import type { GradeBook, Student, Subject } from '../types';

const students: Student[] = [
  { id: 's1', name: 'Siswa Satu', nis: '001', nisn: '0000000001' },
  { id: 's2', name: 'Siswa Dua', nis: '002', nisn: '0000000002' },
] as Student[];

const subject: Subject = {
  id: 'mat', name: 'Matematika', shortName: 'MTK', color: '#000', teacher: 'Guru',
  objectives: [
    { id: 'tp1', description: 'Menyelesaikan operasi aljabar.' },
    { id: 'tp2', description: 'Menganalisis pola bilangan.' },
  ],
  scopes: ['Aljabar', 'Pola bilangan'],
};

describe('kalkulasi nilai rapor', () => {
  it('mengabaikan nilai kosong dan membulatkan satu desimal', () => {
    expect(average([80, null, 83, undefined])).toBe(81.5);
    expect(average([null, undefined])).toBeNull();
  });

  it('menghitung nilai akhir dari rata-rata formatif dan sumatif', () => {
    expect(getFinalGrade({ formative: { tp1: 80, tp2: 90 }, summative: { tes: 70, nontes: 90 } })).toBe(82.5);
  });

  it('menggunakan TP tertinggi dan terendah untuk narasi', () => {
    const narrative = getSubjectNarrative(subject, { formative: { tp1: 95, tp2: 78 }, summative: {} });
    expect(narrative?.strength).toContain('menyelesaikan operasi aljabar');
    expect(narrative?.improvement).toContain('menganalisis pola bilangan');
  });

  it('membentuk tes dan non tes untuk setiap materi serta SAS', () => {
    const fields = getSummativeFields(subject);
    expect(fields).toHaveLength(6);
    expect(fields.filter((field) => field.label === 'SAS')).toHaveLength(2);
  });

  it('memberi peringkat yang sama untuk jumlah nilai yang sama', () => {
    const grades: GradeBook = {
      s1: { mat: { formative: { tp1: 90, tp2: 90 }, summative: { tes: 90 } } },
      s2: { mat: { formative: { tp1: 90, tp2: 90 }, summative: { tes: 90 } } },
    };
    expect(getClassRanking(students, [subject], grades).map((row) => row.rank)).toEqual([1, 1]);
  });


  it('tidak memberi peringkat ketika seluruh nilai kosong atau nol', () => {
    const emptyGrades: GradeBook = {
      s1: { mat: { formative: { tp1: null, tp2: null }, summative: {} } },
      s2: { mat: { formative: { tp1: 0, tp2: 0 }, summative: { tes: 0 } } },
    };
    expect(getClassRanking(students, [subject], emptyGrades).map((row) => row.rank)).toEqual([null, null]);
  });

  it('menghitung kelengkapan dari seluruh komponen yang diharapkan', () => {
    const grades: GradeBook = {
      s1: { mat: { formative: { tp1: 90, tp2: null }, summative: {} } },
      s2: { mat: { formative: { tp1: 80, tp2: 85 }, summative: {} } },
    };
    expect(getGradeCompletion(students, [subject], grades)).toBe(19);
  });
});
