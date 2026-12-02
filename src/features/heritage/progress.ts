import { z } from 'zod';
import { places } from './data';
const schema = z.object({
 version:z.literal(1), language:z.enum(['kk','en','ru']), theme:z.enum(['light','dark']), fontSize:z.number().min(14).max(22), reducedMotion:z.boolean(),
 favorites:z.array(z.string()), discovered:z.array(z.string()), read:z.array(z.string()), collected:z.array(z.string()),
 awards:z.array(z.object({id:z.string(),value:z.number().nonnegative()})),
 quizHistory:z.array(z.object({id:z.string(),score:z.number().min(0).max(15),total:z.literal(15),date:z.string()})),
 reading:z.record(z.string(),z.number().min(0).max(100)),
});
export type Save = z.infer<typeof schema>;
export const STORAGE_KEY='tamyr-heritage-v1';
export const initialSave=():Save=>({version:1,language:'kk',theme:'light',fontSize:16,reducedMotion:false,favorites:[],discovered:[],read:[],collected:[],awards:[],quizHistory:[],reading:{}});
export const parseSave=(raw:string|null):Save=>{try {return schema.parse(JSON.parse(raw ?? 'null'));}catch{return initialSave();}};
export const points=(save:Save)=>save.awards.reduce((sum,a)=>sum+a.value,0);
export const level=(save:Save)=>Math.floor(points(save)/100)+1;
export function award(save:Save,id:string,value:number):Save {return save.awards.some(a=>a.id===id)?save:{...save,awards:[...save.awards,{id,value}]};}
export function discoverItem(save:Save,type:'place'|'story'|'artifact',id:string):Save {
 const key=type==='place'?'discovered':type==='story'?'read':'collected';
 if(save[key].includes(id))return save;
 const updated={...save,[key]:[...save[key],id],...(type==='story'?{reading:{...save.reading,[id]:100}}:{})};
 return award(updated,`${type}:${id}`,type==='place'?20:type==='story'?15:10);
}
export function completeQuiz(save:Save,id:string,correctIds:string[]):Save {
 if(save.quizHistory.some(q=>q.id===id))return save;
 let updated={...save,quizHistory:[...save.quizHistory,{id,score:correctIds.length,total:15 as const,date:new Date().toISOString()}]};
 for(const q of correctIds)updated=award(updated,`quiz:${q}`,5);
 return award(updated,'quiz:completion',30);
}
export function achievementProgress(save:Save) {return [
 {key:'firstDiscovery' as const,desc:'firstDiscoveryDesc' as const,current:save.discovered.length,target:1},
 {key:'kazakhstanExplorer' as const,desc:'kazakhstanExplorerDesc' as const,current:save.discovered.length,target:12},
 {key:'storyKeeper' as const,desc:'storyKeeperDesc' as const,current:save.read.length,target:3},
 {key:'scholar' as const,desc:'scholarDesc' as const,current:points(save),target:500},
 {key:'artifactCollector' as const,desc:'artifactCollectorDesc' as const,current:save.collected.length,target:5},
 {key:'quizMaster' as const,desc:'quizMasterDesc' as const,current:Math.max(0,...save.quizHistory.map(q=>q.score)),target:12},
 {key:'regionalExplorer' as const,desc:'regionalExplorerDesc' as const,current:new Set(places.filter(p=>save.discovered.includes(p.id)).map(p=>p.region)).size,target:3},
 ];}
