export type Row = { id: number; name: string; quantity: number };
export type TableState = { query: string; descending: boolean; page: number; selected: number[] };
export const initialTable = (): TableState => ({ query: "", descending: false, page: 0, selected: [] });
export const rows: Row[] = [{id:1,name:"Pump housing",quantity:12},{id:2,name:"Shaft",quantity:25},{id:3,name:"Impeller",quantity:8},{id:4,name:"Seal",quantity:40},{id:5,name:"Bearing",quantity:16},{id:6,name:"Flange",quantity:32}];
export function projectTable(state: TableState) {
  const filtered=rows.filter(r=>r.name.toLowerCase().includes(state.query.trim().toLowerCase())).sort((a,b)=>state.descending?b.quantity-a.quantity:a.quantity-b.quantity);
  const pages=Math.max(1,Math.ceil(filtered.length/3)), page=Math.max(0,Math.min(state.page,pages-1));
  return { rows:filtered.slice(page*3,page*3+3),total:filtered.length,pages,page };
}
export function hydrate(state: TableState): TableState { return {...state,selected:[]}; }
export type Role="Planner"|"Reviewer"|"Viewer";
export type Stage="Draft"|"Review"|"Approved";
export type Action="Submit"|"Approve"|"Return";
export function allowed(stage:Stage,role:Role,action:Action) {return (stage==="Draft"&&role==="Planner"&&action==="Submit")||(stage==="Review"&&role==="Reviewer"&&(action==="Approve"||action==="Return"));}
export function transition(stage:Stage,role:Role,action:Action):Stage {return !allowed(stage,role,action)?stage:action==="Submit"?"Review":action==="Approve"?"Approved":"Draft";}
export type Schedule={id:number;machine:string;start:string;end:string};
export const initialSchedule:Schedule[]=[{id:1,machine:"Lathe A",start:"08:00",end:"10:00"},{id:2,machine:"Mill B",start:"10:00",end:"12:00"},{id:3,machine:"Grinder C",start:"13:00",end:"15:00"}];
export function valid(row:Schedule){const time=/^([01]\d|2[0-3]):[0-5]\d$/;return time.test(row.start)&&time.test(row.end)&&row.start<row.end;}
export function dirtyRows(saved:Schedule[],draft:Schedule[]){return draft.filter(r=>!saved.some(s=>s.id===r.id&&s.start===r.start&&s.end===r.end));}
