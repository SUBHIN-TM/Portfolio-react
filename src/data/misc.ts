export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

// Every number here should be one you can back up in an interview.
export const stats: Stat[] = [
  { value: 3, suffix: '+', label: 'Years building production apps' },
  { value: 300, suffix: '+', label: 'Employees using my portal daily' },
  { value: 4, suffix: '', label: 'Production systems at Interval Learning' },
  { value: 4, suffix: '', label: 'Full products built on my own' },
];
