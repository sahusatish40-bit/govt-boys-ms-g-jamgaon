/* Environment MCQ practice: source workbook, 100 questions, 1 mark each. */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const root=$("environmentSection");
if(!root)return;
const packed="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";
async function loadBank(){
 if(!("DecompressionStream" in window)) throw new Error("इस ब्राउज़र में प्रश्न बैंक खोलने की सुविधा उपलब्ध नहीं है। कृपया Chrome अपडेट करें।");
 const bytes=Uint8Array.from(atob(packed),c=>c.charCodeAt(0));
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
 const raw=await new Response(stream).text();
 return JSON.parse(raw).map(r=>({id:r[0],grade:r[1],area:r[2],q:r[3],options:r.slice(4,8),answer:r[8],answerText:r[9]}));
}
const start=$("envStart"),status=$("envStatus"),filter=$("envGrade"),exam=$("envExam"),result=$("envResult");
let bank=[],questions=[],answers={},pos=0,finished=false;
function showStatus(t){status.textContent=t}
loadBank().then(items=>{bank=items;showStatus("प्रश्न बैंक तैयार · कुल 100 प्रश्न · प्रत्येक प्रश्न 1 अंक");start.disabled=false;updateCount()}).catch(e=>showStatus("प्रश्न बैंक लोड नहीं हुआ: "+e.message));
function updateCount(){const n=filter.value==="all"?bank.length:bank.filter(q=>q.grade===filter.value).length;$("envCount").textContent=n+" प्रश्न · "+n+" अंक";}
filter.addEventListener("change",updateCount);
function begin(){
 const grade=filter.value;
 questions=bank.filter(q=>grade==="all"||q.grade===grade);
 if(!questions.length){showStatus("इस कक्षा के प्रश्न उपलब्ध नहीं हैं।");return}
 answers={};pos=0;finished=false;result.classList.add("hidden");exam.classList.remove("hidden");start.disabled=true;draw();
}
function draw(){
 const q=questions[pos],box=$("envQuestion");box.innerHTML="";
 $("envProgress").textContent="प्रश्न "+(pos+1)+" / "+questions.length;
 $("envAnswered").textContent="हल किए: "+Object.keys(answers).length;
 const meta=document.createElement("p");meta.className="muted";meta.textContent=q.grade+" · "+q.area;box.appendChild(meta);
 const heading=document.createElement("h3");heading.textContent=q.id+". "+q.q;box.appendChild(heading);
 q.options.forEach((v,i)=>{
  const label=document.createElement("label");label.style.cssText="display:block;padding:12px;margin:7px 0;border:1px solid #dce8ee;border-radius:10px;cursor:pointer";
  const radio=document.createElement("input");radio.type="radio";radio.name="envAnswer";radio.value=String(i);radio.checked=answers[pos]===i;radio.addEventListener("change",()=>{answers[pos]=i;$("envAnswered").textContent="हल किए: "+Object.keys(answers).length;drawNav()});
  label.append(radio,document.createTextNode(" "+String.fromCharCode(65+i)+". "+v));box.appendChild(label);
 });
 $("envPrev").disabled=pos===0;$("envNext").disabled=pos===questions.length-1;drawNav();
}
function drawNav(){
 const nav=$("envNav");nav.innerHTML="";
 questions.forEach((q,i)=>{const b=document.createElement("button");b.type="button";b.className="secondary";b.textContent=String(i+1)+(answers[i]!==undefined?" ✓":"");b.style.cssText="min-width:40px;margin:3px;padding:8px";b.addEventListener("click",()=>{pos=i;draw()});nav.appendChild(b)});
}
function submit(){
 if(finished)return;
 if(!confirm("क्या आप Environment टेस्ट जमा करना चाहते हैं?"))return;
 finished=true;exam.classList.add("hidden");result.classList.remove("hidden");result.innerHTML="";
 let correct=0,wrong=0,unanswered=0;
 questions.forEach((q,i)=>{if(answers[i]===undefined)unanswered++;else if(answers[i]===q.answer)correct++;else wrong++});
 const pct=(correct/questions.length*100).toFixed(2);
 const summary=document.createElement("div");summary.className="item";summary.style.cssText="border:2px solid #087e78;background:#f2fbf9;padding:16px";
 const h=document.createElement("h2");h.textContent="Environment टेस्ट परिणाम";summary.appendChild(h);
 const score=document.createElement("p");score.style.cssText="font-size:24px;font-weight:900;color:#087e78";score.textContent="प्राप्तांक: "+correct+" / "+questions.length;summary.appendChild(score);
 const stats=document.createElement("p");stats.textContent="सही उत्तर: "+correct+" · गलत उत्तर: "+wrong+" · अनुत्तरित: "+unanswered+" · प्रतिशत: "+pct+"%";summary.appendChild(stats);result.appendChild(summary);
 const title=document.createElement("h3");title.textContent="सही उत्तर एवं उत्तर-समीक्षा";result.appendChild(title);
 questions.forEach((q,i)=>{
  const chosen=answers[i],ok=chosen===q.answer;
  const card=document.createElement("div");card.className="entry";card.style.cssText="padding:12px;margin:9px 0;border:1px solid "+(ok?"#9ed5ac":"#efb1b1")+";border-left:5px solid "+(ok?"#218838":"#c43b3b")+";border-radius:9px;background:"+(ok?"#f2fff4":"#fff7f7");
  const qh=document.createElement("strong");qh.textContent=q.id+". "+q.q;card.appendChild(qh);
  const your=document.createElement("p");your.textContent="आपका उत्तर: "+(chosen===undefined?"नहीं दिया":String.fromCharCode(65+chosen)+". "+q.options[chosen]);card.appendChild(your);
  const answer=document.createElement("p");answer.style.cssText="font-weight:800;color:#176b36";answer.textContent="सही उत्तर: "+String.fromCharCode(65+q.answer)+". "+q.answerText;card.appendChild(answer);
  result.appendChild(card);
 });
 const again=document.createElement("button");again.textContent="दोबारा टेस्ट दें";again.style.margin="12px 0";again.addEventListener("click",()=>{result.classList.add("hidden");start.disabled=false;begin()});result.appendChild(again);
 window.scrollTo({top:result.offsetTop-20,behavior:"smooth"});
}
start.addEventListener("click",begin);
$("envPrev").addEventListener("click",()=>{if(pos>0){pos--;draw()}});
$("envNext").addEventListener("click",()=>{if(pos<questions.length-1){pos++;draw()}});
$("envSubmit").addEventListener("click",submit);
})();
