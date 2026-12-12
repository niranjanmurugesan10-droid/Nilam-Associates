import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight, ArrowUpRight, BadgeCheck, Building2, Check, ChevronDown,
  ChevronRight, ClipboardCheck, FileCheck2, FileText, HeartHandshake,
  Landmark, Menu, MessageCircle, Phone, Search, ShieldCheck, X, Clock3,
  MapPin, Send, Sparkles, Scale, BriefcaseBusiness
} from "lucide-react";
import "./styles.css";
import "./home.css";

const PHONE = "919843336980";
const DISPLAY_PHONE = "+91 98433 36980";

const services = [
  { id:"sale-deed", title:"Sale Deed", tamil:"கிரையப் பத்திரம்", category:"Property Documents", icon:"file", desc:"Assistance with sale deed documentation and the related registration process.", details:["Document requirement guidance","Draft preparation coordination","Registration process guidance"], note:"Requirements can vary based on the property and applicable registration office." },
  { id:"gift-deed", title:"Gift Deed", tamil:"தானப் பத்திரம்", category:"Property Documents", icon:"gift", desc:"Guidance for preparing gift deed documentation for eligible property transfers.", details:["Initial document checklist","Drafting coordination","Registration process guidance"] },
  { id:"settlement-deed", title:"Settlement Deed", tamil:"செட்டில்மெண்ட் பத்திரம்", category:"Property Documents", icon:"file", desc:"Support and guidance for settlement deed documentation and registration.", details:["Document checklist","Preparation guidance","Registration coordination"] },
  { id:"partition-deed", title:"Partition Deed", tamil:"பாகப் பிரிவினைப் பத்திரம்", category:"Property Documents", icon:"land", desc:"Documentation guidance for partition of jointly held property.", details:["Preliminary document review","Draft preparation coordination","Registration guidance"] },
  { id:"release-deed", title:"Release Deed", tamil:"விடுதலைப் பத்திரம்", category:"Property Documents", icon:"file", desc:"Assistance with release deed documentation and registration formalities.", details:["Required document guidance","Draft coordination","Registration guidance"] },
  { id:"power-of-attorney", title:"Power of Attorney", tamil:"பவர் ஆஃப் அட்டார்னி", category:"Legal Documentation", icon:"scale", desc:"Guidance on preparing Power of Attorney documents for the intended purpose.", details:["Purpose-based checklist","Document preparation guidance","Execution and registration guidance"] },
  { id:"will-deed", title:"Will Deed", tamil:"உயில் ஆவணம்", category:"Legal Documentation", icon:"file", desc:"Assistance with Will Deed documentation and the steps involved in execution.", details:["Basic information checklist","Drafting coordination","Execution guidance"] },
  { id:"receipt-deed", title:"Receipt Deed", tamil:"ரசீது ஆவணம்", category:"Legal Documentation", icon:"receipt", desc:"Guidance for receipt-related deed documentation based on the transaction.", details:["Transaction details checklist","Document preparation guidance","Process coordination"] },
  { id:"marriage-registration", title:"Marriage Registration", tamil:"திருமணப் பதிவு", category:"Registration Services", icon:"heart", desc:"Guidance on marriage registration requirements and the application process.", details:["Eligibility and document checklist","Application guidance","Process follow-up support"] },
  { id:"firm-registration", title:"Firm Registration", tamil:"நிறுவனப் பதிவு", category:"Registration Services", icon:"briefcase", desc:"Assistance with firm registration documentation and procedural guidance.", details:["Business information checklist","Documentation guidance","Registration process support"] },
  { id:"dtcp-rera", title:"DTCP & RERA", tamil:"DTCP மற்றும் RERA", category:"Property & Approvals", icon:"building", desc:"Guidance related to DTCP and RERA processes and documentation.", details:["Initial requirement discussion","Document checklist","Application process guidance"] },
  { id:"building-approval", title:"New Building Panchayat Approval", tamil:"புதிய கட்டிட பஞ்சாயத்து அனுமதி", category:"Property & Approvals", icon:"building", desc:"Guidance on documentation and process for new building Panchayat approval.", details:["Basic project details checklist","Required document guidance","Application process support"] },
  { id:"ec", title:"Encumbrance Certificate (EC)", tamil:"வில்லங்கச் சான்று", category:"Property & Approvals", icon:"certificate", desc:"Assistance in understanding and obtaining property Encumbrance Certificate records.", details:["Property details checklist","Application guidance","Record follow-up support"] },
  { id:"modt", title:"MODT", tamil:"Memorandum of Deposit of Title Deeds", category:"Property & Approvals", icon:"land", desc:"Guidance for MODT-related documentation and registration formalities.", details:["Loan/property details checklist","Document guidance","Process coordination"] }
];

const categories = ["All Services","Property Documents","Legal Documentation","Registration Services","Property & Approvals"];

function IconFor({name, size=22}) {
  const props={size,strokeWidth:1.8};
  const map={file:<FileText {...props}/>,gift:<HeartHandshake {...props}/>,land:<Landmark {...props}/>,scale:<Scale {...props}/>,receipt:<ClipboardCheck {...props}/>,heart:<HeartHandshake {...props}/>,briefcase:<BriefcaseBusiness {...props}/>,building:<Building2 {...props}/>,certificate:<BadgeCheck {...props}/>};
  return map[name] || <FileCheck2 {...props}/>;
}

function ServiceArtwork({service,index,number}) {
  return <div className={`service-artwork artwork-tone-${index%4}`} role="img" aria-label={`${service.title} illustration`}>
    <div className="artwork-orbit"></div>
    <div className="artwork-sheet"><div className="artwork-sheet-head"><IconFor name={service.icon} size={16}/><span>G.K.</span></div><i></i><i></i><i></i></div>
    <div className="artwork-symbol"><IconFor name={service.icon} size={29}/></div>
    <span className="artwork-seal"><BadgeCheck size={16}/></span>
    <span className="service-image-number">{number}</span>
  </div>;
}

function App(){
  const [menuOpen,setMenuOpen]=useState(false);
  const [path,setPath]=useState(window.location.pathname);
  const [query,setQuery]=useState("");
  const [category,setCategory]=useState("All Services");
  const [showAll,setShowAll]=useState(false);
  const [form,setForm]=useState({name:"",phone:"",service:"",message:""});
  const [sent,setSent]=useState(false);
  const requestedPath=path.replace(/\/+$/,"")||"/";
  const serviceDetail=services.find(service=>requestedPath===`/services/${service.id}`)||null;
  const page=["/","/about","/services","/how-it-works","/contact"].includes(requestedPath)||serviceDetail?requestedPath:"/";

  useEffect(()=>{
    const handlePopState=()=>setPath(window.location.pathname);
    window.addEventListener("popstate",handlePopState);
    return ()=>window.removeEventListener("popstate",handlePopState);
  },[]);

  useEffect(()=>{
    const titles={"/":"Home","/about":"About","/services":"Services","/how-it-works":"How it works","/contact":"Contact"};
    document.title=`${serviceDetail?serviceDetail.title:titles[page]||"Home"} | G. Kumaran`;
  },[page,serviceDetail]);

  const navigate=(event,nextPath)=>{
    if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    if(nextPath!==window.location.pathname)window.history.pushState({}, "", nextPath);
    setPath(nextPath);
    setMenuOpen(false);
    window.scrollTo(0,0);
  };

  const filtered=useMemo(()=>services.filter(s=>{
    const matchesCategory=category==="All Services" || s.category===category;
    const q=query.trim().toLowerCase();
    const matchesQuery=!q || `${s.title} ${s.tamil} ${s.category} ${s.desc}`.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  }),[query,category]);

  const whatsapp=(service="")=>{
    const msg=`வணக்கம் Kumaran sir, எனக்கு ${service ? service+" service" : "உங்கள் services"} பற்றி விவரம் தெரிந்துகொள்ள வேண்டும்.`;
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`,"_blank","noopener,noreferrer");
  };
  const submitEnquiry=(e)=>{
    e.preventDefault();
    const msg=`வணக்கம் Kumaran sir,\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.service || "Not selected"}\nMessage: ${form.message}`;
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`,"_blank","noopener,noreferrer");
    setSent(true);
  };

  return <div className="app">
    <div className="topline"><div className="container topline-inner"><span><MapPin size={14}/> Tamil Nadu, India</span><span>Professional Documentation & Registration Assistance</span></div></div>
    <header className="header">
      <div className="container nav">
        <a className="brand" href="/" onClick={e=>navigate(e,"/")}>
          <span className="brand-mark"><Landmark size={25}/></span>
          <span><strong>G. KUMARAN</strong><small>DOCUMENTATION SERVICES</small></span>
        </a>
        <button className="mobile-toggle" aria-label="Toggle navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
        <nav className={menuOpen?"nav-links open":"nav-links"}>
          <a href="/" onClick={e=>navigate(e,"/")}>Home</a><a href="/about" onClick={e=>navigate(e,"/about")}>About</a><a href="/services" onClick={e=>navigate(e,"/services")}>Services</a><a href="/how-it-works" onClick={e=>navigate(e,"/how-it-works")}>How it works</a><a href="/contact" onClick={e=>navigate(e,"/contact")}>Contact</a>
          <button className="nav-cta" onClick={()=>whatsapp()}>Enquire now <ArrowUpRight size={16}/></button>
        </nav>
      </div>
    </header>

    <main>
      {page==="/"&&<><section className="hero" id="home">
        <div className="hero-glow glow-one"></div><div className="hero-glow glow-two"></div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot"></span> TRUSTED DOCUMENTATION SUPPORT</div>
            <h1>Important paperwork.<br/><em>Handled with care.</em></h1>
            <p className="hero-lead">Clear guidance for property documents, registrations and approval-related processes — with a personal, approachable service experience.</p>
            <div className="hero-actions"><a className="btn btn-primary" href="/services" onClick={e=>navigate(e,"/services")}>Explore services <ArrowRight size={18}/></a><button className="btn btn-outline" onClick={()=>whatsapp() }><MessageCircle size={18}/> Talk on WhatsApp</button></div>
            <div className="hero-trust"><div className="trust-icon"><ShieldCheck size={20}/></div><div><strong>Guidance you can understand</strong><span>Know the steps and documents before you proceed.</span></div></div>
          </div>
          <div className="hero-visual">
            <div className="visual-orbit orbit-a"></div><div className="visual-orbit orbit-b"></div>
            <div className="document-stack">
              <div className="doc-back"><span className="doc-stamp">DOCUMENT<br/>CHECKLIST</span><div className="doc-lines"></div></div>
              <div className="doc-front"><div className="doc-head"><span className="doc-icon"><FileCheck2 size={27}/></span><span className="doc-label">DOCUMENTATION</span></div><h3>Every detail<br/>in its place.</h3><div className="doc-rule"></div><div className="doc-row"><i></i><span></span></div><div className="doc-row"><i></i><span></span></div><div className="doc-row short"><i></i><span></span></div><div className="doc-footer"><span>G. KUMARAN</span><BadgeCheck size={23}/></div></div>
              <div className="floating-chip chip-top"><span><ShieldCheck size={17}/></span> Step-by-step guidance</div>
              <div className="floating-chip chip-bottom"><span><ClipboardCheck size={17}/></span> Clear document checklist</div>
            </div>
          </div>
        </div>
        <div className="hero-bottom"><div className="container hero-bottom-inner"><span>PROPERTY DOCUMENTS</span><i></i><span>REGISTRATION</span><i></i><span>LEGAL DOCUMENTATION</span><i></i><span>APPROVAL GUIDANCE</span></div></div>
      </section>

      <section className="intro-strip"><div className="container intro-inner"><div className="intro-icon"><Sparkles size={22}/></div><p>Not sure where to begin? <strong>Start with a conversation.</strong> Share what you need and get guidance on the next step.</p><button onClick={()=>whatsapp()} className="text-link">Ask a question <ArrowUpRight size={17}/></button></div></section>

      <section className="section home-services-preview"><div className="container">
        <div className="section-heading"><div><div className="eyebrow dark"><span className="eyebrow-dot"></span> OUR SERVICES</div><h2>Help for the <em>important details.</em></h2><p>Explore a few of the documentation and registration services we support.</p></div><a className="btn btn-dark" href="/services" onClick={e=>navigate(e,"/services")}>All services <ArrowRight size={17}/></a></div>
        <div className="home-featured-grid">{services.slice(0,4).map((service,index)=><a className="home-featured-card" key={service.id} href={`/services/${service.id}`} onClick={e=>navigate(e,`/services/${service.id}`)}><ServiceArtwork service={service} index={index} number={String(index+1).padStart(2,"0")}/><span>{service.category}</span><h3>{service.title}</h3><p className="tamil">{service.tamil}</p></a>)}</div>
      </div></section>

      <section className="home-about-preview"><div className="container home-about-inner"><div className="home-about-icon"><Landmark size={32}/></div><div><div className="eyebrow dark"><span className="eyebrow-dot"></span> PERSONAL GUIDANCE</div><h2>Meet <em>G. Kumaran</em></h2><p>A single point of contact for understanding your documentation and registration needs. Get clear, approachable guidance one step at a time.</p><strong>D.Ted · B.Sc · B.Ed · M.Sc · M.LIS · MSE · PGDCA</strong></div><a className="btn btn-dark" href="/about" onClick={e=>navigate(e,"/about")}>About Kumaran <ArrowRight size={17}/></a></div></section>

      <section className="home-process-preview"><div className="container"><div className="home-process-heading"><div><div className="eyebrow"><span className="eyebrow-dot"></span> A SIMPLE WAY FORWARD</div><h2>Know what happens <em>next.</em></h2><p>Three clear steps to start your enquiry.</p></div><a className="btn btn-outline" href="/how-it-works" onClick={e=>navigate(e,"/how-it-works")}>How it works <ArrowRight size={17}/></a></div><div className="home-steps">{[["01","Tell us what you need"],["02","Understand the requirements"],["03","Move forward with clarity"]].map(([number,title])=><div className="home-step" key={number}><span>{number}</span><strong>{title}</strong></div>)}</div></div></section>

      <section className="home-contact-preview"><div className="container home-contact-inner"><div><span>HAVE A DOCUMENT IN MIND?</span><h2>Start with a <em>conversation.</em></h2><p>Share what you need and get guidance on the next step.</p></div><a className="btn btn-primary" href="/contact" onClick={e=>navigate(e,"/contact")}>Contact us <ArrowRight size={17}/></a></div></section></>}

      {page==="/about"&&<section className="section about-section" id="about"><div className="container about-grid">
        <div className="about-photo-wrap"><div className="about-photo"><img src="/images/g-kumaran-profile.jpeg" alt="G. Kumaran profile placeholder"/><span className="photo-caption">YOUR TRUSTED POINT OF CONTACT</span></div><div className="about-stamp"><BadgeCheck size={23}/><span>PERSONAL<br/>ATTENTION</span></div></div>
        <div className="about-copy"><div className="eyebrow dark"><span className="eyebrow-dot"></span> ABOUT THE PROFESSIONAL</div><h2>Meet <em>G. Kumaran</em></h2><p className="about-lead">A single point of contact for understanding your documentation and registration needs.</p><p className="body-copy">Get approachable guidance on the documents, information and steps involved in your requirement. The focus is on making the process easier to understand, one step at a time.</p>
          <div className="qualifications"><span className="qual-label">QUALIFICATIONS</span><p>D.Ted · B.Sc · B.Ed · M.Sc · M.LIS · MSE · PGDCA</p></div>
          <div className="about-actions"><a className="btn btn-dark" href="/contact" onClick={e=>navigate(e,"/contact")}>Get in touch <ArrowRight size={17}/></a><span className="availability"><i></i> Enquiries welcome</span></div>
        </div>
      </div></section>}

      {page==="/services"&&<section className="section services-section" id="services"><div className="container">
        <div className="section-heading"><div><div className="eyebrow dark"><span className="eyebrow-dot"></span> WHAT WE CAN HELP WITH</div><h2>Services, made <em>clear.</em></h2><p>Explore the service categories and choose what you need help with.</p></div><div className="service-count"><strong>14</strong><span>service areas</span></div></div>
        <div className="catalog-tools"><div className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search a service..." aria-label="Search services"/>{query&&<button onClick={()=>setQuery("")} aria-label="Clear search"><X size={16}/></button>}</div><div className="category-select"><select value={category} onChange={e=>setCategory(e.target.value)} aria-label="Filter by category">{categories.map(c=><option key={c}>{c}</option>)}</select><ChevronDown size={16}/></div></div>
        <div className="category-pills">{categories.map(c=><button key={c} className={category===c?"active":""} onClick={()=>setCategory(c)}>{c}</button>)}</div>
        <div className="services-grid">{filtered.slice(0,showAll?filtered.length:8).map((s,i)=><a className="service-card" key={s.id} href={`/services/${s.id}`} onClick={e=>navigate(e,`/services/${s.id}`)} style={{"--delay":`${i*35}ms`}}><ServiceArtwork service={s} index={services.indexOf(s)} number={String(services.indexOf(s)+1).padStart(2,"0")}/><div className="service-category">{s.category}</div><h3>{s.title}</h3><p className="tamil">{s.tamil}</p><p className="service-desc">{s.desc}</p><div className="service-card-bottom"><span>View details <ArrowUpRight size={16}/></span><span className="round-arrow" aria-hidden="true"><ArrowUpRight size={17}/></span></div></a>)}</div>
        {filtered.length===0&&<div className="empty-state"><Search size={28}/><h3>No matching services</h3><p>Try another keyword or choose a different category.</p><button className="text-link" onClick={()=>{setQuery("");setCategory("All Services")}}>Clear filters</button></div>}
        {filtered.length>8&&<div className="view-all-wrap"><button className="btn btn-outline-dark" onClick={()=>setShowAll(!showAll)}>{showAll?"Show less":"View all services"} <ChevronDown className={showAll?"rotate":""} size={17}/></button></div>}
        <div className="catalog-note"><ShieldCheck size={19}/><p><strong>Every requirement is different.</strong> Service scope, eligibility, fees and document requirements may vary. Contact us to discuss your specific case before proceeding.</p></div>
      </div></section>}

      {serviceDetail&&<section className="service-detail-page"><div className="container">
        <a className="service-detail-back" href="/services" onClick={e=>navigate(e,"/services")}><ChevronRight size={16}/> All services</a>
        <div className="service-detail-grid">
          <div className="service-detail-artwork"><ServiceArtwork service={serviceDetail} index={services.indexOf(serviceDetail)} number={String(services.indexOf(serviceDetail)+1).padStart(2,"0")}/></div>
          <div className="service-detail-copy"><div className="eyebrow dark"><span className="eyebrow-dot"></span> {serviceDetail.category.toUpperCase()}</div><h1>{serviceDetail.title}</h1><p className="service-detail-tamil">{serviceDetail.tamil}</p><p className="service-detail-description">{serviceDetail.desc}</p><h2>How we can assist</h2><ul>{serviceDetail.details.map(detail=><li key={detail}><Check size={17}/>{detail}</li>)}</ul><p className="service-detail-note">Final requirements, fees and process may vary based on your specific case and applicable rules. Please confirm details before proceeding.</p><div className="service-detail-actions"><button className="btn btn-dark" onClick={()=>whatsapp(serviceDetail.title)}>Enquire about this service <ArrowUpRight size={17}/></button><a className="btn btn-outline-dark" href="/contact" onClick={e=>navigate(e,"/contact")}>Contact us <ArrowRight size={17}/></a></div></div>
        </div>
      </div></section>}

      {page==="/how-it-works"&&<section className="process-section" id="process"><div className="container"><div className="process-heading"><div className="eyebrow"><span className="eyebrow-dot"></span> A SIMPLE WAY FORWARD</div><h2>From question to <em>next step.</em></h2><p>Start with the details you have. We’ll help you understand what comes next.</p></div><div className="process-grid">
        {[["01","Tell us what you need","Share the service or document you are looking for.","message"],["02","Understand the requirements","Discuss the details and the documents that may be needed.","check"],["03","Move forward with clarity","Get guidance on the appropriate next steps and process.","arrow"]].map(([n,t,d,ic])=><div className="process-card" key={n}><div className="process-top"><span>{n}</span><div>{ic==="message"?<MessageCircle/>:ic==="check"?<ClipboardCheck/>:<ArrowUpRight/>}</div></div><h3>{t}</h3><p>{d}</p></div>)}
      </div></div></section>}

      {page==="/contact"&&<section className="contact-section" id="contact"><div className="container contact-grid"><div className="contact-copy"><div className="eyebrow"><span className="eyebrow-dot"></span> LET’S TALK</div><h2>Have a document<br/>in <em>mind?</em></h2><p>Tell us what you’re looking for. A quick conversation can help you understand the right next step.</p><div className="contact-detail"><span><Phone size={18}/></span><div><small>CALL / WHATSAPP</small><a href={`tel:+${PHONE}`}>{DISPLAY_PHONE}</a></div></div><div className="contact-detail"><span><Clock3 size={18}/></span><div><small>ENQUIRY HOURS</small><p>Contact to confirm availability</p></div></div><button className="btn btn-light" onClick={()=>whatsapp()}>Message on WhatsApp <ArrowUpRight size={17}/></button></div>
        <form className="enquiry-form" onSubmit={submitEnquiry}><div className="form-heading"><span>QUICK ENQUIRY</span><h3>How can we help?</h3><p>Fill in a few details and continue to WhatsApp.</p></div><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your name"/></label><label>Phone number<input required type="tel" pattern="[0-9+\-\s]{8,16}" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Your contact number"/></label><label>Service required<select value={form.service} onChange={e=>setForm({...form,service:e.target.value})}><option value="">Choose a service (optional)</option>{services.map(s=><option key={s.id} value={s.title}>{s.title}</option>)}</select></label><label>How can we help?<textarea rows="3" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Briefly describe your requirement..."/></label><button className="btn btn-primary form-submit" type="submit">Continue to WhatsApp <Send size={17}/></button><small className="form-privacy"><ShieldCheck size={13}/> Your details are used only to prepare this enquiry message.</small>{sent&&<p className="sent-note"><Check size={15}/> WhatsApp enquiry opened. You can send the message there.</p>}</form>
      </div></section>}
    </main>
    <footer className="footer"><div className="container footer-main"><a className="brand footer-brand" href="/" onClick={e=>navigate(e,"/")}><span className="brand-mark"><Landmark size={23}/></span><span><strong>G. KUMARAN</strong><small>DOCUMENTATION SERVICES</small></span></a><p>Clear guidance. Thoughtful service.<br/>One step at a time.</p><div className="footer-links"><a href="/about" onClick={e=>navigate(e,"/about")}>About</a><a href="/services" onClick={e=>navigate(e,"/services")}>Services</a><a href="/contact" onClick={e=>navigate(e,"/contact")}>Contact</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} G. Kumaran. All rights reserved.</span><span>Service information is general and subject to verification.</span></div></footer>
    <a className="whatsapp-float" href={`https://wa.me/${PHONE}?text=${encodeURIComponent("வணக்கம் Kumaran sir, உங்கள் services பற்றி விவரம் வேண்டும்.")}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={24}/><span>Chat with us</span></a>

  </div>
}

createRoot(document.getElementById("root")).render(<App/>);
