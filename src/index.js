const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET,POST,OPTIONS","Access-Control-Allow-Headers":"Content-Type,Authorization"};
const out=(v,s=200)=>new Response(JSON.stringify(v),{status:s,headers:{...cors,"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"}});
const clean=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const page=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#263744"><meta name="description" content="Discover anime, manga, manhwa and comics. Explore titles, organise your library and share reviews on Animangahub."><meta property="og:type" content="website"><meta property="og:site_name" content="Animangahub"><meta property="og:title" content="Animangahub — Discover your next story"><meta property="og:description" content="Discover anime, manga, manhwa and comics. Explore titles, organise your library and share reviews."><meta name="twitter:card" content="summary"><meta name="twitter:title" content="Animangahub — Discover your next story"><meta name="twitter:description" content="Discover anime, manga, manhwa and comics."><title>Animangahub — Discover anime, manga, manhwa and comics</title><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap');
:root{color-scheme:dark;--bg:#101114;--panel:#191b20;--text:#f5f5f4;--muted:#a0a2aa;--line:#2b2e36;--accent:#f0b35b}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:15px/1.5 Inter,system-ui,sans-serif}.wrap{max-width:1200px;margin:auto;padding:0 26px}.top{height:72px;border-bottom:1px solid var(--line);display:flex;align-items:center;gap:30px}.brand{font-weight:850;font-size:21px;letter-spacing:-1px}.brand span{color:var(--accent)}nav{display:flex;gap:22px;color:#c7c8cc;font-size:14px}.search{margin-left:auto;width:min(300px,30vw);background:var(--panel);border:1px solid var(--line);border-radius:7px;padding:10px 13px;color:white}.btn{border:1px solid var(--line);background:var(--panel);color:white;padding:9px 13px;border-radius:6px;cursor:pointer}.primary{background:var(--accent);color:#171717;border-color:var(--accent);font-weight:700}.hero{padding:58px 0 34px;display:grid;grid-template-columns:1.2fr .8fr;gap:28px;align-items:center}.eyebrow{color:var(--accent);font-size:12px;letter-spacing:2px;text-transform:uppercase;font-weight:700}.hero h1{font-size:clamp(38px,5vw,62px);line-height:1.04;letter-spacing:-2.5px;margin:14px 0}.hero p{color:var(--muted);max-width:510px;font-size:16px}.art{position:relative;isolation:isolate;overflow:hidden;min-height:280px;border:1px solid #34343a;border-radius:10px;background:radial-gradient(ellipse at 65% 30%,#66503a,#28252a 38%,#17191e 75%);display:flex;align-items:end;padding:24px}.art-media{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover;object-position:center 28%;opacity:0;transition:opacity .45s ease,transform 1s ease}.art.has-image .art-media{opacity:1}.art:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(12,13,16,.04) 5%,rgba(12,13,16,.18) 38%,rgba(12,13,16,.88) 100%);pointer-events:none}.art>div{position:relative;z-index:1}.art strong{font-size:28px;display:block;line-height:1.1;color:#fff}.art .muted{color:#e2e2e2}.art:hover .art-media{transform:scale(1.035)}.section{padding:25px 0 40px}.section h2{font-size:23px;margin:0}.muted{color:var(--muted);font-size:13px}.tabs{display:flex;gap:8px;margin:20px 0}.tab{border:1px solid var(--line);color:#bbb;background:transparent;border-radius:5px;padding:8px 14px;cursor:pointer}.tab.active{background:var(--accent);color:#191919}.grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:16px}.tile{min-width:0;cursor:pointer}.cover{aspect-ratio:3/4;border-radius:7px;background:var(--panel);overflow:hidden;border:1px solid var(--line)}.cover img{width:100%;height:100%;object-fit:cover}.tile h3{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:8px 0 2px}.empty{border:1px dashed #3a3d45;border-radius:8px;padding:30px;text-align:center;color:var(--muted);grid-column:1/-1}.modal{display:none;position:fixed;inset:0;background:#000b;z-index:5;overflow:auto;padding:5vh 16px}.dialog{max-width:760px;margin:auto;background:#191b20;border:1px solid var(--line);border-radius:12px;padding:24px}.dialog-head{display:flex;justify-content:space-between;gap:16px}.field{display:block;width:100%;background:#101114;border:1px solid var(--line);border-radius:6px;padding:11px;color:white;margin:8px 0 12px}.row{display:flex;gap:10px;flex-wrap:wrap}.review{border-top:1px solid var(--line);padding:12px 0}.foot{border-top:1px solid var(--line);padding:22px 0;color:var(--muted);font-size:12px}@media(max-width:850px){.grid{grid-template-columns:repeat(4,1fr)}.hero{grid-template-columns:1fr}}@media(max-width:600px){.wrap{padding:0 16px}.top{height:62px;gap:12px}.top nav{display:none}.search{width:42%;font-size:12px}.hero{padding:40px 0 24px}.art{min-height:150px}.grid{grid-template-columns:repeat(3,1fr);gap:11px}.hero h1{letter-spacing:-1.5px}}
.tile{transition:transform .18s ease}.tile:hover{transform:translateY(-4px)}.btn,.tab{transition:transform .16s ease,background .16s ease}.btn:active,.tab:active{transform:scale(.97)}button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible{outline:2px solid var(--accent);outline-offset:3px}.foot a{color:#ddd;margin-right:14px;text-underline-offset:3px}.section{scroll-margin-top:80px}@media(max-width:600px){#cards{display:flex;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;padding:2px 2px 14px;touch-action:pan-x}.tile{flex:0 0 42%;scroll-snap-align:start}.tile:hover{transform:none}.top{position:sticky;top:0;z-index:4;background:#101114ee;backdrop-filter:blur(8px)}}@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}
:root{color-scheme:dark;--bg:#0d0f13;--panel:#151922;--panel2:#1b202b;--text:#f4f5f7;--muted:#9ba3b2;--line:#292f3b;--accent:#ff765f;--accent2:#ff9b78}
html{scroll-behavior:smooth}body{background:var(--bg);color:var(--text);font-family:'DM Sans',Inter,system-ui,sans-serif;font-size:15px;line-height:1.6;letter-spacing:-.01em;-webkit-font-smoothing:antialiased}
h1,h2,h3,.brand,.eyebrow{font-family:'Space Grotesk','DM Sans',sans-serif}
.wrap{max-width:1320px;padding-left:32px;padding-right:32px}
.top{height:78px;border-color:var(--line);gap:34px}
.brand{font-size:22px;letter-spacing:-1.2px;font-weight:700}
.brand span{color:var(--accent)}
nav{gap:26px;font-weight:600;color:#b8bfcb}
nav a{transition:color .18s}nav a:hover{color:#fff}
.search{width:min(340px,30vw);background:#151922;border:1px solid #303744;border-radius:9px;padding:12px 15px;font:inherit;color:#fff;transition:border-color .2s,box-shadow .2s}
.search:focus,.field:focus{border-color:var(--accent);box-shadow:0 0 0 3px #ff765f20;outline:none}
.btn{border:1px solid #353d4a;background:#1a202a;color:#f3f4f6;padding:10px 16px;border-radius:8px;min-height:42px;font:600 14px 'DM Sans',sans-serif;letter-spacing:0;cursor:pointer;transition:transform .18s,border-color .18s,background .18s,box-shadow .18s}
.btn:hover{background:#252d39;border-color:#515c6d;transform:translateY(-1px)}
.btn.primary{background:var(--accent);border-color:var(--accent);color:#171719;box-shadow:0 5px 18px #ff765f22}
.btn.primary:hover{background:#ff907b;border-color:#ff907b;box-shadow:0 8px 24px #ff765f35}
.hero{padding:76px 0 50px;grid-template-columns:1.12fr .88fr;gap:56px}
.eyebrow{color:var(--accent);font-size:11px;letter-spacing:2.3px;font-weight:700}
.hero h1{font-size:clamp(44px,5.2vw,70px);line-height:1.02;letter-spacing:-3.4px;margin:18px 0 20px;font-weight:700}
.hero p{color:#aeb5c1;max-width:510px;font-size:17px;line-height:1.75;margin:0 0 27px}
.art{min-height:330px;border:1px solid #343b48;border-radius:14px;padding:30px;background:radial-gradient(ellipse at 75% 22%,#65443e 0%,#332a31 30%,#1b202a 72%);box-shadow:0 22px 70px #0005;position:relative;overflow:hidden}
.art:before{content:"";position:absolute;width:250px;height:250px;border:1px solid #ffffff18;border-radius:50%;right:8%;top:12%;box-shadow:0 0 0 26px #ffffff08,0 0 0 54px #ffffff05}
.art>div{position:relative;z-index:1}.art strong{font:700 clamp(25px,3vw,36px)/1.12 'Space Grotesk',sans-serif;max-width:330px;letter-spacing:-1.2px}
.section{padding:34px 0 54px}
.section h2{font-size:27px;letter-spacing:-.8px;margin:0 0 3px}
.muted{color:var(--muted);font-size:13px}
.tabs{gap:9px;margin:22px 0 23px}
.tab{border:1px solid #303744;color:#aeb6c3;background:#151922;border-radius:8px;padding:9px 17px;font:600 13px 'DM Sans',sans-serif;cursor:pointer;transition:all .18s}
.tab:hover{border-color:#596475;color:#fff}.tab.active{background:#ff765f;color:#181719;border-color:#ff765f}
.grid{grid-template-columns:repeat(5,minmax(0,1fr));gap:25px 19px}
.tile{min-width:0;cursor:pointer;transition:transform .22s ease}
.tile:hover{transform:translateY(-5px)}
.cover{aspect-ratio:3/4.15;border-radius:10px;background:#191f29;border:1px solid #303744;overflow:hidden;box-shadow:0 5px 18px #0003;transition:border-color .2s,box-shadow .2s}
.tile:hover .cover{border-color:#5b6677;box-shadow:0 12px 28px #0005}
.cover img{transition:transform .35s ease}.tile:hover .cover img{transform:scale(1.035)}
.tile h3{font:600 15px/1.35 'DM Sans',sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:10px 0 3px;color:#f0f2f5}
.tile .muted{font-size:12px;color:#929baa}
.empty{border:1px dashed #3b4452;border-radius:12px;padding:44px 24px;color:#aab2bf;background:#131720}
#status{margin-top:16px}
.dialog{max-width:790px;background:#151922;border:1px solid #353d49;border-radius:16px;padding:30px;box-shadow:0 28px 90px #0009}
.dialog h2{font:700 30px/1.15 'Space Grotesk',sans-serif;letter-spacing:-1px}
.dialog h3{font:600 18px 'Space Grotesk',sans-serif;margin-top:26px}
.field{background:#0f131a;border:1px solid #343d4a;border-radius:8px;padding:12px 14px;color:#fff;font:14px 'DM Sans',sans-serif}
.review{border-color:#303744;color:#e5e8ed}
.modal{background:#05070bd9;backdrop-filter:blur(5px);padding:4vh 16px}
.foot{border-color:#292f3b;padding:27px 0 34px;color:#8791a1;font-size:12px}
.foot a{color:#cbd1da;text-decoration:none;margin-right:18px}.foot a:hover{color:var(--accent)}
@media(max-width:1000px){.wrap{padding-left:24px;padding-right:24px}.grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:22px 16px}.hero{gap:30px}}
@media(max-width:700px){.wrap{padding-left:18px;padding-right:18px}.top{height:66px;gap:10px}.brand{font-size:18px}.search{width:40%;padding:9px 10px;font-size:12px}.top>.btn{padding:8px 10px;min-height:38px;font-size:12px}.hero{padding:45px 0 30px;gap:22px}.hero h1{font-size:clamp(40px,10vw,54px);letter-spacing:-2.3px}.hero p{font-size:15px}.art{min-height:190px;padding:22px}.section{padding:26px 0 40px}.section h2{font-size:23px}.grid{display:flex;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;gap:13px;padding:2px 2px 15px;touch-action:pan-x}.tile{flex:0 0 42%;scroll-snap-align:start}.tile h3{font-size:13px}.dialog{padding:20px}.dialog h2{font-size:25px}}
@media(max-width:390px){.tile{flex-basis:47%}.brand{font-size:16px}.search{width:38%}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}

/* Softer, more consistent component edges */
.search{border-radius:12px}
.btn{border-radius:12px;transition:transform .22s cubic-bezier(.2,.8,.2,1),border-color .22s ease,background .22s ease,box-shadow .22s ease}
.tab{border-radius:10px}
.art{border-radius:18px}
.cover{border-radius:14px}
.empty{border-radius:14px}
.dialog{border-radius:20px}
.field{border-radius:10px}
.tile .cover{overflow:hidden}
.btn:active,.tab:active{transform:scale(.985)}


/* Animangahub visual system refresh */
:root{
  --bg:#0b1020;--panel:#141c30;--panel2:#1b2740;--text:#f6f7fb;
  --muted:#a7b2c8;--line:#293650;--accent:#ff7048;--accent2:#54d6c7;
  --surface-raised:#19243a;--focus:#8be7dc;
}
html{background:var(--bg);color-scheme:dark}
body{background:radial-gradient(ellipse at 78% -12%,#1c2a49 0,transparent 36%),var(--bg);color:var(--text)}
.wrap{max-width:1380px}
.top{border-bottom:1px solid #ffffff12}
.brand{font-size:23px;letter-spacing:-1.1px}
.brand span{color:var(--accent)}
nav{color:#c2cbe0}
nav a{color:inherit;text-decoration:none}
nav a:hover{color:var(--accent2)}
.search{background:#111a2d;border-color:#34435f;border-radius:10px}
.search::placeholder{color:#8795af}
.search:focus,.field:focus{border-color:var(--accent2);box-shadow:0 0 0 3px #54d6c72b}
.btn{background:#1a2740;border:1px solid #3a4966;color:#f7f8fc;border-radius:10px;min-height:44px;padding:11px 18px;font-weight:650;box-shadow:0 2px 0 #0002;transition:background .2s,border-color .2s,transform .2s,box-shadow .2s}
.btn:hover{background:#263653;border-color:#7183a4;transform:translateY(-2px);box-shadow:0 7px 18px #03081766}
.btn:active{transform:translateY(0) scale(.985)}
.btn.primary{background:var(--accent);border-color:var(--accent);color:#1a1420;box-shadow:0 5px 18px #ff704833}
.btn.primary:hover{background:#ff8968;border-color:#ff8968;box-shadow:0 9px 24px #ff70484a}
.hero{padding:78px 0 58px;gap:64px}
.hero h1{color:#fff;max-width:720px}
.hero p{color:#b5bfd2}
.eyebrow{color:var(--accent2)}
.art{background:linear-gradient(135deg,#1a2946 0%,#263b59 48%,#35283c 100%);border:1px solid #ffffff20;border-radius:18px;box-shadow:0 24px 70px #02071488}
.art:before{border-color:#ffffff24;box-shadow:0 0 0 28px #ffffff0a,0 0 0 58px #ffffff07}
.art strong{color:#fff}
.section h2{color:#f8f9fc}
.tabs .tab{background:#141e32;border-color:#35435d;color:#c0cbe0;border-radius:9px}
.tabs .tab:hover{border-color:var(--accent2);color:#fff}
.tabs .tab.active{background:var(--accent);border-color:var(--accent);color:#1a1420}
.grid{gap:28px 20px}
.tile{cursor:pointer}
.cover{background:#18243a;border:1px solid #35435e;border-radius:12px;box-shadow:0 7px 22px #02081755}
.tile:hover .cover{border-color:#7186aa;box-shadow:0 14px 32px #02081788}
.tile h3{color:#f7f8fc;font-size:15px}
.tile .muted{color:#9eacc4}
.empty{background:#121c30;border-color:#465775;color:#b7c3d8}
.dialog{background:#141e32;border-color:#40516f;border-radius:16px}
.field{background:#0e1729;border-color:#3b4b69;border-radius:9px}
.review{border-color:#34435e}
.foot{border-color:#2a3852}
.foot a:hover{color:var(--accent2)}
button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible{outline:2px solid var(--focus);outline-offset:3px}

/* Tablet and phone layouts: real grid, readable navigation, no clipped controls */
@media(max-width:1000px){
  .wrap{padding-left:24px;padding-right:24px}
  .hero{gap:34px}
  .grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:22px 16px}
}
@media(max-width:700px){
  .wrap{padding-left:18px;padding-right:18px}
  .top{position:sticky;top:0;z-index:10;height:auto;min-height:0;padding-top:12px;padding-bottom:12px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px 12px;background:#0b1020f5;backdrop-filter:blur(14px)}
  .brand{font-size:20px;align-self:center}
  .top>.btn{grid-column:2;grid-row:1;min-height:40px;padding:8px 14px;font-size:13px}
  .top nav{grid-column:1/-1;grid-row:2;display:flex;gap:22px;overflow-x:auto;white-space:nowrap;padding:3px 0 7px;scrollbar-width:none;font-size:13px}
  .top nav::-webkit-scrollbar{display:none}
  .search{grid-column:1/-1;grid-row:3;width:100%;min-width:0;height:44px;padding:10px 13px;font-size:14px}
  .hero{padding:42px 0 30px;grid-template-columns:1fr;gap:24px}
  .hero h1{font-size:clamp(39px,10vw,54px);letter-spacing:-2.2px;line-height:1.04}
  .hero p{font-size:15px;line-height:1.65}
  .art{min-height:180px;padding:22px}
  .section{padding:24px 0 36px}
  .section h2{font-size:22px}
  .grid,#cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 13px;overflow:visible;padding:0;scroll-snap-type:none}
  .tile{min-width:0;width:auto;flex:none;scroll-snap-align:none}
  .cover{aspect-ratio:3/4.15;border-radius:10px}
  .tile h3{font-size:14px;white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:38px;margin:8px 0 3px}
  .tile .muted{font-size:12px}
  .tabs{overflow-x:auto;white-space:nowrap;padding-bottom:4px;scrollbar-width:none}
  .tabs::-webkit-scrollbar{display:none}
  .tab{flex:0 0 auto}
  .dialog{width:100%;padding:20px;border-radius:14px}
  .modal{padding:14px 10px;align-items:flex-start}
  .row>.btn{flex:1 1 auto}
  .foot{padding-bottom:28px;line-height:2}
}
@media(min-width:430px) and (max-width:700px){
  .grid,#cards{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px 14px}
}
@media(max-width:360px){
  .wrap{padding-left:14px;padding-right:14px}
  .grid,#cards{gap:18px 10px}
  .hero h1{font-size:38px}
  .brand{font-size:18px}
}
@media(prefers-reduced-motion:reduce){
  *,*:before,*:after{scroll-behavior:auto!important;transition:none!important;animation:none!important}
}


/* Animangahub — editorial light design system */
:root{
 color-scheme:light;
 --bg:#f5f6f8;--panel:#ffffff;--panel2:#eef1f6;--text:#171c2b;
 --muted:#687286;--line:#e1e5ed;--accent:#3159dc;--accent2:#f06a4f;
 --focus:#3159dc;--surface-raised:#fff;
}
html{background:var(--bg);color-scheme:light;scroll-behavior:smooth}
body{background:var(--bg);color:var(--text);font-family:'Manrope',sans-serif;font-size:15px;line-height:1.65;letter-spacing:-.012em;-webkit-font-smoothing:antialiased}
h1,h2,h3,.brand,.eyebrow,.art strong,.dialog h2,.dialog h3{font-family:'Sora','Manrope',sans-serif}
.wrap{max-width:1360px}
.top{background:#f5f6f8;border-bottom:1px solid #e5e8ef}
.brand{color:#171c2b;font-weight:800;letter-spacing:-1.25px}
.brand span{color:var(--accent)}
nav{color:#505b70;font-weight:650}
nav a{color:inherit;text-decoration:none;transition:color .24s cubic-bezier(.2,.75,.25,1)}
nav a:hover{color:var(--accent)}
.search,.field{background:#fff;color:#171c2b;border:1px solid #dce1ea;border-radius:12px;box-shadow:0 1px 2px #17213b08;transition:border-color .24s cubic-bezier(.2,.75,.25,1),box-shadow .24s cubic-bezier(.2,.75,.25,1),background .24s}
.search::placeholder,.field::placeholder{color:#8992a3}
.search:focus,.field:focus{outline:none;border-color:#7892ed;box-shadow:0 0 0 4px #3159dc18;background:#fff}
.btn,.tab{
 font-family:'Manrope',sans-serif;font-weight:750;letter-spacing:-.01em;
 transition:transform .28s cubic-bezier(.2,.75,.25,1),background-color .28s cubic-bezier(.2,.75,.25,1),border-color .28s cubic-bezier(.2,.75,.25,1),color .28s cubic-bezier(.2,.75,.25,1),box-shadow .28s cubic-bezier(.2,.75,.25,1);
}
.btn{background:#fff;border:1px solid #dce1ea;color:#20283a;border-radius:11px;min-height:44px;padding:11px 18px;box-shadow:0 2px 4px #17213b08}
.btn:hover{background:#f0f3fa;border-color:#c4cde0;color:#17213b;transform:translateY(-1px);box-shadow:0 7px 18px #17213b12}
.btn:active,.tab:active{transform:scale(.975);box-shadow:none}
.btn.primary{background:var(--accent);border-color:var(--accent);color:#fff;box-shadow:0 5px 14px #3159dc24}
.btn.primary:hover{background:#2449c3;border-color:#2449c3;color:#fff;box-shadow:0 8px 20px #3159dc30}
.hero{padding:76px 0 62px;gap:60px}
.eyebrow{color:var(--accent);font-size:11px;letter-spacing:2px;font-weight:800}
.hero h1{color:#171c2b;font-weight:800;letter-spacing:-3.4px;line-height:1.04}
.hero p{color:#606b80;line-height:1.8}
.art{background:linear-gradient(140deg,#243f9d 0%,#4268dc 55%,#7c8fe4 100%);border:0;border-radius:22px;box-shadow:0 22px 55px #3159dc25;overflow:hidden}
.art:before{border-color:#ffffff40;box-shadow:0 0 0 28px #ffffff12,0 0 0 58px #ffffff0a}
.art strong{color:#fff;font-weight:700;letter-spacing:-1px}
.art .muted{color:#e5eaff}
.section h2{color:#171c2b;font-weight:700;letter-spacing:-.9px}
.muted{color:#737e91}
.tabs .tab{background:#fff;border:1px solid #e0e5ee;color:#626d81;border-radius:10px;padding:10px 17px}
.tabs .tab:hover{background:#eef2ff;border-color:#c5d1fb;color:#2449c3}
.tabs .tab.active{background:#202d50;border-color:#202d50;color:#fff;box-shadow:0 4px 12px #202d5020}
.grid{gap:28px 20px}
.tile{cursor:pointer;transition:transform .32s cubic-bezier(.2,.75,.25,1)}
.tile:hover{transform:translateY(-4px)}
.cover{background:#e9edf4;border:1px solid #e2e6ee;border-radius:13px;box-shadow:0 4px 12px #17213b0c;transition:border-color .3s,box-shadow .3s}
.tile:hover .cover{border-color:#c7d1e7;box-shadow:0 12px 24px #17213b16}
.cover img{transition:transform .5s cubic-bezier(.2,.75,.25,1)}
.tile:hover .cover img{transform:scale(1.025)}
.tile h3{font:650 14px/1.45 'Manrope',sans-serif;color:#20283a;white-space:normal}
.tile .muted{color:#778196}
.empty{background:#fff;border:1px dashed #cbd3e1;border-radius:14px;color:#69758a}
.dialog{background:#fff;border:1px solid #e5e8ef;border-radius:18px;box-shadow:0 26px 80px #17213b24;color:#20283a}
.dialog h2{color:#171c2b;font-weight:700}
.dialog h3{color:#20283a;font-weight:650}
.field{font:14px 'Manrope',sans-serif}
.review{border-color:#e8ebf1;color:#394357}
.modal{background:#17213b66;backdrop-filter:blur(8px)}
.foot{border-color:#e1e5ed;color:#7a8495}
.foot a{color:#4d5870;transition:color .24s}
.foot a:hover{color:var(--accent)}
button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid #3159dc66;outline-offset:3px}
a,.tile,button{ -webkit-tap-highlight-color:transparent }
button:disabled{opacity:.55;cursor:not-allowed;transform:none}
@media(max-width:700px){
 .top{background:#f5f6f8f5}
 .hero{padding:44px 0 32px;gap:24px}
 .hero h1{font-size:clamp(38px,10vw,54px);letter-spacing:-2.2px}
 .art{border-radius:17px}
 .grid,#cards{gap:20px 13px}
 .dialog{background:#fff}
}
@media(hover:none){
 .btn:hover,.tile:hover{transform:none;box-shadow:none}
 .tile:hover .cover{box-shadow:0 4px 12px #17213b0c}
 .tile:hover .cover img{transform:none}
}
@media(prefers-reduced-motion:reduce){
 html{scroll-behavior:auto}
 *,*:before,*:after{transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}
}


/* Dark Tech visual direction — Animangahub */
:root{
 color-scheme:dark;
 --bg:#0f172a;--panel:#1e293b;--panel2:#334155;
 --text:#fff;--muted:#cbd5e1;--line:#334155;
 --accent:#0ea5e9;--accent2:#38bdf8;
}
html{background:#0f172a;color-scheme:dark;scroll-behavior:smooth}
body{background:#0f172a;color:#fff;font-family:'Space Grotesk',sans-serif;font-size:15px;line-height:1.65;letter-spacing:-.012em;-webkit-font-smoothing:antialiased}
h1,h2,h3,.brand,.dialog h2,.dialog h3{font-family:'Space Grotesk',sans-serif}
.wrap{max-width:1320px}
.top{position:sticky;top:0;z-index:50;height:80px;background:rgba(15,23,42,.88);border-bottom:1px solid rgba(51,65,85,.7);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
.brand{color:#fff;font-size:24px;font-weight:700;letter-spacing:-1.2px}
.brand span{color:#0ea5e9}
nav{color:#94a3b8;font-size:14px;font-weight:500}
nav a{color:inherit;transition:color .25s cubic-bezier(.4,0,.2,1)}
nav a:hover{color:#fff}
.search,.field{background:#1e293b;color:#fff;border:1px solid #334155;border-radius:12px;transition:border-color .25s cubic-bezier(.4,0,.2,1),box-shadow .25s cubic-bezier(.4,0,.2,1),background .25s}
.search::placeholder,.field::placeholder{color:#94a3b8}
.search:focus,.field:focus{outline:none;border-color:#0ea5e9;box-shadow:0 0 0 3px #0ea5e926}
.btn,.tab{font-family:'Space Grotesk',sans-serif;font-weight:600;transition:all .25s cubic-bezier(.4,0,.2,1)}
.btn{background:#1e293b;border:1px solid #334155;color:#fff;border-radius:8px;min-height:42px;padding:10px 16px;box-shadow:none}
.btn:hover{background:#26364d;border-color:#0ea5e980;color:#fff;transform:translateY(-1px)}
.btn:active,.tab:active{transform:scale(.98)}
.btn.primary{background:#0ea5e9;border-color:#0ea5e9;color:#061522;box-shadow:0 5px 18px #0ea5e926}
.btn.primary:hover{background:#0284c7;border-color:#0284c7;color:#fff;box-shadow:0 7px 22px #0ea5e940}
.hero{min-height:600px;padding:76px 0;gap:54px;align-items:center;position:relative}
.hero:before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,#0f172a 0%,rgba(15,23,42,.96) 45%,rgba(15,23,42,.25) 100%);z-index:0}
.hero>*{position:relative;z-index:1}
.hero h1{font-size:clamp(48px,6vw,72px);font-weight:700;letter-spacing:-3.8px;line-height:1.04;color:#fff}
.hero p{max-width:500px;color:#cbd5e1;line-height:1.8}
.eyebrow{font:600 11px/1.5 'JetBrains Mono',monospace;color:#0ea5e9;letter-spacing:1.6px;text-transform:uppercase}
.art{min-height:390px;border:1px solid #334155;border-radius:16px;background:radial-gradient(ellipse at 70% 28%,#0ea5e94d 0%,transparent 44%),linear-gradient(145deg,#1e293b,#111c31 65%,#0b1427);box-shadow:0 24px 70px #02061780;overflow:hidden;position:relative}
.art:before{border-color:#38bdf855;box-shadow:0 0 0 28px #0ea5e912,0 0 0 58px #0ea5e90a}
.art strong{font:600 30px/1.15 'Space Grotesk',sans-serif;color:#fff;letter-spacing:-1px}
.art .muted{font:12px 'JetBrains Mono',monospace;color:#94a3b8}
.section{padding-top:54px}
.section h2{font:700 30px/1.2 'Space Grotesk',sans-serif;color:#fff;letter-spacing:-.8px}
.muted{color:#94a3b8}
.tabs .tab{background:#1e293b;border:1px solid #334155;color:#94a3b8;border-radius:8px;padding:10px 17px}
.tabs .tab:hover{background:#26364d;border-color:#0ea5e980;color:#fff}
.tabs .tab.active{background:#0ea5e9;border-color:#0ea5e9;color:#071522;box-shadow:0 4px 16px #0ea5e930}
.grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:32px}
.tile{cursor:pointer;background:#1e293b;border:1px solid #334155;border-radius:16px;padding:16px;overflow:hidden;transition:all .25s cubic-bezier(.4,0,.2,1)}
.tile:hover{transform:translateY(-3px);border-color:#0ea5e980;box-shadow:0 12px 30px #02061755}
.cover{height:192px;background:#111827;border:0;border-radius:12px;overflow:hidden;box-shadow:none}
.cover img{width:100%;height:100%;object-fit:cover;transition:transform .4s cubic-bezier(.4,0,.2,1)}
.tile:hover .cover img{transform:scale(1.05)}
.tile h3{font:600 18px/1.35 'Space Grotesk',sans-serif;color:#fff;white-space:normal;margin:15px 0 6px}
.tile .muted{font:11px/1.6 'JetBrains Mono',monospace;color:#94a3b8}
.empty{background:#1e293b;border:1px dashed #475569;border-radius:16px;color:#cbd5e1;padding:24px}
.dialog{background:#1e293b;border:1px solid #334155;border-radius:16px;box-shadow:0 26px 80px #020617b3;color:#fff}
.dialog h2,.dialog h3{color:#fff}
.field{font:14px 'Space Grotesk',sans-serif}
.review{border-color:#334155;color:#cbd5e1}
.modal{background:#020617b8;backdrop-filter:blur(10px)}
.foot{border-color:#334155;color:#94a3b8}
.foot a{color:#cbd5e1;transition:color .25s cubic-bezier(.4,0,.2,1)}
.foot a:hover{color:#0ea5e9}
button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible{outline:2px solid #0ea5e9;outline-offset:3px}
button,a{-webkit-tap-highlight-color:transparent}
@media(max-width:900px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.hero{min-height:500px}}
@media(max-width:700px){
 .top{height:auto;min-height:76px;background:rgba(15,23,42,.94)}
 .hero{min-height:0;padding:50px 0 36px;gap:28px}
 .hero:before{background:linear-gradient(180deg,#0f172a 0%,rgba(15,23,42,.92) 55%,rgba(15,23,42,.4) 100%)}
 .hero h1{font-size:clamp(42px,11vw,58px);letter-spacing:-2.6px}
 .art{min-height:230px}
 .grid,#cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 13px}
 .tile{padding:10px;border-radius:13px}
 .cover{height:180px}
 .tile h3{font-size:15px}
 .dialog{background:#1e293b}
}
@media(max-width:380px){.grid,#cards{grid-template-columns:1fr}.cover{height:220px}}
@media(hover:none){.tile:hover,.btn:hover{transform:none;box-shadow:none}.tile:hover .cover img{transform:none}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*:before,*:after{transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}


/* Pill navigation adapted to the existing lightweight Worker UI */
.top{position:sticky;top:0;z-index:20;background:rgba(16,17,20,.92);backdrop-filter:blur(14px);}
.brand{white-space:nowrap;text-decoration:none}.pill-nav{display:flex;align-items:center;gap:5px;padding:5px;background:#202127;border:1px solid var(--line);border-radius:999px;margin-left:12px;min-width:0;max-width:min(48vw,520px);overflow-x:auto;overflow-y:hidden;flex:0 1 auto;white-space:nowrap;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}.pill-nav::-webkit-scrollbar{display:none}.pill-nav .pill-link{flex:0 0 auto}.pill-link{position:relative;isolation:isolate;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;min-height:36px;padding:0 15px;border-radius:999px;color:#c7c8cc;text-decoration:none;font-size:12px;font-weight:650;letter-spacing:.045em;transition:color .25s ease,transform .2s ease}.pill-link:before{content:"";position:absolute;z-index:-1;width:150%;aspect-ratio:1;left:50%;top:100%;border-radius:50%;background:var(--accent);transform:translate(-50%,0) scale(0);transition:transform .48s cubic-bezier(.22,1,.36,1),top .48s cubic-bezier(.22,1,.36,1)}.pill-link:hover,.pill-link:focus-visible,.pill-link.active{color:#171717}.pill-link:hover:before,.pill-link:focus-visible:before,.pill-link.active:before{top:0;transform:translate(-50%,-35%) scale(1.2)}.pill-link:active{transform:scale(.96)}.brand-mark{display:inline-grid;place-items:center;width:30px;height:30px;margin-right:7px;border-radius:50%;background:var(--accent);color:#171717;font-size:11px;font-weight:900;transition:transform .65s cubic-bezier(.34,1.56,.64,1)}.brand:hover .brand-mark{transform:rotate(360deg)}.mobile-nav-toggle{display:none;margin-left:8px}.mobile-nav{display:none;position:absolute;top:calc(100% + 8px);left:16px;right:16px;padding:8px;background:#202127;border:1px solid var(--line);border-radius:14px;box-shadow:0 18px 45px #0008}.mobile-nav.open{display:grid;animation:navDrop .22s ease both}.mobile-nav a{padding:12px 14px;border-radius:9px;color:var(--text);text-decoration:none;font-size:13px}.mobile-nav a:hover,.mobile-nav a.active{background:var(--accent);color:#171717}@keyframes navDrop{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
@media(max-width:850px){.top nav.pill-nav{display:flex}.top{gap:10px}.pill-nav{margin-left:auto}.search{width:min(220px,24vw)}}
@media(max-width:680px){.top{position:sticky}.top nav.pill-nav{display:none}.mobile-nav-toggle{display:inline-flex;align-items:center;justify-content:center}.search{width:100%;max-width:none;margin-left:0;order:4;flex-basis:100%}.top{height:auto;min-height:62px;flex-wrap:wrap;padding-top:10px;padding-bottom:10px}.top .brand{margin-right:auto}.mobile-nav{top:60px}}
@media(prefers-reduced-motion:reduce){.pill-link,.pill-link:before,.brand-mark,.mobile-nav.open{transition:none;animation:none}}

/* Animangahub — refined graphite and jade theme */
:root{
 color-scheme:dark;
 --bg:#101715;--panel:#19231f;--panel2:#202e28;--surface-raised:#202e28;
 --text:#edf4ef;--muted:#a2b2a9;--line:#304139;
 --accent:#72d6ad;--accent2:#a4e8c8;--focus:#9be7c5;
}
html{background:var(--bg);color-scheme:dark}
body{background:radial-gradient(ellipse at 78% -14%,#203c32 0,transparent 36%),var(--bg);color:var(--text);font-family:'DM Sans',sans-serif;font-size:15px;line-height:1.65;letter-spacing:0;-webkit-font-smoothing:antialiased}
h1,h2,h3,.brand,.art strong,.dialog h2,.dialog h3{font-family:'Manrope','DM Sans',sans-serif}
.top{background:rgba(16,23,21,.94);border-color:#304139}
.brand{color:var(--text);font-family:'Manrope',sans-serif;font-weight:800;letter-spacing:-1px}
.brand span{color:var(--accent)}
nav{color:#c0cec5;font-family:'DM Sans',sans-serif;font-weight:600}
nav a:hover{color:var(--accent)}
.search,.field{background:#19231f;color:var(--text);border:1px solid #35483e;font-family:'DM Sans',sans-serif}
.search::placeholder,.field::placeholder{color:#879b90}
.search:focus,.field:focus{border-color:var(--accent);box-shadow:0 0 0 3px #72d6ad24;outline:none}
.btn,.tab{font-family:'DM Sans',sans-serif;font-weight:650}
.btn{background:#202e28;border-color:#3a5044;color:var(--text)}
.btn:hover{background:#293a32;border-color:#648575;color:#fff}
.btn.primary{background:var(--accent);border-color:var(--accent);color:#102019;box-shadow:0 5px 18px #72d6ad24}
.btn.primary:hover{background:#8be0ba;border-color:#8be0ba;color:#102019;box-shadow:0 8px 22px #72d6ad35}
.hero h1,.section h2{color:var(--text);font-family:'Manrope',sans-serif}
.hero h1{font-weight:800;letter-spacing:-2.8px}
.hero p{color:#b4c2b9}
.eyebrow{color:var(--accent);font-family:'DM Sans',sans-serif;font-weight:700}
.art{background:linear-gradient(140deg,#203b30,#263c34 55%,#26332e);border-color:#40564a}
.art strong{font-family:'Manrope',sans-serif}
.art .muted{color:#d9e9df}
.pill-nav{background:#19231f;border-color:#35483e}
.pill-link{font-family:'DM Sans',sans-serif;color:#c0cec5;letter-spacing:0}
.pill-link:before{background:var(--accent)}
.pill-link:hover,.pill-link:focus-visible,.pill-link.active{color:#102019}
.brand-mark{background:var(--accent);color:#102019}
.mobile-nav{background:#19231f;border-color:#35483e}
.mobile-nav a:hover,.mobile-nav a.active{background:var(--accent);color:#102019}
.tabs .tab{background:#19231f;border-color:#35483e;color:#b7c6bd}
.tabs .tab:hover{background:#24352d;border-color:#648575;color:#fff}
.tabs .tab.active{background:var(--accent);border-color:var(--accent);color:#102019}
.tile{background:#19231f;border-color:#304139}
.tile:hover{border-color:#628474;box-shadow:0 12px 30px #050d0980}
.cover{background:#202e28;border-color:#35483e}
.tile h3{font-family:'Manrope',sans-serif;color:var(--text)}
.tile .muted,.muted{color:var(--muted)}
.empty{background:#19231f;border-color:#40564a;color:#b7c6bd}
.dialog{background:#19231f;border-color:#35483e;color:var(--text)}
.dialog h2,.dialog h3{color:var(--text)}
.review{border-color:#304139;color:#d5e0d9}
.modal{background:#050b08b8}
.foot{border-color:#304139;color:#93a69b}
.foot a{color:#c4d2ca}
.foot a:hover{color:var(--accent)}
button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible{outline:2px solid var(--focus);outline-offset:3px}
@media(max-width:700px){.top{background:rgba(16,23,21,.97)}}

/* Animangahub — clean white theme */
:root{color-scheme:light;--bg:#fff;--panel:#fff;--panel2:#f7f8fa;--surface-raised:#fff;--text:#17191f;--muted:#737985;--line:#e7e8ec;--accent:#20242c;--accent2:#4b5563;--focus:#20242c}
html{background:#fff;color-scheme:light}
body{background:#fff;color:#17191f;font-family:'DM Sans',sans-serif}
h1,h2,h3,.brand,.art strong,.dialog h2,.dialog h3{font-family:'Manrope','DM Sans',sans-serif}
.top{background:rgba(255,255,255,.96);border-bottom:1px solid #eceef1;backdrop-filter:blur(14px)}
.brand{color:#17191f}.brand span{color:#20242c}
nav{color:#626975}nav a:hover{color:#111}
.search,.field{background:#fff;color:#17191f;border:1px solid #e1e4e9;box-shadow:0 1px 2px #1111}
.search::placeholder,.field::placeholder{color:#9aa0aa}
.search:focus,.field:focus{border-color:#8b929e;box-shadow:0 0 0 3px #20242c12}
.btn{background:#fff;border:1px solid #dfe2e7;color:#252a33;box-shadow:0 1px 2px #1111}
.btn:hover{background:#f5f6f8;border-color:#c9cdd4;color:#111}
.btn.primary{background:#17191f;border-color:#17191f;color:#fff;box-shadow:0 4px 12px #17191f18}
.btn.primary:hover{background:#343943;border-color:#343943;color:#fff}
.hero h1,.section h2{color:#17191f}
.hero p{color:#69717e}
.eyebrow{color:#5d6673}
.art{border:1px solid #e6e8ed;box-shadow:0 14px 38px #1111}
.art strong{color:#fff}.art .muted{color:#f0f1f3}
.pill-nav{background:#f5f6f8;border-color:#e6e8ed}
.pill-link{color:#555e6b}.pill-link:before{background:#17191f}
.pill-link:hover,.pill-link:focus-visible,.pill-link.active{color:#fff}
.brand-mark{background:#17191f;color:#fff}
.mobile-nav{background:#fff;border-color:#e5e7eb;box-shadow:0 18px 45px #1112}
.mobile-nav a{color:#333b47}
.mobile-nav a:hover,.mobile-nav a.active{background:#17191f;color:#fff}
.tabs .tab{background:#fff;border-color:#e2e5e9;color:#68717e}
.tabs .tab:hover{background:#f5f6f8;border-color:#cbd0d8;color:#17191f}
.tabs .tab.active{background:#17191f;border-color:#17191f;color:#fff;box-shadow:0 3px 10px #17191f18}
.cover{background:#f1f2f4;border-color:#e8e9ed;box-shadow:0 3px 12px #1111}
.tile h3{color:#252a33}.tile .muted,.muted{color:#78808c}
.empty{background:#fafbfc;border-color:#d9dde4;color:#727b88}
.dialog{background:#fff;border-color:#e5e7eb;color:#242933;box-shadow:0 24px 70px #1112}
.dialog h2,.dialog h3{color:#17191f}
.review{border-color:#eceef1;color:#414957}
.modal{background:#17191f66;backdrop-filter:blur(8px)}
.foot{border-color:#e8eaee;color:#858c97}
.foot a{color:#515a67}.foot a:hover{color:#17191f}
button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible{outline:2px solid #525b68;outline-offset:3px}
@media(max-width:700px){.top{background:rgba(255,255,255,.97)}.mobile-nav{background:#fff}.dialog{background:#fff}}

/* Full-white surface pass */
:root{color-scheme:light;--bg:#fff;--panel:#fff;--panel2:#fff;--surface-raised:#fff;--text:#17191f;--muted:#747983;--line:#eeeeef;--accent:#202124;--accent2:#202124;--focus:#202124}
html,body{background:#fff!important;color:#17191f}
.top,.mobile-nav,.dialog,.field,.search,.pill-nav,.tabs .tab,.tile,.cover,.empty,.art{background-color:#fff}
.top{background:#fff!important;border-color:#f0f0f0}
.mobile-nav{background:#fff!important;border-color:#eee}
.mobile-nav a{color:#303238}
.mobile-nav a:hover,.mobile-nav a.active{background:#f4f4f4;color:#17191f}
.pill-nav{background:#fff;border-color:#eee}
.pill-link{color:#4d5158}
.pill-link:before{background:#f1f1f1}
.pill-link:hover,.pill-link:focus-visible,.pill-link.active{color:#17191f}
.brand-mark{background:#17191f;color:#fff}
.search,.field{background:#fff!important;border-color:#e9e9e9;color:#17191f;box-shadow:none}
.btn{background:#fff;border-color:#e8e8e8;color:#24262b;box-shadow:none}
.btn:hover{background:#f8f8f8;border-color:#dedede;color:#17191f;box-shadow:none}
.btn.primary{background:#17191f;border-color:#17191f;color:#fff;box-shadow:none}
.btn.primary:hover{background:#303238;border-color:#303238;color:#fff}
.hero h1,.section h2,.brand,.tile h3,.dialog h2,.dialog h3{color:#17191f}
.hero p,.muted,.tile .muted{color:#777b83}
.eyebrow{color:#555a63}
.art{border:1px solid #f0f0f0;box-shadow:none}
.art:before{border-color:#00000008;box-shadow:0 0 0 28px #00000004,0 0 0 58px #00000002}
.cover{background:#fff;border-color:#f0f0f0;box-shadow:none}
.tile{background:#fff;border-color:transparent;box-shadow:none}
.tile:hover{border-color:transparent;box-shadow:none}
.tile:hover .cover{border-color:#e5e5e5;box-shadow:none}
.empty{background:#fff;border-color:#e8e8e8;color:#777b83}
.dialog{background:#fff;border-color:#ededed;box-shadow:0 18px 60px #00000012;color:#25272c}
.review{border-color:#f0f0f0;color:#454950}
.modal{background:#00000040}
.foot{background:#fff;border-color:#eeeeee;color:#85888e}
.foot a{color:#4b4e54}
.tabs .tab{background:#fff;border-color:#ededed;color:#686c73}
.tabs .tab:hover{background:#f8f8f8;border-color:#dedede;color:#17191f}
.tabs .tab.active{background:#17191f;border-color:#17191f;color:#fff;box-shadow:none}
@media(max-width:700px){.top{background:#fff!important}.dialog{background:#fff}.mobile-nav{background:#fff!important}}

/* Hero feature card refinement */
.hero{grid-template-columns:minmax(0,1.04fr) minmax(340px,.96fr);gap:clamp(28px,5vw,68px);align-items:center}
.hero>div:first-child{max-width:590px}
.hero .eyebrow{font-size:11px;letter-spacing:2.1px;font-weight:700}
.hero h1{max-width:650px}
.art#heroArt{min-height:0;height:clamp(330px,36vw,440px);aspect-ratio:1.12/1;padding:28px;display:flex;flex-direction:column;align-items:stretch;justify-content:space-between;isolation:isolate;overflow:hidden;border:1px solid #e9e9e9;border-radius:14px;background:radial-gradient(ellipse at 72% 24%,#d9d9d9 0%,#ededed 34%,#f7f7f7 72%);box-shadow:0 18px 48px rgba(20,20,20,.07)}
#heroArt .art-media{z-index:-2;opacity:0;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 30%;transition:transform .8s cubic-bezier(.2,.7,.2,1),opacity .35s ease}
#heroArt.has-image .art-media{opacity:1}
#heroArt:before{content:"";position:absolute;inset:0;z-index:-1;border:0;border-radius:inherit;box-shadow:none;background:linear-gradient(180deg,rgba(0,0,0,.16) 0%,rgba(0,0,0,0) 34%,rgba(0,0,0,.72) 100%);pointer-events:none}
#heroArt:after{background:linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.05) 35%,rgba(0,0,0,.74));z-index:-1}
#heroArt .art-kicker{align-self:flex-start;display:inline-flex;align-items:center;min-height:29px;padding:0 11px;border:1px solid rgba(255,255,255,.48);border-radius:3px;background:rgba(255,255,255,.16);color:#fff;font-size:9px;font-weight:700;letter-spacing:1.65px;backdrop-filter:blur(8px)}
#heroArt .art-copy{display:flex;flex-direction:column;gap:7px;max-width:390px}
#heroArt .art-index{color:rgba(255,255,255,.76);font-size:9px;font-weight:700;letter-spacing:1.8px}
#heroArt .art-copy strong{color:#fff;font-size:clamp(25px,3vw,36px);line-height:1.08;letter-spacing:-1.2px;font-weight:700;text-wrap:balance}
#heroArt .art-subtitle{color:rgba(255,255,255,.84);font-size:13px;line-height:1.45}
#heroArt .art-corner{position:absolute;right:25px;bottom:24px;color:rgba(255,255,255,.75);font-size:11px;font-weight:800;letter-spacing:2px}
#heroArt:hover .art-media{transform:scale(1.045)}
@media(max-width:900px){.hero{grid-template-columns:minmax(0,1fr) minmax(280px,.9fr);gap:28px}#heroArt{height:340px!important}}
@media(max-width:700px){.hero{grid-template-columns:1fr;gap:25px}.art#heroArt{height:260px!important;aspect-ratio:auto;padding:20px;border-radius:11px}#heroArt .art-copy strong{font-size:27px}#heroArt .art-corner{right:19px;bottom:18px}}
@media(prefers-reduced-motion:reduce){#heroArt .art-media{transition:none}}

/* Spotlight hero inspired by anime catalogue homepages */
.hero.spotlight{position:relative;display:block;height:clamp(390px,43vw,510px);min-height:390px;margin:34px 0 54px;padding:0;overflow:hidden;border-radius:16px;background:#17191f;border:1px solid #e8e8e8;isolation:isolate;box-shadow:0 18px 48px rgba(15,18,24,.12)}
.spotlight-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 30%;opacity:0;transform:scale(1.015);transition:opacity .45s ease,transform 1.1s ease;z-index:-2}
.spotlight.has-art .spotlight-image{opacity:1;transform:scale(1)}
.spotlight-shade{position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(8,10,14,.94) 0%,rgba(8,10,14,.82) 38%,rgba(8,10,14,.28) 74%,rgba(8,10,14,.12) 100%),linear-gradient(0deg,rgba(8,10,14,.48),transparent 48%)}
.spotlight-inner{height:100%;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;padding:clamp(26px,5vw,64px);position:relative}
.spotlight-copy{max-width:590px;color:#fff}
.spotlight-label{display:flex;align-items:center;gap:9px;color:rgba(255,255,255,.84);font-size:10px;font-weight:700;letter-spacing:2px}
.spotlight-live{width:7px;height:7px;border-radius:50%;background:#fff;box-shadow:0 0 0 4px rgba(255,255,255,.16)}
.spotlight-rank{margin-top:28px;color:rgba(255,255,255,.72);font-size:10px;font-weight:700;letter-spacing:2.2px}
.spotlight-copy h1{margin:10px 0 13px;max-width:590px;color:#fff;font-size:clamp(34px,5vw,58px);font-weight:800;line-height:1.04;letter-spacing:-2px;text-wrap:balance}
.spotlight-meta{color:rgba(255,255,255,.82);font-size:12px;font-weight:600;letter-spacing:.25px}
.spotlight-copy p{max-width:520px;margin:18px 0 24px;color:rgba(255,255,255,.82);font-size:14px;line-height:1.7;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.spotlight-copy .btn.primary{min-height:43px;padding:0 19px;border:1px solid #fff;background:#fff;color:#17191f;border-radius:4px;font-weight:700}
.spotlight-copy .btn.primary:hover{background:#ececec;border-color:#ececec}
.spotlight-controls{position:absolute;right:clamp(22px,4vw,48px);bottom:26px;display:flex;align-items:center;gap:12px}
.spotlight-arrow{width:34px;height:34px;display:grid;place-items:center;border:1px solid rgba(255,255,255,.48);border-radius:50%;background:rgba(0,0,0,.16);color:#fff;font-size:16px;cursor:pointer;transition:background .2s,border-color .2s}
.spotlight-arrow:hover{background:rgba(255,255,255,.2);border-color:#fff}
.spotlight-dots{display:flex;align-items:center;gap:6px}
.spotlight-dot{width:6px;height:6px;padding:0;border:0;border-radius:10px;background:rgba(255,255,255,.48);cursor:pointer;transition:width .25s,background .25s}
.spotlight-dot.active{width:22px;background:#fff}
@media(max-width:700px){.hero.spotlight{height:430px;min-height:430px;margin:22px 0 38px;border-radius:10px}.spotlight-shade{background:linear-gradient(90deg,rgba(8,10,14,.86),rgba(8,10,14,.36)),linear-gradient(0deg,rgba(8,10,14,.68),transparent 75%)}.spotlight-inner{justify-content:flex-end;padding:24px 20px 70px}.spotlight-rank{margin-top:20px}.spotlight-copy h1{font-size:36px;letter-spacing:-1.4px}.spotlight-copy p{font-size:13px;line-height:1.6;margin:13px 0 18px;-webkit-line-clamp:3}.spotlight-controls{right:18px;bottom:18px}.spotlight-arrow{width:31px;height:31px}}
@media(prefers-reduced-motion:reduce){.spotlight-image,.spotlight-dot{transition:none}}

/* Full-page vertical brand palette; cards retain their own surfaces */
html,body{min-height:100%;background:#A0D2EB!important}
html{background:linear-gradient(180deg,#A0D2EB 0%,#E5EAF5 23%,#0080F4 49%,#845883 74%,#494D5F 100%)!important;background-attachment:fixed!important}
body{min-height:100vh;background:linear-gradient(180deg,#A0D2EB 0%,#E5EAF5 23%,#0080F4 49%,#845883 74%,#494D5F 100%)!important;background-attachment:fixed!important}
.top{background:rgba(255,255,255,.78)!important;backdrop-filter:blur(16px);border-bottom-color:rgba(255,255,255,.45)}
.mobile-nav{background:rgba(255,255,255,.96)!important}
main.wrap{background:transparent!important}
.section h2{color:#fff;text-shadow:0 1px 8px rgba(20,25,40,.18)}
.section>.muted,.section>p.muted,#status{color:rgba(255,255,255,.9)!important}
.foot{background:transparent!important;border-top-color:rgba(255,255,255,.32);color:rgba(255,255,255,.86)}
.foot a{color:#fff}
.foot a:hover{color:#e5eaf5}
@media(max-width:700px){.top{background:rgba(255,255,255,.86)!important}}

/* Extra-dark original brand palette */
:root{--brand-sky:#263744;--brand-mist:#30313B;--brand-blue:#002044;--brand-plum:#291A2D;--brand-slate:#171923;--surface-dark:rgba(12,14,22,.9);--surface-border:rgba(255,255,255,.12)}
html,body{min-height:100%;background:var(--brand-sky)!important;color:#f4f5fa}
html,body{background:linear-gradient(180deg,var(--brand-sky) 0%,var(--brand-mist) 23%,var(--brand-blue) 49%,var(--brand-plum) 74%,var(--brand-slate) 100%)!important;background-attachment:fixed!important}
.top{background:rgba(15,18,27,.94)!important;border-bottom:1px solid rgba(255,255,255,.12)!important;color:#f5f6fb}
.top a,.top button,.brand,.nav a,.pill-link{color:#f2f3f8}
.mobile-nav{background:#171923!important;color:#f5f6fb;border-color:rgba(255,255,255,.12)!important}
.mobile-nav a{color:#f5f6fb!important}
main.wrap{background:transparent!important;color:#f4f5fa}
.section h2{color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.32)}
.section>.muted,.section>p.muted,#status,.muted{color:rgba(245,246,252,.76)}
.tile,.review,.empty,.modal-card,.auth-card,.panel,.community-card{background:rgba(16,18,28,.91)!important;color:#f5f6fb;border-color:rgba(255,255,255,.12)!important}
.tile h3,.tile .muted{color:#f5f6fb}
input,textarea,select{background:#171b27!important;color:#f5f6fb!important;border-color:rgba(255,255,255,.2)!important}
input::placeholder,textarea::placeholder{color:#aeb4c4}
.foot{background:rgba(12,14,22,.34)!important;border-top-color:rgba(255,255,255,.16);color:rgba(255,255,255,.82)}
.foot a{color:#fff}
@media(max-width:700px){.top{background:rgba(15,18,27,.97)!important}}

/* Spotlight copy: fewer words, stronger title hierarchy */
.spotlight-label{font-size:10px;letter-spacing:2.2px}
.spotlight-rank{display:none}
.spotlight-copy h1{font-size:clamp(42px,6vw,68px);line-height:1.02;max-width:650px;margin:13px 0 12px;letter-spacing:-2.4px}
.spotlight-meta{font-size:12px;letter-spacing:.45px}
.spotlight-copy p{max-width:460px;margin:14px 0 21px;font-size:13px;line-height:1.55;-webkit-line-clamp:2}
@media(max-width:700px){.spotlight-copy h1{font-size:clamp(38px,10vw,48px);line-height:1.04;letter-spacing:-1.6px;margin:10px 0}.spotlight-copy p{font-size:12px;line-height:1.5;margin:10px 0 17px;-webkit-line-clamp:2}}
/* Continuous dark gradient behind header, content and footer */
html,body{min-height:100%;background:linear-gradient(180deg,#263744 0%,#30313B 23%,#002044 49%,#291A2D 74%,#171923 100%) fixed!important}
.top,.top.wrap{background:transparent!important;background-color:transparent!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none!important}
.foot{background:transparent!important;background-color:transparent!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
.mobile-nav{background:rgba(23,25,35,.92)!important}
/* Refined control palette: cool blue primary, calm slate secondary */
:root{--control-base:#30313B;--control-hover:#263744;--control-border:#647487;--control-text:#E5EAF5;--control-primary:#A0D2EB;--control-primary-hover:#E5EAF5;--control-primary-ink:#002044;--control-selected:#0080F4}
button,.btn,.tab,.spotlight-arrow,.spotlight-dot,.pill-link{font-family:'DM Sans',Inter,system-ui,sans-serif}
button,.btn{background:#30313B!important;border:1px solid #647487!important;color:#E5EAF5!important;box-shadow:0 2px 8px rgba(0,0,0,.16)!important;transition:background .18s ease,border-color .18s ease,color .18s ease,transform .18s ease}
button:hover,.btn:hover{background:#263744!important;border-color:#A0D2EB!important;color:#fff!important;box-shadow:0 4px 14px rgba(0,0,0,.22)!important}
button:active,.btn:active{background:#002044!important;border-color:#0080F4!important;color:#fff!important;transform:translateY(1px)}
button:disabled{opacity:.48!important;cursor:not-allowed}
.btn.primary,.btn.primary:visited{background:#A0D2EB!important;border:1px solid #A0D2EB!important;color:#002044!important;box-shadow:0 4px 16px rgba(0,128,244,.18)!important}
.btn.primary:hover,.btn.primary:focus-visible{background:#E5EAF5!important;border-color:#E5EAF5!important;color:#002044!important;box-shadow:0 6px 20px rgba(0,128,244,.24)!important}
.btn.primary:active{background:#0080F4!important;border-color:#0080F4!important;color:#fff!important}
.tab{background:rgba(48,49,59,.82)!important;border:1px solid #647487!important;color:#C9D2E2!important;box-shadow:none!important}
.tab:hover{background:#263744!important;border-color:#A0D2EB!important;color:#fff!important}
.tab.active,.tabs .tab.active{background:#0080F4!important;border-color:#0080F4!important;color:#fff!important;box-shadow:0 4px 14px rgba(0,128,244,.22)!important}
.spotlight-arrow{background:rgba(38,55,68,.92)!important;border:1px solid rgba(229,234,245,.58)!important;color:#E5EAF5!important;box-shadow:none!important}
.spotlight-arrow:hover{background:#A0D2EB!important;border-color:#A0D2EB!important;color:#002044!important}
.spotlight-dot{background:rgba(229,234,245,.5)!important;border:0!important;box-shadow:none!important}
.spotlight-dot.active{background:#A0D2EB!important}
.pill-link{color:#D5DFEC!important}
.pill-link:before{background:#263744!important}
.pill-link:hover,.pill-link:focus-visible,.pill-link.active{color:#fff!important}
.mobile-nav a{color:#E5EAF5!important}
.mobile-nav a:hover,.mobile-nav a.active{background:#263744!important;color:#A0D2EB!important}
.foot a{color:#D5DFEC!important}
.foot a:hover{color:#A0D2EB!important}

/* Consistent site menu on desktop and mobile */
.menu-toggle{display:inline-flex!important;align-items:center;justify-content:center;gap:9px;min-height:42px;padding:0 15px!important;border-radius:11px!important;font-size:13px;font-weight:650;white-space:nowrap}
.site-menu{display:none;position:absolute;z-index:50;top:calc(100% + 10px);right:20px;left:auto;width:min(270px,calc(100vw - 32px));padding:9px;background:rgba(23,25,35,.98)!important;border:1px solid rgba(160,210,235,.28)!important;border-radius:15px;box-shadow:0 18px 48px rgba(0,0,0,.42);backdrop-filter:blur(16px);gap:4px}
.site-menu.open{display:grid;animation:navDrop .18s ease both}
.site-menu a,.site-menu button{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:42px;padding:10px 12px;border:0!important;border-radius:9px;background:transparent!important;color:#E5EAF5!important;text-align:left;text-decoration:none;font:500 13px/1.3 inherit;box-shadow:none!important}
.site-menu a:hover,.site-menu button:hover{background:#263744!important;color:#A0D2EB!important}
.site-menu .menu-count{color:#A0D2EB;font-size:11px}
.site-menu button[data-menu-action="auth"]{margin-top:5px;border-top:1px solid rgba(229,234,245,.12)!important;border-radius:0 0 9px 9px;padding-top:13px}
.favourites-list{display:grid;gap:10px}.favourite-item{display:grid;grid-template-columns:54px 1fr auto;align-items:center;gap:12px;padding:9px;border:1px solid rgba(229,234,245,.12);border-radius:11px;background:rgba(48,49,59,.5)}.favourite-item img{width:54px;height:70px;object-fit:cover;border-radius:7px}.favourite-item strong{display:block;font-size:13px}.favourite-item small{color:#AEBBCD;font-size:11px}
@media(max-width:680px){.top .menu-toggle{display:inline-flex!important}.site-menu{right:12px;top:calc(100% + 5px)}}

/* Final typography system: readable UI + confident editorial headings */
body,.search,.field,.tab,.btn,.site-menu a,.site-menu button,.muted,.foot{
 font-family:'Manrope',sans-serif;
}
h1,h2,h3,.brand,.art strong,.dialog h2,.dialog h3,.spotlight-copy h1{
 font-family:'Space Grotesk',sans-serif;
}
body{font-size:15px;line-height:1.65;font-weight:450;letter-spacing:-.012em}
.brand{font-weight:700;letter-spacing:-.055em}
h1,.spotlight-copy h1{font-weight:700;letter-spacing:-.045em}
h2{font-weight:650;letter-spacing:-.03em}
h3{font-weight:600;letter-spacing:-.02em}
button,.btn,.tab{font-weight:650;letter-spacing:-.01em}
.eyebrow,.spotlight-meta{font-family:'Manrope',sans-serif;font-weight:750;letter-spacing:.12em}
.tile h3{font-family:'Manrope',sans-serif;font-weight:700;letter-spacing:-.02em}
.site-menu a,.site-menu button{font:600 13px/1.4 'Manrope',sans-serif}

/* Refined AnimangaHub wordmark */
.top .brand{
 display:inline-flex;align-items:center;gap:11px;flex:0 0 auto;
 color:#f5f7fc!important;text-decoration:none;white-space:nowrap;
 font-family:'Space Grotesk',sans-serif;font-size:21px;font-weight:700;
 line-height:1;letter-spacing:-.8px;
}
.top .brand-mark{
 width:37px;height:37px;display:grid;place-items:center;flex:0 0 37px;
 border:1px solid rgba(160,210,235,.42);border-radius:11px;
 background:linear-gradient(145deg,#263744 0%,#002044 100%);
 color:#E5EAF5!important;font:700 12px/1 'Space Grotesk',sans-serif;
 letter-spacing:-.8px;box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 4px 14px rgba(0,0,0,.2);
}
.top .brand-name{color:#f5f7fc!important;display:inline-block}
.top .brand-name span{color:#A0D2EB!important}
.top .brand:hover .brand-mark{border-color:#A0D2EB;box-shadow:0 0 0 3px rgba(160,210,235,.12)}
@media(max-width:900px){.top{gap:16px}.top .brand{font-size:19px;gap:9px}.top .brand-mark{width:34px;height:34px;flex-basis:34px}}
@media(max-width:680px){.top{gap:10px}.top .brand{font-size:18px}.top .brand-mark{width:32px;height:32px;flex-basis:32px}.top .search{min-width:0}}
.foot{display:grid;grid-template-columns:1fr 2fr;gap:30px;padding:34px 0 20px!important}.foot-brand{display:flex;flex-direction:column;gap:8px}.foot-brand strong{font:700 19px 'Space Grotesk',sans-serif;color:#f5f7fc}.foot-brand span,.foot-bottom{font-size:12px;color:#AEBBCD}.foot-links{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.foot-links>div{display:flex;flex-direction:column;align-items:flex-start;gap:8px}.foot-links strong{font:700 12px 'Manrope',sans-serif;color:#A0D2EB;margin-bottom:3px}.foot-links a{font:500 12px 'Manrope',sans-serif;color:#D5DFEC!important;margin:0!important;text-decoration:none}.foot-links a:hover{color:#A0D2EB!important}.foot-bottom{grid-column:1/-1;border-top:1px solid rgba(229,234,245,.13);padding-top:16px}@media(max-width:680px){.foot{grid-template-columns:1fr;gap:20px}.foot-links{grid-template-columns:repeat(2,minmax(0,1fr))}}.filters{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:18px 0 22px;padding:16px;background:var(--panel);border:1px solid var(--line);border-radius:12px}.filters select{width:100%;min-width:0;background:#111318;color:var(--text);border:1px solid var(--line);border-radius:7px;padding:10px;font:inherit}.filter-head{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:12px}.filter-head strong{font:700 13px 'Manrope',sans-serif}.filter-head span{font-size:12px;color:var(--muted)}.filter-actions{grid-column:1/-1;display:flex;justify-content:flex-end}.filter-actions button{background:transparent;border:1px solid var(--line);border-radius:7px;color:var(--text);padding:8px 12px;cursor:pointer}.provider-badges,.availability-links{display:flex;flex-wrap:wrap;gap:7px;margin-top:8px}.provider-badge{font-size:10px;padding:3px 6px;border:1px solid var(--line);border-radius:4px;color:var(--muted)}.availability-links a{border:1px solid var(--line);padding:8px 10px;border-radius:7px;color:var(--text);text-decoration:none;font-size:13px}.availability-note{font-size:12px;color:var(--muted);margin-top:8px}@media(max-width:760px){.filters{grid-template-columns:repeat(2,minmax(0,1fr));padding:12px}.filter-head{align-items:flex-start;flex-direction:column}}@media(max-width:420px){.filters{grid-template-columns:1fr}}

/* Accessibility contrast pass — global site controls and supporting text */
:root{--text:#f7f8fc;--muted:#c5cede;--line:#46536a}
body{color:#f7f8fc}
p,li,dd,dt,label,summary{color:inherit}
.muted,.filter-head span,.availability-note,.tile .muted,.foot-bottom,.foot-brand span,.review small,.provider-badge{color:#c5cede!important}
.eyebrow,.filter-head strong,.foot-links strong{color:#a9e7df!important}
.search,.field,.filters select,input,textarea,select{color:#f7f8fc}
.search::placeholder,.field::placeholder,input::placeholder,textarea::placeholder{color:#b9c4d6!important;opacity:1}
.filters,.filters select{background:#151d2d;color:#f7f8fc}
.filters select option{background:#151d2d;color:#f7f8fc}
.provider-badge{background:#202b40;border-color:#62708a}
.availability-links a{background:#202b40;color:#f7f8fc;border-color:#64748b}
.availability-links a:hover{background:#303f59;color:#fff;border-color:#a9e7df}
.empty{color:#d5dceb;background:#151d2d;border-color:#687892}
.dialog,.panel,.site-menu{color:#f7f8fc}
.dialog p,.dialog label,.dialog .muted{color:#c5cede!important}
.foot a,.site-menu a{color:#e1e7f2!important}
button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible{outline:3px solid #a9e7df!important;outline-offset:3px}
::selection{background:#3159dc;color:#fff}

/* Contrast pass: keep secondary text readable on dark surfaces */
:root{--muted:#c5cede;--line:#465875}
body{color:#f7f8fc}
.muted,.availability-note,.filter-head span,.provider-badge,.tile small,.tile p,.empty,.meta,.subtle{color:#c5cede!important;opacity:1}
.tile,.review,.empty,.modal-card,.auth-card,.panel,.community-card,.filters{color:#f7f8fc}
.tile h3,.tile strong,.section h2,.dialog h2,.dialog h3,.modal-card h2,.modal-card h3{color:#fff}
.filters select,select,input,textarea,.field{background:#101827!important;color:#f7f8fc!important;border-color:#64748b!important}
select option{background:#101827!important;color:#f7f8fc!important}
input::placeholder,textarea::placeholder{color:#b9c5d8!important;opacity:1}
a{color:#b9d4ff}
a:hover{color:#fff}
button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid #9de8dc!important;outline-offset:3px}
</style></head><body><header class="wrap top"><a class="brand" href="#top" aria-label="AnimangaHub home"><span class="brand-mark" aria-hidden="true">AH</span><span class="brand-name">Animanga<span>Hub</span></span></a><nav class="pill-nav" aria-label="Primary navigation"><a class="pill-link active" href="#discover" data-nav="discover">Discover</a><a class="pill-link" href="#discover" data-format="ANIME" data-nav="anime">Anime</a><a class="pill-link" href="#discover" data-format="MANGA" data-nav="manga">Manga</a><a class="pill-link" href="#discover" data-format="COMIC" data-nav="comic">Comics</a></nav><input class="search" id="q" placeholder="Search titles…" aria-label="Search titles"><button class="btn menu-toggle" id="mobileNavToggle" aria-label="Open menu" aria-expanded="false"><span aria-hidden="true">☰</span><span>Menu</span></button><div class="mobile-nav site-menu" id="mobileNav" aria-label="Site menu"><a href="#top" data-menu-close>Home</a><a href="#discover" data-menu-close>Discover</a><a href="#discover" data-format="ANIME" data-nav="anime" data-menu-close>Anime</a><a href="#discover" data-format="MANGA" data-nav="manga" data-menu-close>Manga</a><a href="#discover" data-format="COMIC" data-nav="comic" data-menu-close>Comics</a><button type="button" data-menu-action="favourites">Favourites <span class="menu-count" id="favouriteCount"></span></button><button type="button" data-menu-action="profile">My profile</button><a href="#community" data-menu-close>Community</a><button type="button" data-menu-action="auth" id="menuAuthAction">Sign in</button></div></header><main class="wrap"><section class="hero spotlight" id="spotlight"><img class="spotlight-image" id="spotlightImage" alt="" aria-hidden="true"><div class="spotlight-shade"></div><div class="spotlight-inner"><div class="spotlight-copy"><div class="spotlight-rank" id="spotlightRank">FEATURED TITLE</div><h1 id="spotlightTitle">Discover your next favourite.</h1><div class="spotlight-meta" id="spotlightMeta">Anime · Manga · Manhwa</div><button class="btn primary" id="spotlightExplore" type="button">View details <span aria-hidden="true">→</span></button></div><div class="spotlight-controls"><button class="spotlight-arrow" id="spotlightPrev" type="button" aria-label="Previous featured title">←</button><div class="spotlight-dots" id="spotlightDots" aria-label="Featured titles"></div><button class="spotlight-arrow" id="spotlightNext" type="button" aria-label="Next featured title">→</button></div></div></section><section class="section" id="discover"><h2>Explore the catalogue</h2><div class="muted">Trending titles, refreshed automatically.</div><div class="tabs"><button class="tab active" data-kind="ALL">All</button><button class="tab" data-kind="ANIME">Anime</button><button class="tab" data-kind="MANGA">Manga</button><button class="tab" data-kind="MANHWA">Manhwa</button><button class="tab" data-kind="MANHUA">Manhua</button><button class="tab" data-kind="NOVEL">Novels</button><button class="tab" data-kind="COMIC">Comics</button></div><div class="filters" aria-label="Catalogue filters"><div class="filter-head"><strong>Find exactly what you want</strong><span>Filter by genre, themes, audience, origin, release, status and streaming service.</span></div><select id="genreFilter" aria-label="Genre"><option value="">All genres</option></select><select id="themeFilter" aria-label="Theme"><option value="">All themes</option></select><select id="demographicFilter" aria-label="Demographic"><option value="">All demographics</option></select><select id="studioFilter" aria-label="Studio"><option value="">All studios</option></select><select id="originFilter" aria-label="Origin"><option value="">All origins</option></select><select id="statusFilter" aria-label="Status"><option value="">Any status</option></select><select id="ratingFilter" aria-label="Content rating"><option value="">Any age rating</option></select><select id="seasonFilter" aria-label="Season"><option value="">Any season</option></select><select id="yearFilter" aria-label="Year"><option value="">Any year</option></select><select id="countryFilter" aria-label="Streaming availability country"><option value="IN">India</option><option value="US">United States</option><option value="GB">United Kingdom</option><option value="CA">Canada</option><option value="AU">Australia</option><option value="JP">Japan</option><option value="KR">South Korea</option><option value="ID">Indonesia</option><option value="DE">Germany</option><option value="FR">France</option><option value="BR">Brazil</option></select><select id="platformFilter" aria-label="Streaming service"><option value="">Any platform</option></select><select id="sortFilter" aria-label="Sort"><option value="popular">Most popular</option><option value="score">Highest rated</option><option value="latest">Newest first</option><option value="oldest">Oldest first</option><option value="title">A to Z</option></select><div class="filter-actions"><button id="clearFilters" type="button">Clear filters</button></div></div><div id="cards" class="grid"><div class="empty">Loading catalogue…</div></div><p class="muted" id="status">Automatic catalogue refresh every six hours.</p></section><section class="section" id="community"><h2>Made for fans</h2><p class="muted">Sign in to rate titles, write reviews, join discussions and save your progress across devices.</p></section></main><footer class="wrap foot"><div class="foot-brand"><strong>Animangahub</strong><span>Independent discovery for stories worth finding.</span></div><div class="foot-links"><div><strong>Explore</strong><a href="/#discover" data-nav="discover">Discover</a><a href="/#discover" data-format="ANIME" data-nav="anime">Anime</a><a href="/#discover" data-format="MANGA" data-nav="manga">Manga</a><a href="/#discover" data-format="COMIC" data-nav="comic">Comics</a></div><div><strong>Information</strong><a href="/about">About</a><a href="/faq">FAQ</a><a href="/contact">Contact</a><a href="/support">Support</a></div><div><strong>Policies</strong><a href="/guidelines">Community guidelines</a><a href="/copyright">Copyright</a><a href="/terms">Terms</a><a href="/privacy">Privacy</a><a href="/cookies">Cookies</a></div></div><div class="foot-bottom">© 2026 Animangahub. Independent project. Anime and manga metadata currently sourced from Tenrai. Streaming availability data by <a href='https://www.movieofthenight.com/about/api' target='_blank' rel='noopener'>Movie of the Night</a>.</div></footer>
<div class="modal" id="modal"><div class="dialog"><div class="dialog-head"><div><div class="eyebrow" id="detailType">TITLE</div><h2 id="detailTitle"></h2></div><button class="btn" id="close">Close</button></div><p class="muted" id="detailMeta"></p><p id="detailDesc"></p><div id="detailTaxonomy" class="provider-badges"></div><h3>Where to watch in India</h3><div id="detailPlatforms" class="availability-links"></div><p id="availabilityNote" class="availability-note"></p><div class="row"><button class="btn primary" id="save">Add to favourites</button><button class="btn" id="trackProgress">Track progress</button><a class="btn" id="official" target="_blank" rel="noopener">Official page</a><button class="btn" id="reportTitle" type="button">Report title</button></div><div class="row"><select class="field" id="collectionSelect"><option value="">Choose a private list</option></select><button class="btn" id="addToCollection">Add to list</button></div><h3>Rate & review</h3><input class="field" id="rating" type="number" min="0" max="10" step=".5" placeholder="Your score (0–10)"><textarea class="field" id="reviewText" rows="3" placeholder="Write a review…"></textarea><button class="btn primary" id="sendReview">Publish review</button><h3>Community discussion</h3><div id="comments"></div><textarea class="field" id="commentText" rows="2" placeholder="Add a comment…"></textarea><button class="btn primary" id="sendComment">Post comment</button><p class="muted" id="modalStatus"></p></div></div>
<div class="modal" id="authModal"><div class="dialog"><div class="dialog-head"><h2>Welcome to Animangahub</h2><button class="btn" id="authClose">Close</button></div><div class="tabs"><button class="tab active" id="loginMode">Sign in</button><button class="tab" id="signupMode">Create account</button></div><input class="field" id="email" type="email" placeholder="Email address"><input class="field" id="password" type="password" placeholder="Password (8+ characters)"><button class="btn primary" id="authSubmit">Continue</button><button class="btn" id="forgotPassword" type="button">Forgot password?</button><p class="muted" id="authStatus">Your account is used for reviews, comments and synced lists.</p></div></div>
<div class="modal" id="favouritesModal"><div class="dialog"><div class="dialog-head"><div><div class="eyebrow">YOUR COLLECTION</div><h2>Favourites</h2></div><button class="btn" id="favouritesClose">Close</button></div><div id="favouritesList" class="favourites-list"><p class="muted">Loading your saved titles…</p></div></div></div><div class="modal" id="profileModal"><div class="dialog"><div class="dialog-head"><div><div class="eyebrow">ACCOUNT</div><h2>My profile</h2></div><button class="btn" id="profileClose">Close</button></div><p class="muted" id="profileSummary"></p><label class="muted">Username<input class="field" id="profileUsername" maxlength="24" placeholder="your_username"></label><label class="muted">Display name<input class="field" id="profileDisplay" maxlength="60" placeholder="Your name"></label><label class="muted">Bio<textarea class="field" id="profileBio" maxlength="240" rows="2" placeholder="A little about you"></textarea></label><button class="btn primary" id="profileSave">Save profile</button><p class="muted" id="profileStatus"></p><button class="btn primary" id="profileLibrary">View favourites</button><button class="btn" id="profileProgress">View reading / watching progress</button><div class="row"><input class="field" id="collectionName" maxlength="60" placeholder="New private list"><button class="btn" id="createCollection">Create list</button></div><div id="collectionList"></div><button class="btn" id="deleteAccountRequest">Delete my account</button><button class="btn" id="logoutBtn">Sign out</button></div></div><script>
let kind='ALL',query='',filters={genre:'',theme:'',demographic:'',studio:'',origin:'',status:'',rating:'',season:'',year:'',platform:'',country:'IN',sort:'popular'},selected=null,token=localStorage.getItem('ah_token')||'',mode='login';const $=id=>document.getElementById(id);const api=async(path,opt={})=>{const h={...(opt.headers||{})};if(token)h.Authorization='Bearer '+token;if(opt.body)h['Content-Type']='application/json';const r=await fetch(path,{...opt,headers:h});const d=await r.json();if(!r.ok)throw Error(d.error||'Request failed');return d};function esc(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}function updateAuth(){if(typeof syncMenuAuth==='function')syncMenuAuth()}let spotlightItems=[],spotlightIndex=0,spotlightTimer=null;function showSpotlight(index){if(!spotlightItems.length)return;spotlightIndex=(index+spotlightItems.length)%spotlightItems.length;const x=spotlightItems[spotlightIndex],img=$('spotlightImage');$('spotlightRank').textContent='0'+(spotlightIndex+1)+' / SPOTLIGHT';$('spotlightTitle').textContent=x.title||'Featured title';$('spotlightMeta').textContent=[x.format,x.season_year||x.status,x.episodes?x.episodes+' episodes':null,x.score?'★ '+Number(x.score).toFixed(1):null].filter(Boolean).join('  ·  ');$('spotlightSynopsis').textContent=x.synopsis||'Discover the story, explore its world and add it to your personal list.';if(x.cover_url){img.src=x.cover_url;$('spotlight').classList.add('has-art')}else{$('spotlight').classList.remove('has-art');img.removeAttribute('src')}$('spotlightExplore').onclick=()=>openTitle(x.id);$('spotlightDots').innerHTML=spotlightItems.slice(0,5).map((item,i)=>'<button type="button" class="spotlight-dot '+(i===spotlightIndex?'active':'')+'" aria-label="Show featured title '+(i+1)+'" data-slide="'+i+'"></button>').join('');$('spotlightDots').querySelectorAll('button').forEach(b=>b.onclick=()=>{showSpotlight(Number(b.dataset.slide));restartSpotlight()})}function restartSpotlight(){if(spotlightTimer)clearInterval(spotlightTimer);if(spotlightItems.length>1)spotlightTimer=setInterval(()=>showSpotlight(spotlightIndex+1),7000)}$('spotlightPrev').onclick=()=>{showSpotlight(spotlightIndex-1);restartSpotlight()};$('spotlightNext').onclick=()=>{showSpotlight(spotlightIndex+1);restartSpotlight()};async function load(){ $('cards').innerHTML='<div class="empty">Loading…</div>';try{const d=await api('/api/titles?'+new URLSearchParams({format:kind,q:query,...filters}));if(!d.items.length){$('cards').innerHTML='<div class="empty">'+(kind==='COMIC'?'The Comics catalogue is ready for titles. Comic listings are coming soon.':'The catalogue is waiting for its first scheduled refresh.')+'</div>';return}spotlightItems=d.items.filter(x=>x.cover_url).slice(0,5);if(!spotlightItems.length)spotlightItems=d.items.slice(0,5);showSpotlight(0);restartSpotlight();$('cards').innerHTML=d.items.map(x=>'<article class="tile" data-id="'+esc(x.id)+'"><div class="cover">'+(x.cover_url?'<img loading="lazy" src="'+esc(x.cover_url)+'" alt="">':'')+'</div><h3>'+esc(x.title)+'</h3><div class="muted">'+esc(x.format)+' · '+(x.season_year||'—')+(x.score?' · ★ '+Number(x.score).toFixed(1):'')+'</div>'+(x.providers?'<div class="provider-badges">'+x.providers.split(',').map(p=>'<span class="provider-badge">'+esc(p)+'</span>').join('')+'</div>':'')+'</article>').join('');$('cards').querySelectorAll('.tile').forEach(el=>el.onclick=()=>openTitle(el.dataset.id));$('status').textContent=d.items.length+' catalogue results · Tenrai metadata'}catch(e){$('cards').innerHTML='<div class="empty">Catalogue temporarily unavailable.</div>'}}async function openTitle(id){try{selected=await api('/api/titles/'+encodeURIComponent(id)+'?country='+encodeURIComponent(filters.country||'IN'));$('detailType').textContent=selected.format;$('detailTitle').textContent=selected.title;$('detailMeta').textContent=(selected.status||'')+' · '+(selected.season_year||'')+' · '+(selected.episodes?selected.episodes+' episodes':'')+(selected.score?' · ★ '+selected.score:'');$('detailDesc').textContent=selected.synopsis||'No synopsis available.';$('detailTaxonomy').innerHTML=[...(selected.genres||[]),...(selected.tags||[]).map(t=>t.value),selected.age_rating].filter(Boolean).map(t=>'<span class="provider-badge">'+esc(t)+'</span>').join('');$('detailPlatforms').innerHTML=(selected.streaming_offers||[]).map(o=>'<a href="'+esc(o.link)+'" target="_blank" rel="noopener">'+esc(o.name)+' · '+esc(o.option_type)+'</a>').join('');$('availabilityNote').textContent=selected.streaming_offers&&selected.streaming_offers.length?'Availability reported for India. Check the service page for current subscription and region restrictions.':'No verified streaming availability is recorded for India yet.';$('official').href=selected.official_url||'#';$('modal').style.display='block';$('modalStatus').textContent='';await loadTitleCollections();await loadComments()}catch(e){alert(e.message)}}async function loadComments(){try{const d=await api('/api/titles/'+encodeURIComponent(selected.id)+'/comments');$('comments').innerHTML=d.items.length?d.items.map(c=>'<div class="review">'+esc(c.body)+'<div class="muted">'+esc(c.created_at)+'</div><button class="btn" type="button" data-report-comment="'+esc(c.id)+'">Report</button></div>').join(''):'<p class="muted">No comments yet. Start the conversation.</p>';$('comments').querySelectorAll('[data-report-comment]').forEach(b=>b.onclick=async()=>{const reason=prompt('Why should this comment be reviewed?');if(!reason)return;try{await api('/api/reports',{method:'POST',body:JSON.stringify({target_type:'comment',target_id:b.dataset.reportComment,reason})});$('modalStatus').textContent='Report submitted.'}catch(e){$('modalStatus').textContent=e.message}})}catch(e){$('comments').textContent='Unable to load comments.'}}$('close').onclick=()=>$('modal').style.display='none';$('authClose').onclick=()=>$('authModal').style.display='none';$('loginMode').onclick=()=>setMode('login');$('signupMode').onclick=()=>setMode('signup');function setMode(m){mode=m;$('loginMode').classList.toggle('active',m==='login');$('signupMode').classList.toggle('active',m==='signup');$('authSubmit').textContent=m==='login'?'Sign in':'Create account'}$('authSubmit').onclick=async()=>{try{const d=await api('/api/auth/'+mode,{method:'POST',body:JSON.stringify({email:$('email').value,password:$('password').value})});if(d.access_token){token=d.access_token;localStorage.setItem('ah_token',token);updateAuth();$('authModal').style.display='none'}else $('authStatus').textContent=d.message||'Check your email to confirm your account.'}catch(e){$('authStatus').textContent=e.message}};$('sendReview').onclick=async()=>{try{await api('/api/titles/'+encodeURIComponent(selected.id)+'/reviews',{method:'POST',body:JSON.stringify({rating:Number($('rating').value),body:$('reviewText').value})});$('modalStatus').textContent='Review published.'}catch(e){$('modalStatus').textContent=e.message}};$('sendComment').onclick=async()=>{try{await api('/api/titles/'+encodeURIComponent(selected.id)+'/comments',{method:'POST',body:JSON.stringify({body:$('commentText').value})});$('commentText').value='';await loadComments()}catch(e){$('modalStatus').textContent=e.message}};$('save').onclick=async()=>{try{if(!token){const list=JSON.parse(localStorage.getItem('ah_guest_list')||'[]');if(!list.some(x=>x.id===selected.id))list.unshift({id:selected.id,title:selected.title,format:selected.format,cover_url:selected.cover_url});localStorage.setItem('ah_guest_list',JSON.stringify(list.slice(0,200)));$('modalStatus').textContent='Saved on this device. Sign in to sync your list.';return}await api('/api/me/favorites',{method:'POST',body:JSON.stringify({title_id:selected.id})});$('modalStatus').textContent='Added to favourites.'}catch(e){$('modalStatus').textContent=e.message}};document.querySelectorAll('.tab[data-kind]').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tab[data-kind]').forEach(x=>x.classList.remove('active'));b.classList.add('active');kind=b.dataset.kind;load()});async function loadFacets(){try{const d=await api('/api/discovery-facets?country='+encodeURIComponent(filters.country||'IN'));const sets=[['genreFilter',d.genres],['themeFilter',d.themes],['demographicFilter',d.demographics],['studioFilter',d.studios],['originFilter',d.origins],['statusFilter',d.statuses],['ratingFilter',d.ratings],['seasonFilter',d.seasons],['yearFilter',d.years],['platformFilter',d.services]];const labels={genreFilter:'All genres',themeFilter:'All themes',demographicFilter:'All demographics',studioFilter:'All studios',originFilter:'All origins',statusFilter:'Any status',ratingFilter:'Any age rating',seasonFilter:'Any season',yearFilter:'Any year',platformFilter:'Any platform'};for(const [id,items] of sets){const el=$(id),old=el.value;el.innerHTML='<option value="">'+labels[id]+'</option>'+(items||[]).map(x=>{const value=typeof x.value==='undefined'?x.id:x.value,label=id==='platformFilter'?x.name:value;return '<option value="'+esc(value)+'">'+esc(label)+(x.count?' ('+x.count+')':'')+'</option>'}).join('');if(old)el.value=old}}catch(e){console.warn('Discovery filters unavailable',e)}}for(const [id,key] of [['genreFilter','genre'],['themeFilter','theme'],['demographicFilter','demographic'],['studioFilter','studio'],['originFilter','origin'],['statusFilter','status'],['ratingFilter','rating'],['seasonFilter','season'],['yearFilter','year'],['platformFilter','platform'],['countryFilter','country'],['sortFilter','sort']])$(id).onchange=()=>{filters[key]=$(id).value;load()};$('countryFilter').onchange=()=>{filters.country=$('countryFilter').value;filters.platform='';$('platformFilter').value='';loadFacets();load()};$('clearFilters').onclick=()=>{filters={genre:'',theme:'',demographic:'',studio:'',origin:'',status:'',rating:'',season:'',year:'',platform:'',country:'IN',sort:'popular'};for(const id of ['genreFilter','themeFilter','demographicFilter','studioFilter','originFilter','statusFilter','ratingFilter','seasonFilter','yearFilter','platformFilter'])$(id).value='';$('sortFilter').value='popular';$('countryFilter').value='IN';loadFacets();load()};loadFacets();
let timer;$('q').oninput=e=>{clearTimeout(timer);query=e.target.value.trim();timer=setTimeout(load,250)};document.querySelectorAll('[data-format]').forEach(link=>link.addEventListener('click',()=>{kind=link.dataset.format;document.querySelectorAll('.tab[data-kind]').forEach(b=>{b.classList.toggle('active',b.dataset.kind===kind)});document.querySelectorAll('[data-nav]').forEach(n=>n.classList.toggle('active',n.dataset.nav===link.dataset.nav));load();$('mobileNav').classList.remove('open');$('mobileNavToggle').setAttribute('aria-expanded','false')}));document.querySelectorAll('[data-nav="discover"],[data-nav="community"]').forEach(link=>link.addEventListener('click',()=>{document.querySelectorAll('[data-nav]').forEach(n=>n.classList.toggle('active',n.dataset.nav===link.dataset.nav));$('mobileNav').classList.remove('open');$('mobileNavToggle').setAttribute('aria-expanded','false')}));$('mobileNavToggle').onclick=()=>{const open=$('mobileNav').classList.toggle('open');$('mobileNavToggle').setAttribute('aria-expanded',String(open));$('mobileNavToggle').textContent=open?'✕':'☰'};document.querySelectorAll('.tab[data-kind]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-format]').forEach(n=>n.classList.toggle('active',n.dataset.format===b.dataset.kind));document.querySelectorAll('.pill-link[data-nav]').forEach(n=>{if(n.dataset.nav==='discover')n.classList.toggle('active',b.dataset.kind==='ALL')});}));
// Menu actions and saved-title views
function closeSiteMenu(){ $('mobileNav').classList.remove('open');$('mobileNavToggle').setAttribute('aria-expanded','false');$('mobileNavToggle').innerHTML='<span aria-hidden="true">☰</span><span>Menu</span>'}
function syncMenuAuth(){ $('menuAuthAction').textContent=token?'Sign out':'Sign in';const guest=JSON.parse(localStorage.getItem('ah_guest_list')||'[]');$('favouriteCount').textContent=guest.length?String(guest.length):''}
async function loadTitleCollections(){const select=$('collectionSelect');select.innerHTML='<option value="">Choose a private list</option>';if(!token){select.innerHTML='<option value="">Sign in to use private lists</option>';return}try{const d=await api('/api/me/collections');(d.items||[]).forEach(x=>{const option=document.createElement('option');option.value=x.id;option.textContent=x.name;select.appendChild(option)})}catch(e){select.innerHTML='<option value="">Unable to load lists</option>'}}
$('addToCollection').onclick=async()=>{const listId=$('collectionSelect').value;if(!token){$('modalStatus').textContent='Sign in to use custom lists.';$('authModal').style.display='block';return}if(!listId){$('modalStatus').textContent='Create or choose a list first.';return}try{await api('/api/me/collections/'+encodeURIComponent(listId)+'/items',{method:'POST',body:JSON.stringify({title_id:selected.id})});$('modalStatus').textContent='Added to your list.'}catch(e){$('modalStatus').textContent=e.message}};
async function showCollection(id,name){try{const d=await api('/api/me/collections/'+encodeURIComponent(id)+'/items');$('favouritesModal').querySelector('h2').textContent=name;$('favouritesModal').style.display='block';const box=$('favouritesList');box.innerHTML=(d.items||[]).map(x=>'<div class="favourite-item"><div><strong>'+esc(x.title)+'</strong><small>'+esc(x.format)+'</small></div><button class="btn" data-open-list="'+esc(x.title_id)+'">Open</button><button class="btn" data-remove-list="'+esc(x.title_id)+'">Remove</button></div>').join('')||'<p class="muted">This list is empty.</p>';box.querySelectorAll('[data-open-list]').forEach(b=>b.onclick=()=>{const titleId=b.dataset.openList;$('favouritesModal').style.display='none';openTitle(titleId)});box.querySelectorAll('[data-remove-list]').forEach(b=>b.onclick=async()=>{await api('/api/me/collections/'+encodeURIComponent(id)+'/items?title_id='+encodeURIComponent(b.dataset.removeList),{method:'DELETE'});await showCollection(id,name)})}catch(e){$('profileStatus').textContent=e.message}}
async function loadCollections(){try{const d=await api('/api/me/collections');$('collectionList').innerHTML=(d.items||[]).map(x=>'<div class="favourite-item"><strong>'+esc(x.name)+'</strong><small>'+x.item_count+' titles · private</small><button class="btn" data-view-list="'+esc(x.id)+'" data-list-name="'+esc(x.name)+'">View</button><button class="btn" data-delete-list="'+esc(x.id)+'">Delete</button></div>').join('')||'<p class="muted">No custom lists yet.</p>';$('collectionList').querySelectorAll('[data-view-list]').forEach(b=>b.onclick=()=>showCollection(b.dataset.viewList,b.dataset.listName));$('collectionList').querySelectorAll('[data-delete-list]').forEach(b=>b.onclick=async()=>{if(!confirm('Delete this private list?'))return;await api('/api/me/collections/'+encodeURIComponent(b.dataset.deleteList),{method:'DELETE'});await loadCollections()})}catch(e){$('collectionList').textContent=e.message}}
async function openProfile(){if(!token){$('authModal').style.display='block';return}try{const d=await api('/api/me/profile'),p=d.profile||{};$('deleteAccountRequest').hidden=!!d.is_admin;$('profileUsername').value=p.username||'';$('profileDisplay').value=p.display_name||'';$('profileBio').value=p.bio||'';$('profileSummary').textContent=d.is_admin?'Administrator account. Transfer admin access before deleting this account.':'Your profile and library are synced to your account.';$('profileModal').style.display='block';await loadCollections()}catch(e){$('profileSummary').textContent=e.message;$('profileModal').style.display='block'}}
$('profileSave').onclick=async()=>{try{await api('/api/me/profile',{method:'PUT',body:JSON.stringify({username:$('profileUsername').value,display_name:$('profileDisplay').value,bio:$('profileBio').value})});$('profileStatus').textContent='Profile saved.'}catch(e){$('profileStatus').textContent=e.message}};
$('createCollection').onclick=async()=>{try{await api('/api/me/collections',{method:'POST',body:JSON.stringify({name:$('collectionName').value})});$('collectionName').value='';await loadCollections()}catch(e){$('profileStatus').textContent=e.message}};
$('deleteAccountRequest').onclick=async()=>{if(!confirm('Permanently delete your Animangahub account, profile, favourites, lists and progress? This cannot be undone.'))return;try{const d=await api('/api/me/delete-account',{method:'POST',body:'{}'});token='';localStorage.removeItem('ah_token');alert(d.message||'Account deleted.');location.href='/'}catch(e){$('profileStatus').textContent=e.message}};
$('reportTitle').onclick=async()=>{if(!selected)return;const reason=prompt('Why should this title be reviewed?');if(!reason)return;try{await api('/api/reports',{method:'POST',body:JSON.stringify({target_type:'title',target_id:selected.id,reason})});$('modalStatus').textContent='Report submitted for review.'}catch(e){$('modalStatus').textContent=e.message}};
$('trackProgress').onclick=async()=>{if(!selected){return}if(!token){$('authModal').style.display='block';$('modalStatus').textContent='Sign in to track progress.';return}const state=prompt('Enter status: watching, completed, on_hold, dropped, plan_to_watch, reading or plan_to_read','plan_to_watch');if(!state)return;const count=Number(prompt('Episodes or chapters completed so far','0'));if(!Number.isFinite(count)||count<0){$('modalStatus').textContent='Enter a valid progress number.';return}try{await api('/api/me/library',{method:'POST',body:JSON.stringify({title_id:selected.id,state,progress:Math.floor(count)})});$('modalStatus').textContent='Progress status saved.'}catch(e){$('modalStatus').textContent=e.message}};
$('forgotPassword').onclick=async()=>{const email=$('email').value.trim();if(!email){$('authStatus').textContent='Enter your email address first.';return}try{const d=await api('/api/auth/recover',{method:'POST',body:JSON.stringify({email})});$('authStatus').textContent=d.message||'Check your email for a reset link.'}catch(e){$('authStatus').textContent=e.message}};
async function showFavourites(){closeSiteMenu();$('favouritesModal').querySelector('h2').textContent='Favourites';$('favouritesModal').style.display='block';const box=$('favouritesList');box.innerHTML='<p class="muted">Loading saved titles…</p>';try{let items=[];if(token){const d=await api('/api/me/favorites');items=d.items||[]}else{items=JSON.parse(localStorage.getItem('ah_guest_list')||'[]')}if(!items.length){box.innerHTML='<p class="muted">No favourites saved yet. Open a title and choose “Add to my list”.</p>';return}box.innerHTML=items.map(x=>'<div class="favourite-item">'+(x.cover_url?'<img src="'+esc(x.cover_url)+'" alt="">':'<div></div>')+'<div><strong>'+esc(x.title)+'</strong><small>'+esc(x.format||'Title')+'</small></div><button class="btn" type="button" data-open-fav="'+esc(x.title_id||x.id)+'">Open</button></div>').join('');box.querySelectorAll('[data-open-fav]').forEach(b=>b.onclick=()=>{const id=b.dataset.openFav;$('favouritesModal').style.display='none';openTitle(id)})}catch(e){box.innerHTML='<p class="muted">'+esc(e.message)+'</p>'}}
$('mobileNavToggle').onclick=()=>{const open=$('mobileNav').classList.toggle('open');$('mobileNavToggle').setAttribute('aria-expanded',String(open));$('mobileNavToggle').innerHTML=open?'<span aria-hidden="true">✕</span><span>Close</span>':'<span aria-hidden="true">☰</span><span>Menu</span>'};
$('mobileNav').querySelectorAll('[data-menu-close]').forEach(a=>a.addEventListener('click',closeSiteMenu));
$('mobileNav').querySelectorAll('[data-format]').forEach(a=>a.addEventListener('click',closeSiteMenu));
$('mobileNav').querySelectorAll('[data-menu-action]').forEach(b=>b.addEventListener('click',async()=>{const action=b.dataset.menuAction;closeSiteMenu();if(action==='favourites')return showFavourites();if(action==='profile'){return openProfile()}if(action==='auth'){if(token){token='';localStorage.removeItem('ah_token');updateAuth();syncMenuAuth();$('profileModal').style.display='none'}else $('authModal').style.display='block'}}));

$('favouritesClose').onclick=()=>$('favouritesModal').style.display='none';$('profileClose').onclick=()=>$('profileModal').style.display='none';$('profileLibrary').onclick=showFavourites;$('profileProgress').onclick=async()=>{try{const d=await api('/api/me/library');$('favouritesModal').querySelector('h2').textContent='Reading & watching progress';$('favouritesModal').style.display='block';const box=$('favouritesList'),items=d.items||[];box.innerHTML=items.length?items.map(x=>'<div class="favourite-item"><div><strong>'+esc(x.title)+'</strong><small>'+esc(x.state)+' · '+x.progress+' completed</small></div><button class="btn" data-open-progress="'+esc(x.title_id)+'">Open</button></div>').join(''):'<p class="muted">No progress tracked yet.</p>';box.querySelectorAll('[data-open-progress]').forEach(b=>b.onclick=()=>{const id=b.dataset.openProgress;$('favouritesModal').style.display='none';openTitle(id)})}catch(e){$('profileStatus').textContent=e.message}};
$('logoutBtn').onclick=()=>{token='';localStorage.removeItem('ah_token');updateAuth();syncMenuAuth();$('profileModal').style.display='none'};
syncMenuAuth();updateAuth();load();
</script></body></html>`;
const legalPages={
"/about":["About Animangahub","<p>Animangahub is an independent discovery platform for people who enjoy anime, manga, manhwa and comics. It is being built to make finding stories, exploring title information and keeping a personal library straightforward.</p><h2>Explore and organise</h2><p>Discover titles by format, search the catalogue, read available metadata, save titles to a personal list and track your progress. Signed-in users can also take part in reviews and discussions where those features are available.</p><h2>Catalogue and artwork</h2><p>Anime and manga metadata is synchronised from Tenrai, an unofficial public catalogue API. Comics remain in the interface while a suitable provider is evaluated. Coverage and accuracy depend on the upstream data owners and provider availability. Artwork, names and trademarks belong to their respective owners.</p><h2>Streaming availability</h2><p>Where available, streaming availability information is provided by <a href='https://www.movieofthenight.com/about/api' target='_blank' rel='noopener'>Streaming Availability API by Movie of the Night</a>. Availability can change and should be confirmed with the streaming service.</p><h2>Independent platform</h2><p>Animangahub is an independent project. It is not affiliated with or endorsed by anime studios, manga publishers, comic publishers or streaming services.</p><h2>What we do not provide</h2><p>Animangahub does not host or stream copyrighted episodes, chapters or unauthorised scans. Where available, title pages link to external information or official destinations.</p>"],
"/contact":["Contact Animangahub","<p>For private account, privacy, copyright or general support requests, use the form below. Your message is stored for the Animangahub support team and is not posted publicly.</p><form method=\"post\" action=\"/api/contact\"><label>Your name<input required name=\"name\" maxlength=\"80\"></label><label>Email address<input required type=\"email\" name=\"email\" maxlength=\"254\"></label><label>Request type<select name=\"topic\"><option value=\"general\">General support</option><option value=\"account\">Account help</option><option value=\"privacy\">Privacy or data request</option><option value=\"copyright\">Copyright concern</option><option value=\"bug\">Report a bug</option></select></label><label>Message<textarea required name=\"message\" minlength=\"20\" maxlength=\"4000\" rows=\"6\"></textarea></label><div style=\"position:absolute;left:-10000px\" aria-hidden=\"true\"><label>Company<input name=\"company\" tabindex=\"-1\" autocomplete=\"off\"></label></div><button type=\"submit\">Send private request</button></form><p>Please do not include passwords, login tokens or payment details. For public bug reports and feature suggestions, you can also use the <a href=\"https://github.com/rohit42i/Animangahub/issues\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub issue tracker</a>.</p>"],
"/support":["Support","<p>Need help using Animangahub? Start with the answers below, then report a technical issue if the problem continues.</p><h2>Quick help</h2><ul><li>Use the search field to find a title by name.</li><li>Choose a format tab to narrow the catalogue.</li><li>Sign in to use account-backed lists and community features.</li><li>Guest list data is stored in the browser and may be lost if site data is cleared.</li></ul><p>For a bug or feature request, visit the <a href=\"https://github.com/rohit42i/Animangahub/issues\" target=\"_blank\" rel=\"noopener noreferrer\">Animangahub issue tracker</a>. Do not include passwords, tokens or private information.</p><p>For common questions, see the <a href=\"/faq\">FAQ</a>.</p>"],
"/faq":["Frequently Asked Questions","<h2>What is Animangahub?</h2><p>An independent discovery platform for anime, manga, manhwa and comics. It helps you explore titles and organise a personal library.</p><h2>Does Animangahub stream episodes or host chapters?</h2><p>No. Animangahub is a discovery platform, not a streaming or scan-hosting service.</p><h2>Where does catalogue information come from?</h2><p>Anime and manga metadata is currently supplied by Tenrai, an unofficial API with no service-level guarantee. Comics metadata is not connected yet. Some titles or fields may be missing or outdated.</p><h2>Are comics available yet?</h2><p>The Comics section is present in the interface, but a dedicated comics catalogue provider has not been connected yet. Comic listings will appear after that integration is completed.</p><h2>Do I need an account?</h2><p>You can browse the public catalogue without signing in. Account access is needed for synced lists and community actions.</p><h2>Where are guest favourites stored?</h2><p>Guest list data is saved in your browser. Clearing browser or site storage may remove it. Sign in to use account-backed library storage.</p><h2>How do I report a problem?</h2><p>Use the <a href=\"https://github.com/rohit42i/Animangahub/issues\" target=\"_blank\" rel=\"noopener noreferrer\">public issue tracker</a>. Never include passwords, access tokens or private personal information.</p>"],
"/copyright":["Copyright & Content","<p>Animangahub is a discovery platform. It does not host or distribute unauthorised copies of episodes, chapters or comics.</p><h2>Ownership</h2><p>Artwork, characters, titles, logos and other third-party materials remain the property of their respective owners. Metadata may be supplied by external providers and is not a claim of ownership by Animangahub.</p><h2>Report a concern</h2><p>If you believe content displayed by Animangahub infringes your rights, please use the <a href=\"https://github.com/rohit42i/Animangahub/issues\" target=\"_blank\" rel=\"noopener noreferrer\">issue tracker</a> for public bug reports; private rights requests should use the contact form at /contact. Do not post confidential documents or personal information publicly. The private contact form is available at /contact.</p>"],
"/terms":["Terms of Service","<h2>Using the service</h2><p>Animangahub is an independent discovery and community platform for anime, manga, manhwa and comics. It provides catalogue information and user tools. It does not host or stream copyrighted episodes, chapters or unauthorised scans.</p><h2>Accounts and conduct</h2><p>Keep your account credentials secure. Do not impersonate others, harass users, threaten people, spam, manipulate ratings, violate privacy or disrupt the service. You are responsible for content you submit and must have the right to share it.</p><h2>User content</h2><p>You retain ownership of content you submit. You allow Animangahub to store and display that content as needed to operate the service. We may remove content or restrict accounts to protect users or comply with applicable law.</p><h2>Third-party information</h2><p>Catalogue data and artwork may be supplied by Tenrai and other third parties. We do not guarantee third-party accuracy or availability. External websites have their own terms and policies.</p><h2>Availability</h2><p>The service may change or be interrupted. To the extent permitted by law, it is provided on an as-available basis. Mandatory legal rights are not affected.</p><p>Effective date: 17 December 2026.</p>"],
"/privacy":["Privacy Policy","<h2>Information processed</h2><p>Depending on how you use the service, this may include your account email and identifier, profile details you choose to provide, saved titles, progress, ratings, reviews, comments, reports and basic technical information needed to operate and protect the platform.</p><h2>Why it is used</h2><p>Information is used to provide account access, synchronise your library, display community contributions, prevent abuse and maintain service reliability. We do not sell personal information.</p><h2>Service providers</h2><p>Cloudflare provides hosting and the D1 database. Supabase provides authentication. Tenrai currently supplies anime and manga catalogue metadata. These providers process information as needed to provide their services under their own policies.</p><h2>Browser storage</h2><p>Guest lists and the sign-in session may be stored in browser local storage. Clearing site data can remove guest lists or sign you out. Account-backed library information is stored for synchronisation across devices.</p><h2>Retention and requests</h2><p>Information is retained while needed to operate the service, protect users or meet legal obligations. Access, correction, privacy and deletion requests can be submitted through the private contact form. Request details are stored in the Cloudflare D1 support inbox and are available to authorised administrators. Account deletion is available from the profile for non-administrator accounts. It removes the Supabase Auth user and personal D1 data, anonymises and hides their comments and reviews, and revokes refresh sessions. Existing access JWTs may remain valid until expiry. Administrator accounts must transfer admin access before deletion. Do not include passwords, login tokens or payment details.</p><h2>Security</h2><p>Reasonable safeguards are used, but no online service can guarantee absolute security. Providers may process information in other countries where needed to deliver their services.</p><p>Effective date: 17 December 2026.</p>"],
"/guidelines":["Community Guidelines","<h2>Respect other fans</h2><p>No harassment, hate, threats, targeted abuse, impersonation or disclosure of another person's private information.</p><h2>Keep discussions useful</h2><p>No spam, scams, fake reviews, rating manipulation or deliberate disruption. Mark major plot spoilers clearly and respect other users' experience.</p><h2>Share responsibly</h2><p>Only submit content you have the right to share. Do not post unauthorised scans, copyrighted chapters or links to pirated streams.</p><h2>Reporting and moderation</h2><p>Use available report controls to flag harmful content. Content may be removed and accounts may be restricted for serious or repeated violations. Moderation tools and review procedures are still being completed before broad community launch.</p>"],
"/cookies":["Cookie & Storage Notice","<h2>Browser storage</h2><p>Animangahub currently uses browser local storage for the sign-in session and guest saved-title list. Clearing site data may sign you out or remove guest data.</p><h2>Third-party services</h2><p>Supabase authentication and Cloudflare security or delivery services may use their own cookies or similar technologies under their respective policies.</p><h2>Your controls</h2><p>You can clear browser storage through your browser settings. Doing so may remove locally saved guest data and sign you out.</p>"]
};
const adminPage="<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"robots\" content=\"noindex,nofollow\"><title>Animangahub Admin</title><style>body{margin:0;background:#0d1322;color:#f5f7fc;font:15px system-ui}main{max-width:1050px;margin:auto;padding:28px 18px}h1,h2{letter-spacing:-.04em}.panel{background:#172239;border:1px solid #30415f;border-radius:14px;padding:18px;margin:16px 0}.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.field{background:#0d172a;border:1px solid #3a4b69;border-radius:8px;padding:11px;color:#fff;min-width:0}.btn{background:#253653;border:1px solid #536787;color:#fff;padding:10px 14px;border-radius:8px;cursor:pointer}.primary{background:#3159dc;border-color:#3159dc}.muted{color:#aab7cd}.item{border-top:1px solid #30415f;padding:14px 0}a{color:#9ab6ff} /* Admin dashboard contrast and keyboard accessibility */ :root{color-scheme:dark} body{background:#0b1020;color:#f7f8fc;line-height:1.6} h1,h2,h3,strong{color:#f7f8fc} .panel{background:#151f34;border-color:#465875;color:#f7f8fc;box-shadow:0 8px 24px #0003} .muted{color:#c5cede!important} .field{background:#0e1729!important;color:#f7f8fc!important;border:1px solid #63738f!important} .field::placeholder{color:#b9c5d8!important;opacity:1} .field option{background:#0e1729;color:#f7f8fc} .btn{background:#263854;color:#f7f8fc;border:1px solid #7184a4} .btn:hover{background:#354969;border-color:#b5c7e5;color:#fff} .btn.primary{background:#3159dc;border-color:#3159dc;color:#fff} .btn.primary:hover{background:#2449c3;border-color:#8da8ff;color:#fff} a{color:#b8cbff;text-underline-offset:3px} a:hover{color:#fff} .item{border-color:#465875} #message,#syncMessage{color:#e0e8f5} button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #9de8dc;outline-offset:3px} [hidden]{display:none!important} 
/* Admin contrast and readable states */
body{background:#0b1020;color:#f7f8fc;line-height:1.65}
main{color:#f7f8fc}
.panel{background:#151f34!important;border:1px solid #526582!important;color:#f7f8fc!important}
.panel h2,.panel h3,.panel strong,.panel label{color:#fff!important}
.muted{color:#d0d8e6!important;opacity:1!important}
.item{border-color:#526582!important;color:#f7f8fc!important}
.item p{color:#d0d8e6!important}
.field{background:#0e1729!important;color:#fff!important;border:1px solid #7184a4!important}
.field::placeholder{color:#c5cede!important;opacity:1!important}
.field option{background:#0e1729!important;color:#fff!important}
.btn{background:#263854!important;color:#fff!important;border:1px solid #8294b2!important}
.btn:hover{background:#354969!important;border-color:#c5d3e8!important;color:#fff!important}
.btn.primary{background:#3159dc!important;border-color:#7895ff!important;color:#fff!important}
.btn.primary:hover{background:#2449c3!important;color:#fff!important}
a{color:#c4d5ff!important}a:hover{color:#fff!important}
#message,#syncMessage,#stats{color:#e4ebf7!important}
code{background:#0b1425;color:#d8e6ff;padding:2px 5px;border-radius:4px}
button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #9de8dc!important;outline-offset:3px}
</style></head><body><main><a href=\"/\">← Animangahub</a><h1>Admin dashboard</h1><p class=\"muted\">Admin access is checked by the Worker on every request.</p><section class=\"panel\" id=\"login\"><h2>Admin sign in</h2><div class=\"row\"><input class=\"field\" id=\"email\" type=\"email\" value=\"rohitbaswaraj@gmail.com\" readonly autocomplete=\"username\" aria-label=\"Authorized administrator email\"<input class=\"field\" id=\"password\" type=\"password\" placeholder=\"Password\"><button class=\"btn primary\" id=\"signIn\">Sign in</button></div><p id=\"message\" class=\"muted\"></p></section><div id=\"dashboard\" hidden><section class=\"panel\"><div class=\"row\"><h2 style=\"margin-right:auto\">Overview</h2><button class=\"btn\" id=\"refresh\">Refresh</button><button class=\"btn primary\" id=\"sync\">Run catalogue sync</button><select class=\"field\" id=\"streamingCountry\"><option value=\"IN\">India</option><option value=\"US\">United States</option><option value=\"GB\">United Kingdom</option><option value=\"CA\">Canada</option><option value=\"AU\">Australia</option><option value=\"JP\">Japan</option><option value=\"KR\">South Korea</option><option value=\"ID\">Indonesia</option><option value=\"DE\">Germany</option><option value=\"FR\">France</option><option value=\"BR\">Brazil</option></select><button class=\"btn\" id=\"syncStreaming\">Sync streaming services</button><button class=\"btn\" id=\"signOut\">Sign out</button></div><div id=\"stats\" class=\"muted\">Loading…</div><p class=\"muted\">Streaming sync requires a free API key from <a href=\"https://developers.movieofthenight.com/\" target=\"_blank\" rel=\"noopener\">Movie of the Night Developers</a>. Add it to Cloudflare Worker secrets as <code>STREAMING_AVAILABILITY_API_KEY</code>. Each click processes the next 30 anime titles for the selected country.</p><p id=\"syncMessage\" class=\"muted\"></p></section><section class=\"panel\"><h2>Catalogue sync history</h2><div id=\"syncHistory\" class=\"muted\">Loading…</div></section><section class=\"panel\"><h2>Reports</h2><div id=\"reports\" class=\"muted\">Loading…</div></section><section class=\"panel\"><h2>Private support inbox</h2><div id=\"supportRequests\" class=\"muted\">Loading…</div></section><section class=\"panel\"><h2>Account deletion requests</h2><p class=\"muted\">Requests requiring manual review appear here. Self-service account deletion is available from the profile for non-admin users.</p><div id=\"deletions\" class=\"muted\">Loading…</div></section></div></main><script>let token=localStorage.getItem('ah_token')||'';const $=id=>document.getElementById(id);const esc=s=>String(s||'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));async function api(path,opt){opt=opt||{};opt.headers=Object.assign({},opt.headers||{},token?{Authorization:'Bearer '+token}:{});if(opt.body)opt.headers['Content-Type']='application/json';const r=await fetch(path,opt),d=await r.json();if(!r.ok)throw Error(d.error||'Request failed');return d}function msg(t){$('message').textContent=t}async function load(){try{const values=await Promise.all([api('/api/admin/stats'),api('/api/admin/reports'),api('/api/admin/deletion-requests'),api('/api/admin/support-requests'),api('/api/admin/sync-status')]);const st=values[0],reports=values[1].items||[],deletions=values[2].items||[],support=values[3].items||[],syncs=values[4].items||[];$('login').hidden=true;$('dashboard').hidden=false;$('stats').textContent='Titles: '+st.titles+' · Anime: '+st.anime+' · Manga: '+st.manga+' · Comics: '+st.comics+' · Open reports: '+st.openReports+' · Profiles: '+st.profiles;$('syncHistory').innerHTML=syncs.length?syncs.map(x=>'<div class=\"item\"><strong>'+esc(x.source)+' · '+esc(x.status)+'</strong><p class=\"muted\">Seen '+esc(x.items_seen||0)+' · changed '+esc(x.items_changed||0)+' · '+esc(x.finished_at||'')+'</p>'+(x.error?'<p>'+esc(x.error)+'</p>':'')+'</div>').join(''):'No sync runs recorded yet.';$('reports').innerHTML=reports.length?reports.map(x=>'<div class=\"item\"><strong>'+esc(x.target_type)+' · '+esc(x.status)+'</strong><p>'+esc(x.reason)+'</p><p class=\"muted\">'+esc(x.target_summary)+' · '+esc(x.created_at)+'</p><div class=\"row\"><button class=\"btn\" data-report=\"'+esc(x.id)+'\" data-status=\"reviewing\">Review</button><button class=\"btn\" data-report=\"'+esc(x.id)+'\" data-status=\"resolved\">Resolve</button><button class=\"btn\" data-report=\"'+esc(x.id)+'\" data-status=\"dismissed\">Dismiss</button><button class=\"btn\" data-report=\"'+esc(x.id)+'\" data-status=\"resolved\" data-action=\"hide\">Hide content</button></div></div>').join(''):'No reports.';$('reports').querySelectorAll('button[data-report]').forEach(b=>b.onclick=async()=>{try{await api('/api/admin/reports/'+encodeURIComponent(b.dataset.report),{method:'PATCH',body:JSON.stringify({status:b.dataset.status,action:b.dataset.action||0})});await load()}catch(e){msg(e.message)}});$('supportRequests').innerHTML=support.length?support.map(x=>'<div class=\"item\"><strong>'+esc(x.topic)+' · '+esc(x.status)+'</strong><p>'+esc(x.name)+' · <a href=\"mailto:'+encodeURIComponent(x.email)+'\">'+esc(x.email)+'</a></p><p>'+esc(x.message)+'</p><div class=\"row\"><button class=\"btn\" data-support=\"'+esc(x.id)+'\" data-status=\"reviewing\">Review</button><button class=\"btn\" data-support=\"'+esc(x.id)+'\" data-status=\"replied\">Mark replied</button><button class=\"btn\" data-support=\"'+esc(x.id)+'\" data-status=\"closed\">Close</button></div></div>').join(''):'No private requests.';$('supportRequests').querySelectorAll('[data-support]').forEach(b=>b.onclick=async()=>{try{await api('/api/admin/support-requests/'+encodeURIComponent(b.dataset.support),{method:'PATCH',body:JSON.stringify({status:b.dataset.status})});await load()}catch(e){msg(e.message)}});$('deletions').innerHTML=deletions.length?deletions.map(x=>'<div class=\"item\"><strong>'+esc(x.status)+'</strong><p class=\"muted\">Request '+esc(x.id)+' · '+esc(x.created_at)+'</p><button class=\"btn\" data-delete=\"'+esc(x.id)+'\">Mark contacted</button></div>').join(''):'No requests.';$('deletions').querySelectorAll('[data-delete]').forEach(b=>b.onclick=async()=>{try{await api('/api/admin/deletion-requests/'+encodeURIComponent(b.dataset.delete),{method:'PATCH',body:JSON.stringify({status:'contacted'})});await load()}catch(e){msg(e.message)}})}catch(e){$('dashboard').hidden=true;$('login').hidden=false;msg(e.message)}}$('signIn').onclick=async()=>{try{if($('email').value.trim().toLowerCase()!=='rohitbaswaraj@gmail.com')throw Error('This administrator account is not authorized.');const d=await api('/api/auth/login',{method:'POST',body:JSON.stringify({email:$('email').value,password:$('password').value})});token=d.access_token||'';if(!token)throw Error('Check your email or account confirmation.');localStorage.setItem('ah_token',token);await load()}catch(e){msg(e.message)}};$('refresh').onclick=load;$('sync').onclick=async()=>{try{$('syncMessage').textContent='Running anime and manga sync…';const d=await api('/api/admin/sync',{method:'POST',body:JSON.stringify({type:'ALL'})});$('syncMessage').textContent=JSON.stringify(d.results);await load()}catch(e){$('syncMessage').textContent=e.message}};$('syncStreaming').onclick=async()=>{try{$('syncMessage').textContent='Checking the next 30 anime titles against streaming catalogues for the selected country…';const d=await api('/api/admin/sync-streaming',{method:'POST',body:JSON.stringify({country:$('streamingCountry').value})});$('syncMessage').textContent=JSON.stringify(d.result);await load()}catch(e){$('syncMessage').textContent=e.message}};$('signOut').onclick=()=>{token='';localStorage.removeItem('ah_token');$('dashboard').hidden=true;$('login').hidden=false};if(token)load();</script></body></html>";
const resetPage="<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"robots\" content=\"noindex,nofollow\"><title>Reset password · Animangahub</title><style>body{background:#f4f6fa;color:#182033;font:15px system-ui;margin:0}.box{max-width:430px;margin:12vh auto;padding:28px;background:white;border:1px solid #e1e5ed;border-radius:14px}input,button{box-sizing:border-box;width:100%;padding:13px;margin:8px 0;border:1px solid #ccd4e1;border-radius:8px}button{background:#3159dc;color:white;font-weight:700}</style></head><body><main class=\"box\"><a href=\"/\">Animangahub</a><h1>Choose a new password</h1><p>Open this page from the password reset email. Your recovery link is used only to update your password.</p><input id=\"password\" type=\"password\" minlength=\"8\" placeholder=\"New password (8+ characters)\"><button id=\"save\">Update password</button><p id=\"status\"></p></main><script>const hash=new URLSearchParams(location.hash.slice(1));const token=hash.get('access_token');document.getElementById('save').onclick=async()=>{const status=document.getElementById('status'),password=document.getElementById('password').value;if(!token){status.textContent='This reset link is missing or expired. Request another reset email.';return}if(password.length<8){status.textContent='Use at least 8 characters.';return}try{const r=await fetch('/api/auth/update-password',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({password})}),d=await r.json();if(!r.ok)throw Error(d.error||'Unable to update password');status.textContent='Password updated. You can now sign in.';history.replaceState(null,'',location.pathname)}catch(e){status.textContent=e.message}}</script></main></body></html>";
async function auth(req,env){const h=req.headers.get("Authorization")||"",t=h.startsWith("Bearer ")?h.slice(7):"";if(!t||!env.SUPABASE_URL||!env.SUPABASE_ANON_KEY)return null;const r=await fetch(env.SUPABASE_URL+"/auth/v1/user",{headers:{apikey:env.SUPABASE_ANON_KEY,Authorization:"Bearer "+t}});if(!r.ok)return null;const u=await r.json();return u?.id?u:null}
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function isAdmin(user,env){return !!user&&String(user.email||"").trim().toLowerCase()==="rohitbaswaraj@gmail.com"}
async function allowAction(env,userId,action,limit){const row=await env.DB.prepare("SELECT COUNT(*) AS n FROM user_actions WHERE user_id=? AND action=? AND created_at>=datetime('now','-1 minute')").bind(userId,action).first();if(Number(row&&row.n||0)>=limit)return false;await env.DB.prepare("INSERT INTO user_actions(user_id,action) VALUES(?,?)").bind(userId,action).run();return true}
async function syncType(env,type){
 const source="tenrai-"+type.toLowerCase();let seen=0,changed=0;
 for(let page=1;page<=2;page++){
  let response=null;
  for(let attempt=0;attempt<3;attempt++){
   const headers={"Accept":"application/json","User-Agent":"Animangahub/1.0"};if(env.TENRAI_SERVER_KEY)headers["X-Server-Key"]=env.TENRAI_SERVER_KEY;response=await fetch("https://api.tenrai.org/v1/top/"+type.toLowerCase()+"?limit=25&page="+page+"&sfw-strict=true",{headers});
   if(response.status!==429&&response.status<500)break;
   const retryAfter=Number(response.headers.get('Retry-After')||0);await wait(Math.max(retryAfter*1000,1800*(attempt+1)));
  }
  if(!response||!response.ok)throw Error("Tenrai "+type+" HTTP "+(response?response.status:"unavailable"));
  const payload=await response.json(),items=payload.data||[];seen+=items.length;
  for(const m of items){
   const title=m.title_english||m.title;if(!title||!m.mal_id)continue;
   const rawType=String(m.type||"").toLowerCase();
   const fmt=type==="ANIME"?"ANIME":rawType==="manhwa"?"MANHWA":rawType==="manhua"?"MANHUA":rawType.includes("novel")?"NOVEL":"MANGA";
   const year=m.year||(m.published&&m.published.from?new Date(m.published.from).getUTCFullYear():null);
   const cover=m.images&&m.images.webp&&m.images.webp.large_image_url||m.images&&m.images.jpg&&m.images.jpg.large_image_url||null;
   const result=await env.DB.prepare("INSERT INTO titles(id,source,source_id,title,title_native,synopsis,format,status,season,season_year,episodes,chapters,score,popularity,cover_url,banner_url,official_url,age_rating,updated_source_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,CURRENT_TIMESTAMP) ON CONFLICT(source,source_id) DO UPDATE SET title=excluded.title,title_native=excluded.title_native,synopsis=excluded.synopsis,format=excluded.format,status=excluded.status,season=excluded.season,season_year=excluded.season_year,episodes=excluded.episodes,chapters=excluded.chapters,score=excluded.score,popularity=excluded.popularity,cover_url=excluded.cover_url,official_url=excluded.official_url,age_rating=excluded.age_rating,updated_source_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP").bind(source+":"+m.mal_id,source,String(m.mal_id),title,m.title_japanese||null,(m.synopsis||"").slice(0,3000),fmt,m.status||null,(m.season?String(m.season).charAt(0).toUpperCase()+String(m.season).slice(1).toLowerCase():null),year,m.episodes||null,m.chapters||null,m.score||null,m.members||m.favorites||0,cover,null,m.url||null,m.rating||null).run();
   changed+=Number(result&&result.meta&&result.meta.changes||0);
   for(const g of (m.genres||[])){if(!g.name)continue;await env.DB.prepare("INSERT OR IGNORE INTO genres(name) VALUES(?)").bind(g.name).run();await env.DB.prepare("INSERT OR IGNORE INTO title_genres(title_id,genre_id) SELECT ?,id FROM genres WHERE name=?").bind(source+":"+m.mal_id,g.name).run();}
   const tagSets=[["theme",m.themes],["demographic",m.demographics],["studio",m.studios],["producer",m.producers]];
   for(const [kind,tags] of tagSets){for(const tag of (tags||[])){const value=String(tag.name||"").trim();if(value)await env.DB.prepare("INSERT OR IGNORE INTO title_tags(title_id,kind,value) VALUES(?,?,?)").bind(source+":"+m.mal_id,kind,value).run();}}
   const origin=fmt==="MANHWA"?"South Korea":fmt==="MANHUA"?"China":(fmt==="MANGA"||fmt==="ANIME")?"Japan":null;
   if(origin)await env.DB.prepare("INSERT OR IGNORE INTO title_tags(title_id,kind,value) VALUES(?,?,?)").bind(source+":"+m.mal_id,"origin",origin).run();
  }
  if(page<2)await wait(1150);
 }
 await env.DB.prepare("INSERT INTO sync_runs(source,status,items_seen,items_changed,finished_at) VALUES(?, 'success',?,?,CURRENT_TIMESTAMP)").bind(source,seen,changed).run();
 return {source,itemsSeen:seen,itemsChanged:changed}
}

async function syncStreamingAvailability(env,countryCode){const country=String(countryCode||"IN").toUpperCase();if(!/^[A-Z]{2}$/.test(country))throw Error("Use a valid two-letter country code.");const countryKey=country.toLowerCase();
 if(!env.STREAMING_AVAILABILITY_API_KEY)throw Error("Add STREAMING_AVAILABILITY_API_KEY as a private Worker secret first.");
 const countryResponse=await fetch("https://api.movieofthenight.com/v4/countries/"+countryKey,{headers:{"X-API-Key":env.STREAMING_AVAILABILITY_API_KEY,"Accept":"application/json"}});
 if(!countryResponse.ok)throw Error("Could not load supported services for "+country+" (HTTP "+countryResponse.status+").");
 const countryInfo=await countryResponse.json();
 for(const service of (countryInfo.services||[])){const id=String(service.id||"").toLowerCase(),name=String(service.name||id).slice(0,100);if(id)await env.DB.prepare("INSERT INTO streaming_services(id,name,homepage,sort_order) VALUES(?,?,?,100) ON CONFLICT(id) DO UPDATE SET name=excluded.name,homepage=COALESCE(excluded.homepage,streaming_services.homepage)").bind(id,name,service.homePage||null).run();}
 const totalRow=await env.DB.prepare("SELECT COUNT(*) AS total FROM titles WHERE format='ANIME'").first();
 const total=Number(totalRow&&totalRow.total||0),state=await env.DB.prepare("SELECT next_offset FROM streaming_sync_state WHERE country_code=?").bind(country).first(),offset=Number(state&&state.next_offset||0);
 const rows=await env.DB.prepare("SELECT id,title FROM titles WHERE format='ANIME' ORDER BY popularity DESC LIMIT 30 OFFSET ?").bind(offset).all();
 let checked=0,matched=0,offers=0,errors=0;
 for(const row of (rows.results||[])){
  try{
   const url="https://api.movieofthenight.com/v4/shows/search/title?"+new URLSearchParams({title:row.title,country:countryKey,series_granularity:"show",output_language:"en"});
   const response=await fetch(url,{headers:{"X-API-Key":env.STREAMING_AVAILABILITY_API_KEY,"Accept":"application/json"}});
   if(!response.ok)throw Error("Streaming API HTTP "+response.status);
   const results=await response.json();
   const norm=v=>String(v||"").normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
   const match=(Array.isArray(results)?results:[]).find(x=>norm(x.title)===norm(row.title)||norm(x.originalTitle)===norm(row.title));
   checked++;
   if(!match)continue;
   matched++;
   await env.DB.prepare("DELETE FROM streaming_offers WHERE title_id=? AND country_code=?").bind(row.id,country).run();
   const options=(match.streamingOptions&&match.streamingOptions[countryKey])||[];
   for(const option of options){
    const service=option.service||{},serviceId=String(service.id||"").toLowerCase(),serviceName=String(service.name||serviceId).slice(0,100),home=service.homePage||null;
    if(!serviceId||!option.link)continue;
    await env.DB.prepare("INSERT INTO streaming_services(id,name,homepage,sort_order) VALUES(?,?,?,100) ON CONFLICT(id) DO UPDATE SET name=excluded.name,homepage=COALESCE(excluded.homepage,streaming_services.homepage)").bind(serviceId,serviceName,home).run();
    await env.DB.prepare("INSERT OR REPLACE INTO streaming_offers(title_id,service_id,country_code,option_type,link,quality,expires_on,available_since,updated_at) VALUES(?,?,?,?,?,?,?,?,CURRENT_TIMESTAMP)").bind(row.id,serviceId,country,String(option.type||"subscription"),String(option.link),option.quality||null,option.expiresOn||null,option.availableSince||null).run();
    offers++;
   }
  }catch(e){errors++}
  await wait(300);
 }
 const nextOffset=offset+(rows.results||[]).length>=total?0:offset+(rows.results||[]).length;
 await env.DB.prepare("INSERT INTO streaming_sync_state(country_code,next_offset,last_synced_at) VALUES(?,?,CURRENT_TIMESTAMP) ON CONFLICT(country_code) DO UPDATE SET next_offset=excluded.next_offset,last_synced_at=CURRENT_TIMESTAMP").bind(country,nextOffset).run();
 await env.DB.prepare("INSERT INTO sync_runs(source,status,items_seen,items_changed,error,finished_at) VALUES(?,?,?,?,?,CURRENT_TIMESTAMP)").bind("movie-of-the-night-"+countryKey,errors?"partial":"success",checked,offers,errors?errors+" title lookups failed":null).run();
 return {checked,matched,offers,errors,country,batchStart:total?offset+1:0,batchEnd:offset+checked,total,nextOffset,cycleComplete:nextOffset===0};
}
export default {async fetch(req,env){const u=new URL(req.url),p=u.pathname;if(req.method==="OPTIONS")return new Response(null,{headers:cors});try{if(p==="/api/health")return out({ok:true,service:"animangahub",database:!!env.DB,authConfigured:!!(env.SUPABASE_URL&&env.SUPABASE_ANON_KEY)});if(p==="/admin")return new Response(adminPage,{headers:{"Content-Type":"text/html;charset=utf-8","X-Frame-Options":"DENY","X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin"}});if(p==="/reset-password")return new Response(resetPage,{headers:{"Content-Type":"text/html;charset=utf-8","X-Frame-Options":"DENY","X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin"}});if(legalPages[p]){const [title,body]=legalPages[p],links=[["About","/about"],["FAQ","/faq"],["Contact","/contact"],["Support","/support"],["Guidelines","/guidelines"],["Copyright","/copyright"],["Terms","/terms"],["Privacy","/privacy"],["Cookies","/cookies"]],nav=links.map(([label,path])=>'<a href="'+path+'"'+(path===p?' aria-current="page"':'')+'>'+label+'</a>').join(''),html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#263744"><meta name="description" content="'+clean(title)+' — information and policies for Animangahub."><link rel="canonical" href="'+u.origin+p+'"><title>'+clean(title)+' · Animangahub</title><style>@import url(https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap);:root{color-scheme:dark;--line:rgba(229,234,245,.14);--text:#f5f7fc;--muted:#AEBBCD;--accent:#A0D2EB}*{box-sizing:border-box}body{margin:0;min-height:100vh;background:linear-gradient(180deg,#263744 0%,#30313B 26%,#002044 65%,#171923 100%);color:var(--text);font:15px/1.75 Manrope,system-ui,sans-serif}.site-head{height:72px;display:flex;align-items:center;justify-content:space-between;gap:20px;padding:0 max(24px,calc((100% - 1120px)/2));border-bottom:1px solid var(--line);background:rgba(23,25,35,.42)}.brand{display:flex;align-items:center;gap:10px;color:var(--text);text-decoration:none;font:700 20px Space Grotesk,sans-serif;white-space:nowrap}.mark{width:34px;height:34px;display:grid;place-items:center;border-radius:10px;background:linear-gradient(145deg,#263744,#002044);border:1px solid rgba(160,210,235,.4);font-size:11px}.brand span:last-child span{color:var(--accent)}.head-link{color:#D5DFEC;text-decoration:none;font-size:13px}.head-link:hover,.info-nav a:hover{color:var(--accent)}main{max-width:900px;margin:0 auto;padding:64px 24px 80px}.eyebrow{color:var(--accent);font-size:11px;font-weight:800;letter-spacing:.16em;text-transform:uppercase}.page-title{font:700 clamp(34px,6vw,54px)/1.08 Space Grotesk,sans-serif;letter-spacing:-.045em;margin:12px 0 30px}.content{padding:clamp(22px,4vw,42px);border:1px solid var(--line);border-radius:18px;background:rgba(23,25,35,.52);box-shadow:0 22px 70px rgba(0,0,0,.16)}.content h2{font:650 20px Space Grotesk,sans-serif;margin:30px 0 8px}.content h2:first-child{margin-top:0}.content p,.content li{color:#D1D9E6}.content a{color:var(--accent);text-underline-offset:3px}.content ul{padding-left:22px}.content form{display:grid;gap:14px;margin:24px 0}.content label{display:grid;gap:6px;color:#D1D9E6}.content input,.content select,.content textarea{width:100%;box-sizing:border-box;padding:12px 13px;border:1px solid rgba(229,234,245,.2);border-radius:9px;background:#111722;color:#f5f7fc;font:inherit}.content button{justify-self:start;padding:11px 18px;border:1px solid rgba(160,210,235,.45);border-radius:9px;background:#263744;color:#fff;font:600 14px Manrope,system-ui,sans-serif;cursor:pointer}.content button:hover{border-color:var(--accent);color:var(--accent)}.info-nav{display:flex;flex-wrap:wrap;gap:8px;margin-top:26px}.info-nav a{color:#D5DFEC;text-decoration:none;border:1px solid var(--line);border-radius:8px;padding:8px 11px;font-size:12px}.info-nav a[aria-current=page]{background:#263744;color:#A0D2EB;border-color:rgba(160,210,235,.45)}.site-foot{max-width:900px;margin:auto;padding:0 24px 32px;color:var(--muted);font-size:12px}@media(max-width:600px){.site-head{height:62px;padding:0 16px}.brand{font-size:18px}main{padding:42px 16px 56px}.content{border-radius:13px}.site-foot{padding:0 16px 24px}}</style></head><body><header class="site-head"><a class="brand" href="/"><span class="mark">AH</span><span>Animanga<span>Hub</span></span></a><a class="head-link" href="/#discover">Explore catalogue →</a></header><main><div class="eyebrow">ANIMANGAHUB · INFORMATION</div><h1 class="page-title">'+clean(title)+'</h1><article class="content">'+body+'</article><nav class="info-nav" aria-label="Information pages">'+nav+'</nav></main><footer class="site-foot">© 2026 Animangahub · Independent discovery platform</footer></body></html>';return new Response(html,{headers:{"Content-Type":"text/html;charset=utf-8","X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin","X-Frame-Options":"DENY"}});}if(p==="/api/auth/recover"&&req.method==="POST"){const b=await req.json(),email=String(b.email||"").trim().slice(0,254);if(!email)return out({error:"Email is required."},400);const target=new URL("/auth/v1/recover",env.SUPABASE_URL);target.searchParams.set("redirect_to",u.origin+"/reset-password");const r=await fetch(target,{method:"POST",headers:{"Content-Type":"application/json",apikey:env.SUPABASE_ANON_KEY},body:JSON.stringify({email})});if(!r.ok){const d=await r.json().catch(()=>({}));return out({error:d.msg||d.message||"Unable to send reset email."},r.status)}return out({message:"If the account exists, a password reset email has been sent."})}if(p==="/api/auth/update-password"&&req.method==="POST"){const user=await auth(req,env);if(!user)return out({error:"The reset link is invalid or expired."},401);const b=await req.json(),password=String(b.password||"");if(password.length<8||password.length>128)return out({error:"Password must be 8–128 characters."},400);const r=await fetch(env.SUPABASE_URL+"/auth/v1/user",{method:"PUT",headers:{"Content-Type":"application/json",apikey:env.SUPABASE_ANON_KEY,Authorization:req.headers.get("Authorization")},body:JSON.stringify({password})});const d=await r.json().catch(()=>({}));return out(r.ok?{ok:true}:{error:d.msg||d.message||"Unable to update password."},r.ok?200:r.status)}if(p==="/api/contact"&&req.method==="POST"){const form=await req.formData(),name=String(form.get("name")||"").trim().slice(0,80),email=String(form.get("email")||"").trim().toLowerCase().slice(0,254),topic=String(form.get("topic")||"general"),message=String(form.get("message")||"").trim().slice(0,4000),trap=String(form.get("company")||"");const successHtml='<!doctype html><html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Request received</title><body style="font:16px system-ui;max-width:620px;margin:12vh auto;padding:24px;color:#172033"><h1>Request received</h1><p>Thank you. Your private request has been recorded for the support team.</p><a href="/contact">Back to contact</a></body></html>';if(trap)return new Response(successHtml,{headers:{"Content-Type":"text/html;charset=utf-8"}});if(name.length<2||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!["general","account","privacy","copyright","bug"].includes(topic)||message.length<20)return out({error:"Please complete each field and write a message of at least 20 characters."},400);const recent=await env.DB.prepare("SELECT COUNT(*) AS n FROM support_requests WHERE email=? AND created_at>=datetime('now','-1 hour')").bind(email).first();if(Number(recent&&recent.n||0)>=4)return out({error:"Too many requests from this email. Please try again later."},429);await env.DB.prepare("INSERT INTO support_requests(id,name,email,topic,message) VALUES(?,?,?,?,?)").bind(crypto.randomUUID(),name,email,topic,message).run();return new Response(successHtml,{headers:{"Content-Type":"text/html;charset=utf-8","X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin"}})}if(p==="/api/auth/signup"||p==="/api/auth/login"){const signup=p.endsWith("signup"),r=await fetch(env.SUPABASE_URL+"/auth/v1/"+(signup?"signup":"token?grant_type=password"),{method:"POST",headers:{"Content-Type":"application/json",apikey:env.SUPABASE_ANON_KEY},body:JSON.stringify(await req.json())});const d=await r.json();return out(r.ok?(d.access_token?{access_token:d.access_token,user:d.user}:{message:"Confirmation email sent if required."}):{error:d.msg||d.message||d.error_description||"Authentication failed"},r.ok?200:r.status)}
if(p==="/api/me/profile"){const user=await auth(req,env);if(!user)return out({error:"Please sign in first."},401);if(req.method==="GET"){await env.DB.prepare("INSERT OR IGNORE INTO profiles(user_id) VALUES(?)").bind(user.id).run();const profile=await env.DB.prepare("SELECT username,display_name,avatar_url,bio,created_at FROM profiles WHERE user_id=?").bind(user.id).first();return out({profile:profile||{},is_admin:isAdmin(user,env)})}if(req.method==="PUT"){const b=await req.json(),username=String(b.username||"").trim().toLowerCase(),display=String(b.display_name||"").trim().slice(0,60),bio=String(b.bio||"").trim().slice(0,240);if(username&&!/^[a-z0-9_]{3,24}$/.test(username))return out({error:"Username must be 3–24 characters using letters, numbers or underscores."},400);try{await env.DB.prepare("INSERT INTO profiles(user_id,username,display_name,bio) VALUES(?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET username=excluded.username,display_name=excluded.display_name,bio=excluded.bio").bind(user.id,username||null,display||null,bio||null).run()}catch(e){return out({error:"That username is already taken."},409)}const profile=await env.DB.prepare("SELECT username,display_name,avatar_url,bio,created_at FROM profiles WHERE user_id=?").bind(user.id).first();return out({profile})}}
if(p==="/api/me/favorites"){const user=await auth(req,env);if(!user)return out({error:"Please sign in first."},401);if(req.method==="GET"){const d=await env.DB.prepare("SELECT f.title_id,t.title,t.format,t.cover_url,t.score FROM favorites f JOIN titles t ON t.id=f.title_id WHERE f.user_id=? ORDER BY f.created_at DESC LIMIT 200").bind(user.id).all();return out({items:d.results||[]})}if(req.method==="POST"||req.method==="DELETE"){const b=req.method==="POST"?await req.json():{},id=String(b.title_id||u.searchParams.get("title_id")||"");if(!id)return out({error:"title_id is required."},400);if(req.method==="POST"){await env.DB.prepare("INSERT OR IGNORE INTO favorites(user_id,title_id) VALUES(?,?)").bind(user.id,id).run();return out({ok:true})}await env.DB.prepare("DELETE FROM favorites WHERE user_id=? AND title_id=?").bind(user.id,id).run();return out({ok:true})}}
if(p==="/api/me/collections"){const user=await auth(req,env);if(!user)return out({error:"Please sign in first."},401);if(req.method==="GET"){const d=await env.DB.prepare("SELECT c.id,c.name,c.visibility,c.created_at,COUNT(ci.title_id) AS item_count FROM collections c LEFT JOIN collection_items ci ON ci.collection_id=c.id WHERE c.user_id=? GROUP BY c.id ORDER BY c.created_at DESC").bind(user.id).all();return out({items:d.results||[]})}if(req.method==="POST"){const b=await req.json(),name=String(b.name||"").trim().slice(0,60);if(name.length<2)return out({error:"List name must be at least 2 characters."},400);const id=crypto.randomUUID();await env.DB.prepare("INSERT INTO collections(id,user_id,name,visibility) VALUES(?,?,?,'private')").bind(id,user.id,name).run();return out({ok:true,id})}}
const collectionParts=p.split("/");if(collectionParts[1]==="api"&&collectionParts[2]==="me"&&collectionParts[3]==="collections"&&collectionParts[4]){const user=await auth(req,env);if(!user)return out({error:"Please sign in first."},401);const id=decodeURIComponent(collectionParts[4]),owned=await env.DB.prepare("SELECT id FROM collections WHERE id=? AND user_id=?").bind(id,user.id).first();if(!owned)return out({error:"List not found."},404);if(collectionParts[5]==="items"){if(req.method==="GET"){const d=await env.DB.prepare("SELECT ci.title_id,t.title,t.format,t.cover_url,ci.position FROM collection_items ci JOIN titles t ON t.id=ci.title_id WHERE ci.collection_id=? ORDER BY ci.position,t.title").bind(id).all();return out({items:d.results||[]})}if(req.method==="POST"||req.method==="DELETE"){const b=req.method==="POST"?await req.json():{},titleId=String(b.title_id||u.searchParams.get("title_id")||"");if(!titleId)return out({error:"title_id is required."},400);if(req.method==="POST")await env.DB.prepare("INSERT OR IGNORE INTO collection_items(collection_id,title_id) VALUES(?,?)").bind(id,titleId).run();else await env.DB.prepare("DELETE FROM collection_items WHERE collection_id=? AND title_id=?").bind(id,titleId).run();return out({ok:true})}}if(req.method==="DELETE"&&!collectionParts[5]){await env.DB.prepare("DELETE FROM collections WHERE id=? AND user_id=?").bind(id,user.id).run();return out({ok:true})}}
if(p==="/api/me/delete-request"&&req.method==="POST"){const user=await auth(req,env);if(!user)return out({error:"Please sign in first."},401);const existing=await env.DB.prepare("SELECT id FROM account_deletion_requests WHERE user_id=? AND status IN ('open','reviewing','contacted') LIMIT 1").bind(user.id).first();if(existing)return out({ok:true,request_id:existing.id,message:"A deletion request is already open."});const id=crypto.randomUUID();await env.DB.prepare("INSERT INTO account_deletion_requests(id,user_id,status) VALUES(?,?,'open')").bind(id,user.id).run();return out({ok:true,request_id:id,message:"Your request has been recorded. Account removal still requires a secure provider-side deletion step."})}
if(p==="/api/me/delete-account"&&req.method==="POST"){const user=await auth(req,env);if(!user)return out({error:"Please sign in again before deleting your account."},401);if(isAdmin(user,env))return out({error:"This administrator account cannot delete itself. Transfer admin access first."},403);const email=String(user.email||"").toLowerCase();const statements=[env.DB.prepare("DELETE FROM favorites WHERE user_id=?").bind(user.id),env.DB.prepare("DELETE FROM user_progress WHERE user_id=?").bind(user.id),env.DB.prepare("DELETE FROM collection_items WHERE collection_id IN (SELECT id FROM collections WHERE user_id=?)").bind(user.id),env.DB.prepare("DELETE FROM collections WHERE user_id=?").bind(user.id),env.DB.prepare("DELETE FROM reports WHERE reporter_id=? OR (target_type='comment' AND target_id IN (SELECT id FROM comments WHERE user_id=?)) OR (target_type='review' AND target_id IN (SELECT id FROM reviews WHERE user_id=?))").bind(user.id,user.id,user.id),env.DB.prepare("UPDATE comments SET user_id='deleted',body='[removed]',status='removed' WHERE user_id=?").bind(user.id),env.DB.prepare("UPDATE reviews SET user_id='deleted',body='[removed]',status='removed' WHERE user_id=?").bind(user.id),env.DB.prepare("DELETE FROM profiles WHERE user_id=?").bind(user.id),env.DB.prepare("DELETE FROM user_actions WHERE user_id=?").bind(user.id),env.DB.prepare("DELETE FROM support_requests WHERE email=?").bind(email),env.DB.prepare("UPDATE account_deletion_requests SET user_id='deleted',status='closed',updated_at=CURRENT_TIMESTAMP WHERE user_id=?").bind(user.id),env.DB.prepare("UPDATE admin_audit SET admin_user_id='deleted' WHERE admin_user_id=?").bind(user.id)];await env.DB.batch(statements);const deletion=await fetch(env.SUPABASE_URL+"/functions/v1/delete-account",{method:"POST",headers:{apikey:env.SUPABASE_ANON_KEY,Authorization:req.headers.get("Authorization")||""}});if(!deletion.ok){const d=await deletion.json().catch(()=>({}));return out({error:d.error||"Your Animangahub data was removed, but Supabase could not finish deleting the login. Please contact support.",partial:true},502)}return out({ok:true,message:"Your account and Animangahub data have been deleted."})}if(p==="/api/reports"&&req.method==="POST"){const user=await auth(req,env);if(!user)return out({error:"Please sign in first."},401);if(!(await allowAction(env,user.id,"report",5)))return out({error:"Too many reports. Please try again later."},429);const b=await req.json(),type=String(b.target_type||""),target=String(b.target_id||""),reason=String(b.reason||"").trim().slice(0,300);if(!["title","comment","review"].includes(type)||!target||reason.length<5)return out({error:"Choose a valid item and provide a reason of at least 5 characters."},400);const table=type==="title"?"titles":type==="comment"?"comments":"reviews",exists=await env.DB.prepare("SELECT id FROM "+table+" WHERE id=?").bind(target).first();if(!exists)return out({error:"The reported item could not be found."},404);const id=crypto.randomUUID();await env.DB.prepare("INSERT INTO reports(id,reporter_id,target_type,target_id,reason) VALUES(?,?,?,?,?)").bind(id,user.id,type,target,reason).run();return out({ok:true,id})}
if(p.startsWith("/api/admin/")){const user=await auth(req,env);if(!user)return out({error:"Please sign in first."},401);if(!isAdmin(user,env))return out({error:"Admin access required."},403);if(p==="/api/admin/sync-status"&&req.method==="GET"){const d=await env.DB.prepare("SELECT source,status,items_seen,items_changed,error,finished_at FROM sync_runs ORDER BY id DESC LIMIT 20").all();return out({items:d.results||[]})}if(p==="/api/admin/stats"&&req.method==="GET"){const values=await Promise.all([env.DB.prepare("SELECT COUNT(*) AS n FROM titles").first(),env.DB.prepare("SELECT COUNT(*) AS n FROM titles WHERE format='ANIME'").first(),env.DB.prepare("SELECT COUNT(*) AS n FROM titles WHERE format IN ('MANGA','MANHWA','MANHUA')").first(),env.DB.prepare("SELECT COUNT(*) AS n FROM titles WHERE format='COMIC'").first(),env.DB.prepare("SELECT COUNT(*) AS n FROM reports WHERE status='open'").first(),env.DB.prepare("SELECT COUNT(*) AS n FROM profiles").first()]);return out({titles:values[0].n,anime:values[1].n,manga:values[2].n,comics:values[3].n,openReports:values[4].n,profiles:values[5].n})}if(p==="/api/admin/reports"&&req.method==="GET"){const d=await env.DB.prepare("SELECT r.id,r.target_type,r.target_id,r.reason,r.status,r.created_at,COALESCE(t.title,c.body,v.body,r.target_id) AS target_summary FROM reports r LEFT JOIN titles t ON r.target_type='title' AND t.id=r.target_id LEFT JOIN comments c ON r.target_type='comment' AND c.id=r.target_id LEFT JOIN reviews v ON r.target_type='review' AND v.id=r.target_id ORDER BY CASE r.status WHEN 'open' THEN 0 WHEN 'reviewing' THEN 1 ELSE 2 END,r.created_at DESC LIMIT 100").all();return out({items:d.results||[]})}if(p==="/api/admin/deletion-requests"&&req.method==="GET"){const d=await env.DB.prepare("SELECT id,user_id,status,created_at FROM account_deletion_requests ORDER BY created_at DESC LIMIT 100").all();return out({items:d.results||[]})}if(p==="/api/admin/support-requests"&&req.method==="GET"){const d=await env.DB.prepare("SELECT id,name,email,topic,message,status,created_at FROM support_requests ORDER BY CASE status WHEN 'open' THEN 0 ELSE 1 END,created_at DESC LIMIT 100").all();return out({items:d.results||[]})}if(p.startsWith("/api/admin/support-requests/")&&req.method==="PATCH"){const id=decodeURIComponent(p.slice("/api/admin/support-requests/".length)),b=await req.json(),status=String(b.status||"");if(!["open","reviewing","replied","closed"].includes(status))return out({error:"Invalid support request status."},400);await env.DB.prepare("UPDATE support_requests SET status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(status,id).run();await env.DB.prepare("INSERT INTO admin_audit(id,admin_user_id,action,target_type,target_id) VALUES(?,?,?,?,?)").bind(crypto.randomUUID(),user.id,"support_"+status,"support_request",id).run();return out({ok:true})}if(p.startsWith("/api/admin/reports/")&&req.method==="PATCH"){const id=decodeURIComponent(p.slice("/api/admin/reports/".length)),b=await req.json(),status=String(b.status||"");if(!["open","reviewing","resolved","dismissed"].includes(status))return out({error:"Invalid report status."},400);const report=await env.DB.prepare("SELECT target_type,target_id FROM reports WHERE id=?").bind(id).first();if(!report)return out({error:"Report not found."},404);if(b.action==="hide"){if(report.target_type==="comment")await env.DB.prepare("UPDATE comments SET status='removed' WHERE id=?").bind(report.target_id).run();else if(report.target_type==="review")await env.DB.prepare("UPDATE reviews SET status='removed' WHERE id=?").bind(report.target_id).run();else return out({error:"Provider catalogue titles cannot be removed from this moderation queue."},400)}await env.DB.prepare("UPDATE reports SET status=? WHERE id=?").bind(status,id).run();await env.DB.prepare("INSERT INTO admin_audit(id,admin_user_id,action,target_type,target_id) VALUES(?,?,?,?,?)").bind(crypto.randomUUID(),user.id,b.action==="hide"?"report_hide":"report_"+status,report.target_type,report.target_id).run();return out({ok:true})}if(p.startsWith("/api/admin/deletion-requests/")&&req.method==="PATCH"){const id=decodeURIComponent(p.slice("/api/admin/deletion-requests/".length)),b=await req.json(),status=String(b.status||"");if(!["open","reviewing","contacted","closed"].includes(status))return out({error:"Invalid request status."},400);await env.DB.prepare("UPDATE account_deletion_requests SET status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(status,id).run();return out({ok:true})}if(p==="/api/admin/sync-streaming"&&req.method==="POST"){const user=await auth(req,env);if(!isAdmin(user,env))return out({error:"Admin access required"},403);try{const body=await req.json().catch(()=>({}));return out({ok:true,result:await syncStreamingAvailability(env,body.country||"IN")})}catch(e){return out({error:String(e.message||e)},400)}}if(p==="/api/admin/sync"&&req.method==="POST"){const b=await req.json().catch(()=>({})),type=String(b.type||"ALL").toUpperCase(),results=[];if(!["ALL","ANIME","MANGA"].includes(type))return out({error:"Choose ALL, ANIME or MANGA. Comics metadata provider is not connected yet."},400);for(const item of (type==="ALL"?["ANIME","MANGA"]:[type])){try{results.push(await syncType(env,item))}catch(e){const source="tenrai-"+item.toLowerCase();await env.DB.prepare("INSERT INTO sync_runs(source,status,error,finished_at) VALUES(?,?,?,CURRENT_TIMESTAMP)").bind(source,"error",String(e.message||e)).run();results.push({source,error:String(e.message||e)})}await wait(1200)}return out({ok:results.every(x=>!x.error),results})}return out({error:"Not found"},404)}
if(p==="/api/discovery-facets"){const country=String(u.searchParams.get("country")||"IN").toUpperCase().slice(0,2);const [genres,themes,demographics,studios,origins,years,seasons,statuses,ratings,services]=await Promise.all([env.DB.prepare("SELECT g.name AS value,COUNT(DISTINCT tg.title_id) AS count FROM genres g LEFT JOIN title_genres tg ON tg.genre_id=g.id GROUP BY g.id ORDER BY g.name").all(),env.DB.prepare("SELECT c.value,COUNT(DISTINCT t.title_id) AS count FROM discovery_categories c LEFT JOIN title_tags t ON t.kind=c.kind AND t.value=c.value WHERE c.kind='theme' GROUP BY c.value ORDER BY c.sort_order,c.value").all(),env.DB.prepare("SELECT c.value,COUNT(DISTINCT t.title_id) AS count FROM discovery_categories c LEFT JOIN title_tags t ON t.kind=c.kind AND t.value=c.value WHERE c.kind='demographic' GROUP BY c.value ORDER BY c.sort_order,c.value").all(),env.DB.prepare("SELECT value,COUNT(DISTINCT title_id) AS count FROM title_tags WHERE kind='studio' GROUP BY value ORDER BY count DESC,value LIMIT 100").all(),env.DB.prepare("SELECT c.value,COUNT(DISTINCT t.title_id) AS count FROM discovery_categories c LEFT JOIN title_tags t ON t.kind=c.kind AND t.value=c.value WHERE c.kind='origin' GROUP BY c.value ORDER BY c.sort_order,c.value").all(),env.DB.prepare("SELECT DISTINCT season_year AS value FROM titles WHERE season_year IS NOT NULL ORDER BY season_year DESC").all(),env.DB.prepare("SELECT c.value,COUNT(DISTINCT t.id) AS count FROM discovery_categories c LEFT JOIN titles t ON t.season=c.value WHERE c.kind='season' GROUP BY c.value ORDER BY c.sort_order").all(),env.DB.prepare("SELECT c.value,COUNT(DISTINCT t.id) AS count FROM discovery_categories c LEFT JOIN titles t ON t.status=c.value WHERE c.kind='status' GROUP BY c.value ORDER BY c.sort_order").all(),env.DB.prepare("SELECT c.value,COUNT(DISTINCT t.id) AS count FROM discovery_categories c LEFT JOIN titles t ON t.age_rating=c.value WHERE c.kind='age_rating' GROUP BY c.value ORDER BY c.sort_order").all(),env.DB.prepare("SELECT s.id,s.name,s.homepage,COUNT(DISTINCT o.title_id) AS count FROM streaming_services s LEFT JOIN streaming_offers o ON o.service_id=s.id AND o.country_code=? GROUP BY s.id ORDER BY s.sort_order,s.name").bind(country).all()]);return out({genres:genres.results||[],themes:themes.results||[],demographics:demographics.results||[],studios:studios.results||[],origins:origins.results||[],years:years.results||[],seasons:seasons.results||[],statuses:statuses.results||[],ratings:ratings.results||[],services:services.results||[]})}
if(p==="/api/titles"){const country=String(u.searchParams.get("country")||"IN").toUpperCase().slice(0,2);let sql="SELECT t.id,t.title,t.title_native,t.format,t.status,t.age_rating,t.season,t.season_year,t.episodes,t.chapters,t.score,t.popularity,t.cover_url,t.banner_url,t.official_url,(SELECT GROUP_CONCAT(DISTINCT s.name) FROM streaming_offers o JOIN streaming_services s ON s.id=o.service_id WHERE o.title_id=t.id AND o.country_code=?) AS providers FROM titles t WHERE 1=1",a=[country];const f=u.searchParams.get("format"),q=u.searchParams.get("q"),genre=u.searchParams.get("genre"),theme=u.searchParams.get("theme"),demo=u.searchParams.get("demographic"),studio=u.searchParams.get("studio"),origin=u.searchParams.get("origin"),status=u.searchParams.get("status"),rating=u.searchParams.get("rating"),season=u.searchParams.get("season"),year=u.searchParams.get("year"),platform=u.searchParams.get("platform"),sort=u.searchParams.get("sort")||"popular";if(f&&f!=="ALL"){sql+=" AND t.format=?";a.push(f)}if(q){sql+=" AND (t.title LIKE ? OR t.title_native LIKE ?)";a.push("%"+q.slice(0,80)+"%","%"+q.slice(0,80)+"%")}if(genre){sql+=" AND EXISTS(SELECT 1 FROM title_genres tg JOIN genres g ON g.id=tg.genre_id WHERE tg.title_id=t.id AND g.name=?)";a.push(genre)}for(const [kind,value] of [["theme",theme],["demographic",demo],["studio",studio],["origin",origin]])if(value){sql+=" AND EXISTS(SELECT 1 FROM title_tags tt WHERE tt.title_id=t.id AND tt.kind=? AND tt.value=?)";a.push(kind,value)}for(const [column,value] of [["status",status],["age_rating",rating],["season",season],["season_year",year]])if(value){sql+=" AND t."+column+"=?";a.push(value)}if(platform){sql+=" AND EXISTS(SELECT 1 FROM streaming_offers o WHERE o.title_id=t.id AND o.service_id=? AND o.country_code=?)";a.push(platform,country)}const order={popular:"t.popularity DESC",score:"t.score DESC",latest:"t.season_year DESC,t.popularity DESC",oldest:"t.season_year ASC,t.popularity DESC",title:"t.title COLLATE NOCASE ASC"};sql+=" ORDER BY "+(order[sort]||order.popular)+" LIMIT 60";const d=await env.DB.prepare(sql).bind(...a).all();return out({items:d.results||[]})}let m=p.match(/^\/api\/titles\/([^/]+)(?:\/(reviews|comments))?$/);if(m){const id=decodeURIComponent(m[1]),sub=m[2];if(!sub){const d=await env.DB.prepare("SELECT * FROM titles WHERE id=?").bind(id).first();if(!d)return out({error:"Title not found"},404);const country=String(u.searchParams.get("country")||"IN").toUpperCase().slice(0,2);const [gs,tags,offers]=await Promise.all([env.DB.prepare("SELECT g.name FROM genres g JOIN title_genres tg ON tg.genre_id=g.id WHERE tg.title_id=?").bind(id).all(),env.DB.prepare("SELECT kind,value FROM title_tags WHERE title_id=? ORDER BY kind,value").bind(id).all(),env.DB.prepare("SELECT s.id AS service_id,s.name,s.homepage,o.option_type,o.link,o.quality,o.expires_on FROM streaming_offers o JOIN streaming_services s ON s.id=o.service_id WHERE o.title_id=? AND o.country_code=? ORDER BY s.name").bind(id,country).all()]);return out({...d,genres:(gs.results||[]).map(x=>x.name),tags:tags.results||[],streaming_offers:offers.results||[]})}if(sub==="comments"&&req.method==="GET"){const d=await env.DB.prepare("SELECT id,body,created_at,spoiler FROM comments WHERE title_id=? AND status='published' ORDER BY created_at DESC LIMIT 50").bind(id).all();return out({items:d.results||[]})}const user=await auth(req,env);if(!user)return out({error:"Please sign in first."},401);const body=await req.json();if(sub==="reviews"&&req.method==="POST"){if(!(await allowAction(env,user.id,"review",3)))return out({error:"You have reached the review limit. Try again in a minute."},429);const rating=Number(body.rating),text=String(body.body||"").slice(0,3000);if(!Number.isFinite(rating)||rating<0||rating>10)return out({error:"Rating must be between 0 and 10."},400);await env.DB.prepare("INSERT INTO reviews(id,title_id,user_id,rating,body) VALUES(?,?,?,?,?) ON CONFLICT(title_id,user_id) DO UPDATE SET rating=excluded.rating,body=excluded.body,updated_at=CURRENT_TIMESTAMP").bind(crypto.randomUUID(),id,user.id,rating,text).run();return out({ok:true})}if(sub==="comments"&&req.method==="POST"){if(!(await allowAction(env,user.id,"comment",8)))return out({error:"You have reached the comment limit. Try again in a minute."},429);const text=String(body.body||"").trim();if(text.length<1||text.length>1500)return out({error:"Comment must be 1–1500 characters."},400);await env.DB.prepare("INSERT INTO comments(id,title_id,user_id,body) VALUES(?,?,?,?)").bind(crypto.randomUUID(),id,user.id,text).run();return out({ok:true})}}if(p==="/api/me/library"){const user=await auth(req,env);if(!user)return out({error:"Please sign in first."},401);if(req.method==="GET"){const d=await env.DB.prepare("SELECT up.title_id,up.progress,up.state,up.updated_at,t.title,t.cover_url,t.format FROM user_progress up JOIN titles t ON t.id=up.title_id WHERE up.user_id=? ORDER BY up.updated_at DESC LIMIT 100").bind(user.id).all();return out({items:d.results||[]})}if(req.method==="POST"){const b=await req.json(),progress=Math.max(0,Math.min(10000,Number(b.progress)||0)),state=String(b.state||"watching").slice(0,30),titleId=String(b.title_id||"");if(!titleId)return out({error:"title_id required"},400);if(!["watching","completed","on_hold","dropped","plan_to_watch","reading","plan_to_read"].includes(state))return out({error:"Choose a valid reading or watching status."},400);const exists=await env.DB.prepare("SELECT id FROM titles WHERE id=?").bind(titleId).first();if(!exists)return out({error:"Title not found."},404);await env.DB.prepare("INSERT INTO user_progress(user_id,title_id,progress,state) VALUES(?,?,?,?) ON CONFLICT(user_id,title_id) DO UPDATE SET progress=excluded.progress,state=excluded.state,updated_at=CURRENT_TIMESTAMP").bind(user.id,titleId,progress,state).run();return out({ok:true})}if(req.method==="DELETE"){const titleId=String(u.searchParams.get("title_id")||"");if(!titleId)return out({error:"title_id required"},400);await env.DB.prepare("DELETE FROM user_progress WHERE user_id=? AND title_id=?").bind(user.id,titleId).run();return out({ok:true})}}if(p==="/robots.txt")return new Response("User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nDisallow: /reset-password\nSitemap: "+u.origin+"/sitemap.xml",{headers:{"Content-Type":"text/plain"}});if(p==="/sitemap.xml"){const paths=["/","/about","/faq","/contact","/support","/guidelines","/copyright","/terms","/privacy","/cookies"];return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(path=>'<url><loc>'+u.origin+path+'</loc></url>').join('')+'</urlset>',{headers:{"Content-Type":"application/xml; charset=utf-8"}});}if(p.startsWith("/api/"))return out({error:"Not found"},404);const schema={"@context":"https://schema.org","@type":"WebSite","name":"Animangahub","url":u.origin+"/","description":"Discover anime, manga, manhwa and comics. Explore titles, organise your library and share reviews."},seo='<link rel="canonical" href="'+u.origin+'/"><meta property="og:url" content="'+u.origin+'/"><script type="application/ld+json">'+JSON.stringify(schema)+'</script>';return new Response(page.replace("</head>",seo+"</head>"),{headers:{"Content-Type":"text/html;charset=utf-8","X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin","X-Frame-Options":"DENY"}})}catch(e){return out({error:"Server error",detail:String(e.message||e)},500)}},async scheduled(event,env,ctx){ctx.waitUntil((async()=>{for(const type of ["ANIME","MANGA"]){try{await syncType(env,type)}catch(e){await env.DB.prepare("INSERT INTO sync_runs(source,status,error,finished_at) VALUES(?,?,?,CURRENT_TIMESTAMP)").bind("tenrai-"+type.toLowerCase(),"error",String(e.message||e)).run()}await wait(1200)}await env.DB.prepare("DELETE FROM user_actions WHERE created_at<datetime('now','-2 days')").run()})())}};