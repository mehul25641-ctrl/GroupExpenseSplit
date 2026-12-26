"use strict";
const $=id=>document.getElementById(id);
const fmt=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR"}).format(n/100);
let summary="";
function clear(){summary="";$("copy").disabled=true;$("settlements").replaceChildren();$("balances").replaceChildren();$("total").textContent=fmt(0);$("status").textContent="";}
function calculate(){
  clear();
  try{
    const names=$("members").value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
    const expenses=$("expenses").value.split(/\r?\n/).filter(x=>x.trim()).map(line=>{const i=line.lastIndexOf(",");if(i<1)throw new Error("Use payer, amount on each expense line");return{payer:line.slice(0,i).trim(),amount:line.slice(i+1).trim()};});
    const r=GroupExpenseSplit.splitExpenses(names,expenses);
    $("total").textContent=fmt(r.total);
    const list=document.createElement("ul");
    const lines=r.transfers.map(t=>t.from+" → "+t.to+": "+fmt(t.amount));
    if(!lines.length)lines.push("Everyone is settled.");
    for(const line of lines){const li=document.createElement("li");li.textContent=line;list.append(li);}
    $("settlements").append(list);
    const table=$("balances");
    [["Member","Paid","Share","Balance"],...r.balances.map(x=>[x.name,fmt(x.paid),fmt(x.share),fmt(x.balance)])].forEach((row,i)=>{const tr=document.createElement("tr");row.forEach(v=>{const cell=document.createElement(i?"td":"th");cell.textContent=v;tr.append(cell);});table.append(tr);});
    summary="Total: "+fmt(r.total)+"\n"+lines.join("\n");
    $("copy").disabled=false;$("status").textContent="Calculated for "+names.length+" members.";
  }catch(e){$("status").textContent=e.message;}
}
["members","expenses"].forEach(id=>$(id).addEventListener("input",clear));
$("sample").onclick=()=>{$("members").value="Asha\nRavi\nDev";$("expenses").value="Asha,1200\nRavi,450";calculate();};
$("calculate").onclick=calculate;
$("copy").onclick=async()=>{try{await navigator.clipboard.writeText(summary);$("status").textContent="Summary copied.";}catch{$("status").textContent="Clipboard unavailable. Select and copy the settlement text manually.";}};
