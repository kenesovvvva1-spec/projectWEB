import {createContext,useContext,useState,useEffect,useCallback,type ReactNode} from 'react';
import {ui,type TranslationKey,type Language} from './i18n';
import {STORAGE_KEY,initialSave,parseSave,discoverItem,type Save} from './progress';
interface AppContext {save:Save; update:(fn:(s:Save)=>Save)=>void; t:(key:TranslationKey)=>string; language:Language; toggleFavorite:(key:string)=>void; discover:(type:'place'|'story'|'artifact',id:string)=>void; storageFailed:boolean;}
const Context=createContext<AppContext|null>(null);
export function HeritageProvider({children}:{children:ReactNode}) {
 const [save,setSave]=useState<Save>(initialSave);const [ready,setReady]=useState(false);const [storageFailed,setStorageFailed]=useState(false);
 useEffect(()=>{try{setSave(parseSave(localStorage.getItem(STORAGE_KEY)));}catch{setStorageFailed(true);}setReady(true);},[]);
 useEffect(()=>{if(!ready)return;try{localStorage.setItem(STORAGE_KEY,JSON.stringify(save));}catch{setStorageFailed(true);}document.documentElement.lang=save.language;document.documentElement.classList.toggle('dark',save.theme==='dark');document.documentElement.classList.toggle('reduce-motion',save.reducedMotion);document.documentElement.style.setProperty('--reading-size',`${save.fontSize}px`);},[save,ready]);
 const update=useCallback((fn:(s:Save)=>Save)=>setSave(fn),[]);
 const toggleFavorite=useCallback((key:string)=>setSave(s=>({...s,favorites:s.favorites.includes(key)?s.favorites.filter(k=>k!==key):[...s.favorites,key]})),[]);
 const discover=useCallback((type:'place'|'story'|'artifact',id:string)=>setSave(s=>discoverItem(s,type,id)),[]);
 return <Context.Provider value={{save,update,t:key=>ui[key][save.language],language:save.language,toggleFavorite,discover,storageFailed}}>{children}</Context.Provider>;
}
export function useHeritage(){const context=useContext(Context);if(!context)throw new Error('HeritageProvider is required');return context;}
