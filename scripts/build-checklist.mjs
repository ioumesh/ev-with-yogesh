import {mkdirSync,writeFileSync} from 'node:fs';
import {jsPDF} from 'jspdf';
import {brand,checklist,checklistPage} from '../config/site.js';

const publicDir=new URL('../public/',import.meta.url);
mkdirSync(publicDir,{recursive:true});
writeFileSync(new URL(checklistPage.text.slice(1),publicDir),brand+' — '+checklistPage.title+'\n\n'+checklist.map(([title,body],index)=>'[ ] '+(index+1)+'. '+title+'\n    '+body).join('\n\n')+'\n');

const doc=new jsPDF({orientation:'landscape'});
doc.setProperties({title:checklistPage.title,author:brand});
const perPage=15;
const columnWidth=89;
const rowHeight=28;
for(let start=0;start<checklist.length;start+=perPage){
  if(start) doc.addPage('a4','landscape');
  doc.setFillColor(16,27,46);
  doc.rect(0,0,297,37,'F');
  doc.setTextColor(255);
  doc.setFont('helvetica','bold');
  doc.setFontSize(10);
  doc.text(brand,12,11);
  doc.setFontSize(21);
  doc.text(checklistPage.title,12,23);
  doc.setFont('helvetica','normal');
  doc.setFontSize(9);
  doc.text(checklistPage.description,12,31);
  checklist.slice(start,start+perPage).forEach(([title,description],index)=>{
    const x=12+Math.floor(index/5)*(columnWidth+3);
    const y=44+index%5*rowHeight;
    doc.setDrawColor(218,229,236);
    doc.roundedRect(x,y,columnWidth,rowHeight-2,2,2);
    doc.setDrawColor(8,112,81);
    doc.rect(x+4,y+4,3.5,3.5);
    doc.setTextColor(16,27,46);
    doc.setFont('helvetica','bold');
    doc.setFontSize(10);
    const heading=doc.splitTextToSize((start+index+1)+'. '+title,columnWidth-15);
    doc.text(heading,x+11,y+7);
    doc.setFont('helvetica','normal');
    doc.setFontSize(8.5);
    doc.setTextColor(65,82,99);
    doc.text(doc.splitTextToSize(description,columnWidth-15),x+11,y+12+(heading.length-1)*4);
  });
  doc.setFontSize(8);
  doc.text((Math.floor(start/perPage)+1)+' / '+Math.ceil(checklist.length/perPage),285,199,{align:'right'});
}
writeFileSync(new URL(checklistPage.pdf.slice(1),publicDir),Buffer.from(doc.output('arraybuffer')));
