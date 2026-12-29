import type { ErrorReason, ExamType, MistakeEntry } from '$lib/types/mistake';
import { repository } from '$lib/services/storage';
class MistakeStore {
  entries = $state<MistakeEntry[]>([]); query=$state(''); exam=$state<ExamType|'Tümü'>('Tümü'); subject=$state('Tümü'); reason=$state<ErrorReason|'Tümü'>('Tümü'); status=$state<'Tümü'|'Çözüldü'|'Açık'>('Tümü'); ready=$state(false);
  filtered=$derived(this.entries.filter(x=>(this.exam==='Tümü'||x.exam===this.exam)&&(this.subject==='Tümü'||x.subject===this.subject)&&(this.reason==='Tümü'||x.reason===this.reason)&&(this.status==='Tümü'||(this.status==='Çözüldü'?x.resolved:!x.resolved))&&(`${x.topic} ${x.subject} ${x.source} ${x.note}`.toLocaleLowerCase('tr').includes(this.query.toLocaleLowerCase('tr')))));
  stats=$derived({total:this.entries.length,open:this.entries.filter(x=>!x.resolved).length,done:this.entries.filter(x=>x.resolved).length,topSubject:this.top(this.entries.map(x=>x.subject)),topReason:this.top(this.entries.map(x=>x.reason))});
  private top(xs:string[]) { const counts=new Map<string,number>(); xs.forEach(x=>counts.set(x,(counts.get(x)??0)+1)); return [...counts].sort((a,b)=>b[1]-a[1])[0]?.[0]??'—'; }
  async load(){this.entries=await repository.list();this.ready=true;}
  async upsert(entry:MistakeEntry){await repository.save(entry);this.entries=await repository.list();}
  async remove(id:string){await repository.remove(id);this.entries=this.entries.filter(x=>x.id!==id);}
  async toggle(id:string){const x=this.entries.find(e=>e.id===id);if(x) await this.upsert({...x,resolved:!x.resolved});}
}
export const mistakes=new MistakeStore();
