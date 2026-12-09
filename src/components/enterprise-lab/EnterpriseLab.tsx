"use client";
import { useState } from "react";
import { initialTable, projectTable, hydrate, allowed, transition, initialSchedule, valid, dirtyRows } from "@/lib/enterprise-lab/model";
import type { TableState, Role, Stage, Action, Schedule } from "@/lib/enterprise-lab/model";
const btn="rounded-lg border border-slate-600 px-3 py-2 text-sm hover:border-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-cyan-300";
const field="rounded-lg border border-slate-700 bg-slate-950 p-2 text-sm";
const cell="border-t border-slate-800 p-3 text-left text-sm";
function TableDemo(){
 const [active,setActive]=useState<"A"|"B">("A"),[isolated,setIsolated]=useState(true);
 const [states,setStates]=useState({A:initialTable(),B:initialTable()}),[shared,setShared]=useState(initialTable);
 const state=isolated?states[active]:shared,result=projectTable(state);
 function update(p:Partial<TableState>){if(isolated)setStates(s=>({...s,[active]:{...s[active],...p}}));else setShared(s=>({...s,...p}));}
 return <div className="space-y-4"><p className="text-sm text-slate-400">Filter A, then open B. Compare independent state with a singleton. Simulated reload clears selected rows but retains filters.</p>
 <div className="flex flex-wrap gap-2"><button className={btn} aria-pressed={isolated} onClick={()=>setIsolated(true)}>Per-table state</button><button className={btn} aria-pressed={!isolated} onClick={()=>setIsolated(false)}>Singleton</button><button className={btn} onClick={()=>{setStates(s=>({A:hydrate(s.A),B:hydrate(s.B)}));setShared(hydrate);}}>Simulate reload</button><button className={btn} onClick={()=>{setStates({A:initialTable(),B:initialTable()});setShared(initialTable());}}>Reset</button></div>
 <div className="flex gap-2">{(["A","B"] as const).map(a=><button key={a} className={btn+(active===a?" bg-cyan-950":"")} aria-pressed={active===a} onClick={()=>setActive(a)}>Workspace {a}</button>)}</div>
 <div className="flex flex-wrap gap-2"><label className="grid gap-1 text-xs">Search<input className={field} value={state.query} onChange={e=>update({query:e.target.value,page:0})}/></label><button className={btn+" self-end"} onClick={()=>update({descending:!state.descending,page:0})}>Quantity: {state.descending?"descending":"ascending"}</button></div>
 <div className="overflow-x-auto"><table className="w-full"><thead><tr>{["Select","Part","Quantity"].map(x=><th key={x} scope="col" className={cell}>{x}</th>)}</tr></thead><tbody>{result.rows.map(r=><tr key={r.id}><td className={cell}><input type="checkbox" aria-label={"Select "+r.name} checked={state.selected.includes(r.id)} onChange={e=>update({selected:e.target.checked?[...state.selected,r.id]:state.selected.filter(id=>id!==r.id)})}/></td><td className={cell}>{r.name}</td><td className={cell}>{r.quantity}</td></tr>)}</tbody></table>{!result.total&&<p>No matches.</p>}</div>
 <div className="flex flex-wrap items-center gap-2"><button className={btn} disabled={!result.page} onClick={()=>update({page:result.page-1})}>Previous</button><span>{result.page+1}/{result.pages}</span><button className={btn} disabled={result.page+1>=result.pages} onClick={()=>update({page:result.page+1})}>Next</button><span className="text-xs text-slate-400">{result.total} matches · {state.selected.length} selected</span></div>
 <details className="rounded-lg bg-slate-950 p-3"><summary className="cursor-pointer text-cyan-300">Inspect state</summary><pre className="overflow-x-auto text-xs">{JSON.stringify(isolated?states:shared,null,2)}</pre></details></div>;
}
function WorkflowDemo(){
 const [role,setRole]=useState<Role>("Planner"),[stage,setStage]=useState<Stage>("Draft"),[log,setLog]=useState<string[]>([]);
 const actions:Action[]=["Submit","Approve","Return"];
 return <div className="space-y-4"><p className="text-sm text-slate-400">Submit as Planner, then switch to Reviewer. Viewer cannot mutate. This is a synthetic UI policy, not server authorization.</p><label className="grid max-w-xs gap-1 text-xs">Role<select className={field} value={role} onChange={e=>setRole(e.target.value as Role)}>{["Planner","Reviewer","Viewer"].map(r=><option key={r}>{r}</option>)}</select></label>
 <div className="grid grid-cols-3 gap-2">{["Draft","Review","Approved"].map(s=><div key={s} aria-current={stage===s?"step":undefined} className={"rounded-xl border p-3 text-center text-sm "+(stage===s?"border-cyan-400 bg-cyan-950":"border-slate-700 text-slate-400")}>{s}</div>)}</div>
 <div className="flex flex-wrap gap-2">{actions.map(a=><button key={a} className={btn} disabled={!allowed(stage,role,a)} onClick={()=>{const next=transition(stage,role,a);if(next!==stage){setLog(old=>[...old,role+": "+stage+" → "+next+" ("+a+")"]);setStage(next);}}}>{a}</button>)}<button className={btn} onClick={()=>{setStage("Draft");setLog([]);}}>Reset</button></div>
 <div className="rounded-xl bg-slate-950 p-4"><h3 className="font-semibold">Decision log</h3><ol aria-live="polite" className="space-y-2 text-sm text-slate-400">{log.length?log.map((l,i)=><li key={i}>{l}</li>):<li>No transitions yet.</li>}</ol></div></div>;
}
function ScheduleDemo(){
 const [saved,setSaved]=useState(initialSchedule),[draft,setDraft]=useState(initialSchedule),[editable,setEditable]=useState(true),[payload,setPayload]=useState<Schedule[]|null>(null);
 const dirty=dirtyRows(saved,draft),invalid=draft.filter(r=>!valid(r));
 function edit(id:number,key:"start"|"end",value:string){setDraft(old=>old.map(r=>r.id===id?{...r,[key]:value}:r));setPayload(null);}
 return <div className="space-y-4"><p className="text-sm text-slate-400">Edit time ranges. Save submits only changed rows in this local simulation. Invalid ranges and view-only mode block saving.</p>
 <label className="flex gap-2 text-sm"><input type="checkbox" checked={editable} onChange={e=>setEditable(e.target.checked)}/>Update permission (simulated)</label>
 <div className="overflow-x-auto"><table className="w-full"><thead><tr>{["Machine","Start","End","Status"].map(x=><th scope="col" className={cell} key={x}>{x}</th>)}</tr></thead><tbody>{draft.map(r=><tr key={r.id}><td className={cell}>{r.machine}</td>{(["start","end"] as const).map(k=><td className={cell} key={k}><input className={field} type="time" aria-label={r.machine+" "+k} aria-invalid={!valid(r)} disabled={!editable} value={r[k]} onChange={e=>edit(r.id,k,e.target.value)}/></td>)}<td className={cell}>{!valid(r)?<span className="text-rose-300">Invalid</span>:dirty.some(d=>d.id===r.id)?<span className="text-amber-300">Dirty</span>:"Saved"}</td></tr>)}</tbody></table></div>
 <div className="flex flex-wrap gap-2"><button className={btn+" bg-cyan-950"} disabled={!editable||!dirty.length||!!invalid.length} onClick={()=>{setPayload(dirty);setSaved(draft.map(r=>({...r})));}}>Save changed rows</button><button className={btn} disabled={!dirty.length} onClick={()=>{if(window.confirm("Discard unsaved changes?")){setDraft(saved.map(r=>({...r})));setPayload(null);}}}>Discard</button><span aria-live="polite" className="text-sm">{dirty.length} changed · {invalid.length} invalid</span></div>
 <div className="rounded-xl bg-slate-950 p-4"><h3 className="font-semibold">Last simulated save payload</h3><pre className="overflow-x-auto text-xs text-cyan-300">{payload?JSON.stringify(payload,null,2):"No save yet."}</pre></div></div>;
}
const demos=[{id:"table",title:"Table state isolation",source:"shared-data-table-ui",Demo:TableDemo},{id:"workflow",title:"Workflow action policy",source:"request-tracking-ui",Demo:WorkflowDemo},{id:"schedule",title:"Editable production schedule",source:"workshop-plan-scheduling-ui",Demo:ScheduleDemo}] as const;
export default function EnterpriseLab(){
 const [active,setActive]=useState<(typeof demos)[number]["id"]>("table");
 return <div dir="ltr" lang="en" className="space-y-5"><div className="grid gap-2 sm:grid-cols-3">{demos.map(d=><button key={d.id} aria-pressed={active===d.id} className={btn+" p-4 text-left "+(active===d.id?"bg-cyan-950 border-cyan-400":"bg-slate-900")} onClick={()=>setActive(d.id)}>{d.title}</button>)}</div>{demos.map(({id,title,source,Demo})=><section key={id} hidden={active!==id} className="rounded-2xl border border-slate-700 bg-slate-900/60 p-4 sm:p-6" aria-label={title}><h2 className="mb-4 text-xl font-bold">{title}</h2><Demo/><a className="mt-5 inline-block text-sm text-cyan-300 underline" href={"https://github.com/mahdidelavarz/ERP-dev-history/blob/main/features/"+source+".md"} target="_blank" rel="noopener noreferrer">Read the documented engineering history</a></section>)}</div>;
}
