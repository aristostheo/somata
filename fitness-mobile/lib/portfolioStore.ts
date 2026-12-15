export const portfolioDemo = process.env.EXPO_PUBLIC_PORTFOLIO_DEMO === "1";
export const portfolioUser = { uid: "__demo__", displayName: "Alex Morgan", email: "guest@example.invalid", photoURL: null };
type Row = Record<string, any>;
const dateAt = (n: number) => { const d = new Date(); d.setDate(d.getDate()-n); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; };
const seed = (): Record<string, Row[]> => ({
 profile: [{id:"profile",displayName:portfolioUser.displayName,email:portfolioUser.email,age:28,sex:"male",heightCm:178,weightKg:76,weightUnit:"kg",goal:"maintain",calorieGoal:2400,dailyCaloriesTarget:2400,proteinGoal:145,dailyProteinTarget:145,carbGoal:285,fatGoal:75,stepsGoal:8000,steps:Object.fromEntries(Array.from({length:14},(_,i)=>[dateAt(i),6200+i%5*800])),trainingDaysPerWeek:4,workoutPlace:"gym"}],
 foods: Array.from({length:14},(_,i)=>[
 {id:"oats-"+i,date:dateAt(i),meal:"breakfast",name:"Oats and Greek yogurt",qty:1,unit:"serving",calories:480,protein:28,carbs:65,fat:12},
 {id:"chicken-"+i,date:dateAt(i),meal:"lunch",name:"Chicken rice bowl",qty:1,unit:"serving",calories:650+i%3*40,protein:48,carbs:75,fat:18},
 ...(i ? [{id:"dinner-"+i,date:dateAt(i),meal:"dinner",name:"Pasta and turkey",qty:1,unit:"serving",calories:850+i%4*50,protein:52,carbs:110,fat:25}] : [])
 ]).flat(),
 exercise: [], activity: [],
 workouts: Array.from({length:7},(_,i)=>{
   const day = dateAt(i*2);
   const start = new Date(day+"T17:30:00").getTime();
   const exercises = i%2 ? [["Squat","quads",70],["Romanian Deadlift","hamstrings",55],["Calf Raise","calves",45]] : [["Bench Press","chest",55],["Lat Pulldown","back",45],["Lateral Raise","shoulders",10]];
   return exercises.map(([exercise,primaryMuscle,weight],j)=>({id:"lift-"+i+"-"+j,date:day,exercise,primaryMuscle,sets:3,reps:8,weight:Number(weight)-Math.floor(i/2)*2,notes:"Sample session",sessionId:"sample-session-"+i,sessionTitle:i%2?"Lower body":"Upper body",sessionStartedAt:start,setCreatedAt:start+(j+1)*13*60000,createdAt:start+(j+1)*13*60000}));
 }).flat(),
 workoutTemplates:[{id:"sample-push",name:"Upper body",lastUsedAt:Date.now(),updatedAt:Date.now(),createdAt:Date.now(),items:[{exercise:"Bench Press",sets:3,reps:8,weight:50},{exercise:"Lat Pulldown",sets:3,reps:10,weight:40}]}],
 mealTemplates:[],routines:[],notifications:[]
});
let state=seed();
let seq=0;
const listeners = new Map<string,Set<()=>void>>();
function publish(key:string){listeners.get(key)?.forEach(fn=>fn());}
export function demoRead(key:string,from?:string,to?:string):any[]{return (state[key]||[]).filter(x=>(!from||x.date>=from)&&(!to||x.date<=to)).map(x=>({...x}));}
export function demoWatch(key:string,cb:(rows:any)=>void,from?:string,to?:string){const fn=()=>cb(key==="profile"?{...state.profile[0]}:demoRead(key,from,to));if(!listeners.has(key))listeners.set(key,new Set());listeners.get(key)!.add(fn);fn();return ()=>{listeners.get(key)?.delete(fn);};}
export async function demoAdd(key:string,value:Row):Promise<any>{const id=value.id||"demo-"+(++seq);state[key]=[{...value,id},...(state[key]||[]).filter(x=>x.id!==id)];publish(key);return {id};}
export async function demoPatch(key:string,id:string,patch:Row){state[key]=(state[key]||[]).map(x=>x.id===id?{...x,...patch,id}:x);publish(key);}
export async function demoDelete(key:string,id:string){state[key]=(state[key]||[]).filter(x=>x.id!==id);publish(key);}
export function demoProfile(){return {...state.profile[0]};}
export async function demoSteps(date:string,n:number,add=false){const p=demoProfile();await demoPatch("profile","profile",{steps:{...p.steps,[date]:Math.max(0,Math.floor(n)+(add?(p.steps?.[date]||0):0))}});}
export function resetPortfolio(){state=seed();listeners.forEach((_,key)=>publish(key));}
