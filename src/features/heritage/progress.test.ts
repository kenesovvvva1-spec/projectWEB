import {describe,it,expect} from 'vitest';
import {places,stories,artifacts,questions,matchesSearch} from './data';
import {initialSave,discoverItem,completeQuiz,points,parseSave,achievementProgress} from './progress';
import {languages,ui} from './i18n';
describe('TAMYR content requirements',()=>{
 it('has at least 12 heritage places',()=>expect(places.length).toBeGreaterThanOrEqual(12));
 it('has at least eight complete stories',()=>{expect(stories.length).toBeGreaterThanOrEqual(8);expect(stories.every(s=>s.paragraphs.length>=3)).toBe(true);});
 it('has at least eight artifacts',()=>expect(artifacts.length).toBeGreaterThanOrEqual(8));
 it('has at least 15 questions with four real options and a fixed answer',()=>{expect(questions.length).toBeGreaterThanOrEqual(15);for(const q of questions){expect(q.options).toHaveLength(4);expect(q.options[q.answer]).toBeDefined();}});
 it('contains Kazakh, English, and Russian for all content and UI',()=>{
 const fields=[...Object.values(ui),...places.flatMap(p=>[p.name,p.intro,p.description,p.significance,...p.facts]),...stories.flatMap(s=>[s.name,s.intro,...s.paragraphs]),...artifacts.flatMap(a=>[a.name,a.intro,a.meaning,a.tradition]),...questions.flatMap(q=>[q.question,q.explanation,...q.options])];
 for(const field of fields)for(const lang of languages)expect(field[lang].trim().length).toBeGreaterThan(0);
 });
 it('searches across all three languages',()=>{const place=places.find(p=>p.id==='charyn');if(!place)throw Error('missing charyn');expect(matchesSearch(place,'Шарын')).toBe(true);expect(matchesSearch(place,'Charyn')).toBe(true);expect(matchesSearch(place,'Чарын')).toBe(true);expect(matchesSearch(place,'nonsense123')).toBe(false);});
});
describe('TAMYR progression',()=>{
 it('defaults to Kazakh',()=>expect(initialSave().language).toBe('kk'));
 it('never awards duplicate discovery points',()=>{const s=discoverItem(initialSave(),'place','yasawi');expect(points(s)).toBe(20);expect(points(discoverItem(s,'place','yasawi'))).toBe(20);});
 it('never awards duplicate reading points',()=>{const s=discoverItem(initialSave(),'story','okzhetpes');expect(points(discoverItem(s,'story','okzhetpes'))).toBe(15);});
 it('never awards duplicate artifact points after collection is cleared',()=>{const s=discoverItem(initialSave(),'artifact','dombra');expect(points(discoverItem({...s,collected:[]},'artifact','dombra'))).toBe(10);});
 it('prevents duplicate quiz submission and duplicate question rewards',()=>{const s=completeQuiz(initialSave(),'attempt1',['q1','q2']);expect(points(s)).toBe(40);expect(completeQuiz(s,'attempt1',['q1','q2']).quizHistory).toHaveLength(1);expect(points(completeQuiz(s,'attempt2',['q1','q2']))).toBe(40);});
 it('unlocks achievements only through actions',()=>{expect(achievementProgress(initialSave()).every(a=>a.current<a.target)).toBe(true);const s=discoverItem(initialSave(),'place','yasawi');expect(achievementProgress(s)[0]?.current).toBe(1);});
 it('restores progress while switching languages',()=>{const s={...discoverItem(initialSave(),'place','yasawi'),language:'ru' as const};expect(parseSave(JSON.stringify(s)).discovered).toEqual(['yasawi']);});
 it('recovers safely from corrupt local data',()=>{expect(parseSave('{broken')).toEqual(initialSave());expect(parseSave('{"version":1,"discovered":"not an array"}')).toEqual(initialSave());});
});
