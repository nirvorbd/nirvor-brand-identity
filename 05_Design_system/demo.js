'use strict';
const el=id=>document.getElementById(id);
const messages={
title:['পরের ধাপটি দেখুন','Show the next step'],
intro:['এটি শুধু নকশার নমুনা। খালি ঘর রেখে বা কাল্পনিক তথ্য লিখে পরীক্ষা করুন। এখানে কোনো অনুরোধ পাঠানো হবে না।','Design preview only. Try the sample with an empty field or fictional details. Nothing is submitted.'],
badge:['পর্যালোচনার অপেক্ষায়','Awaiting review'],request:['অনুরোধের বিবরণ','Request details'],prompt:['কী সমস্যা হচ্ছে?','What seems to be wrong?'],help:['ব্যক্তিগত তথ্য লিখবেন না।','Leave out personal information.'],check:['বিবরণ যাচাই করুন','Check details'],clear:['মুছে ফেলুন','Clear'],status:['নমুনা রেকর্ড','Sample records'],record:['বিষয়','Item'],state:['অবস্থা','Status'],quote:['কাজের প্রস্তাব','Quotation'],wait:['সিদ্ধান্তের অপেক্ষায়','Awaiting decision'],visit:['পরিদর্শন','Visit'],time:['সময় নিশ্চিত হয়নি','Time unconfirmed'],empty:['আগের কাজ','Service history'],emptyBody:['দেখানোর মতো কোনো রেকর্ড নেই।','No records to display.'],library:['প্রতীকের নমুনা','Icon library'],disclaimer:['প্রতীকগুলো শুধু নকশার নমুনা। কোন সেবা চালু আছে, তা এখান থেকে বোঝা যাবে না।','These symbols illustrate the design system. Service availability is unconfirmed.']};
const iconNames={ac:['এসি','AC'],electrical:['বিদ্যুৎ','Electrical'],plumbing:['প্লাম্বিং','Plumbing'],enquiry:['জিজ্ঞাসা','Enquiry'],schedule:['সময়সূচি','Schedule'],assignment:['দায়িত্ব','Assignment'],inspection:['পরিদর্শন','Inspection'],quotation:['প্রস্তাব','Quotation'],approval:['অনুমোদন','Approval'],work:['কাজ','Work'],payment:['পরিশোধ','Payment'],support:['সহায়তা','Support'],history:['ইতিহাস','History'],next:['পরবর্তী','Next'],warning:['সতর্কতা','Warning'],location:['স্থান','Location']};
let language=0,result='idle';
function update(){
 el('err').textContent=result==='error'?['সমস্যাটি সংক্ষেপে লিখুন।','Enter a short description.'][language]:'';
 el('feedback').textContent=result==='ok'?['বিবরণ যাচাই হয়েছে। কিছু পাঠানো হয়নি।','Details checked. Nothing was sent.'][language]:'';
 el('details').setAttribute('aria-invalid',String(result==='error'));
}
function render(){
 document.documentElement.lang=['bn-BD','en'][language];
 el('lang').textContent=['English','বাংলা'][language];el('lang').lang=['en','bn-BD'][language];
 for(const [key,pair] of Object.entries(messages))el(key).textContent=pair[language];
 el('icons').replaceChildren();
 for(const [key,pair] of Object.entries(iconNames)){
  const f=document.createElement('figure'),i=document.createElement('img'),c=document.createElement('figcaption');
  i.src='../03_Icons/'+key+'.svg';i.alt='';i.width=24;i.height=24;c.textContent=pair[language];f.append(i,c);el('icons').append(f);
 }
 update();
}
el('lang').onclick=()=>{language=1-language;render()};
el('sample').onsubmit=e=>{e.preventDefault();result=el('details').value.trim()?'ok':'error';update();if(result==='error')el('details').focus()};
el('details').oninput=el('sample').onreset=()=>{result='idle';update()};
render();
