import {SITE,courses,EMAIL,TEL,TEL2} from './data.js';
const N='Munnetram Academy';
export const routes=['/','/courses',...courses.map(c=>'/courses/'+c.slug),'/about','/contact'];
const org={'@context':'https://schema.org','@type':'EducationalOrganization',name:N,url:SITE+'/',logo:SITE+'/logo.png',slogan:'Learn • Grow • Achieve',email:EMAIL,telephone:[TEL,TEL2],areaServed:'India'};
const pages={
'/':['Online Professional Training Courses','Build practical, industry-relevant skills through expert-led online sessions, assignments and project-based learning. Courses Across Tamilnadu.','Home'],
'/courses':['Online Courses','Explore online courses in AI engineering, cyber security, bioinformatics, robotics, GIS and remote sensing, and clinical genomics at Munnetram Academy.','Courses'],
'/about':['About Us','Munnetram Academy is an online skill-development and professional training institute offering industry-oriented, project-based learning Across Tamilnadu.','About'],
'/contact':['Contact Us','Contact Munnetram Academy about courses, batches, demo sessions, fees and enrollment. Call or WhatsApp 63812 16369 or send an enquiry.','Contact']};
const bc=a=>({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:a.map(([n,u],i)=>({'@type':'ListItem',position:i+1,name:n,item:SITE+u}))});
export function meta(p){
 p=p.replace(/\/+$/,'')||'/';
 const c=courses.find(x=>'/courses/'+x.slug===p);
 let title,desc,ld=[org];
 if(c){title=`${c.name} Online | ${N}`;desc=`${c.intro} Online, expert-led ${c.name} with a hands-on capstone. Contact Munnetram Academy for details.`;
  ld.push({'@context':'https://schema.org','@type':'Course',name:c.name,description:c.intro+' Syllabus highlights: '+c.modules.join(', ')+'.',url:SITE+p,courseMode:'Online',provider:{'@type':'EducationalOrganization',name:N,url:SITE+'/'}},bc([['Home','/'],['Courses','/courses'],[c.name,p]]));}
 else if(pages[p]){const [t,d,l]=pages[p];title=`${t} | ${N}`;desc=d;if(p!=='/')ld.push(bc([['Home','/'],[l,p]]));}
 else return {title:`Page Not Found | ${N}`,desc:'The page you are looking for could not be found.',noindex:true,ld:[]};
 return {title,desc,url:SITE+p,ld};
}
const e=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
export const headHtml=m=>[`<title data-h>${e(m.title)}</title>`,`<meta data-h name="description" content="${e(m.desc)}">`,
 ...(m.noindex?['<meta data-h name="robots" content="noindex">']:[`<link data-h rel="canonical" href="${e(m.url)}">`,
 ...[['og:site_name',N],['og:type','website'],['og:title',m.title],['og:description',m.desc],['og:url',m.url],['og:image',SITE+'/logo.png']].map(([k,v])=>`<meta data-h property="${k}" content="${e(v)}">`)]),
 ...m.ld.map(o=>`<script data-h type="application/ld+json">${JSON.stringify(o).replace(/</g,'\\u003c')}</script>`)].join('\n');
export const applyHead=m=>{document.head.querySelectorAll('[data-h]').forEach(n=>n.remove());document.head.insertAdjacentHTML('beforeend',headHtml(m));};