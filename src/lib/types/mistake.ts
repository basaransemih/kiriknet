export type ExamType = 'TYT' | 'AYT';
export type Subject = string;
export type ErrorReason = 'Dikkat hatası' | 'Bilgi eksiği' | 'İşlem hatası' | 'Yanlış yorum' | 'Zaman yönetimi';
export type CardTheme = 'dark' | 'light' | 'print';
export interface MistakeEntry { id: string; exam: ExamType; subject: Subject; topic: string; source: string; date: string; image?: string; reason: ErrorReason; note: string; resolved: boolean; createdAt: number; }
export const subjects = ['Matematik','Türkçe','Fizik','Kimya','Biyoloji','Tarih','Coğrafya','Felsefe','Geometri'];
export const reasons: ErrorReason[] = ['Dikkat hatası','Bilgi eksiği','İşlem hatası','Yanlış yorum','Zaman yönetimi'];
