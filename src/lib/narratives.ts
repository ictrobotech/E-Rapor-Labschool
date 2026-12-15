import type { ExtraLevel } from '../types';

export const extraLevels: ExtraLevel[] = ['Cukup Berkembang', 'Mulai Berkembang', 'Berkembang', 'Sangat Berkembang'];

export function makeExtraDescription(studentName: string, activityName: string, level: ExtraLevel): string {
  const firstName = studentName.split(' ')[0];
  const narratives: Record<ExtraLevel, string> = {
    'Cukup Berkembang': `${firstName} menunjukkan partisipasi awal dalam kegiatan ${activityName} dan masih memerlukan bimbingan untuk mengembangkan keterampilan serta kerja sama.`,
    'Mulai Berkembang': `${firstName} mulai aktif mengikuti kegiatan ${activityName}, menunjukkan kemauan belajar, dan mulai melaksanakan peran dengan bimbingan.`,
    'Berkembang': `${firstName} berpartisipasi aktif dalam kegiatan ${activityName}, menunjukkan keterampilan yang berkembang, disiplin, dan mampu bekerja sama dengan baik.`,
    'Sangat Berkembang': `${firstName} menunjukkan kemampuan yang sangat baik dalam kegiatan ${activityName}, berperan aktif, mandiri, konsisten, dan menjadi teladan bagi teman.`,
  };
  return narratives[level];
}
