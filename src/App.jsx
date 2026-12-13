import {useEffect,useState} from 'react';
import {Link,NavLink,Routes,Route,useLocation} from 'react-router-dom';
import {courses,PHONE,TEL,PHONE2,TEL2,WA,EMAIL} from './data.js';
import {meta,applyHead} from './seo.js';
import {Home,Courses,Course,About,Contact,NotFound} from './pages.jsx';

const Logo=()=><span className="logo"><img src="/logo.png" alt="Munnetram Academy – Learn, Grow, Achieve" width="168" height="112"/></span>;
























































const css=`
.mh{position:sticky;top:0;z-index:50;background:#fff;border-bottom:1px solid #eee9f3;transition:box-shadow .25s}
.mh.sc{box-shadow:0 6px 24px rgba(78,12,126,.12)}

/* top info bar */
.mh-top{background:linear-gradient(135deg,#4E0C7E,#007E7E);color:#fff;font-size:.85rem;max-height:40px;overflow:hidden;transition:max-height .25s}
.mh.sc .mh-top{max-height:0}
.mh-top .wrap{display:flex;justify-content:space-between;align-items:center;gap:16px;min-height:38px}
.mh-top a{color:#fff;text-decoration:none;display:inline-flex;align-items:center;gap:6px;opacity:.95}
.mh-top a:hover{opacity:1;text-decoration:underline}
.mh-top .r{display:flex;gap:22px}

/* main bar */
.mh-bar{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:72px}
.mh-nav{display:flex;align-items:center;gap:4px}
.mh-nav a{position:relative;color:#1d1b26;text-decoration:none;font-weight:600;font-size:.98rem;padding:10px 14px;border-radius:10px;transition:color .2s,background .2s}
.mh-nav a:hover{color:#4E0C7E;background:#f4f2f7}
.mh-nav a.active{color:#4E0C7E}
.mh-nav a.active::after{content:'';position:absolute;left:14px;right:14px;bottom:3px;height:2px;border-radius:2px;background:linear-gradient(90deg,#4E0C7E,#007E7E)}
.mh-nav a.mh-cta{margin-left:12px;padding:11px 24px;color:#fff;border-radius:99px;background:linear-gradient(135deg,#4E0C7E,#007E7E);box-shadow:0 4px 14px rgba(78,12,126,.30);transition:transform .2s,box-shadow .2s}
.mh-nav a.mh-cta:hover{color:#fff;background:linear-gradient(135deg,#4E0C7E,#007E7E);transform:translateY(-1px);box-shadow:0 8px 20px rgba(78,12,126,.35)}

/* courses dropdown */
.mh-dd{position:relative;display:flex;align-items:center}
.mh-caret{display:grid;place-items:center;margin-left:-10px;padding:8px 6px;background:none;border:0;border-radius:8px;color:#4E0C7E;cursor:pointer}
.mh-caret svg{transition:transform .2s}
.mh-dd:hover .mh-caret svg,.mh-dd.open .mh-caret svg{transform:rotate(180deg)}
.mh-sub{position:absolute;top:100%;left:-8px;min-width:370px;display:flex;flex-direction:column;padding:10px;background:#fff;border:1px solid #e4dfec;border-radius:14px;box-shadow:0 18px 44px rgba(42,7,69,.18);opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity .2s,transform .2s,visibility .2s}
.mh-dd:hover .mh-sub,.mh-dd:focus-within .mh-sub,.mh-dd.open .mh-sub{opacity:1;visibility:visible;transform:none}
.mh-sub a{display:flex;align-items:center;gap:10px;padding:10px 12px;font-weight:500;font-size:.95rem}
.mh-sub a::before{content:'';flex:none;width:8px;height:8px;border-radius:50%;background:linear-gradient(135deg,#4E0C7E,#007E7E)}

/* burger */
.mh-burger{display:none;position:relative;width:44px;height:44px;background:#fff;border:1px solid #e4dfec;border-radius:12px;cursor:pointer}
.mh-burger span{position:absolute;left:11px;right:11px;height:2px;border-radius:2px;background:#4E0C7E;transition:transform .25s,opacity .2s,top .25s}
.mh-burger span:nth-child(1){top:14px}
.mh-burger span:nth-child(2){top:21px}
.mh-burger span:nth-child(3){top:28px}
.mh-burger[aria-expanded=true] span:nth-child(1){top:21px;transform:rotate(45deg)}
.mh-burger[aria-expanded=true] span:nth-child(2){opacity:0}
.mh-burger[aria-expanded=true] span:nth-child(3){top:21px;transform:rotate(-45deg)}

/* mobile */
@media(max-width:900px){
.mh-top{display:none}
.mh-bar{min-height:64px}
.mh-burger{display:block}
.mh-nav{display:none;position:absolute;top:100%;left:0;right:0;flex-direction:column;align-items:stretch;gap:2px;padding:12px 20px 20px;background:#fff;border-top:1px solid #eee9f3;box-shadow:0 14px 24px rgba(42,7,69,.14);max-height:calc(100vh - 70px);overflow:auto}
.mh-nav.open{display:flex}
.mh-nav a{padding:12px 14px}
.mh-nav a.active::after{display:none}
.mh-nav a.active{background:#f4f2f7}
.mh-nav a.mh-cta{margin:10px 0 0;text-align:center}
.mh-dd{flex-wrap:wrap}
.mh-dd>a{flex:1}
.mh-caret{margin:0;padding:12px}
.mh-sub{display:none;position:static;width:100%;min-width:0;padding:0 0 4px 14px;border:0;box-shadow:none;opacity:1;visibility:visible;transform:none}
.mh-dd.open .mh-sub{display:flex}
}
`;

const Ico=({d})=><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d}/></svg>;

function Header(){
 const [m,setM]=useState(false),[d,setD]=useState(false),[sc,setSc]=useState(false);
 const {pathname}=useLocation();
 useEffect(()=>{setM(false);setD(false)},[pathname]);
 useEffect(()=>{
  const onScroll=()=>setSc(window.scrollY>8);
  const onKey=e=>{if(e.key==='Escape'){setM(false);setD(false)}};
  onScroll();
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('keydown',onKey);
  return()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('keydown',onKey)};
 },[]);
 return <header className={'mh'+(sc?' sc':'')}>
  <style dangerouslySetInnerHTML={{__html:css}}/>
  <div className="mh-top"><div className="wrap">
   <span>Online Training – Across Tamilnadu</span>
   <div className="r">
    <a href={'tel:'+TEL}><Ico d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>{PHONE}</a>
    <a href={'tel:'+TEL2}><Ico d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>{PHONE2}</a>
    <a href={'mailto:'+EMAIL}><Ico d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6"/>{EMAIL}</a>
   </div>
  </div></div>
  <div className="wrap mh-bar">
   <Link to="/" aria-label="Munnetram Academy home"><Logo/></Link>
   <button className="mh-burger" aria-label="Toggle menu" aria-expanded={m} onClick={()=>setM(!m)}><span/><span/><span/></button>
   <nav className={'mh-nav'+(m?' open':'')} aria-label="Main">
    <NavLink to="/" end>Home</NavLink>
    <div className={'mh-dd'+(d?' open':'')}>
     <NavLink to="/courses">Courses</NavLink>
     <button className="mh-caret" aria-label="Toggle courses menu" aria-expanded={d} onClick={()=>setD(!d)}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
     </button>
     <div className="mh-sub">{courses.map(c=><Link key={c.slug} to={'/courses/'+c.slug}>{c.name}</Link>)}</div>
    </div>
    <NavLink to="/about">About</NavLink>
    <NavLink to="/contact">Contact Us</NavLink>
    <Link className="mh-cta" to="/contact">Enquire Now</Link>
   </nav>
  </div>
 </header>;
}
































const fcss=`
.mf{position:relative;margin-top:0;background:linear-gradient(160deg,#2a0745 0%,#3a0a5e 55%,#08403f 130%);color:#d9cfe6;font-size:.96rem}
.mf::before{content:'';position:absolute;top:0;left:0;right:0;height:4px;background:linear-gradient(90deg,#4E0C7E,#007E7E,#4E0C7E)}
.mf a{color:#d9cfe6;text-decoration:none;transition:color .2s,transform .2s}
.mf a:hover{color:#7fe3e3}
.mf-main{display:grid;gap:40px;grid-template-columns:1.5fr 1fr 1.4fr 1.4fr;padding:64px 0 44px}
.mf h3{position:relative;margin:0 0 22px;padding-bottom:12px;color:#fff;font-size:1.05rem;letter-spacing:.04em;text-transform:uppercase}
.mf h3::after{content:'';position:absolute;left:0;bottom:0;width:36px;height:3px;border-radius:3px;background:linear-gradient(90deg,#9b4dd1,#00b3b3)}
.mf ul{list-style:none;margin:0;padding:0}
.mf li{margin:0 0 11px}

/* brand column */
.mf-logo{display:inline-block;padding:6px 10px;background:#fff;border-radius:14px;box-shadow:0 6px 18px rgba(0,0,0,.25)}
.mf-about{margin:18px 0 20px;line-height:1.7;max-width:320px}
.mf-tag{display:inline-block;margin-bottom:18px;padding:5px 14px;border:1px solid rgba(255,255,255,.28);border-radius:99px;color:#fff;font-weight:600;font-size:.85rem;letter-spacing:.06em}
.mf-soc{display:flex;gap:10px}
.mf-soc a{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);color:#fff}
.mf-soc a:hover{background:linear-gradient(135deg,#7a2bb5,#00a3a3);color:#fff;transform:translateY(-3px)}

/* link lists */
.mf-links a{display:inline-flex;align-items:center;gap:8px}
.mf-links a svg{flex:none;color:#00b3b3;transition:transform .2s}
.mf-links a:hover{transform:translateX(4px)}
.mf-links a:hover svg{transform:translateX(2px)}

/* contact rows */
.mf-ct li{display:flex;gap:14px;align-items:flex-start;margin-bottom:16px;line-height:1.5}
.mf-ci{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:rgba(255,255,255,.1);color:#7fe3e3}
.mf-ct small{display:block;margin:0 0 2px;color:#a99bbb;font-size:.78rem;letter-spacing:.05em;text-transform:uppercase}
.mf-ct a,.mf-ct span.v{color:#fff;font-weight:500;word-break:break-word}
.mf-wa{display:inline-flex;align-items:center;gap:8px;margin-top:6px;padding:11px 22px;border-radius:99px;background:#25D366;color:#fff!important;font-weight:700;box-shadow:0 6px 16px rgba(37,211,102,.3)}
.mf-wa:hover{transform:translateY(-2px);color:#fff!important}

/* bottom bar */
.mf-bot{border-top:1px solid rgba(255,255,255,.14)}
.mf-bot .wrap{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;padding-top:20px;padding-bottom:22px;padding-right:90px;font-size:.88rem;color:#b9abcb}
.mf-up{display:inline-flex;align-items:center;gap:6px;padding:8px 16px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:99px;color:#fff;font:inherit;font-size:.85rem;font-weight:600;cursor:pointer;transition:background .2s}
.mf-up:hover{background:rgba(255,255,255,.2)}

@media(max-width:980px){.mf-main{grid-template-columns:1fr 1fr;gap:36px}}
@media(max-width:600px){
.mf-main{grid-template-columns:1fr;padding:48px 0 32px}
.mf-bot .wrap{flex-direction:column;align-items:flex-start;padding-right:20px}
}
`;

const FIco=({d,s=18})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d}/></svg>;
const I={
 phone:"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z",
 mail:"M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
 globe:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20",
 chev:"M9 18l6-6-6-6",
 up:"M18 15l-6-6-6 6"
};
const WaIcon=({s=18})=><svg viewBox="0 0 24 24" width={s} height={s} aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/><path fill="currentColor" d="M16.6 14.2c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.8 6.8 0 0 1-3.4-3c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5 5 0 0 0 1 2.6 11.4 11.4 0 0 0 4.4 3.9c1.6.7 2.2.7 3 .6a2.5 2.5 0 0 0 1.6-1.1 2 2 0 0 0 .1-1.1c-.1-.1-.2-.2-.5-.3z"/></svg>;

function Footer(){
 const pages=[['/','Home'],['/courses','Courses'],['/about','About'],['/contact','Contact Us']];
 return <footer className="mf">
  <style dangerouslySetInnerHTML={{__html:fcss}}/>
  <div className="wrap mf-main">

   <div>
    <Link to="/" aria-label="Munnetram Academy home" className="mf-logo"><Logo/></Link>
    <p className="mf-about">An online skill-development and professional training institute offering industry-oriented, project-based learning Across Tamilnadu.</p>
    <span className="mf-tag">Learn • Grow • Achieve</span>
    <div className="mf-soc">
     <a href={WA} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><WaIcon/></a>
     <a href={'tel:'+TEL} aria-label="Call us"><FIco d={I.phone}/></a>
     <a href={'mailto:'+EMAIL} aria-label="Email us"><FIco d={I.mail}/></a>
    </div>
   </div>

   <nav aria-label="Footer pages">
    <h3>Quick Links</h3>
    <ul className="mf-links">{pages.map(([u,t])=><li key={u}><Link to={u}><FIco d={I.chev} s={14}/>{t}</Link></li>)}</ul>
   </nav>

   <nav aria-label="Footer courses">
    <h3>Our Courses</h3>
    <ul className="mf-links">{courses.map(c=><li key={c.slug}><Link to={'/courses/'+c.slug}><FIco d={I.chev} s={14}/>{c.name}</Link></li>)}</ul>
   </nav>

   <div>
    <h3>Get in Touch</h3>
    <ul className="mf-ct">
     <li><span className="mf-ci"><FIco d={I.phone}/></span><div><small>Phone / WhatsApp</small><a href={'tel:'+TEL}>{PHONE}</a><br/><a href={'tel:'+TEL2}>{PHONE2}</a></div></li>
     <li><span className="mf-ci"><FIco d={I.mail}/></span><div><small>Email</small><a href={'mailto:'+EMAIL}>{EMAIL}</a></div></li>
     <li><span className="mf-ci"><FIco d={I.globe}/></span><div><small>Mode</small><span className="v">Online Training – Across Tamilnadu</span></div></li>
    </ul>
    <a className="mf-wa" href={WA} target="_blank" rel="noopener noreferrer"><WaIcon/>Chat on WhatsApp</a>
   </div>

  </div>
  <div className="mf-bot"><div className="wrap">
   <span>© {new Date().getFullYear()} Munnetram Academy. All rights reserved.</span>
   <button type="button" className="mf-up" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}><FIco d={I.up} s={14}/>Back to top</button>
  </div></div>
 </footer>;
}


































const WhatsApp=()=><a className="wa" href={WA} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
 <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path fill="#fff" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/><path fill="#fff" d="M16.6 14.2c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.8 6.8 0 0 1-3.4-3c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5 5 0 0 0 1 2.6 11.4 11.4 0 0 0 4.4 3.9c1.6.7 2.2.7 3 .6a2.5 2.5 0 0 0 1.6-1.1 2 2 0 0 0 .1-1.1c-.1-.1-.2-.2-.5-.3z"/></svg></a>;

export default function App(){
 const {pathname}=useLocation();
 useEffect(()=>{applyHead(meta(pathname));window.scrollTo(0,0)},[pathname]);
 return <><Header/><main><Routes>
  <Route path="/" element={<Home/>}/><Route path="/courses" element={<Courses/>}/><Route path="/courses/:slug" element={<Course/>}/>
  <Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/>
 </Routes></main><Footer/><WhatsApp/></>;
}