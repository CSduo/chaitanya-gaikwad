"use client";
import {useState} from "react";
export function StudyFilter({records,children}:{records:{industry:string;type:string}[];children:React.ReactNode[]}){
 const [filter,setFilter]=useState("All");
 const options=["All",...new Set(records.map(r=>r.type)),...new Set(records.map(r=>r.industry))];
 const indices=records.map((r,i)=>filter==="All"||filter===r.type||filter===r.industry?i:-1).filter(i=>i>=0)
 return <><div className="filter-list" aria-label="Filter studies">{options.map(o=><button key={o} onClick={()=>setFilter(o)} aria-pressed={o===filter}>{o}</button>)}</div>
 <p aria-live="polite" className="my-6 text-sm">{indices.length} {indices.length===1?"study":"studies"}</p><div className="grid gap-10 md:grid-cols-2">{indices.map(i=><div key={i} className="min-w-0">{children[i]}</div>)}</div></>
}
