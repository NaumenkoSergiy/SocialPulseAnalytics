'use strict';
const data=[
 {shortCode:"synthetic_one",videoViewCount:1200,videoViewCountDelta:300,videoViewCountPerHour:12.5,likesCount:80,likesCountDelta:20,commentsCount:12,commentsCountDelta:3,elapsedHours:24,comparisonStatus:"compared"},
 {shortCode:"synthetic_two",videoViewCount:200,videoViewCountDelta:null,videoViewCountPerHour:null,likesCount:null,likesCountDelta:null,commentsCount:null,commentsCountDelta:null,elapsedHours:null,comparisonStatus:"no_baseline"},
 {shortCode:"synthetic_three",videoViewCount:3200,videoViewCountDelta:180,videoViewCountPerHour:7.5,likesCount:140,likesCountDelta:12,commentsCount:16,commentsCountDelta:1,elapsedHours:24,comparisonStatus:"compared"}
];
const keys=["shortCode","videoViewCount","videoViewCountDelta","videoViewCountPerHour","likesCount","likesCountDelta","comparisonStatus"];
const sort=document.querySelector("#sort"),rows=document.querySelector("#rows");
function render(){rows.replaceChildren();for(const row of [...data].sort((a,b)=>(b[sort.value]??-Infinity)-(a[sort.value]??-Infinity))){const tr=document.createElement("tr");for(const key of keys){const td=document.createElement("td");const v=row[key];td.textContent=v==null?"—":typeof v==="number"?v.toLocaleString("en-US"):v;if(key.endsWith("Delta")&&v>0){td.textContent="+"+td.textContent;td.className="positive"}tr.append(td)}rows.append(tr)}}
sort.addEventListener("change",render);render();
document.querySelector("#download").addEventListener("click",()=>{const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=u;a.download="socialpulse-synthetic-example.json";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)});
