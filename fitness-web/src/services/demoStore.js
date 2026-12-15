import { dayKey } from "../utils/date";
export const demoMode = process.env.REACT_APP_PORTFOLIO_DEMO === "1";
export const demoUser = { uid: "portfolio-guest", email: "guest@example.invalid" };
const dateAt = n => { const d = new Date(); d.setDate(d.getDate()-n); return dayKey(d); };
let seq = 0;
const listeners = new Set();
const seed = () => ({
 profile: { email: demoUser.email, sex:"male", age:28, heightCm:178, weightKg:76, weightUnit:"kg", activityLevel:"moderate", goal:"maintain", calorieGoal:2400, proteinGoal:137, carbGoal:290, fatGoal:80 },
 foods: Array.from({length:14},(_,i)=>[
 {id:"oats-"+i,date:dateAt(i),meal:"breakfast",name:"Oats and yogurt",qty:1,unit:"serving",calories:480,protein:28,carbs:65,fat:12},
 {id:"chicken-"+i,date:dateAt(i),meal:"lunch",name:"Chicken rice bowl",qty:1,unit:"serving",calories:650+i%3*40,protein:48,carbs:75,fat:18},
 ...(i ? [{id:"dinner-"+i,date:dateAt(i),meal:"dinner",name:"Pasta and turkey",qty:1,unit:"serving",calories:850+i%4*50,protein:52,carbs:110,fat:25}] : [])
 ]).flat(),
 exercise: Array.from({length:7},(_,i)=>({id:"walk-"+i,date:dateAt(i*2),name:"Walking",calories:180+i*10})),
 workouts: Array.from({length:7},(_,i)=>({id:"lift-"+i,date:dateAt(i*2),exercise:i%2?"Squat":"Bench press",sets:3,reps:8,weight:50+i*2,notes:"Sample session"})),
 mealPresets: [], workoutPresets: []
});
let state=seed();
const publish=()=>listeners.forEach(fn=>fn());
export function resetDemo(){state=seed();publish();}
export function readDemo(key,from,to){return state[key].filter(x=>(!from||x.date>=from)&&(!to||x.date<=to)).map(x=>({...x}));}
export function watchDemo(key,cb,from,to){const fn=()=>cb(key==="profile"?{...state.profile}:readDemo(key,from,to));listeners.add(fn);fn();return ()=>listeners.delete(fn);}
export async function addDemo(key,value){const id="demo-"+(++seq);state[key]=[{...value,id,createdAtMs:Date.now()},...state[key]];publish();return {id};}
export async function updateDemo(key,id,patch){state[key]=state[key].map(x=>x.id===id?{...x,...patch,id}:x);publish();}
export async function deleteDemo(key,id){state[key]=state[key].filter(x=>x.id!==id);publish();}
export async function patchDemoProfile(patch){state.profile={...state.profile,...patch};publish();}
export function groupDemo(rows){const groups={};rows.forEach(x=>{(groups[x.date] ||= {date:x.date,items:[]}).items.push(x);});return Object.values(groups);}
