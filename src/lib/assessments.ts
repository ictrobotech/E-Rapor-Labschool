import type { Subject } from '../types';

export interface SummativeField {
  key: string;
  label: string;
  group: string;
  kind: 'Tes' | 'Non Tes';
}

export function getSummativeFields(subject: Subject): SummativeField[] {
  const scopeFields = subject.scopes.flatMap((scope, index) => [
    { key: `lm${index + 1}-tes`, label: `LM ${index + 1}`, group: scope, kind: 'Tes' as const },
    { key: `lm${index + 1}-nontes`, label: `LM ${index + 1}`, group: scope, kind: 'Non Tes' as const },
  ]);

  return [
    ...scopeFields,
    { key: 'sts-tes', label: 'STS', group: 'Sumatif Tengah Semester', kind: 'Tes' },
    { key: 'sts-nontes', label: 'STS', group: 'Sumatif Tengah Semester', kind: 'Non Tes' },
    { key: 'sas-tes', label: 'SAS', group: 'Sumatif Akhir Semester', kind: 'Tes' },
    { key: 'sas-nontes', label: 'SAS', group: 'Sumatif Akhir Semester', kind: 'Non Tes' },
  ];
}
