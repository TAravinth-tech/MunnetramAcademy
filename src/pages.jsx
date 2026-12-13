import {useEffect,useState} from 'react';
import {Link,useParams,useSearchParams} from 'react-router-dom';
import {courses,why,steps,domains,faqs,offer,PHONE,TEL,PHONE2,TEL2,EMAIL,WA,wa} from './data.js';

const Sec=({t,alt,children})=><section className={'sec'+(alt?' alt':'')}><div className="wrap"><h2>{t}</h2>{children}</div></section>;
const Cards=({list})=><div className="grid">{list.map(c=><Link key={c.slug} className="card" to={'/courses/'+c.slug} style={{padding:0,overflow:'hidden',display:'flex',flexDirection:'column'}}>
 <div style={{position:'relative',aspectRatio:'16/10',background:'linear-gradient(135deg,#4E0C7E,#007E7E)'}}>
  <img src={c.img} alt={c.name} loading="lazy" width="600" height="375" style={{display:'block',width:'100%',height:'100%',objectFit:'cover'}}/>
  {/* <span style={{position:'absolute',left:12,top:12,padding:'4px 12px',borderRadius:99,background:'rgba(78,12,126,.9)',color:'#fff',fontSize:'.78rem',fontWeight:600}}>{c.modules.length} modules · Online</span> */}
 </div>
 <div style={{padding:'18px 22px 22px',display:'flex',flexDirection:'column',flex:1}}>
  <h3 style={{margin:'0 0 8px'}}>{c.name}</h3>
  <p style={{margin:'0 0 16px',flex:1}}>{c.intro}</p>
  <span style={{display:'inline-block',alignSelf:'flex-start',padding:'8px 18px',borderRadius:99,background:'#007E7E',color:'#fff',fontWeight:600}}>View syllabus →</span>
 </div></Link>)}</div>;
const Cta=({title,text,c})=><section className="band"><div className="wrap"><h2>{title}</h2><p>{text}</p><div className="btns c">
 <Link className="btn light" to={'/contact'+(c?'?course='+c.slug:'')}>Contact Us</Link>
 <a className="btn ghost" href={wa(c?`Hi Munnetram Academy, I would like details about the ${c.name}.`:'Hi Munnetram Academy, I would like to know more about your courses.')} target="_blank" rel="noopener noreferrer">WhatsApp</a></div></div></section>;

const whyCss=`
.wy{position:relative;overflow:hidden;padding:84px 0;color:#fff;background:linear-gradient(135deg,#2a0745,#4E0C7E 55%,#06645f)}
.wy::before{content:'';position:absolute;inset:0;background:radial-gradient(rgba(255,255,255,.12) 1.2px,transparent 1.4px) 0 0/28px 28px;pointer-events:none}
.wy .wrap{position:relative}
.wy-hd{text-align:center;max-width:680px;margin:0 auto 44px}
.wy-eye{display:inline-block;margin-bottom:14px;padding:6px 16px;border:1px solid rgba(255,255,255,.3);border-radius:99px;background:rgba(255,255,255,.12);font-size:.85rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase}
.wy h2{color:#fff;margin:0 0 12px}
.wy-hd p{margin:0;color:#e3d6f3;font-size:1.08rem}
.wy-g{display:grid;gap:22px;grid-template-columns:repeat(auto-fit,minmax(290px,1fr))}
.wy-c{position:relative;padding:28px 26px 26px;border-radius:20px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transition:transform .25s,background .25s,border-color .25s}
.wy-c:hover{transform:translateY(-6px);background:rgba(255,255,255,.17);border-color:#5eead4}
.wy-ic{display:grid;place-items:center;width:56px;height:56px;margin-bottom:18px;border-radius:16px;background:linear-gradient(135deg,#5eead4,#8ff0f0);color:#06424a;box-shadow:0 8px 20px rgba(0,0,0,.25)}
.wy-n{position:absolute;right:22px;top:16px;font-size:2.4rem;font-weight:800;line-height:1;color:rgba(255,255,255,.12)}
.wy-c h3{margin:0 0 8px;color:#fff;font-size:1.2rem}
.wy-c p{margin:0;color:#e3d6f3;line-height:1.65}
`;

















const dmCss=`
.dm{position:relative;overflow:hidden;padding:84px 0;background:var(--lg)}
.dm::before{content:'';position:absolute;left:-140px;bottom:-140px;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(0,126,126,.14),transparent 68%);pointer-events:none}
.dm::after{content:'';position:absolute;right:-120px;top:-120px;width:380px;height:380px;border-radius:50%;background:radial-gradient(circle,rgba(78,12,126,.12),transparent 68%);pointer-events:none}
.dm .wrap{position:relative;z-index:1}
.dm-hd{text-align:center;max-width:660px;margin:0 auto 46px}
.dm-eye{display:inline-block;margin-bottom:12px;padding:6px 16px;border-radius:99px;background:#efe6fb;color:#4E0C7E;font-size:.82rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
.dm-hd h2{margin:0 0 10px}
.dm-hd p{margin:0;color:#5b5568;font-size:1.05rem}
.dm-g{list-style:none;margin:0;padding:0;display:grid;gap:20px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}
.dm-c{position:relative;overflow:hidden;display:flex;align-items:center;gap:18px;min-height:104px;padding:22px 24px;border-radius:20px;background:#fff;border:1px solid #e4dfec;box-shadow:0 4px 16px rgba(78,12,126,.07);transition:transform .25s,box-shadow .25s,border-color .25s}
.dm-c::before{content:'';position:absolute;left:0;top:0;bottom:0;width:5px;background:linear-gradient(180deg,#4E0C7E,#007E7E);transform:scaleY(.35);transform-origin:top;transition:transform .3s}
.dm-c:hover{transform:translateY(-5px);border-color:#007E7E;box-shadow:0 16px 34px rgba(78,12,126,.16)}
.dm-c:hover::before{transform:scaleY(1)}
.dm-ic{flex:none;display:grid;place-items:center;width:58px;height:58px;border-radius:16px;background:linear-gradient(135deg,#4E0C7E,#007E7E);color:#fff;box-shadow:0 8px 18px rgba(78,12,126,.25);transition:transform .25s}
.dm-c:hover .dm-ic{transform:rotate(-6deg) scale(1.08)}
.dm-t{position:relative;z-index:1;margin:0;color:var(--tx);font-size:1.08rem;font-weight:700;line-height:1.35}
.dm-n{position:absolute;right:18px;bottom:-6px;font-size:3.6rem;font-weight:800;line-height:1;color:rgba(78,12,126,.07);pointer-events:none}
@media(max-width:860px){.dm{padding:56px 0}}
`;
const dmIcons=[
 <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>,
 <><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></>,
 <path d="M6 3c0 6 12 12 12 18M18 3c0 6-12 12-12 18M8 8h8M8 16h8"/>,
 <path d="M5 20V11M12 20V4M19 20v-6M3 20h18"/>,
 <><path d="M3 10v4l11 4V6L3 10z"/><path d="M14 9a4 4 0 0 1 0 6M6 14l1 6h3l-1-5"/></>,
 <><path d="M12 21v-9"/><path d="M12 12c0-4 3-6 7-6 0 4-3 6-7 6zM12 15c0-3-2-5-6-5 0 3 2 5 6 5z"/></>];

const Domains=()=><section className="dm">
 <style dangerouslySetInnerHTML={{__html:dmCss}}/>
 <div className="wrap">
  <div className="dm-hd"><span className="dm-eye">Where we teach</span><h2>Training Domains</h2><p>Practical, industry-oriented training across technology, life sciences and creative fields.</p></div>
  <ul className="dm-g">{domains.map((d,i)=><li className="dm-c" key={d}>
   <span className="dm-ic"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{dmIcons[i%dmIcons.length]}</svg></span>
   <h3 className="dm-t">{d}</h3>
   <span className="dm-n" aria-hidden="true">{String(i+1).padStart(2,'0')}</span>
  </li>)}</ul>
 </div></section>;

































const fqCss=`
.fq{padding:84px 0;background:#fff}
.fq-g{display:grid;gap:48px;grid-template-columns:minmax(0,.8fr) minmax(0,1.4fr);align-items:start}
.fq-side{position:sticky;top:96px}
.fq-eye{display:inline-block;margin-bottom:12px;padding:6px 16px;border-radius:99px;background:#efe6fb;color:#4E0C7E;font-size:.82rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
.fq-side h2{margin:0 0 12px}
.fq-side>p{margin:0 0 24px;color:#5b5568;font-size:1.05rem}
.fq-ask{padding:26px 24px;border-radius:22px;color:#fff;background:linear-gradient(135deg,#34084f,#4E0C7E 60%,#06645f);box-shadow:0 14px 34px rgba(78,12,126,.2)}
.fq-ask h3{margin:0 0 6px;color:#fff;font-size:1.25rem}
.fq-ask p{margin:0 0 18px;color:#e3d6f3;font-size:.96rem}
.fq-ask .btns{margin-top:0}
.fq-ask .btn{padding:.6em 1.2em;font-size:.95rem}
.fq-l{display:grid;gap:14px}
.fq details{margin:0;padding:0;border:1px solid #e4dfec;border-radius:18px;background:#faf8fd;transition:background .25s,border-color .25s,box-shadow .25s}
.fq details:hover{border-color:#b9a6d1}
.fq details[open]{background:#fff;border-color:#007E7E;box-shadow:0 12px 28px rgba(78,12,126,.12)}
.fq summary{display:flex;align-items:center;gap:16px;padding:18px 22px;list-style:none;cursor:pointer;color:var(--p);font-size:1.05rem;font-weight:700}
.fq summary::-webkit-details-marker{display:none}
.fq summary:focus-visible{outline-offset:-3px;border-radius:18px}
.fq-n{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#efe6fb;color:#4E0C7E;font-size:.9rem;font-weight:800;transition:background .25s,color .25s}
.fq details[open] .fq-n{background:linear-gradient(135deg,#4E0C7E,#007E7E);color:#fff}
.fq-t{flex:1;line-height:1.35}
.fq-pl{flex:none;position:relative;width:32px;height:32px;border-radius:50%;background:#efe6fb;transition:background .25s}
.fq-pl::before,.fq-pl::after{content:'';position:absolute;left:50%;top:50%;width:12px;height:2px;margin:-1px 0 0 -6px;border-radius:2px;background:#4E0C7E;transition:transform .25s,background .25s}
.fq-pl::after{transform:rotate(90deg)}
.fq details[open] .fq-pl{background:#4E0C7E}
.fq details[open] .fq-pl::before,.fq details[open] .fq-pl::after{background:#fff}
.fq details[open] .fq-pl::after{transform:rotate(0)}
.fq-a{margin:0;padding:0 22px 22px 74px;color:#3d3948;line-height:1.75;animation:fqIn .3s ease}
@keyframes fqIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.fq-a{animation:none}}
@media(max-width:900px){.fq{padding:56px 0}.fq-g{grid-template-columns:1fr;gap:32px}.fq-side{position:static}}
@media(max-width:560px){.fq summary{padding:16px;gap:12px}.fq-n{display:none}.fq-a{padding:0 16px 18px}}
`;

const Faq=()=><section className="fq">
 <style dangerouslySetInnerHTML={{__html:fqCss}}/>
 <div className="wrap fq-g">
  <div className="fq-side">
   <span className="fq-eye">Got questions?</span>
   <h2>Frequently Asked Questions</h2>
   <p>Quick answers about our online classes, trainers, certificates and fees.</p>
   
  </div>
  <div className="fq-l">{faqs.map(([q,a],i)=><details key={q} open={i===0}>
   <summary><span className="fq-n" aria-hidden="true">{String(i+1).padStart(2,'0')}</span><span className="fq-t">{q}</span><span className="fq-pl" aria-hidden="true"/></summary>
   <p className="fq-a">{a}</p></details>)}</div>
 </div></section>;


































































const whyExtra=[
 ['Live Classes','Real-time interactive sessions with Q&A, not pre-recorded videos.'],
 ['Modern Curriculum','Updated continuously with the latest industry trends and technologies.'],
 ['Tamil Medium','Learn complex tech concepts in Tamil for deeper understanding.']];

const whyIcons=[
 <><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 5.2a3.4 3.4 0 0 1 0 6.3M18 14.3c2.2.7 3.5 2.6 3.5 5.7"/></>,
 <><path d="M12 3c3.5 1.5 6 4.8 6 9l-3 3H9l-3-3c0-4.2 2.5-7.5 6-9z"/><circle cx="12" cy="10" r="1.8"/><path d="M9 15l-2 5 3-1.5M15 15l2 5-3-1.5"/></>,
 <><rect x="3" y="5" width="18" height="12" rx="2"/><path d="M2 20h20M9 9l-2 2 2 2M15 9l2 2-2 2"/></>,
 <><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5M3 17.5l9 5 9-5" transform="translate(0 -1)"/></>,
 <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></>,
 <><path d="M5 20V10M12 20V4M19 20v-7"/><path d="M3 20h18"/></>,
 <><rect x="3" y="5" width="14" height="14" rx="2"/><path d="M17 10l4-3v10l-4-3"/></>,
 <><path d="M4 5h7a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H4zM20 5h-6M20 5v12h-6"/></>,
 <><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/></>];

const WhyUs=()=><section className="wy">
 <style dangerouslySetInnerHTML={{__html:whyCss}}/>
 <div className="wrap">
  <div className="wy-hd"><span className="wy-eye">Why Munnetram Academy</span><h2>Why Choose Us</h2><p>Learn practical, career-focused skills online, guided by working professionals.</p></div>
  <div className="wy-g">{[...why,...whyExtra].map(([t,d],i)=><div className="wy-c" key={t}>
   <span className="wy-n" aria-hidden="true">{String(i+1).padStart(2,'0')}</span>
   <span className="wy-ic"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{whyIcons[i]}</svg></span>
   <h3>{t}</h3><p>{d}</p></div>)}</div>
 </div></section>;

const heroCss=`
.mb{position:relative;overflow:hidden;display:flex;align-items:center;min-height:clamp(560px,86vh,820px);padding:80px clamp(20px,5vw,80px) 120px;color:#fff;background:linear-gradient(135deg,#34084f,#4E0C7E 55%,#007E7E)}
.mb-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:right center}
.mb::before{content:'';position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,rgba(38,5,62,.97) 0%,rgba(52,8,90,.85) 35%,rgba(52,8,90,.2) 65%,rgba(0,0,0,0) 100%)}
.mb-in{position:relative;z-index:2;width:100%;max-width:1600px;margin:0 auto}
.mb-txt{max-width:700px}
.mb-eye{display:inline-flex;align-items:center;gap:10px;margin-bottom:22px;padding:7px 16px;border:1px solid rgba(255,255,255,.3);border-radius:99px;background:rgba(255,255,255,.12);font-size:.88rem;font-weight:600;letter-spacing:.04em}
.mb-eye i{width:8px;height:8px;border-radius:50%;background:#5eead4;box-shadow:0 0 0 4px rgba(94,234,212,.25)}
.mb h1{max-width:none;margin:0 0 20px;color:#fff;font-size:clamp(2.1rem,4.6vw,4rem);line-height:1.1;letter-spacing:-.015em;text-shadow:0 2px 18px rgba(0,0,0,.25)}
.mb h1 em{font-style:normal;background:linear-gradient(90deg,#8ff0f0,#e0c2ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.mb-lead{max-width:580px;margin:0;color:#efe6fb;font-size:1.2rem;line-height:1.7}
.mb .btns{margin-top:30px}
.mb .btn{padding:.8em 1.9em;font-size:1.05rem}
.mb .btn.light{box-shadow:0 10px 26px rgba(0,0,0,.28);transition:transform .2s}
.mb .btn.light:hover{transform:translateY(-2px)}
.mb .btn.ghost:hover{background:rgba(255,255,255,.16)}
.mb-chips{display:flex;flex-wrap:wrap;gap:10px 24px;margin:28px 0 0;padding:0;list-style:none}
.mb-chips li{display:flex;align-items:center;gap:8px;color:#f4ecff;font-weight:500;font-size:.95rem}
.mb-chips svg{flex:none;color:#5eead4}
.mb-stats{display:flex;flex-wrap:wrap;gap:18px 48px;margin-top:34px;padding-top:26px;max-width:640px;border-top:1px solid rgba(255,255,255,.25)}
.mb-stats b{display:block;font-size:2rem;line-height:1.1;color:#fff}
.mb-stats span{font-size:.88rem;color:#dccdf0}
.mb-wave{position:absolute;left:0;right:0;bottom:-1px;z-index:3;display:block;width:100%;height:80px}
@media(max-width:900px){
.mb{min-height:0;padding:56px 20px 100px}
.mb::before{background:linear-gradient(180deg,rgba(38,5,62,.9),rgba(52,8,90,.78))}
.mb-bg{object-position:70% center;opacity:.5}
.mb-lead{font-size:1.05rem}
.mb-stats{gap:16px 28px}
.mb-stats b{font-size:1.6rem}
}
`;

const Tick=()=><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>;

const Hero=()=><section className="mb">
 <style dangerouslySetInnerHTML={{__html:heroCss}}/>
 <img className="mb-bg" src="/hero.svg" alt="" width="1920" height="1080" fetchpriority="high" decoding="async"/>
 <div className="mb-in"><div className="mb-txt">
  <span className="mb-eye"><i/>Online Training – Across Tamilnadu</span>
  <h1>Online Professional Training Courses with <em>Industry Experts</em></h1>
  <p className="mb-lead">Build practical, industry-relevant skills through expert-led sessions, assignments and project-based learning.</p>
  <div className="btns"><Link className="btn light" to="/courses">Explore Courses</Link><Link className="btn ghost" to="/contact">Talk to Us</Link></div>
  <ul className="mb-chips">
   <li><Tick/>Expert-led sessions</li>
   <li><Tick/>Project-based learning</li>
   <li><Tick/>Study from anywhere in Tamilnadu</li>
  </ul>
  <div className="mb-stats">
   <div><b>{courses.length}</b><span>Career-focused courses</span></div>
   <div><b>100%</b><span>Online learning</span></div>
   <div><b>HANDS-ON</b><span>Capstone project in every course</span></div>
  </div>
 </div></div>
 <svg className="mb-wave" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true"><path fill="#fff" d="M0 40C240 80 480 0 720 25s480 55 720 5V70H0z"/></svg>
</section>;

const hwCss=`
.hw{padding:84px 0;background:#fff}
.hw-hd{text-align:center;max-width:640px;margin:0 auto 56px}
.hw-eye{display:inline-block;margin-bottom:12px;padding:6px 16px;border-radius:99px;background:#efe6fb;color:#4E0C7E;font-size:.85rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
.hw-hd h2{margin:0 0 10px}
.hw-hd p{margin:0;color:#5b5568;font-size:1.05rem}
.hw-l{position:relative;list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,1fr);gap:22px}
.hw-l::before{content:'';position:absolute;left:10%;right:10%;top:34px;height:3px;border-radius:3px;background:repeating-linear-gradient(90deg,#4E0C7E 0 10px,transparent 10px 18px);opacity:.35}
.hw-s{position:relative;text-align:center}
.hw-b{position:relative;display:grid;place-items:center;width:70px;height:70px;margin:0 auto 20px;border-radius:50%;background:linear-gradient(135deg,#4E0C7E,#007E7E);color:#fff;box-shadow:0 0 0 7px #fff,0 0 0 9px #e4dfec,0 12px 24px rgba(78,12,126,.28);transition:transform .25s}
.hw-s:hover .hw-b{transform:scale(1.1) rotate(-4deg)}
.hw-n{position:absolute;right:-4px;top:-4px;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#fff;border:2px solid #007E7E;color:#007E7E;font-size:.8rem;font-weight:800}
.hw-c{height:calc(100% - 90px);padding:20px 18px;border-radius:18px;background:#faf8fd;border:1px solid #e4dfec;transition:transform .25s,box-shadow .25s,border-color .25s}
.hw-s:hover .hw-c{transform:translateY(-5px);border-color:#007E7E;box-shadow:0 14px 30px rgba(78,12,126,.12)}
.hw-c h3{margin:0 0 8px;font-size:1.08rem}
.hw-c p{margin:0;color:#5b5568;font-size:.93rem;line-height:1.6}
@media(max-width:960px){
.hw-l{grid-template-columns:1fr;gap:20px;padding-left:4px}
.hw-l::before{left:38px;right:auto;top:20px;bottom:20px;width:3px;height:auto;background:repeating-linear-gradient(180deg,#4E0C7E 0 10px,transparent 10px 18px)}
.hw-s{display:flex;gap:18px;text-align:left;align-items:flex-start}
.hw-b{flex:none;margin:0;width:60px;height:60px}
.hw-c{flex:1;height:auto}
}
`;
const hwIcons=[
 <><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></>,
 <><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/></>,
 <><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></>,
 <><path d="M12 3c3.5 1.5 6 4.8 6 9l-3 3H9l-3-3c0-4.2 2.5-7.5 6-9z"/><circle cx="12" cy="10" r="1.8"/><path d="M9 15l-2 5 3-1.5M15 15l2 5-3-1.5"/></>,
 <><circle cx="12" cy="9" r="6"/><path d="M9 14l-2 7 5-3 5 3-2-7"/></>];
const hwText=[
 'Browse our courses and pick the one that fits your goals.',
 'Reach us on WhatsApp, phone or the enquiry form for details.',
 'Attend expert-led online sessions from anywhere in Tamilnadu.',
 'Apply what you learn through assignments and a capstone project.',
 'Receive a certificate when you meet the course requirements.'];
const HowItWorks=()=><section className="hw">
 <style dangerouslySetInnerHTML={{__html:hwCss}}/>
 <div className="wrap">
  <div className="hw-hd"><span className="hw-eye">Simple process</span><h2>How It Works</h2><p>Five easy steps from choosing a course to earning your certificate.</p></div>
  <ol className="hw-l">{steps.map((t,i)=><li className="hw-s" key={t}>
   <div className="hw-b"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{hwIcons[i]}</svg><span className="hw-n">{i+1}</span></div>
   <div className="hw-c"><h3>{t}</h3><p>{hwText[i]}</p></div></li>)}</ol>
 </div></section>;

export const Home=()=><>
 <Hero/>
 <Sec t="Our Courses"><Cards list={courses}/></Sec>
 <WhyUs/>
 <HowItWorks/>
 <Domains/>
 <Faq/>
 <Cta title="Ready to start learning?" text="Tell us which course interests you and we will guide you to the next step."/>
</>;

export const Courses=()=><>
 <section className="hero sm"><div className="wrap"><h1>Online Courses at Munnetram Academy</h1><p>Industry-oriented online courses with expert-led sessions, hands-on assignments and project-based learning.</p></div></section>
 <Sec t="Choose Your Course"><Cards list={courses}/></Sec>
 <Cta title="Need help choosing?" text="Talk to us about your goals and we will help you find the right course."/>
</>;

export function Course(){
 const {slug}=useParams();const c=courses.find(x=>x.slug===slug);
 if(!c)return <NotFound/>;
 const i=courses.indexOf(c),rel=[1,2,3].map(k=>courses[(i+k)%courses.length]);
 return <>
  <section className="hero sm"><div className="wrap">
   <nav className="bc" aria-label="Breadcrumb"><Link to="/">Home</Link> / <Link to="/courses">Courses</Link> / <span>{c.name}</span></nav>
   <h1>{c.name}</h1><p>{c.intro}</p><span className="pill">Mode: Online</span></div></section>
  <Sec t="Syllabus Highlights"><ol className="mods">{c.modules.map((m,k)=><li key={m}><span className="n">{k+1}</span>{m}</li>)}</ol></Sec>
  <section className="sec"><div className="wrap"><div className="box"><p><strong>For fees, duration, batch dates and detailed curriculum, contact us.</strong></p>
   <div className="btns"><Link className="btn" to={'/contact?course='+c.slug}>Contact Us</Link>
   <a className="btn teal" href={wa(`Hi Munnetram Academy, I would like details about the ${c.name}.`)} target="_blank" rel="noopener noreferrer">WhatsApp</a></div></div></div></section>
  <Sec t="Related Courses" alt><Cards list={rel}/></Sec>
 </>;
}

const abCss=`
.ab-hero{position:relative;overflow:hidden;padding:72px 0 80px;color:#fff;background:linear-gradient(135deg,#2a0745,#4E0C7E 55%,#06645f)}
.ab-hero::before{content:'';position:absolute;inset:0;background:radial-gradient(rgba(255,255,255,.13) 1.2px,transparent 1.4px) 0 0/28px 28px;pointer-events:none}
.ab-hero::after{content:'';position:absolute;right:-120px;top:-120px;width:460px;height:460px;border-radius:50%;background:radial-gradient(circle,rgba(94,234,212,.4),transparent 65%)}
.ab-hero .wrap{position:relative;z-index:1}
.ab-hero .bc{margin-bottom:18px;color:#e3d6f3;font-size:.92rem}.ab-hero .bc a{color:#8ff0f0}
.ab-hero h1{color:#fff;margin:0 0 14px;font-size:clamp(2rem,4.4vw,3.2rem);letter-spacing:-.01em}
.ab-tag{display:inline-flex;align-items:center;gap:12px;padding:8px 20px;border:1px solid rgba(255,255,255,.3);border-radius:99px;background:rgba(255,255,255,.12);font-size:1.05rem;font-weight:600;letter-spacing:.04em}
.ab-tag i{width:7px;height:7px;border-radius:50%;background:#5eead4}
.ab-eye{display:inline-block;margin-bottom:12px;padding:6px 16px;border-radius:99px;background:#efe6fb;color:#4E0C7E;font-size:.82rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
.ab-eye.d{background:rgba(255,255,255,.14);color:#fff;border:1px solid rgba(255,255,255,.3)}
.ab-hd{text-align:center;max-width:680px;margin:0 auto 40px}.ab-hd h2{margin:0}
.ab-who{padding:80px 0}
.ab-wg{display:grid;gap:48px;grid-template-columns:1.15fr 1fr;align-items:center}
.ab-wg h2{font-size:clamp(1.6rem,3vw,2.3rem);margin:0 0 16px}
.ab-wg p{margin:0;font-size:1.08rem;line-height:1.8;color:#3d3948}
.ab-pn{display:grid;gap:14px}
.ab-pi{display:flex;align-items:center;gap:16px;padding:18px 20px;border-radius:18px;background:#faf8fd;border:1px solid #e4dfec;font-weight:600;transition:transform .25s,border-color .25s,box-shadow .25s}
.ab-pi:hover{transform:translateX(6px);border-color:#007E7E;box-shadow:0 10px 24px rgba(78,12,126,.1)}
.ab-ic{flex:none;display:grid;place-items:center;width:48px;height:48px;border-radius:14px;background:linear-gradient(135deg,#4E0C7E,#007E7E);color:#fff}
.ab-mv{padding:80px 0;background:var(--lg)}
.ab-mg{display:grid;gap:26px;grid-template-columns:repeat(auto-fit,minmax(320px,1fr))}
.ab-m{position:relative;overflow:hidden;padding:36px 32px;border-radius:24px;background:#fff;border:1px solid #e4dfec;box-shadow:0 10px 30px rgba(78,12,126,.08)}
.ab-m.d{color:#fff;border:0;background:linear-gradient(135deg,#34084f,#4E0C7E 60%,#06645f)}
.ab-m::after{content:'';position:absolute;right:-50px;bottom:-50px;width:170px;height:170px;border-radius:50%;background:radial-gradient(circle,rgba(0,126,126,.22),transparent 70%)}
.ab-m .ab-ic{width:58px;height:58px;margin-bottom:20px;border-radius:16px}
.ab-m.d .ab-ic{background:linear-gradient(135deg,#5eead4,#8ff0f0);color:#06424a}
.ab-m h3{font-size:1.5rem;margin:0 0 12px}.ab-m.d h3{color:#fff}
.ab-m p{margin:0;line-height:1.75;color:#3d3948}.ab-m.d p{color:#e9e1f4}
.ab-of{padding:80px 0}
.ab-og{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}
.ab-o{display:flex;align-items:center;gap:16px;padding:20px 22px;border-radius:18px;background:#fff;border:1px solid #e4dfec;border-left:5px solid #007E7E;font-weight:600;box-shadow:0 4px 14px rgba(78,12,126,.06);transition:transform .25s,box-shadow .25s}
.ab-o:hover{transform:translateY(-4px);box-shadow:0 14px 28px rgba(78,12,126,.14)}
.ab-ck{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#e2f5f3;color:#007E7E}
.ab-dm{padding:80px 0;background:var(--lg)}
.ab-dg{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}
.ab-d{display:flex;align-items:center;gap:16px;padding:18px 20px;border-radius:18px;background:#fff;border:1px solid #e4dfec;font-weight:600;transition:transform .25s,border-color .25s}
.ab-d:hover{transform:translateY(-4px);border-color:#4E0C7E}
.ab-d b{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:12px;background:#efe6fb;color:#4E0C7E;font-size:1.05rem}
@media(max-width:860px){.ab-wg{grid-template-columns:1fr;gap:30px}.ab-who,.ab-mv,.ab-of,.ab-dm{padding:56px 0}.ab-hero{padding:52px 0 58px}}
`;
const AbIc=({children,s=24})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;
const abPts=[
 ['Structured online training',<><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></>],
 ['Expert-led sessions',<><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M17 5l1 2 2 .3-1.5 1.5.4 2.2-1.9-1-1.9 1 .4-2.2L14 7.3l2-.3z"/></>],
 ['Practical assignments',<><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/></>],
 ['Project-based learning',<><path d="M12 3c3.5 1.5 6 4.8 6 9l-3 3H9l-3-3c0-4.2 2.5-7.5 6-9z"/><circle cx="12" cy="10" r="1.8"/><path d="M9 15l-2 5 3-1.5M15 15l2 5-3-1.5"/></>]];

export const About=()=><>
 <section className="ab-hero"><style dangerouslySetInnerHTML={{__html:abCss}}/><div className="wrap">
  <nav className="bc" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span>About</span></nav>
  <h1>About Munnetram Academy</h1><span className="ab-tag">Learn <i/> Grow <i/> Achieve</span></div></section>

 <section className="ab-who"><div className="wrap ab-wg">
  <div><span className="ab-eye">Who we are</span><h2>Empowering Students with Industry-Relevant Skills</h2>
   <p>Munnetram Academy is an online skill-development and professional training institute helping students and aspiring professionals build practical, industry-relevant skills. We bridge academic learning and industry needs through structured online training, expert-led sessions, practical assignments and project-based learning.</p></div>
  <div className="ab-pn">{abPts.map(([t,i])=><div className="ab-pi" key={t}><span className="ab-ic"><AbIc>{i}</AbIc></span>{t}</div>)}</div>
 </div></section>

 <section className="ab-mv"><div className="wrap">
  <div className="ab-hd"><span className="ab-eye">Our purpose</span><h2>Our Mission and Vision</h2></div>
  <div className="ab-mg">
   <div className="ab-m d"><span className="ab-ic"><AbIc s={30}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/></AbIc></span><h3>Mission</h3><p>To provide accessible, affordable, industry-oriented education that empowers students with practical skills, technical knowledge and the confidence to achieve their career goals.</p></div>
   <div className="ab-m"><span className="ab-ic"><AbIc s={30}><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></AbIc></span><h3>Vision</h3><p>To become a trusted online learning platform that connects students with industry professionals and creates opportunities for continuous learning, skill development and career growth.</p></div>
  </div></div></section>

 <WhyUs/>

 <section className="ab-of"><div className="wrap">
  <div className="ab-hd"><span className="ab-eye">What you get</span><h2>What We Offer</h2></div>
  <div className="ab-og">{offer.map(o=><div className="ab-o" key={o}><span className="ab-ck"><AbIc s={18}><path d="M20 6L9 17l-5-5"/></AbIc></span>{o}</div>)}</div>
 </div></section>

 <section className="ab-dm"><div className="wrap">
  <div className="ab-hd"><span className="ab-eye">Where we teach</span><h2>Training Domains</h2></div>
  <div className="ab-dg">{domains.map((o,i)=><div className="ab-d" key={o}><b>{String(i+1).padStart(2,'0')}</b>{o}</div>)}</div>
 </div></section>

 <Cta title="Start learning with us" text="Explore our courses or get in touch to know more."/>
</>;

// Real email sending: get a free access key at web3forms.com (sent to your inbox) and put it in a .env file as
// VITE_WEB3FORMS_KEY=your-key . Without a key, "Send by Email" opens Gmail compose in a new tab instead.
const MAIL_KEY=import.meta.env.VITE_WEB3FORMS_KEY||'';
function Form(){
 const [sp]=useSearchParams();
 const [f,setF]=useState({name:'',phone:'',email:'',course:'',message:''}),[er,setEr]=useState({}),[st,setSt]=useState('');
 useEffect(()=>{const c=sp.get('course');if(courses.some(x=>x.slug===c))setF(v=>({...v,course:c}))},[sp]);
 const set=k=>e=>setF({...f,[k]:e.target.value});
 const go=async kind=>{
  const x={};
  if(f.name.trim().length<2)x.name='Please enter your name.';
  if(!/^(\+?91)?[6-9]\d{9}$/.test(f.phone.replace(/[\s-]/g,'')))x.phone='Enter a valid 10-digit mobile number.';
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim()))x.email='Enter a valid email address.';
  setEr(x);if(Object.keys(x).length)return;
  const c=courses.find(y=>y.slug===f.course);
  const body=`Hello Munnetram Academy,\nName: ${f.name.trim()}\nPhone: ${f.phone.trim()}\nEmail: ${f.email.trim()}\nCourse: ${c?c.name:'General enquiry'}\nMessage: ${f.message.trim()||'-'}`;
  if(kind==='wa'){window.open(wa(body),'_blank','noopener');return}
  const subject='Course enquiry'+(c?' – '+c.name:'');
  if(MAIL_KEY){
   setSt('sending');
   try{
    const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
     body:JSON.stringify({access_key:MAIL_KEY,subject,from_name:f.name.trim(),name:f.name.trim(),email:f.email.trim(),phone:f.phone.trim(),course:c?c.name:'General enquiry',message:f.message.trim()||'-'})});
    const j=await r.json();
    if(j.success){setSt('ok');setF({name:'',phone:'',email:'',course:'',message:''})}else setSt('err');
   }catch{setSt('err')}
   return;
  }
  // No key set: open Gmail compose (works without a mail app installed)
  window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,'_blank','noopener');
  setSt('gmail');
 };
 return <form noValidate onSubmit={e=>e.preventDefault()} aria-label="Enquiry form">
  <label>Name<input value={f.name} onChange={set('name')} autoComplete="name" aria-invalid={!!er.name}/>{er.name&&<small role="alert">{er.name}</small>}</label>
  <label>Phone<input type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" aria-invalid={!!er.phone}/>{er.phone&&<small role="alert">{er.phone}</small>}</label>
  <label>Email<input type="email" value={f.email} onChange={set('email')} autoComplete="email" aria-invalid={!!er.email}/>{er.email&&<small role="alert">{er.email}</small>}</label>
  <label>Course<select value={f.course} onChange={set('course')}><option value="">General enquiry</option>{courses.map(c=><option key={c.slug} value={c.slug}>{c.name}</option>)}</select></label>
  <label>Message<textarea rows="4" value={f.message} onChange={set('message')}/></label>
  <div className="btns"><button type="button" className="btn teal" onClick={()=>go('wa')}>Send on WhatsApp</button><button type="button" className="btn" disabled={st==='sending'} onClick={()=>go('mail')}>{st==='sending'?'Sending…':'Send by Email'}</button></div>
  <div role="status" aria-live="polite" style={{gridColumn:'1/-1',marginTop:14,fontWeight:600}}>
   {st==='ok'&&<p style={{margin:0,padding:'12px 16px',borderRadius:12,background:'#e2f5f3',color:'#066b64'}}>Thank you! Your enquiry has been sent. We will contact you soon.</p>}
   {st==='err'&&<p style={{margin:0,padding:'12px 16px',borderRadius:12,background:'#fde8ea',color:'#b00020'}}>Sorry, we could not send your enquiry. Please use WhatsApp or email us at {EMAIL}.</p>}
   {st==='gmail'&&<p style={{margin:0,padding:'12px 16px',borderRadius:12,background:'#efe6fb',color:'#4E0C7E'}}>Gmail opened in a new tab. Press Send there. If nothing opened, email us at <a href={'mailto:'+EMAIL}>{EMAIL}</a>.</p>}
  </div>
 </form>;
}

const ctCss=`
.ct-top{position:relative;z-index:2;margin-top:-46px;display:grid;gap:20px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}
.ct-i{display:flex;align-items:center;gap:16px;padding:22px;border-radius:20px;background:#fff;border:1px solid #e4dfec;box-shadow:0 14px 34px rgba(78,12,126,.14);color:var(--tx);text-decoration:none;transition:transform .25s,box-shadow .25s}
a.ct-i:hover{transform:translateY(-5px);box-shadow:0 20px 40px rgba(78,12,126,.2)}
.ct-i .ab-ic{width:56px;height:56px;border-radius:16px}
.ct-i small{display:block;margin:0 0 2px;color:#6b6578;font-size:.82rem;font-weight:600;letter-spacing:.05em;text-transform:uppercase}
.ct-i b{display:block;color:var(--p);font-size:1.08rem;overflow-wrap:anywhere}
.ct-main{padding:56px 0 84px}
.ct-g{display:grid;gap:28px;grid-template-columns:minmax(0,.9fr) minmax(0,1.25fr);align-items:start}
.ct-help{padding:30px 28px;border-radius:24px;color:#fff;background:linear-gradient(135deg,#34084f,#4E0C7E 60%,#06645f);box-shadow:0 14px 34px rgba(78,12,126,.2)}
.ct-help h2{color:#fff;font-size:1.5rem;margin:0 0 6px}
.ct-help>p{margin:0 0 22px;color:#e3d6f3}
.ct-help ul{list-style:none;margin:0 0 26px;padding:0;display:grid;gap:12px}
.ct-help li{display:flex;align-items:center;gap:12px;font-weight:600}
.ct-help li span{flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#5eead4;color:#06424a}
.ct-help .btn{display:inline-flex;align-items:center;gap:8px}
.ct-f{padding:34px 32px;border-radius:24px;background:#fff;border:1px solid #e4dfec;box-shadow:0 14px 34px rgba(78,12,126,.1)}
.ct-f h2{margin:0 0 4px;font-size:1.5rem}
.ct-f>p{margin:0 0 22px;color:#5b5568}
.ct-f form{display:grid;grid-template-columns:1fr 1fr;gap:0 18px}
.ct-f label:nth-of-type(5),.ct-f .btns{grid-column:1/-1}
.ct-f label{margin-bottom:16px;color:#2b2536;font-size:.93rem}
.ct-f input,.ct-f select,.ct-f textarea{margin-top:6px;padding:.8em 1em;border:1.5px solid #cfc8da;border-radius:12px;background:#faf8fd;transition:border-color .2s,box-shadow .2s,background .2s}
.ct-f input:focus,.ct-f select:focus,.ct-f textarea:focus{outline:0;border-color:#007E7E;background:#fff;box-shadow:0 0 0 4px rgba(0,126,126,.15)}
.ct-f [aria-invalid=true]{border-color:#b00020}
.ct-f .btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:6px}
.ct-f .btn{flex:1 1 200px;text-align:center;padding:.8em 1.2em}
@media(max-width:900px){.ct-g{grid-template-columns:1fr}.ct-main{padding:44px 0 60px}}
@media(max-width:560px){.ct-f{padding:26px 20px}.ct-f form{grid-template-columns:1fr}}
`;
const ctInfo=[
 ['Phone / WhatsApp',PHONE,'tel:'+TEL,<><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></>],
 ['Alternate Phone',PHONE2,'tel:'+TEL2,<><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></>],
 ['Email',EMAIL,'mailto:'+EMAIL,<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></>],
 ['Training mode','Online Training – Across India',null,<><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></>]];
const ctHelp=['Course curriculum','Batches and demo sessions','Fees and enrollment','Trainer expertise','Certification and projects'];

export const Contact=()=><>
 <section className="ab-hero" style={{paddingBottom:96}}><style dangerouslySetInnerHTML={{__html:abCss+ctCss}}/><div className="wrap">
  <nav className="bc" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span>Contact</span></nav>
  <h1>Contact Munnetram Academy</h1>
  <p style={{margin:0,maxWidth:720,fontSize:'1.12rem',color:'#efe6fb'}}>Let’s Start Your Learning Journey! Have questions about our courses, upcoming batches, training programs or enrollment? We are here to help you find the right learning opportunity.</p></div></section>

 <div className="wrap"><div className="ct-top">{ctInfo.map(([l,v,h,ic])=>{const inner=<><span className="ab-ic"><AbIc s={26}>{ic}</AbIc></span><div><small>{l}</small><b>{v}</b></div></>;
  return h?<a className="ct-i" key={l} href={h}>{inner}</a>:<div className="ct-i" key={l}>{inner}</div>})}</div></div>

 <section className="ct-main"><div className="wrap ct-g">
  <div className="ct-help"><h2>How Can We Help You?</h2><p>Training Programs, Course Details &amp; Enrollment</p>
   <ul>{ctHelp.map(h=><li key={h}><span><AbIc s={16}><path d="M20 6L9 17l-5-5"/></AbIc></span>{h}</li>)}</ul>
   <a className="btn light" href={WA} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></div>
  <div className="ct-f"><h2>Send an Enquiry</h2><p>Fill in your details and we will get back to you.</p><Form/></div>
 </div></section>
</>;

export const NotFound=()=><section className="sec"><div className="wrap"><h1>Page Not Found</h1><p>Sorry, we could not find that page.</p><div className="btns"><Link className="btn" to="/">Go Home</Link><Link className="btn teal" to="/courses">View Courses</Link></div></div></section>;