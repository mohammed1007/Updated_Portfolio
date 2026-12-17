import { PROFILE as p } from '../data/profile';
import { PROJECTS } from '../data/projects';

// One-page PDF with selectable text and standard, embedded-reader fonts.
// Keep the stream ASCII so byte offsets are identical in every browser.
function resume(){
  let stream='',y=785;
  function line(value,size=11,bold=false,leading=18){
    const safe=value.replace(/[–—]/g,'-').replace(/•/g,'/').replace(/[^\x20-\x7E]/g,' ').replace(/[()\\]/g,'\\$&');
    stream+='BT /F'+(bold?2:1)+' '+size+' Tf 48 '+y+' Td ('+safe+') Tj ET\n';
    y-=leading;
  }
  function heading(label){
    y-=7;
    stream+='0.6 G 0.45 w 48 '+y+' m 548 '+y+' l S\n';
    y-=21;line(label,11,true,23);
  }
  function paragraph(text){
    let row='';
    for(const word of text.split(' ')){
      if((row+word).length>91){line(row,10.5,false,15);row=''}
      row+=word+' ';
    }
    line(row,10.5,false,21);
  }
  line(p.name,28,true,26);
  line('Computer & AI Engineering Student    /    '+p.location,12,false,24);
  line([p.email,p.phone,p.domain].join('    |    '),10);
  line(p.socials.github+'    |    '+p.socials.linkedin,10);
  heading('EDUCATION');
  line(p.education.university,12,true);line(p.education.degree+' - In progress',10.5);
  heading('EXPERIENCE');
  p.timeline.forEach(job=>{
    line(job.role,12,true);line(job.org+'    |    '+job.period,10);
    paragraph(job.description);
  });
  heading('SELECTED PROJECTS');
  for(const id of ['cpp-lb','gymlog','life-transformer','tiny-compiler']){
    const project=PROJECTS.find(item=>item.id===id);
    line(project.title+'    /    '+project.stack.slice(0,3).join(', '),11,true);
    paragraph(project.desc);
  }
  const objects=[
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 596 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
    '<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream'
  ];
  let pdf='%PDF-1.4\n',xref='xref\n0 7\n0000000000 65535 f \n';
  objects.forEach((obj,i)=>{
    xref+=String(pdf.length).padStart(10,'0')+' 00000 n \n';
    pdf+=(i+1)+' 0 obj\n'+obj+'\nendobj\n';
  });
  return pdf+xref+'trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n'+pdf.length+'\n%%EOF';
}

export function downloadResume(){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([resume()],{type:'application/pdf'}));
  a.download='Mohammed-Kashef-CV.pdf';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
