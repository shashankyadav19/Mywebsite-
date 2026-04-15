import { useState, useEffect, useRef } from "react";

/* ══════════════════════════════════════════════════════════════
   ZAIKA v2 — Premium Indian Restaurant OS
   Theme: Midnight Spice — deep blacks, molten saffron, rose gold
   Fonts: Cormorant Garamond (luxury serif) + IBM Plex Mono (sharp ui)
══════════════════════════════════════════════════════════════ */
const C = {
  bg:       "#08070a", surface:"#0f0d12", card:"#161320",
  border:   "#251f30", border2:"#332840",
  saffron:  "#ff9c00", saffronL:"#ffb733", saffronD:"#ff9c0025",
  rose:     "#ff4d6d",  roseD:"#ff4d6d22",
  teal:     "#00cba9",  tealD:"#00cba922",
  gold:     "#f5c842",  goldD:"#f5c84222",
  violet:   "#9b72ff",  violetD:"#9b72ff22",
  text:     "#f0e8ff", muted:"#7a6e8a", dim:"#2e2840", cream:"#ffe8cc",
};

/* ════════ DATA ════════ */
let _oid=500, _mid=50, _sid=10;
const newOid=()=>++_oid, newMid=()=>++_mid, newSid=()=>++_sid;

const STAFF_AVATARS = ["👨‍🍳","👩‍🍳","🧑‍🍳","👨‍💼","👩‍💼","🧑‍💼","👨‍🔧","👩‍🔧","🧑‍🔧","👲","👳","🧕"];
const STAFF_ROLES   = ["Chef","Waiter","Manager","Cashier","Helper","Bartender"];

const INIT_CODES = {1:"CHAI01",2:"DOSA02",3:"ROTI03",4:"RICE04",5:"BIRR05",6:"NAAN06",7:"IDLY07",8:"DAAL08",9:"SAAG09",10:"RAITA10",11:"PANR11",12:"LASSI12"};

const INIT_ACCOUNTS = [
  {id:"owner1",name:"Rajan Mehta",role:"owner",subrole:"Owner",password:"1234",avatar:"👑",phone:"9876543210",joined:"Jan 2024",active:true},
  {id:"s1",    name:"Priya Sharma",role:"staff",subrole:"Chef",password:"5678",avatar:"👩‍🍳",phone:"9876500001",joined:"Feb 2024",active:true},
  {id:"s2",    name:"Arjun Patel", role:"staff",subrole:"Waiter",password:"9999",avatar:"🧑‍🍳",phone:"9876500002",joined:"Mar 2024",active:true},
];

const INIT_MENU = [
  {id:1, name:"Butter Chicken",  desc:"Creamy tomato gravy, tender chicken, fresh cream",  price:320,emoji:"🍛",cat:"Mains",   avail:true,veg:false,spicy:1,popular:true},
  {id:2, name:"Paneer Tikka",    desc:"Chargrilled cottage cheese, mint chutney",            price:260,emoji:"🧀",cat:"Starters",avail:true,veg:true, spicy:1,popular:true},
  {id:3, name:"Dal Makhani",     desc:"Black lentils slow-cooked overnight, butter",        price:220,emoji:"🫕",cat:"Mains",   avail:true,veg:true, spicy:0,popular:false},
  {id:4, name:"Chicken Biryani", desc:"Dum-cooked basmati, whole spices, raita",           price:350,emoji:"🍚",cat:"Mains",   avail:true,veg:false,spicy:2,popular:true},
  {id:5, name:"Masala Dosa",     desc:"Crispy rice crepe, spiced potato, coconut chutney", price:180,emoji:"🥞",cat:"Starters",avail:true,veg:true, spicy:1,popular:false},
  {id:6, name:"Samosa (2 pcs)",  desc:"Flaky pastry, spiced peas & potato",                price:80, emoji:"🫓",cat:"Starters",avail:true,veg:true, spicy:1,popular:false},
  {id:7, name:"Garlic Naan",     desc:"Tandoor-baked, garlic butter, coriander",           price:60, emoji:"🫓",cat:"Breads",  avail:true,veg:true, spicy:0,popular:false},
  {id:8, name:"Butter Roti",     desc:"Whole wheat, fresh butter",                         price:40, emoji:"🫓",cat:"Breads",  avail:true,veg:true, spicy:0,popular:false},
  {id:9, name:"Gulab Jamun",     desc:"Rose syrup, cardamom, warm",                        price:120,emoji:"🍮",cat:"Desserts",avail:true,veg:true, spicy:0,popular:true},
  {id:10,name:"Mango Lassi",     desc:"Alphonso mango, fresh curd, chilled",               price:120,emoji:"🥭",cat:"Drinks",  avail:true,veg:true, spicy:0,popular:true},
  {id:11,name:"Masala Chai",     desc:"Ginger, cardamom, full-fat milk",                   price:60, emoji:"🍵",cat:"Drinks",  avail:true,veg:true, spicy:0,popular:false},
  {id:12,name:"Fresh Lime Soda", desc:"Lime, salt or sweet, chilled soda",                 price:80, emoji:"🍋",cat:"Drinks",  avail:true,veg:true, spicy:0,popular:false},
];

const INIT_SPECIALS = [
  {id:"sp1",name:"Raan-e-Dum",   desc:"Slow-roasted whole leg of lamb, 6-hour marinade",price:980,emoji:"🥩",avail:true},
  {id:"sp2",name:"Saffron Kheer",desc:"Basmati pudding, Kashmiri saffron, pistachios",  price:180,emoji:"🍚",avail:true},
];

const INIT_ANNOUNCEMENTS = [
  {id:"a1",text:"🎉 Happy Hours: 3 PM – 6 PM — 20% off all drinks!",active:true},
  {id:"a2",text:"🎊 Special Thali Friday — Full veg thali at ₹199!",active:true},
];

/* ════════ GLOBAL CSS ════════ */
const CSS = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500;700&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    html{scroll-behavior:smooth}
    body{background:${C.bg};color:${C.text};font-family:'IBM Plex Mono',monospace;-webkit-font-smoothing:antialiased;overflow-x:hidden}
    input,textarea,select,button{font-family:'IBM Plex Mono',monospace}
    ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:${C.dim};border-radius:3px}
    input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none}
    @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes slideLeft{from{transform:translateX(-110%)}to{transform:translateX(0)}}
    @keyframes popIn{0%{transform:scale(.88);opacity:0}65%{transform:scale(1.04)}100%{transform:scale(1);opacity:1}}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
    @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
    @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
    @keyframes shimmer{0%{opacity:.4}50%{opacity:1}100%{opacity:.4}}
    @keyframes slideUp{from{transform:translateY(100%);opacity:0}to{transform:translateY(0);opacity:1}}
    @keyframes glow{0%,100%{box-shadow:0 0 8px ${C.saffron}44}50%{box-shadow:0 0 24px ${C.saffron}88}}
    .fu{animation:fadeUp .38s ease both}
    .fi{animation:fadeIn .3s ease both}
    .pi{animation:popIn .32s ease both}
    .su{animation:slideUp .3s ease both}
    .s1{animation-delay:.06s}.s2{animation-delay:.12s}.s3{animation-delay:.18s}.s4{animation-delay:.24s}.s5{animation-delay:.3s}
    .glow{animation:glow 2s ease infinite}
  `}</style>
);

/* ════════ MICRO COMPONENTS ════════ */
const Serif = ({children,style:s={}})=><span style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:600,...s}}>{children}</span>;
const Mono  = ({children,style:s={}})=><span style={{fontFamily:"'IBM Plex Mono',monospace",...s}}>{children}</span>;
const Rs    = ({v})=><span>₹{Number(v).toFixed(0)}</span>;

function Tag({label,color=C.text,bg=C.dim}){
  return <span style={{fontSize:9,color,background:bg,borderRadius:5,padding:"2px 7px",letterSpacing:1.2,textTransform:"uppercase"}}>{label}</span>;
}
function Dot({color,pulse}){
  return <span style={{display:"inline-block",width:8,height:8,borderRadius:"50%",background:color,animation:pulse?"pulse 2s ease infinite":undefined}} />;
}
function Divider({style:s={}}){return <div style={{height:1,background:C.border,...s}}/>;}

function Btn({children,onClick,color,outline,sm,full,disabled,danger,style:sx={}}){
  const bg=danger?"#1a0608":outline?"transparent":color||C.saffron;
  const bc=danger?C.rose:outline?(color||C.saffron):bg;
  const fg=danger?C.rose:outline?(color||C.saffron):color===C.rose?"#fff":color===C.teal?"#000":"#120800";
  return(
    <button onClick={onClick} disabled={disabled} style={{
      background:bg,border:`1px solid ${bc}`,borderRadius:sm?9:12,
      padding:sm?"7px 13px":"12px 22px",color:fg,fontSize:sm?10:12,
      cursor:disabled?"not-allowed":"pointer",letterSpacing:.8,textTransform:"uppercase",
      width:full?"100%":undefined,opacity:disabled?.5:1,transition:"all .16s",fontWeight:700,...sx
    }}>{children}</button>
  );
}

function Field({label,value,onChange,type="text",placeholder,hint,right}){
  return(
    <div style={{marginBottom:13}}>
      {label&&<Mono style={{fontSize:9,color:C.muted,textTransform:"uppercase",letterSpacing:1.5,display:"block",marginBottom:5}}>{label}</Mono>}
      <div style={{position:"relative"}}>
        <input value={value} onChange={e=>onChange(e.target.value)} type={type} placeholder={placeholder}
          style={{width:"100%",background:C.surface,border:`1px solid ${C.border2}`,borderRadius:10,padding:`11px ${right?40:14}px 11px 14px`,color:C.text,fontSize:12,outline:"none"}}/>
        {right}
      </div>
      {hint&&<Mono style={{fontSize:9,color:C.muted,display:"block",marginTop:4}}>{hint}</Mono>}
    </div>
  );
}

function Modal({title,onClose,children}){
  return(
    <>
      <div className="fi" onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,.85)",zIndex:300}}/>
      <div className="su" style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:480,background:C.surface,borderRadius:"20px 20px 0 0",border:`1px solid ${C.border2}`,zIndex:310,padding:"24px 20px 36px",maxHeight:"90vh",overflowY:"auto"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
          <Serif style={{fontSize:22,color:C.text}}>{title}</Serif>
          <button onClick={onClose} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,width:32,height:32,color:C.muted,cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center"}}>×</button>
        </div>
        {children}
      </div>
    </>
  );
}

/* ════════════════════════════════════════════════════════ ROOT ════ */
export default function App(){
  const [screen,setScreen]     = useState("home");
  const [tableNo,setTableNo]   = useState(null);
  const [user,setUser]         = useState(null);
  const [orders,setOrders]     = useState([]);
  const [menu,setMenu]         = useState(INIT_MENU);
  const [specials,setSpecials] = useState(INIT_SPECIALS);
  const [accounts,setAccounts] = useState(INIT_ACCOUNTS);
  const [codes,setCodes]       = useState(INIT_CODES);
  const [announcements,setAnn] = useState(INIT_ANNOUNCEMENTS);
  const [ratings,setRatings]   = useState([]);

  const placeOrder=(table,items,total,note)=>{
    const o={id:newOid(),table,items,total,note,status:"new",time:new Date().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"}),ts:Date.now()};
    setOrders(p=>[o,...p]); return o;
  };
  const updStatus=(id,s)=>setOrders(p=>p.map(o=>o.id===id?{...o,status:s}:o));
  const cancelOrd=(id)  =>setOrders(p=>p.map(o=>o.id===id?{...o,status:"cancelled"}:o));
  const addRating=(r)   =>setRatings(p=>[r,...p]);

  if(screen==="home")       return <><CSS/><HomeScreen go={s=>{if(s==="customer")setScreen("table-code");else setScreen("staff-login");}}/></>;
  if(screen==="table-code") return <><CSS/><TableCode codes={codes} onOk={n=>{setTableNo(n);setScreen("customer");}} onBack={()=>setScreen("home")}/></>;
  if(screen==="customer")   return <><CSS/><CustomerApp tableNo={tableNo} menu={menu} specials={specials} announcements={announcements} onPlace={placeOrder} onRate={addRating} onExit={()=>setScreen("home")}/></>;
  if(screen==="staff-login")return <><CSS/><Login accounts={accounts} onLogin={u=>{setUser(u);setScreen(u.role);}} onBack={()=>setScreen("home")}/></>;
  if(screen==="owner")      return <><CSS/><OwnerApp user={user} orders={orders} menu={menu} setMenu={setMenu} specials={specials} setSpecials={setSpecials} accounts={accounts} setAccounts={setAccounts} codes={codes} setCodes={setCodes} announcements={announcements} setAnn={setAnn} ratings={ratings} updStatus={updStatus} cancelOrd={cancelOrd} onLogout={()=>{setUser(null);setScreen("home");}}/></>;
  if(screen==="staff")      return <><CSS/><StaffApp user={user} orders={orders} updStatus={updStatus} onLogout={()=>{setUser(null);setScreen("home");}}/></>;
  return null;
}

/* ════════════════════════════════════════════════════════ HOME ════ */
function HomeScreen({go}){
  const [tick,setTick]=useState(0);
  useEffect(()=>{const i=setInterval(()=>setTick(t=>t+1),2800);return()=>clearInterval(i);},[]);
  const dishes=["🍛","🥘","🍜","🥗","🍚","🧆","🥩","🍮","🫕","🥞"];
  const annBanners=["🎉 Happy Hours 3–6 PM · 20% off drinks","⭐ Chef's Raan-e-Dum — limited seats tonight","🎊 Veg Thali Friday — ₹199 only"];

  return(
    <div style={{background:C.bg,maxWidth:480,margin:"0 auto",overflowX:"hidden"}}>

      {/* ── HERO ── */}
      <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"48px 22px 56px",position:"relative",overflow:"hidden"}}>
        {/* mesh gradients */}
        <div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at 15% 25%,${C.saffron}1e 0%,transparent 55%),radial-gradient(ellipse at 85% 70%,${C.rose}18 0%,transparent 50%),radial-gradient(ellipse at 55% 5%,${C.violet}14 0%,transparent 45%)`,pointerEvents:"none"}}/>
        {/* mandala ring */}
        <div style={{position:"relative",width:160,height:160,marginBottom:30}}>
          <div style={{position:"absolute",inset:0,borderRadius:"50%",border:`1.5px dashed ${C.saffron}44`,animation:"spin 22s linear infinite"}}/>
          <div style={{position:"absolute",inset:10,borderRadius:"50%",border:`1px dashed ${C.rose}33`,animation:"spin 15s linear infinite reverse"}}/>
          <div style={{position:"absolute",inset:20,borderRadius:"50%",border:`1px dashed ${C.violet}22`,animation:"spin 10s linear infinite"}}/>
          {dishes.map((d,i)=>{
            const a=(i/dishes.length)*360+tick*2.5, r=(a*Math.PI)/180;
            return <div key={i} style={{position:"absolute",top:"50%",left:"50%",transform:`translate(calc(-50% + ${Math.cos(r)*66}px),calc(-50% + ${Math.sin(r)*66}px))`,fontSize:17,transition:"transform 1.8s ease",filter:"drop-shadow(0 0 4px rgba(255,156,0,.3))"}}>{d}</div>;
          })}
          <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:48,filter:"drop-shadow(0 0 20px rgba(255,156,0,.4))",animation:"float 3s ease infinite"}}>🍽️</div>
        </div>

        {/* wordmark */}
        <div className="fu" style={{textAlign:"center",marginBottom:12}}>
          <Mono style={{fontSize:9,color:C.saffron,letterSpacing:5,textTransform:"uppercase",display:"block",marginBottom:8}}>✦ Authentic Indian Cuisine ✦</Mono>
          <Serif style={{fontSize:70,color:C.saffron,letterSpacing:8,lineHeight:.95,display:"block",textShadow:`0 0 60px ${C.saffron}55`}}>ZAIKA</Serif>
          <Serif style={{fontSize:18,color:C.cream,letterSpacing:5,opacity:.55,display:"block",fontWeight:500}}>Restaurant</Serif>
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:12,margin:"14px 0 4px"}}>
            <div style={{flex:1,height:1,background:`linear-gradient(90deg,transparent,${C.saffron}66)`}}/>
            <Serif style={{fontSize:18,color:C.gold,letterSpacing:2}}>ज़ायका</Serif>
            <div style={{flex:1,height:1,background:`linear-gradient(90deg,${C.saffron}66,transparent)`}}/>
          </div>
          <Mono style={{fontSize:11,color:C.muted,display:"block",marginTop:4}}>Where every bite tells a story</Mono>
        </div>

        {/* scrolling announcement */}
        <div style={{width:"100%",background:`${C.saffron}15`,border:`1px solid ${C.saffron}33`,borderRadius:10,padding:"9px 16px",marginBottom:28,overflow:"hidden",position:"relative"}}>
          <Mono style={{fontSize:10,color:C.saffron,whiteSpace:"nowrap",display:"block",animation:"shimmer 3s ease infinite"}}>{annBanners[tick%annBanners.length]}</Mono>
        </div>

        {/* CTAs */}
        <div className="fu s1" style={{width:"100%",display:"flex",flexDirection:"column",gap:12}}>
          <button onClick={()=>go("customer")} style={{background:`linear-gradient(130deg,${C.saffron},#c96000)`,border:"none",borderRadius:20,padding:"22px 26px",cursor:"pointer",textAlign:"left",position:"relative",overflow:"hidden",boxShadow:`0 12px 40px ${C.saffron}44`}} className="glow">
            <div style={{position:"absolute",right:-8,top:-8,width:100,height:100,borderRadius:"50%",background:"rgba(255,255,255,.1)"}}/>
            <div style={{position:"absolute",right:18,bottom:-6,fontSize:44,opacity:.18}}>🍽️</div>
            <div style={{display:"flex",alignItems:"center",gap:14}}>
              <div style={{width:50,height:50,borderRadius:14,background:"rgba(255,255,255,.18)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,flexShrink:0}}>🍽️</div>
              <div>
                <Serif style={{fontSize:24,color:"#1a1000",letterSpacing:1,display:"block"}}>Order Food</Serif>
                <Mono style={{fontSize:10,color:"rgba(26,16,0,.65)",display:"block",marginTop:2}}>Enter table code & explore the menu</Mono>
              </div>
              <Mono style={{marginLeft:"auto",fontSize:22,color:"rgba(26,16,0,.45)"}}>›</Mono>
            </div>
          </button>

          <button onClick={()=>go("staff")} style={{background:C.card,border:`1px solid ${C.border2}`,borderRadius:20,padding:"17px 22px",cursor:"pointer",textAlign:"left",position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",right:18,top:"50%",transform:"translateY(-50%)",fontSize:32,opacity:.1}}>🔐</div>
            <div style={{display:"flex",alignItems:"center",gap:14}}>
              <div style={{width:44,height:44,borderRadius:12,background:C.surface,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0,border:`1px solid ${C.border2}`}}>🔐</div>
              <div>
                <Serif style={{fontSize:19,color:C.text,letterSpacing:1,display:"block"}}>Staff Login</Serif>
                <Mono style={{fontSize:10,color:C.muted,display:"block",marginTop:1}}>Owner & kitchen dashboard</Mono>
              </div>
              <Mono style={{marginLeft:"auto",fontSize:18,color:C.dim}}>›</Mono>
            </div>
          </button>
        </div>

        <div style={{marginTop:32,display:"flex",flexDirection:"column",alignItems:"center",gap:5,opacity:.35}}>
          <Mono style={{fontSize:8,color:C.muted,letterSpacing:4,textTransform:"uppercase"}}>scroll to explore</Mono>
          <div style={{width:1,height:22,background:`linear-gradient(180deg,${C.saffron},transparent)`,animation:"pulse 2s ease infinite"}}/>
        </div>
      </div>

      {/* ── FEATURES ── */}
      <Section bg={C.surface} label="Experience" title="The Zaika Promise">
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          {[
            {icon:"⚡",t:"Instant Orders",d:"Scan code, order in seconds"},
            {icon:"👨‍🍳",t:"Live Kitchen",d:"Watch your order in real time"},
            {icon:"⭐",t:"Daily Specials",d:"Chef's picks, fresh every day"},
            {icon:"🔒",t:"Table Privacy",d:"Your code, your order only"},
            {icon:"💬",t:"Leave a Review",d:"Rate us after every meal"},
            {icon:"📢",t:"Announcements",d:"Live offers pushed to you"},
          ].map((f,i)=>(
            <div key={i} className={`fu s${Math.min(i+1,5)}`} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:16,padding:"16px 14px",textAlign:"center"}}>
              <div style={{fontSize:28,marginBottom:8}}>{f.icon}</div>
              <Serif style={{fontSize:13,color:C.saffron,display:"block",marginBottom:5}}>{f.t}</Serif>
              <Mono style={{fontSize:9,color:C.muted,lineHeight:1.6}}>{f.d}</Mono>
            </div>
          ))}
        </div>
      </Section>

      {/* ── SIGNATURE DISHES ── */}
      <Section bg={C.bg} label="On The Menu" title="Signature Dishes">
        {[
          {e:"🍛",n:"Butter Chicken",d:"Velvet tomato gravy, cream, kasuri methi",p:320,b:"Bestseller"},
          {e:"🍚",n:"Dum Biryani",d:"Aged basmati, slow-cooked whole spices",p:350,b:"Chef's Pick"},
          {e:"🧀",n:"Paneer Tikka",d:"Tandoor chargrilled, mint chutney",p:260,b:"Veg Fav"},
          {e:"🍮",n:"Gulab Jamun",d:"Rose syrup, cardamom, served warm",p:120,b:"Must Try"},
        ].map((d,i)=>(
          <div key={i} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:16,padding:"14px",display:"flex",gap:14,alignItems:"center",marginBottom:10}}>
            <div style={{fontSize:34,width:58,height:58,borderRadius:14,background:C.surface,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,border:`1px solid ${C.border2}`}}>{d.e}</div>
            <div style={{flex:1}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                <Serif style={{fontSize:15,color:C.text}}>{d.n}</Serif>
                <Tag label={d.b} color={C.saffron} bg={C.saffronD}/>
              </div>
              <Mono style={{fontSize:10,color:C.muted,lineHeight:1.5}}>{d.d}</Mono>
            </div>
            <Serif style={{fontSize:16,color:C.saffron,flexShrink:0}}>₹{d.p}</Serif>
          </div>
        ))}
        <div style={{textAlign:"center",marginTop:14}}>
          <button onClick={()=>document.querySelector("#order-btn")?.click()} style={{background:"none",border:`1px solid ${C.saffron}55`,borderRadius:12,padding:"10px 26px",color:C.saffron,fontSize:11,cursor:"pointer",letterSpacing:1,textTransform:"uppercase"}}>Order Now →</button>
        </div>
      </Section>

      {/* ── OPENING HOURS ── */}
      <Section bg={C.surface} label="Timings" title="We're Open For You">
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:18,padding:"20px"}}>
          {[["Mon – Fri","12:00 PM – 11:00 PM"],["Saturday","11:00 AM – 11:30 PM"],["Sunday","11:00 AM – 10:00 PM"]].map(([d,t],i,a)=>(
            <div key={d} style={{display:"flex",alignItems:"center",justifyContent:"space-between",paddingBottom:i<a.length-1?12:0,marginBottom:i<a.length-1?12:0,borderBottom:i<a.length-1?`1px solid ${C.border}`:undefined}}>
              <Mono style={{fontSize:12,color:C.text}}>{d}</Mono>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <Mono style={{fontSize:12,color:C.saffron}}>{t}</Mono>
                <Dot color={C.teal} pulse/>
              </div>
            </div>
          ))}
          <div style={{background:C.saffronD,border:`1px solid ${C.saffron}44`,borderRadius:10,padding:"10px 14px",textAlign:"center",marginTop:14}}>
            <Mono style={{fontSize:10,color:C.saffron}}>🎉 Happy Hours: 3 PM – 6 PM · 20% off drinks!</Mono>
          </div>
        </div>
      </Section>

      {/* ── CONTACT ── */}
      <Section bg={C.bg} label="Get In Touch" title="Contact Us">
        {[
          {icon:"📍",l:"Address",v:"12, Spice Garden Lane, Koregaon Park\nPune, Maharashtra – 411001",color:C.rose},
          {icon:"📞",l:"Phone",v:"+91 98765 43210\n+91 98765 43211",color:C.teal},
          {icon:"📧",l:"Email",v:"hello@zaikarestaurant.in",color:C.saffron},
          {icon:"🌐",l:"Website",v:"www.zaikarestaurant.in",color:C.gold},
        ].map((c,i)=>(
          <div key={i} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:"15px 17px",display:"flex",gap:14,alignItems:"flex-start",marginBottom:10}}>
            <div style={{width:42,height:42,borderRadius:12,background:c.color+"1a",border:`1px solid ${c.color}33`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>{c.icon}</div>
            <div>
              <Mono style={{fontSize:9,color:C.muted,textTransform:"uppercase",letterSpacing:2,display:"block",marginBottom:5}}>{c.l}</Mono>
              {c.v.split("\n").map((ln,j)=><Mono key={j} style={{fontSize:12,color:C.text,display:"block",lineHeight:1.8}}>{ln}</Mono>)}
            </div>
          </div>
        ))}
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:14,height:110,display:"flex",alignItems:"center",justifyContent:"center",marginTop:4}}>
          <div style={{textAlign:"center"}}>
            <div style={{fontSize:28,marginBottom:6}}>🗺️</div>
            <Mono style={{fontSize:11,color:C.muted}}>Koregaon Park, Pune</Mono>
            <Mono style={{fontSize:10,color:C.saffron,display:"block",marginTop:4}}>Tap to open in Google Maps</Mono>
          </div>
        </div>
      </Section>

      {/* ── FOOTER ── */}
      <div style={{padding:"36px 22px 48px",background:"#060409",borderTop:`1px solid ${C.border}`,textAlign:"center"}}>
        <Serif style={{fontSize:36,color:C.saffron,letterSpacing:6,display:"block",marginBottom:4}}>ZAIKA</Serif>
        <Mono style={{fontSize:10,color:C.muted,letterSpacing:2,display:"block",marginBottom:22}}>ज़ायका — The Taste</Mono>
        <div style={{display:"flex",justifyContent:"center",gap:14,marginBottom:22,flexWrap:"wrap"}}>
          {["Menu","Specials","Reservations","About","Careers"].map(l=>(
            <Mono key={l} style={{fontSize:10,color:C.dim,cursor:"pointer",letterSpacing:1}}>{l}</Mono>
          ))}
        </div>
        <div style={{display:"flex",justifyContent:"center",gap:12,marginBottom:24}}>
          {[{i:"📸",c:"#e1306c"},{i:"👍",c:"#1877f2"},{i:"🐦",c:"#1da1f2"},{i:"▶️",c:"#ff0000"}].map((s,i)=>(
            <div key={i} style={{width:44,height:44,borderRadius:12,background:s.c+"22",border:`1px solid ${s.c}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,cursor:"pointer"}}>{s.i}</div>
          ))}
        </div>
        <Divider style={{marginBottom:20}}/>
        <Mono style={{fontSize:10,color:C.dim,display:"block",marginBottom:5}}>© 2025 Zaika Restaurant. All rights reserved.</Mono>
        <Mono style={{fontSize:10,color:C.dim,display:"block",marginBottom:18}}>12, Spice Garden Lane, Koregaon Park, Pune – 411001</Mono>
        <div style={{display:"inline-flex",alignItems:"center",gap:8,background:C.card,border:`1px solid ${C.saffron}44`,borderRadius:10,padding:"10px 18px"}}>
          <span style={{fontSize:14}}>⚡</span>
          <Mono style={{fontSize:11,color:C.muted}}>Powered by </Mono>
          <Mono style={{fontSize:11,color:C.saffron,fontWeight:700}}>Shashank</Mono>
        </div>
        <Mono style={{display:"block",marginTop:10,fontSize:9,color:C.dim}}>Restaurant Management System v2.0</Mono>
      </div>
    </div>
  );
}

function Section({bg,label,title,children}){
  return(
    <div style={{padding:"48px 22px",background:bg,borderTop:`1px solid ${C.border}`}}>
      <div style={{textAlign:"center",marginBottom:26}}>
        <Mono style={{fontSize:9,color:C.saffron,letterSpacing:4,textTransform:"uppercase",display:"block",marginBottom:8}}>{label}</Mono>
        <Serif style={{fontSize:28,color:C.text,display:"block"}}>{title}</Serif>
        <div style={{width:36,height:2,background:C.saffron,borderRadius:2,margin:"10px auto 0"}}/>
      </div>
      {children}
    </div>
  );
}

/* ════════════════════════════════════════════════ TABLE CODE ════ */
function TableCode({codes,onOk,onBack}){
  const [code,setCode]=useState(""), [err,setErr]=useState(""), [shake,setShake]=useState(false);
  function verify(){
    const e=Object.entries(codes).find(([,v])=>v.toUpperCase()===code.toUpperCase().trim());
    if(e){onOk(Number(e[0]));}else{setErr("Invalid code. Ask your server.");setShake(true);setTimeout(()=>setShake(false),500);}
  }
  return(
    <div style={{minHeight:"100vh",background:C.bg,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:28}}>
      <button onClick={onBack} style={{position:"absolute",top:20,left:20,background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"8px 14px",color:C.muted,fontSize:11,cursor:"pointer"}}>← Back</button>
      <div className="fu" style={{width:"100%",maxWidth:340,textAlign:"center"}}>
        <div style={{fontSize:52,marginBottom:16,animation:"float 3s ease infinite"}}>🪄</div>
        <Serif style={{fontSize:32,color:C.text,display:"block",marginBottom:6}}>Enter Table Code</Serif>
        <Mono style={{fontSize:10,color:C.muted,display:"block",marginBottom:34}}>Your unique code is on the card at your table</Mono>
        <div style={{background:C.card,border:`2px solid ${shake?C.rose:C.border2}`,borderRadius:20,padding:26,transition:"border-color .2s",animation:shake?"popIn .3s ease":undefined}}>
          <input value={code} onChange={e=>{setCode(e.target.value.toUpperCase());setErr("");}}
            onKeyDown={e=>e.key==="Enter"&&verify()} placeholder="e.g. CHAI01" maxLength={8}
            style={{width:"100%",background:C.surface,border:`1px solid ${C.border2}`,borderRadius:12,padding:"14px 16px",color:C.saffron,fontSize:22,outline:"none",textTransform:"uppercase",letterSpacing:5,textAlign:"center",marginBottom:16}}/>
          {err&&<Mono style={{fontSize:10,color:C.rose,display:"block",marginBottom:14,lineHeight:1.6}}>{err}</Mono>}
          <Btn onClick={verify} full>🚀 Enter Restaurant</Btn>
        </div>
        <Mono style={{fontSize:9,color:C.dim,display:"block",marginTop:16,lineHeight:1.8}}>Demo: CHAI01 (Table 1) · BIRR05 (Table 5)</Mono>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════ CUSTOMER APP ════ */
function CustomerApp({tableNo,menu,specials,announcements,onPlace,onRate,onExit}){
  const [tab,setTab]=useState("specials");
  const [cart,setCart]=useState([]);
  const [note,setNote]=useState("");
  const [ordered,setOrdered]=useState(null);
  const [showRating,setShowRating]=useState(false);
  const [cat,setCat]=useState(null);
  const cartQty=cart.reduce((s,i)=>s+i.qty,0);
  const cats=[...new Set(menu.filter(m=>m.avail).map(m=>m.cat))];
  const activecat=cat||cats[0];
  const activeAnn=announcements.filter(a=>a.active);

  function add(item){setCart(p=>{const ex=p.find(i=>i.id===item.id);return ex?p.map(i=>i.id===item.id?{...i,qty:i.qty+1}:i):[...p,{...item,qty:1}];});}
  function chg(id,d){setCart(p=>p.map(i=>i.id===id?{...i,qty:Math.max(0,i.qty+d)}:i).filter(i=>i.qty>0));}
  function place(){const total=cart.reduce((s,i)=>s+i.price*i.qty,0);const o=onPlace(tableNo,cart,total,note);setOrdered(o);setCart([]);setNote("");}

  return(
    <div style={{maxWidth:480,margin:"0 auto",minHeight:"100vh",background:C.bg}}>
      {/* header */}
      <div style={{background:C.surface,borderBottom:`1px solid ${C.border}`,padding:"13px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:90}}>
        <div>
          <Serif style={{fontSize:22,color:C.saffron,letterSpacing:3,display:"block"}}>ZAIKA</Serif>
          <div style={{display:"flex",alignItems:"center",gap:6,marginTop:2}}>
            <Dot color={C.teal} pulse/><Mono style={{fontSize:9,color:C.teal,letterSpacing:2}}>Table {tableNo}</Mono>
          </div>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button onClick={()=>setShowRating(true)} style={{background:C.card,border:`1px solid ${C.border2}`,borderRadius:8,padding:"7px 11px",color:C.gold,fontSize:11,cursor:"pointer"}}>⭐ Rate</button>
          <button onClick={onExit} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,padding:"7px 11px",color:C.muted,fontSize:11,cursor:"pointer"}}>Exit</button>
        </div>
      </div>

      {/* announcements ticker */}
      {activeAnn.length>0&&(
        <div style={{background:`${C.saffron}12`,borderBottom:`1px solid ${C.saffron}33`,padding:"8px 16px",overflow:"hidden"}}>
          <Mono style={{fontSize:10,color:C.saffron,animation:"shimmer 3s ease infinite"}}>{activeAnn[0].text}</Mono>
        </div>
      )}

      {/* order success */}
      {ordered&&(
        <div className="pi" style={{margin:"14px 14px 0",background:"#081a10",border:`1px solid ${C.teal}44`,borderRadius:16,padding:"16px 18px"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{fontSize:28}}>🎉</div>
            <div>
              <Serif style={{fontSize:16,color:C.teal,display:"block"}}>Order #{ordered.id} Confirmed!</Serif>
              <Mono style={{fontSize:10,color:C.muted,display:"block",marginTop:3}}>Sit back — coming to Table {tableNo} soon!</Mono>
            </div>
          </div>
          <button onClick={()=>setOrdered(null)} style={{background:"none",border:"none",color:C.teal,fontSize:10,cursor:"pointer",textDecoration:"underline",marginTop:8}}>Order more?</button>
        </div>
      )}

      <div style={{overflowY:"auto",paddingBottom:80}}>
        {tab==="specials"&&<CustSpecials specials={specials} add={add} cart={cart}/>}
        {tab==="menu"&&<CustMenu menu={menu} cats={cats} activecat={activecat} setCat={setCat} add={add} cart={cart}/>}
        {tab==="cart"&&<CustCart cart={cart} tableNo={tableNo} chg={chg} place={place} note={note} setNote={setNote}/>}
      </div>

      <nav style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:480,background:C.surface,borderTop:`1px solid ${C.border}`,display:"flex",zIndex:100}}>
        {[{id:"specials",i:"⭐",l:"Specials"},{id:"menu",i:"📜",l:"Menu"},{id:"cart",i:"🛒",l:"Cart"}].map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{flex:1,padding:"12px 0 10px",background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:3,color:tab===t.id?C.saffron:C.muted,transition:"color .18s",position:"relative"}}>
            <span style={{fontSize:20}}>{t.i}</span>
            <Mono style={{fontSize:8,letterSpacing:1,textTransform:"uppercase",color:"inherit"}}>{t.l}</Mono>
            {t.id==="cart"&&cartQty>0&&<span style={{position:"absolute",top:7,right:"calc(50% - 20px)",background:C.rose,color:"#fff",borderRadius:"50%",width:17,height:17,fontSize:10,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700}}>{cartQty}</span>}
          </button>
        ))}
      </nav>

      {/* Rating modal */}
      {showRating&&<RatingModal tableNo={tableNo} onRate={r=>{onRate(r);setShowRating(false);}} onClose={()=>setShowRating(false)}/>}
    </div>
  );
}

function RatingModal({tableNo,onRate,onClose}){
  const [stars,setStars]=useState(0),[hov,setHov]=useState(0),[comment,setComment]=useState(""),[done,setDone]=useState(false);
  function submit(){if(!stars)return;onRate({table:tableNo,stars,comment,time:new Date().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"})});setDone(true);setTimeout(onClose,1800);}
  return(
    <Modal title="Rate Your Experience" onClose={onClose}>
      {done?(
        <div style={{textAlign:"center",padding:"20px 0"}}>
          <div style={{fontSize:48,marginBottom:12}}>🙏</div>
          <Serif style={{fontSize:20,color:C.teal,display:"block"}}>Thank You!</Serif>
          <Mono style={{fontSize:11,color:C.muted,display:"block",marginTop:6}}>Your feedback means the world to us.</Mono>
        </div>
      ):(
        <>
          <Mono style={{fontSize:11,color:C.muted,display:"block",marginBottom:20}}>How was your experience at Table {tableNo}?</Mono>
          <div style={{display:"flex",justifyContent:"center",gap:10,marginBottom:20}}>
            {[1,2,3,4,5].map(s=>(
              <button key={s} onMouseEnter={()=>setHov(s)} onMouseLeave={()=>setHov(0)} onClick={()=>setStars(s)}
                style={{fontSize:34,background:"none",border:"none",cursor:"pointer",transform:(hov||stars)>=s?"scale(1.25)":"scale(1)",transition:"transform .15s",filter:(hov||stars)>=s?"drop-shadow(0 0 6px gold)":undefined}}>⭐</button>
            ))}
          </div>
          <Field label="Comments (optional)" value={comment} onChange={setComment} placeholder="Tell us what you loved..."/>
          <Btn onClick={submit} full disabled={!stars}>Submit Review</Btn>
        </>
      )}
    </Modal>
  );
}

function CustSpecials({specials,add,cart}){
  const av=specials.filter(s=>s.avail);
  return(
    <div style={{padding:"16px"}}>
      <div style={{background:"linear-gradient(135deg,#1a1000,#220d00)",border:`1px solid ${C.gold}44`,borderRadius:20,padding:"22px 20px",marginBottom:20,position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",right:-20,top:-20,width:130,height:130,borderRadius:"50%",background:`radial-gradient(circle,${C.gold}20,transparent 70%)`}}/>
        <div style={{position:"absolute",right:10,bottom:-5,fontSize:56,opacity:.12}}>👨‍🍳</div>
        <Mono style={{fontSize:9,color:C.gold,letterSpacing:4,textTransform:"uppercase",display:"block",marginBottom:6}}>✨ Chef's Curation</Mono>
        <Serif style={{fontSize:28,color:C.gold,display:"block"}}>Today's Specials</Serif>
        <Mono style={{fontSize:10,color:`${C.gold}88`,display:"block",marginTop:4}}>Handpicked. Limited. Extraordinary.</Mono>
      </div>
      {av.length===0&&<Mono style={{color:C.muted,fontSize:12,textAlign:"center",padding:"40px 0",display:"block"}}>No specials today. Check the main menu!</Mono>}
      {av.map((item,i)=><FoodCard key={item.id} item={item} add={add} cart={cart} special delay={i}/>)}
    </div>
  );
}

function CustMenu({menu,cats,activecat,setCat,add,cart}){
  const [search,setSearch]=useState("");
  const items=menu.filter(i=>i.avail&&i.cat===activecat&&(!search||i.name.toLowerCase().includes(search.toLowerCase())));
  return(
    <div style={{padding:"16px"}}>
      <Serif style={{fontSize:26,color:C.text,display:"block",marginBottom:4}}>Full Menu</Serif>
      <Mono style={{fontSize:10,color:C.muted,display:"block",marginBottom:14}}>Made fresh, served with love</Mono>
      {/* search */}
      <div style={{position:"relative",marginBottom:14}}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍  Search dishes..." style={{width:"100%",background:C.card,border:`1px solid ${C.border2}`,borderRadius:12,padding:"11px 14px",color:C.text,fontSize:12,outline:"none"}}/>
      </div>
      <div style={{display:"flex",gap:8,overflowX:"auto",paddingBottom:8,marginBottom:16}}>
        {cats.map(c=>(
          <button key={c} onClick={()=>setCat(c)} style={{padding:"7px 15px",borderRadius:20,background:activecat===c?C.saffron:C.card,border:`1px solid ${activecat===c?C.saffron:C.border2}`,color:activecat===c?"#1a1000":C.muted,fontSize:10,cursor:"pointer",letterSpacing:1,textTransform:"uppercase",whiteSpace:"nowrap",fontWeight:activecat===c?700:400,transition:"all .18s"}}>{c}</button>
        ))}
      </div>
      {items.map((item,i)=><FoodCard key={item.id} item={item} add={add} cart={cart} delay={i}/>)}
      {!items.length&&<Mono style={{color:C.muted,fontSize:12,textAlign:"center",padding:"32px 0",display:"block"}}>No dishes found.</Mono>}
    </div>
  );
}

const SPICY=["","🌶","🌶🌶","🌶🌶🌶"];
function FoodCard({item,add,cart,special,delay=0}){
  const inCart=cart.find(i=>i.id===item.id);
  const [pop,setPop]=useState(false);
  function handleAdd(){setPop(true);add(item);setTimeout(()=>setPop(false),300);}
  return(
    <div className="fu" style={{animationDelay:`${delay*.07}s`,background:C.card,border:`1px solid ${special?C.gold+"55":C.border}`,borderRadius:18,padding:"15px",marginBottom:11,display:"flex",gap:13,alignItems:"flex-start",position:"relative",overflow:"hidden"}}>
      {special&&<div style={{position:"absolute",top:0,right:0,background:`linear-gradient(135deg,${C.gold},#c09000)`,padding:"4px 12px 4px 20px",borderRadius:"0 18px 0 18px",fontSize:9,color:"#1a1000",fontWeight:700,letterSpacing:1}}>SPECIAL</div>}
      <div style={{width:70,height:70,borderRadius:14,background:`linear-gradient(135deg,${C.surface},${C.border})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:34,flexShrink:0,border:`1px solid ${C.border2}`}}>{item.emoji}</div>
      <div style={{flex:1,minWidth:0}}>
        <div style={{display:"flex",alignItems:"center",gap:7,flexWrap:"wrap",marginBottom:4}}>
          <Serif style={{fontSize:15,color:C.text}}>{item.name}</Serif>
          {item.veg!==undefined&&<Tag label={item.veg?"Veg":"Non-Veg"} color={item.veg?C.teal:C.rose} bg={item.veg?C.tealD:C.roseD}/>}
          {item.spicy>0&&<Mono style={{fontSize:10}}>{SPICY[item.spicy]}</Mono>}
          {item.popular&&<Tag label="Popular" color={C.saffron} bg={C.saffronD}/>}
        </div>
        <Mono style={{fontSize:10,color:C.muted,lineHeight:1.6,display:"block"}}>{item.desc}</Mono>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:12}}>
          <Serif style={{fontSize:18,color:C.saffron}}>₹{item.price}</Serif>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            {inCart?(
              <div style={{display:"flex",alignItems:"center",gap:8,background:C.saffronD,border:`1px solid ${C.saffron}44`,borderRadius:10,padding:"5px 10px"}}>
                <button onClick={()=>{add({...item,qty:-2});}} style={{background:"none",border:"none",color:C.saffron,cursor:"pointer",fontSize:18,lineHeight:1}}>−</button>
                <Mono style={{color:C.saffron,fontWeight:700,minWidth:16,textAlign:"center"}}>{inCart.qty}</Mono>
                <button onClick={handleAdd} style={{background:"none",border:"none",color:C.saffron,cursor:"pointer",fontSize:18,lineHeight:1}}>+</button>
              </div>
            ):(
              <button onClick={handleAdd} style={{background:`linear-gradient(135deg,${C.saffron},#c06000)`,border:"none",borderRadius:10,width:36,height:36,cursor:"pointer",color:"#1a1000",fontSize:22,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,transform:pop?"scale(1.2)":"scale(1)",transition:"transform .15s"}}>+</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function CustCart({cart,tableNo,chg,place,note,setNote}){
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  const gst=total*.05;
  if(!cart.length)return(
    <div style={{padding:"80px 24px",textAlign:"center"}}>
      <div style={{fontSize:54,marginBottom:14,animation:"float 3s ease infinite"}}>🛒</div>
      <Serif style={{fontSize:22,color:C.muted,display:"block"}}>Your cart is empty</Serif>
      <Mono style={{fontSize:10,color:C.dim,display:"block",marginTop:8}}>Add delicious items from the menu!</Mono>
    </div>
  );
  return(
    <div style={{padding:"16px"}}>
      <Serif style={{fontSize:26,color:C.text,display:"block",marginBottom:4}}>Your Order</Serif>
      <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:18}}><Dot color={C.teal} pulse/><Mono style={{fontSize:9,color:C.teal,letterSpacing:2}}>Table {tableNo}</Mono></div>
      {cart.map(item=>(
        <div key={item.id} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:"12px 14px",marginBottom:9,display:"flex",gap:12,alignItems:"center"}}>
          <div style={{fontSize:26,width:44,height:44,borderRadius:11,background:C.surface,display:"flex",alignItems:"center",justifyContent:"center"}}>{item.emoji}</div>
          <div style={{flex:1}}><Serif style={{fontSize:14,color:C.text,display:"block"}}>{item.name}</Serif><Mono style={{fontSize:11,color:C.muted}}>₹{item.price} each</Mono></div>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <button onClick={()=>chg(item.id,-1)} style={{background:C.surface,border:`1px solid ${C.border2}`,borderRadius:7,width:28,height:28,color:C.text,cursor:"pointer",fontSize:16}}>−</button>
            <Mono style={{color:C.text,minWidth:14,textAlign:"center"}}>{item.qty}</Mono>
            <button onClick={()=>chg(item.id,1)} style={{background:C.saffron,border:"none",borderRadius:7,width:28,height:28,color:"#1a1000",cursor:"pointer",fontSize:16,fontWeight:700}}>+</button>
          </div>
          <Mono style={{fontSize:12,color:C.text,minWidth:44,textAlign:"right",fontWeight:700}}>₹{item.price*item.qty}</Mono>
        </div>
      ))}
      {/* special note */}
      <div style={{marginBottom:14}}>
        <Mono style={{fontSize:9,color:C.muted,textTransform:"uppercase",letterSpacing:1.5,display:"block",marginBottom:6}}>Special Instructions</Mono>
        <textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="e.g. Less spicy, no onions..." rows={2} style={{width:"100%",background:C.card,border:`1px solid ${C.border2}`,borderRadius:10,padding:"11px 14px",color:C.text,fontSize:12,outline:"none",resize:"none"}}/>
      </div>
      <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:16,marginBottom:14}}>
        {[["Subtotal",`₹${total}`],["GST (5%)",`₹${gst.toFixed(0)}`]].map(([l,v])=>(
          <div key={l} style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
            <Mono style={{fontSize:11,color:C.muted}}>{l}</Mono><Mono style={{fontSize:11,color:C.text}}>{v}</Mono>
          </div>
        ))}
        <Divider style={{margin:"10px 0"}}/>
        <div style={{display:"flex",justifyContent:"space-between"}}>
          <Serif style={{fontSize:18,color:C.text}}>Total</Serif>
          <Serif style={{fontSize:18,color:C.saffron}}>₹{(total+gst).toFixed(0)}</Serif>
        </div>
      </div>
      <button onClick={place} style={{width:"100%",background:`linear-gradient(135deg,${C.saffron},#b05000)`,border:"none",borderRadius:16,padding:18,color:"#1a1000",cursor:"pointer",boxShadow:`0 8px 30px ${C.saffron}44`}}>
        <Serif style={{fontSize:20,letterSpacing:2}}>🍽️ Place Order</Serif>
      </button>
    </div>
  );
}

/* ════════════════════════════════════════════════ LOGIN ════ */
function Login({accounts,onLogin,onBack}){
  const [sel,setSel]=useState(null),[pass,setPass]=useState(""),[err,setErr]=useState(""),[show,setShow]=useState(false),[loading,setLoading]=useState(false);
  function tryLogin(){
    if(!pass)return;setLoading(true);
    setTimeout(()=>{if(sel.password===pass){onLogin(sel);}else{setErr("Wrong password.");setPass("");setLoading(false);}},600);
  }
  return(
    <div style={{minHeight:"100vh",background:C.bg,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24}}>
      <Serif style={{fontSize:40,color:C.saffron,letterSpacing:5,display:"block",textAlign:"center",marginBottom:4}}>ZAIKA</Serif>
      <Mono style={{fontSize:9,color:C.muted,letterSpacing:4,textTransform:"uppercase",display:"block",textAlign:"center",marginBottom:40}}>Staff Access</Mono>
      {!sel?(
        <div className="fu" style={{width:"100%",maxWidth:340}}>
          <Mono style={{fontSize:9,color:C.dim,textTransform:"uppercase",letterSpacing:2,marginBottom:8,display:"block",textAlign:"center"}}>Select your profile</Mono>
          <button onClick={onBack} style={{display:"block",margin:"0 auto 18px",background:"none",border:"none",color:C.muted,fontSize:11,cursor:"pointer",textDecoration:"underline"}}>← Back to home</button>
          {accounts.map(acc=>(
            <button key={acc.id} onClick={()=>{setSel(acc);setErr("");setPass("");}} style={{width:"100%",background:C.card,border:`1px solid ${C.border2}`,borderRadius:16,padding:"17px 20px",marginBottom:10,display:"flex",alignItems:"center",gap:15,cursor:"pointer",transition:"border-color .18s"}}
              onMouseEnter={e=>e.currentTarget.style.borderColor=C.saffron}
              onMouseLeave={e=>e.currentTarget.style.borderColor=C.border2}>
              <div style={{fontSize:28,width:46,height:46,borderRadius:12,background:C.surface,display:"flex",alignItems:"center",justifyContent:"center"}}>{acc.avatar}</div>
              <div style={{textAlign:"left"}}>
                <Serif style={{fontSize:16,color:C.text,display:"block"}}>{acc.name}</Serif>
                <Mono style={{fontSize:9,color:acc.role==="owner"?C.saffron:C.teal,textTransform:"uppercase",letterSpacing:1}}>{acc.subrole||acc.role}</Mono>
              </div>
              <Mono style={{marginLeft:"auto",color:C.dim}}>›</Mono>
            </button>
          ))}
        </div>
      ):(
        <div className="pi" style={{width:"100%",maxWidth:290,textAlign:"center"}}>
          <div style={{fontSize:38,marginBottom:8}}>{sel.avatar}</div>
          <Serif style={{fontSize:19,color:C.text,display:"block"}}>{sel.name}</Serif>
          <Mono style={{fontSize:9,color:sel.role==="owner"?C.saffron:C.teal,textTransform:"uppercase",letterSpacing:2,display:"block",marginBottom:26}}>{sel.subrole||sel.role}</Mono>
          <div style={{position:"relative",marginBottom:14}}>
            <input value={pass} onChange={e=>{setPass(e.target.value);setErr("");}} onKeyDown={e=>e.key==="Enter"&&tryLogin()} type={show?"text":"password"} placeholder="Enter password" style={{width:"100%",background:C.surface,border:`1px solid ${C.border2}`,borderRadius:12,padding:"13px 44px 13px 16px",color:C.text,fontSize:14,outline:"none",textAlign:"center",letterSpacing:2}}/>
            <button onClick={()=>setShow(s=>!s)} style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",color:C.muted,cursor:"pointer",fontSize:16}}>{show?"🙈":"👁"}</button>
          </div>
          {err&&<Mono style={{fontSize:10,color:C.rose,display:"block",marginBottom:12}}>{err}</Mono>}
          <Btn onClick={tryLogin} full disabled={loading}>{loading?"Checking...":"Login →"}</Btn>
          <button onClick={()=>{setSel(null);setPass("");setErr("");}} style={{marginTop:14,background:"none",border:"none",color:C.muted,fontSize:10,cursor:"pointer",textDecoration:"underline"}}>← Back</button>
          <Mono style={{display:"block",marginTop:10,fontSize:9,color:C.dim}}>Demo: {sel.password}</Mono>
        </div>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════ OWNER APP ════ */
function OwnerApp({user,orders,menu,setMenu,specials,setSpecials,accounts,setAccounts,codes,setCodes,announcements,setAnn,ratings,updStatus,cancelOrd,onLogout}){
  const [tab,setTab]=useState("overview");
  const [drawer,setDrawer]=useState(false);
  const [clock,setClock]=useState(new Date());
  useEffect(()=>{const i=setInterval(()=>setClock(new Date()),1000);return()=>clearInterval(i);},[]);
  const active=orders.filter(o=>["new","preparing","ready"].includes(o.status)).length;

  const nav=[
    {id:"overview",i:"📊",l:"Overview"},
    {id:"orders",  i:"📋",l:"Orders"},
    {id:"menu",    i:"🍛",l:"Menu"},
    {id:"specials",i:"⭐",l:"Specials"},
    {id:"staff",   i:"👥",l:"Staff"},
    {id:"tables",  i:"🪑",l:"Table Codes"},
    {id:"passwords",i:"🔑",l:"Passwords"},
    {id:"ann",     i:"📢",l:"Announcements"},
    {id:"ratings", i:"⭐",l:"Reviews"},
  ];

  function goTab(id){setTab(id);setDrawer(false);}

  return(
    <div style={{minHeight:"100vh",background:C.bg}}>
      {/* drawer */}
      {drawer&&(
        <>
          <div className="fi" onClick={()=>setDrawer(false)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,.88)",zIndex:200}}/>
          <div style={{position:"fixed",top:0,left:0,width:272,height:"100vh",background:"#0a0810",borderRight:`1px solid ${C.border2}`,zIndex:210,animation:"slideLeft .22s ease",display:"flex",flexDirection:"column",overflowY:"auto"}}>
            <div style={{padding:"22px 20px 16px",borderBottom:`1px solid ${C.border}`,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <div><Serif style={{fontSize:20,color:C.saffron,letterSpacing:3,display:"block"}}>ZAIKA</Serif><Mono style={{fontSize:8,color:C.muted,letterSpacing:3,textTransform:"uppercase"}}>Owner Portal</Mono></div>
              <button onClick={()=>setDrawer(false)} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,width:30,height:30,color:C.muted,cursor:"pointer",fontSize:17,display:"flex",alignItems:"center",justifyContent:"center"}}>×</button>
            </div>
            <div style={{flex:1,padding:"10px 8px"}}>
              {nav.map(n=>(
                <button key={n.id} onClick={()=>goTab(n.id)} style={{width:"100%",display:"flex",alignItems:"center",gap:11,padding:"11px 14px",borderRadius:11,background:tab===n.id?C.saffronD:"none",border:`1px solid ${tab===n.id?C.saffron+"44":"transparent"}`,color:tab===n.id?C.saffron:C.muted,fontSize:11,cursor:"pointer",textTransform:"uppercase",letterSpacing:.8,marginBottom:3,transition:"all .18s",textAlign:"left"}}>
                  <span style={{fontSize:16}}>{n.i}</span><Mono style={{color:"inherit",fontSize:10}}>{n.l}</Mono>
                  {n.id==="orders"&&active>0&&<span style={{marginLeft:"auto",background:C.rose,color:"#fff",borderRadius:"50%",width:19,height:19,fontSize:10,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700}}>{active}</span>}
                </button>
              ))}
            </div>
            <div style={{padding:"12px 8px",borderTop:`1px solid ${C.border}`}}>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10,padding:"0 6px"}}>
                <div style={{fontSize:20,width:36,height:36,borderRadius:10,background:C.card,display:"flex",alignItems:"center",justifyContent:"center"}}>{user.avatar}</div>
                <div><Mono style={{fontSize:11,color:C.text,display:"block"}}>{user.name}</Mono><Mono style={{fontSize:8,color:C.saffron,textTransform:"uppercase"}}>Owner</Mono></div>
              </div>
              <Btn onClick={onLogout} full danger sm>Logout</Btn>
            </div>
          </div>
        </>
      )}

      {/* topbar */}
      <div style={{padding:"11px 14px",background:C.surface,borderBottom:`1px solid ${C.border}`,display:"flex",alignItems:"center",gap:12,position:"sticky",top:0,zIndex:90}}>
        <button onClick={()=>setDrawer(true)} style={{background:C.card,border:`1px solid ${C.border2}`,borderRadius:10,width:40,height:40,cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:5,flexShrink:0}}>
          {[0,1,2].map(i=><div key={i} style={{width:15,height:2,background:C.text,borderRadius:2}}/>)}
        </button>
        <div style={{flex:1}}>
          <Serif style={{fontSize:17,color:C.text,display:"block"}}>{nav.find(n=>n.id===tab)?.i} {nav.find(n=>n.id===tab)?.l}</Serif>
          <Mono style={{fontSize:8,color:C.muted,letterSpacing:2}}>OWNER · {clock.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"})}</Mono>
        </div>
        {active>0&&<div style={{background:C.roseD,border:`1px solid ${C.rose}44`,borderRadius:8,padding:"5px 10px"}}><Mono style={{fontSize:10,color:C.rose,fontWeight:700}}>{active} active</Mono></div>}
        <div style={{fontSize:22}}>{user.avatar}</div>
      </div>

      <div style={{padding:"18px 14px",maxWidth:700,margin:"0 auto"}}>
        {tab==="overview"  &&<OwnerOverview orders={orders} ratings={ratings}/>}
        {tab==="orders"    &&<OrdersPanel orders={orders} updStatus={updStatus} cancelOrd={cancelOrd} isOwner/>}
        {tab==="menu"      &&<MenuPanel menu={menu} setMenu={setMenu}/>}
        {tab==="specials"  &&<SpecialsPanel specials={specials} setSpecials={setSpecials}/>}
        {tab==="staff"     &&<StaffPanel accounts={accounts} setAccounts={setAccounts}/>}
        {tab==="tables"    &&<TableCodesPanel codes={codes} setCodes={setCodes}/>}
        {tab==="passwords" &&<PasswordPanel accounts={accounts} setAccounts={setAccounts}/>}
        {tab==="ann"       &&<AnnPanel announcements={announcements} setAnn={setAnn}/>}
        {tab==="ratings"   &&<RatingsPanel ratings={ratings}/>}
      </div>
    </div>
  );
}

/* ── OVERVIEW ── */
function OwnerOverview({orders,ratings}){
  const delivered=orders.filter(o=>o.status==="delivered");
  const revenue=delivered.reduce((s,o)=>s+o.total,0);
  const active=orders.filter(o=>["new","preparing","ready"].includes(o.status)).length;
  const avgStar=ratings.length?(ratings.reduce((s,r)=>s+r.stars,0)/ratings.length).toFixed(1):"-";
  const tables=[...new Set(orders.map(o=>o.table))].length;

  return(
    <div className="fu">
      <Serif style={{fontSize:28,color:C.text,display:"block",marginBottom:4}}>Today's Overview</Serif>
      <Mono style={{fontSize:9,color:C.muted,display:"block",marginBottom:20}}>{new Date().toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long"})}</Mono>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:11,marginBottom:22}}>
        {[
          {l:"Revenue",v:`₹${revenue.toFixed(0)}`,s:"Delivered orders",c:C.teal},
          {l:"Active",v:active,s:"In kitchen now",c:active>3?C.rose:C.saffron},
          {l:"Total Orders",v:orders.length,s:"Placed today",c:C.text},
          {l:"Avg Rating",v:`${avgStar}★`,s:`${ratings.length} reviews`,c:C.gold},
          {l:"Tables",v:tables,s:"Unique tables",c:C.violet},
          {l:"Avg Order",v:orders.length?`₹${(orders.reduce((s,o)=>s+o.total,0)/orders.length).toFixed(0)}`:"—",s:"Per order",c:C.text},
        ].map((s,i)=>(
          <div key={s.l} className={`fu s${Math.min(i+1,5)}`} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:"16px 14px"}}>
            <Mono style={{fontSize:8,color:C.muted,textTransform:"uppercase",letterSpacing:2,display:"block",marginBottom:7}}>{s.l}</Mono>
            <Serif style={{fontSize:28,color:s.c,display:"block"}}>{s.v}</Serif>
            <Mono style={{fontSize:9,color:C.dim,display:"block",marginTop:4}}>{s.s}</Mono>
          </div>
        ))}
      </div>
      <Serif style={{fontSize:16,color:C.text,display:"block",marginBottom:12}}>Recent Orders</Serif>
      {!orders.length?(
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:28,textAlign:"center"}}><Mono style={{fontSize:10,color:C.dim}}>No orders yet. Waiting for the first table...</Mono></div>
      ):orders.slice(0,6).map(o=>(
        <div key={o.id} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:"11px 14px",marginBottom:8,display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:4,height:36,borderRadius:2,background:SC(o.status),flexShrink:0}}/>
          <div style={{flex:1,minWidth:0}}>
            <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
              <Mono style={{fontSize:12,color:C.text,fontWeight:700}}>#{o.id}</Mono>
              <Tag label={`Table ${o.table}`} color={C.teal} bg={C.tealD}/>
              <Mono style={{fontSize:9,color:C.muted}}>{o.time}</Mono>
            </div>
            <Mono style={{fontSize:9,color:C.muted,display:"block",marginTop:2,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{o.items.map(i=>i.name).join(", ")}</Mono>
          </div>
          <div style={{textAlign:"right",flexShrink:0}}>
            <Mono style={{fontSize:12,color:C.text,fontWeight:700,display:"block"}}>₹{o.total}</Mono>
            <Tag label={SL(o.status)} color={SC(o.status)} bg={SC(o.status)+"22"}/>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── STAFF PANEL (add/edit/remove/toggle) ── */
function StaffPanel({accounts,setAccounts}){
  const [showAdd,setShowAdd]=useState(false);
  const [editId,setEditId]=useState(null);
  const [form,setForm]=useState({name:"",subrole:"Waiter",password:"",avatar:"👨‍🍳",phone:""});
  const [err,setErr]=useState("");
  const staffOnly=accounts.filter(a=>a.role==="staff");

  function setF(k,v){setForm(f=>({...f,[k]:v}));setErr("");}

  function save(){
    if(!form.name.trim()||!form.password.trim()){setErr("Name and password are required.");return;}
    if(form.password.length<4){setErr("Password must be at least 4 characters.");return;}
    if(editId){
      setAccounts(p=>p.map(a=>a.id===editId?{...a,...form}:a));
      setEditId(null);
    }else{
      const id="s"+newSid();
      setAccounts(p=>[...p,{id,role:"staff",active:true,joined:new Date().toLocaleDateString("en-IN",{month:"short",year:"numeric"}),...form}]);
    }
    setForm({name:"",subrole:"Waiter",password:"",avatar:"👨‍🍳",phone:""});
    setShowAdd(false);setErr("");
  }

  function startEdit(acc){setForm({name:acc.name,subrole:acc.subrole||"Waiter",password:acc.password,avatar:acc.avatar,phone:acc.phone||""});setEditId(acc.id);setShowAdd(true);}
  function remove(id){if(window.confirm("Remove this staff member?"))setAccounts(p=>p.filter(a=>a.id!==id));}
  function toggle(id){setAccounts(p=>p.map(a=>a.id===id?{...a,active:!a.active}:a));}

  return(
    <div className="fu">
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
        <Serif style={{fontSize:28,color:C.text,display:"block"}}>Staff Management</Serif>
        <Btn sm color={showAdd?C.rose:C.saffron} onClick={()=>{setShowAdd(!showAdd);setEditId(null);setForm({name:"",subrole:"Waiter",password:"",avatar:"👨‍🍳",phone:""});setErr("");}}>
          {showAdd?"× Cancel":"+ Add Staff"}
        </Btn>
      </div>

      {showAdd&&(
        <div className="pi" style={{background:C.card,border:`1px solid ${C.saffron}44`,borderRadius:18,padding:20,marginBottom:22}}>
          <Serif style={{fontSize:18,color:C.saffron,display:"block",marginBottom:16}}>{editId?"Edit Staff Member":"Add New Staff"}</Serif>

          {/* Avatar picker */}
          <Mono style={{fontSize:9,color:C.muted,textTransform:"uppercase",letterSpacing:1.5,display:"block",marginBottom:8}}>Choose Avatar</Mono>
          <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:16}}>
            {STAFF_AVATARS.map(a=>(
              <button key={a} onClick={()=>setF("avatar",a)} style={{width:42,height:42,fontSize:22,borderRadius:11,background:form.avatar===a?C.saffronD:C.surface,border:`1px solid ${form.avatar===a?C.saffron:C.border}`,cursor:"pointer"}}>{a}</button>
            ))}
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <Field label="Full Name *" value={form.name} onChange={v=>setF("name",v)} placeholder="Staff name"/>
            <Field label="Phone" value={form.phone} onChange={v=>setF("phone",v)} placeholder="98765 43210" type="tel"/>
          </div>
          <Field label="Password *" value={form.password} onChange={v=>setF("password",v)} placeholder="Min 4 chars" type="password"/>

          <Mono style={{fontSize:9,color:C.muted,textTransform:"uppercase",letterSpacing:1.5,display:"block",marginBottom:8}}>Role</Mono>
          <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:16}}>
            {STAFF_ROLES.map(r=>(
              <button key={r} onClick={()=>setF("subrole",r)} style={{padding:"7px 14px",borderRadius:20,background:form.subrole===r?C.teal:C.surface,border:`1px solid ${form.subrole===r?C.teal:C.border2}`,color:form.subrole===r?"#000":C.muted,fontSize:10,cursor:"pointer",textTransform:"uppercase",letterSpacing:.8,fontWeight:form.subrole===r?700:400}}>{r}</button>
            ))}
          </div>
          {err&&<Mono style={{fontSize:10,color:C.rose,display:"block",marginBottom:12}}>{err}</Mono>}
          <Btn onClick={save} full color={C.saffron}>{editId?"Save Changes":"Add Staff Member"}</Btn>
        </div>
      )}

      {/* Owner card (read-only) */}
      {accounts.filter(a=>a.role==="owner").map(acc=>(
        <div key={acc.id} style={{background:C.card,border:`1px solid ${C.saffron}44`,borderRadius:16,padding:"16px 18px",marginBottom:12,display:"flex",gap:14,alignItems:"center"}}>
          <div style={{fontSize:26,width:48,height:48,borderRadius:12,background:`${C.saffron}22`,display:"flex",alignItems:"center",justifyContent:"center"}}>{acc.avatar}</div>
          <div style={{flex:1}}>
            <Serif style={{fontSize:16,color:C.text,display:"block"}}>{acc.name}</Serif>
            <Mono style={{fontSize:9,color:C.saffron,textTransform:"uppercase",letterSpacing:1}}>Owner · {acc.phone}</Mono>
          </div>
          <Tag label="Owner" color={C.saffron} bg={C.saffronD}/>
        </div>
      ))}

      <Mono style={{fontSize:9,color:C.muted,textTransform:"uppercase",letterSpacing:2,display:"block",marginBottom:10}}>Staff ({staffOnly.length})</Mono>

      {!staffOnly.length&&(
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:28,textAlign:"center"}}>
          <Mono style={{fontSize:10,color:C.dim}}>No staff added yet. Add your first staff member above.</Mono>
        </div>
      )}

      {staffOnly.map(acc=>(
        <div key={acc.id} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:16,padding:"15px 16px",marginBottom:11,opacity:acc.active?1:.55,transition:"opacity .2s"}}>
          <div style={{display:"flex",gap:13,alignItems:"center"}}>
            <div style={{fontSize:24,width:46,height:46,borderRadius:12,background:C.surface,display:"flex",alignItems:"center",justifyContent:"center",border:`1px solid ${C.border2}`,position:"relative"}}>
              {acc.avatar}
              <div style={{position:"absolute",bottom:-2,right:-2,width:10,height:10,borderRadius:"50%",background:acc.active?C.teal:C.muted,border:`2px solid ${C.card}`}}/>
            </div>
            <div style={{flex:1}}>
              <Serif style={{fontSize:15,color:C.text,display:"block"}}>{acc.name}</Serif>
              <Mono style={{fontSize:9,color:C.teal,textTransform:"uppercase",letterSpacing:1}}>{acc.subrole}</Mono>
              {acc.phone&&<Mono style={{fontSize:9,color:C.muted,display:"block",marginTop:2}}>📞 {acc.phone}</Mono>}
            </div>
            <div style={{display:"flex",gap:6,alignItems:"center",flexShrink:0}}>
              <Tag label={acc.active?"Active":"Off"} color={acc.active?C.teal:C.muted} bg={acc.active?C.tealD:C.dim}/>
            </div>
          </div>
          <Divider style={{margin:"12px 0"}}/>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            <Btn sm outline color={C.saffron} onClick={()=>startEdit(acc)}>✏️ Edit</Btn>
            <Btn sm outline color={acc.active?C.muted:C.teal} onClick={()=>toggle(acc.id)}>{acc.active?"Deactivate":"Activate"}</Btn>
            <Btn sm danger onClick={()=>remove(acc.id)}>🗑 Remove</Btn>
            <Mono style={{fontSize:9,color:C.dim,alignSelf:"center"}}>Joined {acc.joined}</Mono>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── ANNOUNCEMENTS ── */
function AnnPanel({announcements,setAnn}){
  const [text,setText]=useState(""),[err,setErr]=useState("");
  function add(){if(!text.trim()){setErr("Write something first.");return;}setAnn(p=>[...p,{id:"a"+Date.now(),text,active:true}]);setText("");setErr("");}
  function toggle(id){setAnn(p=>p.map(a=>a.id===id?{...a,active:!a.active}:a));}
  function remove(id){setAnn(p=>p.filter(a=>a.id!==id));}
  return(
    <div className="fu">
      <Serif style={{fontSize:28,color:C.text,display:"block",marginBottom:4}}>Announcements</Serif>
      <Mono style={{fontSize:10,color:C.muted,display:"block",marginBottom:20}}>Live banners shown to customers on every page.</Mono>
      <div style={{background:C.card,border:`1px solid ${C.saffron}44`,borderRadius:16,padding:18,marginBottom:20}}>
        <Field label="New Announcement" value={text} onChange={v=>{setText(v);setErr("");}} placeholder="e.g. 🎉 Happy Hours 3–6 PM today!"/>
        {err&&<Mono style={{fontSize:10,color:C.rose,display:"block",marginBottom:10}}>{err}</Mono>}
        <Btn onClick={add} color={C.saffron} sm>📢 Publish</Btn>
      </div>
      {announcements.map(a=>(
        <div key={a.id} style={{background:C.card,border:`1px solid ${a.active?C.saffron+"44":C.border}`,borderRadius:14,padding:"14px 16px",marginBottom:10,display:"flex",gap:12,alignItems:"center",opacity:a.active?1:.5}}>
          <Mono style={{flex:1,fontSize:12,color:C.text,lineHeight:1.6}}>{a.text}</Mono>
          <div style={{display:"flex",gap:7,flexShrink:0}}>
            <Btn sm outline color={a.active?C.muted:C.teal} onClick={()=>toggle(a.id)}>{a.active?"Hide":"Show"}</Btn>
            <Btn sm danger onClick={()=>remove(a.id)}>✕</Btn>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── RATINGS ── */
function RatingsPanel({ratings}){
  const avg=ratings.length?(ratings.reduce((s,r)=>s+r.stars,0)/ratings.length).toFixed(1):null;
  return(
    <div className="fu">
      <Serif style={{fontSize:28,color:C.text,display:"block",marginBottom:4}}>Guest Reviews</Serif>
      {avg&&(
        <div style={{background:C.card,border:`1px solid ${C.gold}44`,borderRadius:16,padding:"20px",textAlign:"center",marginBottom:20}}>
          <Serif style={{fontSize:48,color:C.gold,display:"block"}}>{avg}</Serif>
          <Mono style={{fontSize:10,color:C.muted,display:"block",marginTop:4}}>Average from {ratings.length} review{ratings.length!==1?"s":""}</Mono>
          <div style={{display:"flex",justifyContent:"center",gap:4,marginTop:8}}>
            {[1,2,3,4,5].map(s=><span key={s} style={{fontSize:20,opacity:s<=Math.round(avg)?1:.3}}>⭐</span>)}
          </div>
        </div>
      )}
      {!ratings.length&&<div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:28,textAlign:"center"}}><Mono style={{fontSize:10,color:C.dim}}>No reviews yet. They'll appear here after customers rate.</Mono></div>}
      {ratings.map((r,i)=>(
        <div key={i} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:"14px 16px",marginBottom:10}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
            <div style={{display:"flex",gap:6,alignItems:"center"}}>
              <Tag label={`Table ${r.table}`} color={C.teal} bg={C.tealD}/>
              <Mono style={{fontSize:9,color:C.muted}}>{r.time}</Mono>
            </div>
            <Mono style={{fontSize:14}}>{["","⭐","⭐⭐","⭐⭐⭐","⭐⭐⭐⭐","⭐⭐⭐⭐⭐"][r.stars]}</Mono>
          </div>
          {r.comment&&<Mono style={{fontSize:11,color:C.cream,lineHeight:1.6,fontStyle:"italic"}}>"{r.comment}"</Mono>}
        </div>
      ))}
    </div>
  );
}

/* ── TABLE CODES ── */
function TableCodesPanel({codes,setCodes}){
  const [editing,setEditing]=useState({}),[saved,setSaved]=useState(null);
  function save(t){const v=(editing[t]||codes[t]).trim();if(!v)return;setCodes(p=>({...p,[t]:v}));setSaved(t);setTimeout(()=>setSaved(null),1500);setEditing(e=>{const n={...e};delete n[t];return n;});}
  return(
    <div className="fu">
      <Serif style={{fontSize:28,color:C.text,display:"block",marginBottom:4}}>Table Codes</Serif>
      <Mono style={{fontSize:10,color:C.muted,display:"block",marginBottom:20}}>Customers enter these codes to access their table's ordering page.</Mono>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:11}}>
        {Object.entries(codes).map(([t,code])=>(
          <div key={t} style={{background:C.card,border:`1px solid ${saved==t?C.teal+"66":C.border}`,borderRadius:14,padding:"14px",transition:"border-color .3s"}}>
            <Mono style={{fontSize:9,color:C.muted,textTransform:"uppercase",letterSpacing:2,display:"block",marginBottom:8}}>Table {t}</Mono>
            <div style={{display:"flex",gap:7}}>
              <input value={editing[t]??code} onChange={e=>setEditing(p=>({...p,[t]:e.target.value.toUpperCase()}))} maxLength={8} style={{flex:1,background:C.surface,border:`1px solid ${C.border2}`,borderRadius:9,padding:"9px 10px",color:C.saffron,fontSize:12,outline:"none",textTransform:"uppercase",letterSpacing:2,minWidth:0}}/>
              <button onClick={()=>save(t)} style={{background:saved==t?C.tealD:C.saffronD,border:`1px solid ${saved==t?C.teal+"44":C.saffron+"44"}`,borderRadius:9,padding:"9px 11px",color:saved==t?C.teal:C.saffron,fontSize:11,cursor:"pointer",fontWeight:700,flexShrink:0}}>{saved==t?"✓":"Save"}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── PASSWORDS ── */
function PasswordPanel({accounts,setAccounts}){
  const [forms,setForms]=useState({}),[show,setShow]=useState({}),[saved,setSaved]=useState(null),[errs,setErrs]=useState({});
  function setF(id,k,v){setForms(f=>({...f,[id]:{...(f[id]||{}),[k]:v}}));setErrs(e=>({...e,[id]:""}))}
  function save(acc){
    const f=forms[acc.id]||{},np=f.np||"",cp=f.cp||"";
    if(np.length<4){setErrs(e=>({...e,[acc.id]:"Min 4 characters."}));return;}
    if(np!==cp){setErrs(e=>({...e,[acc.id]:"Passwords don't match."}));return;}
    setAccounts(p=>p.map(a=>a.id===acc.id?{...a,password:np}:a));
    setForms(f=>{const n={...f};delete n[acc.id];return n;});setSaved(acc.id);setTimeout(()=>setSaved(null),2000);
  }
  return(
    <div className="fu">
      <Serif style={{fontSize:28,color:C.text,display:"block",marginBottom:4}}>Manage Passwords</Serif>
      <Mono style={{fontSize:10,color:C.muted,display:"block",marginBottom:20}}>Change passwords for all accounts.</Mono>
      {accounts.map(acc=>{
        const f=forms[acc.id]||{},sv=saved===acc.id;
        return(
          <div key={acc.id} style={{background:C.card,border:`1px solid ${sv?C.teal+"55":C.border}`,borderRadius:16,padding:"18px",marginBottom:14,transition:"border-color .3s"}}>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
              <div style={{fontSize:24,width:42,height:42,borderRadius:11,background:C.surface,display:"flex",alignItems:"center",justifyContent:"center"}}>{acc.avatar}</div>
              <div style={{flex:1}}>
                <Serif style={{fontSize:15,color:C.text,display:"block"}}>{acc.name}</Serif>
                <Mono style={{fontSize:9,color:acc.role==="owner"?C.saffron:C.teal,textTransform:"uppercase",letterSpacing:1}}>{acc.subrole||acc.role}</Mono>
              </div>
              {sv&&<Tag label="✓ Saved" color={C.teal} bg={C.tealD}/>}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {[["np","New Password"],["cp","Confirm"]].map(([k,lbl])=>(
                <div key={k} style={{position:"relative"}}>
                  <Mono style={{fontSize:9,color:C.muted,display:"block",marginBottom:5,textTransform:"uppercase",letterSpacing:1}}>{lbl}</Mono>
                  <input type={show[acc.id+k]?"text":"password"} value={f[k]||""} onChange={e=>setF(acc.id,k,e.target.value)} placeholder="••••••" style={{width:"100%",background:C.surface,border:`1px solid ${C.border2}`,borderRadius:9,padding:"10px 36px 10px 12px",color:C.text,fontSize:12,outline:"none"}}/>
                  <button onClick={()=>setShow(s=>({...s,[acc.id+k]:!s[acc.id+k]}))} style={{position:"absolute",right:10,bottom:9,background:"none",border:"none",cursor:"pointer",fontSize:13,color:C.muted}}>{show[acc.id+k]?"🙈":"👁"}</button>
                </div>
              ))}
            </div>
            {errs[acc.id]&&<Mono style={{fontSize:10,color:C.rose,display:"block",marginTop:8}}>{errs[acc.id]}</Mono>}
            <Btn onClick={()=>save(acc)} color={C.saffron} sm sx={{marginTop:12}}>Update Password</Btn>
          </div>
        );
      })}
    </div>
  );
}

/* ── MENU PANEL ── */
function MenuPanel({menu,setMenu}){
  const [showAdd,setShowAdd]=useState(false),[form,setForm]=useState({name:"",desc:"",price:"",emoji:"🍛",cat:"Mains",veg:true,spicy:0,popular:false}),[editId,setEditId]=useState(null);
  const EMOJIS=["🍛","🥩","🍜","🥗","🍚","🥘","🫕","🍲","🍞","🥪","🧀","🌮","🍕","🥞","🫓","🍮","🥭","🍵","🥤","🍋","🧆","🫙"];
  const cats=[...new Set(["Starters","Mains","Breads","Desserts","Drinks",...menu.map(m=>m.cat)])];
  function setF(k,v){setForm(f=>({...f,[k]:v}));}
  function save(){
    if(!form.name||!form.price)return;
    if(editId){setMenu(p=>p.map(i=>i.id===editId?{...i,...form,price:parseFloat(form.price)}:i));setEditId(null);}
    else{setMenu(p=>[...p,{...form,price:parseFloat(form.price),id:newMid(),avail:true}]);}
    setForm({name:"",desc:"",price:"",emoji:"🍛",cat:"Mains",veg:true,spicy:0,popular:false});setShowAdd(false);
  }
  function startEdit(it){setForm({name:it.name,desc:it.desc,price:String(it.price),emoji:it.emoji,cat:it.cat,veg:it.veg,spicy:it.spicy,popular:it.popular});setEditId(it.id);setShowAdd(true);}

  return(
    <div className="fu">
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
        <Serif style={{fontSize:28,color:C.text,display:"block"}}>Menu Manager</Serif>
        <Btn sm color={showAdd?C.rose:C.saffron} onClick={()=>{setShowAdd(!showAdd);setEditId(null);setForm({name:"",desc:"",price:"",emoji:"🍛",cat:"Mains",veg:true,spicy:0,popular:false});}}>{showAdd?"× Cancel":"+ Add Item"}</Btn>
      </div>
      {showAdd&&(
        <div className="pi" style={{background:C.card,border:`1px solid ${C.saffron}44`,borderRadius:18,padding:20,marginBottom:20}}>
          <Serif style={{fontSize:18,color:C.saffron,display:"block",marginBottom:14}}>{editId?"Edit Item":"Add New Item"}</Serif>
          <Mono style={{fontSize:9,color:C.muted,textTransform:"uppercase",letterSpacing:1.5,display:"block",marginBottom:8}}>Icon</Mono>
          <div style={{display:"flex",flexWrap:"wrap",gap:7,marginBottom:14}}>
            {EMOJIS.map(e=><button key={e} onClick={()=>setF("emoji",e)} style={{width:36,height:36,fontSize:18,borderRadius:9,background:form.emoji===e?C.saffronD:C.surface,border:`1px solid ${form.emoji===e?C.saffron:C.border}`,cursor:"pointer"}}>{e}</button>)}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:2}}>
            <Field label="Name *" value={form.name} onChange={v=>setF("name",v)} placeholder="Dish name"/>
            <Field label="Price (₹) *" value={form.price} onChange={v=>setF("price",v)} type="number" placeholder="0"/>
          </div>
          <Field label="Description" value={form.desc} onChange={v=>setF("desc",v)} placeholder="Short description"/>
          <Mono style={{fontSize:9,color:C.muted,textTransform:"uppercase",letterSpacing:1.5,display:"block",marginBottom:8}}>Category</Mono>
          <div style={{display:"flex",flexWrap:"wrap",gap:7,marginBottom:14}}>
            {cats.map(c=><button key={c} onClick={()=>setF("cat",c)} style={{padding:"6px 13px",borderRadius:20,background:form.cat===c?C.saffron:C.surface,border:`1px solid ${form.cat===c?C.saffron:C.border2}`,color:form.cat===c?"#1a1000":C.muted,fontSize:10,cursor:"pointer",textTransform:"uppercase",letterSpacing:.8,fontWeight:form.cat===c?700:400}}>{c}</button>)}
          </div>
          <div style={{display:"flex",gap:12,marginBottom:16}}>
            <label style={{display:"flex",alignItems:"center",gap:6,cursor:"pointer"}}>
              <input type="checkbox" checked={form.veg} onChange={e=>setF("veg",e.target.checked)} style={{accentColor:C.teal,width:16,height:16}}/>
              <Mono style={{fontSize:11,color:C.text}}>Veg</Mono>
            </label>
            <label style={{display:"flex",alignItems:"center",gap:6,cursor:"pointer"}}>
              <input type="checkbox" checked={form.popular} onChange={e=>setF("popular",e.target.checked)} style={{accentColor:C.saffron,width:16,height:16}}/>
              <Mono style={{fontSize:11,color:C.text}}>Mark Popular</Mono>
            </label>
            <div style={{display:"flex",alignItems:"center",gap:6}}>
              <Mono style={{fontSize:11,color:C.text}}>Spice:</Mono>
              {[0,1,2,3].map(s=><button key={s} onClick={()=>setF("spicy",s)} style={{padding:"4px 8px",borderRadius:7,background:form.spicy===s?C.roseD:C.surface,border:`1px solid ${form.spicy===s?C.rose:C.border}`,color:form.spicy===s?C.rose:C.muted,fontSize:10,cursor:"pointer"}}>{s===0?"None":SPICY[s]}</button>)}
            </div>
          </div>
          <Btn onClick={save} full color={C.saffron}>{editId?"Save Changes":"Add to Menu"}</Btn>
        </div>
      )}
      {[...new Set(menu.map(m=>m.cat))].map(cat=>(
        <div key={cat} style={{marginBottom:22}}>
          <Mono style={{fontSize:9,color:C.muted,textTransform:"uppercase",letterSpacing:3,display:"block",marginBottom:10}}>{cat}</Mono>
          {menu.filter(i=>i.cat===cat).map(item=>(
            <div key={item.id} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:13,padding:"12px 14px",marginBottom:8,display:"flex",gap:11,alignItems:"center",opacity:item.avail?1:.5}}>
              <div style={{fontSize:24,width:42,height:42,borderRadius:10,background:C.surface,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{item.emoji}</div>
              <div style={{flex:1,minWidth:0}}>
                <Serif style={{fontSize:13,color:C.text,display:"block"}}>{item.name}</Serif>
                <Mono style={{fontSize:9,color:C.muted}}>₹{item.price} · {item.veg?"🟢 Veg":"🔴 Non-Veg"} {item.spicy>0?SPICY[item.spicy]:""}</Mono>
              </div>
              <div style={{display:"flex",gap:6,flexShrink:0}}>
                <Btn sm outline color={item.avail?C.muted:C.teal} onClick={()=>setMenu(p=>p.map(i=>i.id===item.id?{...i,avail:!i.avail}:i))}>{item.avail?"On":"Off"}</Btn>
                <Btn sm outline color={C.saffron} onClick={()=>startEdit(item)}>Edit</Btn>
                <Btn sm danger onClick={()=>setMenu(p=>p.filter(i=>i.id!==item.id))}>✕</Btn>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ── SPECIALS ── */
function SpecialsPanel({specials,setSpecials}){
  const [showAdd,setShowAdd]=useState(false),[form,setForm]=useState({name:"",desc:"",price:"",emoji:"⭐"});
  const EMOJIS=["⭐","🏆","💎","🌟","🔥","🎯","🥩","🦞","🍣","🥗","🍜","🫕","🥘","🍲","🍛","🧆"];
  function save(){if(!form.name||!form.price)return;setSpecials(p=>[...p,{...form,price:parseFloat(form.price),id:"sp"+newMid(),avail:true}]);setForm({name:"",desc:"",price:"",emoji:"⭐"});setShowAdd(false);}
  return(
    <div className="fu">
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6}}>
        <Serif style={{fontSize:28,color:C.text,display:"block"}}>Day's Specials</Serif>
        <Btn sm color={showAdd?C.rose:C.gold} onClick={()=>setShowAdd(!showAdd)}>{showAdd?"× Cancel":"+ New Special"}</Btn>
      </div>
      <Mono style={{fontSize:10,color:C.muted,display:"block",marginBottom:18}}>Highlighted on customer Specials tab.</Mono>
      {showAdd&&(
        <div className="pi" style={{background:C.card,border:`1px solid ${C.gold}44`,borderRadius:18,padding:20,marginBottom:20}}>
          <Serif style={{fontSize:18,color:C.gold,display:"block",marginBottom:14}}>⭐ Add Today's Special</Serif>
          <div style={{display:"flex",flexWrap:"wrap",gap:7,marginBottom:14}}>
            {EMOJIS.map(e=><button key={e} onClick={()=>setForm(f=>({...f,emoji:e}))} style={{width:36,height:36,fontSize:18,borderRadius:9,background:form.emoji===e?C.goldD:C.surface,border:`1px solid ${form.emoji===e?C.gold:C.border}`,cursor:"pointer"}}>{e}</button>)}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:2}}>
            <Field label="Name *" value={form.name} onChange={v=>setForm(f=>({...f,name:v}))} placeholder="Special dish name"/>
            <Field label="Price (₹) *" value={form.price} onChange={v=>setForm(f=>({...f,price:v}))} type="number" placeholder="0"/>
          </div>
          <Field label="Description" value={form.desc} onChange={v=>setForm(f=>({...f,desc:v}))} placeholder="What makes it special?"/>
          <Btn onClick={save} full color={C.gold}>⭐ Add Special</Btn>
        </div>
      )}
      {!specials.length&&<Mono style={{fontSize:11,color:C.dim,textAlign:"center",padding:"32px 0",display:"block"}}>No specials. Add one above!</Mono>}
      {specials.map(s=>(
        <div key={s.id} style={{background:C.card,border:`1px solid ${s.avail?C.gold+"44":C.border}`,borderRadius:14,padding:"14px",marginBottom:10,display:"flex",gap:12,alignItems:"center",opacity:s.avail?1:.5}}>
          <div style={{fontSize:30,width:50,height:50,borderRadius:12,background:C.surface,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{s.emoji}</div>
          <div style={{flex:1,minWidth:0}}>
            <Serif style={{fontSize:15,color:C.text,display:"block"}}>{s.name}</Serif>
            <Mono style={{fontSize:9,color:C.muted,display:"block"}}>₹{s.price} · {s.desc}</Mono>
            <Mono style={{fontSize:9,color:s.avail?C.gold:C.dim,display:"block",marginTop:2}}>{s.avail?"⭐ Live":"Hidden"}</Mono>
          </div>
          <div style={{display:"flex",gap:6,flexShrink:0}}>
            <Btn sm outline color={s.avail?C.muted:C.gold} onClick={()=>setSpecials(p=>p.map(i=>i.id===s.id?{...i,avail:!i.avail}:i))}>{s.avail?"Hide":"Show"}</Btn>
            <Btn sm danger onClick={()=>setSpecials(p=>p.filter(i=>i.id!==s.id))}>✕</Btn>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ════════════════════════════════════════════════ ORDERS PANEL ════ */
const SC=s=>({new:C.rose,preparing:C.saffron,ready:C.teal,delivered:C.muted,cancelled:C.dim})[s]||C.muted;
const SL=s=>({new:"New",preparing:"Preparing",ready:"Ready!",delivered:"Delivered",cancelled:"Cancelled"})[s]||s;
const SN=s=>({new:"preparing",preparing:"ready",ready:"delivered"})[s];
const SNL=s=>({new:"▶ Start Prep",preparing:"✓ Mark Ready",ready:"🚀 Delivered"})[s];

function OrdersPanel({orders,updStatus,cancelOrd,isOwner}){
  const [filt,setFilt]=useState("active");
  const filters=[{id:"active",l:"Active"},{id:"new",l:"New"},{id:"preparing",l:"Preparing"},{id:"ready",l:"Ready"},{id:"delivered",l:"Delivered"},{id:"all",l:"All"}];
  const cnt=f=>f==="all"?orders.length:f==="active"?orders.filter(o=>["new","preparing","ready"].includes(o.status)).length:orders.filter(o=>o.status===f).length;
  const shown=orders.filter(o=>filt==="all"?true:filt==="active"?["new","preparing","ready"].includes(o.status):o.status===filt);
  return(
    <div className="fu">
      <Serif style={{fontSize:28,color:C.text,display:"block",marginBottom:16}}>Orders</Serif>
      <div style={{display:"flex",gap:8,overflowX:"auto",paddingBottom:8,marginBottom:18}}>
        {filters.map(f=>(
          <button key={f.id} onClick={()=>setFilt(f.id)} style={{padding:"7px 14px",borderRadius:20,background:filt===f.id?(SC(f.id)||C.saffron):C.card,border:`1px solid ${filt===f.id?(SC(f.id)||C.saffron):C.border2}`,color:filt===f.id?"#fff":C.muted,fontSize:10,cursor:"pointer",letterSpacing:.8,textTransform:"uppercase",whiteSpace:"nowrap",fontWeight:700,transition:"all .18s"}}>{f.l} ({cnt(f.id)})</button>
        ))}
      </div>
      {!shown.length?(
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:36,textAlign:"center"}}><Mono style={{fontSize:10,color:C.dim}}>No orders here.</Mono></div>
      ):shown.map(o=>(
        <div key={o.id} className="fu" style={{background:C.card,border:`1px solid ${SC(o.status)}44`,borderRadius:18,marginBottom:14,overflow:"hidden"}}>
          <div style={{height:4,background:SC(o.status)}}/>
          <div style={{padding:"14px 16px"}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12,flexWrap:"wrap"}}>
              <Serif style={{fontSize:18,color:C.text}}>#{o.id}</Serif>
              <Tag label={`Table ${o.table}`} color={C.teal} bg={C.tealD}/>
              <Mono style={{fontSize:9,color:C.muted}}>{o.time}</Mono>
              <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:8}}>
                <Tag label={SL(o.status)} color={SC(o.status)} bg={SC(o.status)+"22"}/>
                <Mono style={{fontSize:13,color:C.text,fontWeight:700}}>₹{o.total}</Mono>
              </div>
            </div>
            {o.note&&<div style={{background:C.saffronD,border:`1px solid ${C.saffron}33`,borderRadius:8,padding:"7px 12px",marginBottom:12}}><Mono style={{fontSize:10,color:C.saffron}}>📝 {o.note}</Mono></div>}
            <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:14}}>
              {o.items.map((item,i)=>(
                <div key={i} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:8,padding:"6px 10px",display:"flex",alignItems:"center",gap:6}}>
                  <span style={{fontSize:14}}>{item.emoji}</span>
                  <Mono style={{fontSize:10,color:C.text}}>{item.qty}× {item.name}</Mono>
                </div>
              ))}
            </div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              {SN(o.status)&&(
                <button onClick={()=>updStatus(o.id,SN(o.status))} style={{background:SC(SN(o.status))+"22",border:`1px solid ${SC(SN(o.status))}44`,borderRadius:10,padding:"9px 16px",color:SC(SN(o.status)),fontSize:10,cursor:"pointer",textTransform:"uppercase",letterSpacing:.8,fontWeight:700,transition:"all .18s"}}>{SNL(o.status)}</button>
              )}
              {isOwner&&!["delivered","cancelled"].includes(o.status)&&(
                <Btn sm danger onClick={()=>cancelOrd(o.id)}>Cancel</Btn>
              )}
              {["delivered","cancelled"].includes(o.status)&&<Mono style={{fontSize:10,color:C.dim}}>✓ {SL(o.status)}</Mono>}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ════════════════════════════════════════════════ STAFF APP ════ */
function StaffApp({user,orders,updStatus,onLogout}){
  const [clock,setClock]=useState(new Date());
  useEffect(()=>{const i=setInterval(()=>setClock(new Date()),1000);return()=>clearInterval(i);},[]);
  const active=orders.filter(o=>["new","preparing","ready"].includes(o.status)).length;
  return(
    <div style={{maxWidth:700,margin:"0 auto",minHeight:"100vh",background:C.bg}}>
      <div style={{padding:"12px 14px",background:C.surface,borderBottom:`1px solid ${C.border}`,display:"flex",alignItems:"center",gap:12,position:"sticky",top:0,zIndex:90}}>
        <div style={{flex:1}}>
          <Serif style={{fontSize:19,color:C.saffron,display:"block"}}>ZAIKA <Mono style={{fontSize:13,color:C.muted,fontFamily:"inherit"}}>Kitchen</Mono></Serif>
          <Mono style={{fontSize:8,color:C.muted,letterSpacing:2}}>STAFF · {user.name} · {clock.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"})}</Mono>
        </div>
        {active>0&&<div style={{background:C.roseD,border:`1px solid ${C.rose}44`,borderRadius:8,padding:"5px 10px"}}><Mono style={{fontSize:10,color:C.rose,fontWeight:700}}>{active} active</Mono></div>}
        <div style={{fontSize:22}}>{user.avatar}</div>
        <Btn sm danger onClick={onLogout}>Out</Btn>
      </div>
      <div style={{padding:"18px 14px"}}>
        <OrdersPanel orders={orders} updStatus={updStatus} cancelOrd={()=>{}} isOwner={false}/>
      </div>
    </div>
  );
}
