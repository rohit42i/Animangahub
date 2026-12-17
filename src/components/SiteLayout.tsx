import {useEffect,useState,type FormEvent} from "react";import {Link,NavLink,Outlet,useLocation,useNavigate} from "react-router-dom";import {Search,Menu,X,Sun,Moon,Compass,UserRound} from "lucide-react";import ConsentBanner from "./ConsentBanner";
const nav=[["Discover","/"],["Anime","/anime"],["Manga","/manga"],["Comics","/comics"]];
export default function SiteLayout(){
 const[open,setOpen]=useState(false),[dark,setDark]=useState(()=>typeof window!=="undefined"&&localStorage.getItem("ah-theme")!=="light"),[query,setQuery]=useState("");
 const navigate=useNavigate(),location=useLocation();
 useEffect(()=>{document.documentElement.dataset.theme=dark?"dark":"light";localStorage.setItem("ah-theme",dark?"dark":"light")},[dark]);
 useEffect(()=>{setOpen(false)},[location.pathname]);
 useEffect(()=>{function onKeyDown(event:KeyboardEvent){if(event.key==="Escape")setOpen(false)}window.addEventListener("keydown",onKeyDown);return()=>window.removeEventListener("keydown",onKeyDown)},[]);
 function search(event:FormEvent){event.preventDefault();if(query.trim())navigate(`/search?q=${encodeURIComponent(query.trim())}`)}
 return <div className="app-shell"><header className="site-header top wrap">
  <Link to="/" className="brand" aria-label="Animangahub home"><span className="brand-mark">AH</span><span className="brand-name">Animanga<span>Hub</span></span></Link>
  <nav className="pill-nav" aria-label="Primary navigation">{nav.map(([label,path])=><NavLink end={path==="/"} key={path} to={path} className={({isActive})=>"pill-link"+(isActive?" active":"")}>{label}</NavLink>)}</nav>
  <form className="header-search" role="search" onSubmit={search}><Search size={16}/><input aria-label="Search titles" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search titles…"/><kbd>↵</kbd></form>
  <button className="btn icon-button theme-button" aria-label={dark?"Switch to light theme":"Switch to dark theme"} onClick={()=>setDark(v=>!v)}>{dark?<Sun size={17}/>:<Moon size={17}/>}</button>
  <button className="btn menu-toggle" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} aria-controls="site-mobile-nav" onClick={()=>setOpen(v=>!v)}>{open?<X size={17}/>:<Menu size={17}/>}<span>{open?"Close":"Menu"}</span></button>
 </header>{open&&<nav className="mobile-nav site-menu" id="site-mobile-nav" aria-label="Mobile navigation">{nav.map(([label,path])=><NavLink end={path==="/"} key={path} to={path}>{label}</NavLink>)}<Link to="/browse">Full catalogue</Link><Link to="/shop">Shop</Link><Link to="/about">About</Link></nav>}
 <main className="wrap"><Outlet/></main>
 <footer className="site-footer foot wrap"><div className="foot-brand"><strong>Animangahub</strong><span>Independent discovery for stories worth finding.</span></div><div className="foot-links"><div><strong>Explore</strong><Link to="/browse">Discover</Link><Link to="/anime">Anime</Link><Link to="/manga">Manga</Link><Link to="/comics">Comics</Link><Link to="/novels">Novels</Link></div><div><strong>Information</strong><Link to="/about">About</Link><Link to="/sources">Sources</Link><Link to="/contact">Contact</Link><Link to="/shop">Shop</Link></div><div><strong>Policies</strong><Link to="/copyright">Copyright</Link><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/accessibility">Accessibility</Link></div></div><div className="foot-bottom">© {new Date().getFullYear()} Animangahub. Metadata and official destination links only. We do not host chapters, scans or video streams.</div></footer><ConsentBanner/></div>
}