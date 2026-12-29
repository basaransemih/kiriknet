import type { MistakeEntry } from '$lib/types/mistake';
const KEY = 'kiriknet.mistakes.v1';
export interface MistakeRepository { list(): Promise<MistakeEntry[]>; save(entry: MistakeEntry): Promise<void>; remove(id: string): Promise<void>; replace(entries: MistakeEntry[]): Promise<void>; }
export class LocalStorageRepository implements MistakeRepository {
  private read(): MistakeEntry[] { if (typeof localStorage === 'undefined') return []; try { return JSON.parse(localStorage.getItem(KEY) ?? '[]') as MistakeEntry[]; } catch { return []; } }
  async list() { return this.read(); }
  async save(entry: MistakeEntry) { const all=this.read(); const i=all.findIndex(x=>x.id===entry.id); if(i<0) all.unshift(entry); else all[i]=entry; localStorage.setItem(KEY,JSON.stringify(all)); }
  async remove(id: string) { localStorage.setItem(KEY,JSON.stringify(this.read().filter(x=>x.id!==id))); }
  async replace(entries: MistakeEntry[]) { localStorage.setItem(KEY,JSON.stringify(entries)); }
}
export const repository: MistakeRepository = new LocalStorageRepository();
export async function exportBackup(): Promise<Blob> { return new Blob([JSON.stringify(await repository.list(),null,2)],{type:'application/json'}); }
export async function importBackup(file: File): Promise<number> { const value: unknown=JSON.parse(await file.text()); if(!Array.isArray(value)) throw new Error('Yedek dosyası geçersiz'); await repository.replace(value as MistakeEntry[]); return value.length; }
export async function compressImage(dataUrl: string, maxWidth=1200, quality=.78): Promise<string> { return new Promise((resolve,reject)=>{ const img=new Image(); img.onload=()=>{const scale=Math.min(1,maxWidth/img.width); const c=document.createElement('canvas'); c.width=Math.round(img.width*scale); c.height=Math.round(img.height*scale); c.getContext('2d')?.drawImage(img,0,0,c.width,c.height); resolve(c.toDataURL('image/jpeg',quality));}; img.onerror=()=>reject(new Error('Görsel okunamadı')); img.src=dataUrl; }); }
