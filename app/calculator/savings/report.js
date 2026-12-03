import {jsPDF} from 'jspdf';

export function createSavingsReport(vehicle,inputs,metrics) {
  const doc=new jsPDF();
  const printable=value=>String(value).replaceAll('₹','INR ').replaceAll('₂','2').replaceAll('−','-');
  doc.setProperties({title:'EV vs Petrol Savings Estimate',author:'EV With Yogesh'});
  doc.setFillColor(16,27,46);
  doc.rect(0,0,210,55,'F');
  doc.setTextColor(255);
  doc.setFontSize(11);
  doc.text('EV WITH YOGESH',16,18);
  doc.setFontSize(22);
  doc.text('EV vs Petrol Savings Estimate',16,32);
  doc.setFontSize(11);
  doc.text(vehicle,16,43);
  const drawRows=(title,rows,start)=>{
    doc.setTextColor(16,27,46);
    doc.setFont('helvetica','bold');
    doc.setFontSize(13);
    doc.text(title,16,start);
    doc.setFont('helvetica','normal');
    doc.setFontSize(10);
    rows.forEach(([label,value],index)=>{
      const y=start+9+7*index;
      doc.text(printable(label),16,y);
      doc.text(printable(value),194,y,{align:'right'});
      doc.setDrawColor(223,231,237);
      doc.line(16,y+2,194,y+2);
    });
  };
  drawRows('Your inputs',inputs,67);
  drawRows('Estimated results',metrics,149);
  doc.setTextColor(65,82,99);
  doc.text(doc.splitTextToSize('Planning estimate. EV charging assumes 90% efficiency. Annual operating CO2 compares petrol combustion (2.31 kg/L) with electricity generation (0.716 kg/kWh, CEA FY 2022-23). Vehicle and battery manufacture are excluded.',178),16,221);
  return doc;
}
