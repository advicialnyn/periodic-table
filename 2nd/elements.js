// sym,name,mass,electronegativity(Pauling),melting K,boiling K,density(g/cm3; g/L for gases),oxidation states,1st ionization energy kJ/mol,electron affinity kJ/mol,atomic radius pm
const RAW=`H,Hydrogen,1.008,2.20,14,20,0.0899,-1 +1,1312,73,25
He,Helium,4.0026,,,4.2,0.1785,0,2372,,31
Li,Lithium,6.94,0.98,454,1615,0.534,+1,520,60,145
Be,Beryllium,9.0122,1.57,1560,2742,1.85,+2,900,,105
B,Boron,10.81,2.04,2349,4200,2.34,+3,801,27,85
C,Carbon,12.011,2.55,3800,4300,2.27,-4 +2 +4,1086,122,70
N,Nitrogen,14.007,3.04,63,77,1.251,-3 +3 +5,1402,,65
O,Oxygen,15.999,3.44,54,90,1.429,-2,1314,141,60
F,Fluorine,18.998,3.98,53,85,1.696,-1,1681,328,50
Ne,Neon,20.180,,25,27,0.900,0,2081,,38
Na,Sodium,22.990,0.93,371,1156,0.971,+1,496,53,180
Mg,Magnesium,24.305,1.31,923,1363,1.74,+2,738,,150
Al,Aluminium,26.982,1.61,933,2792,2.70,+3,578,42,125
Si,Silicon,28.085,1.90,1687,3538,2.33,-4 +4,787,134,110
P,Phosphorus,30.974,2.19,317,554,1.82,-3 +3 +5,1012,72,100
S,Sulfur,32.06,2.58,388,718,2.07,-2 +4 +6,1000,200,100
Cl,Chlorine,35.45,3.16,172,239,3.214,-1 +1 +3 +5 +7,1251,349,100
Ar,Argon,39.95,,84,87,1.784,0,1521,,71
K,Potassium,39.098,0.82,337,1032,0.862,+1,419,48,220
Ca,Calcium,40.078,1.00,1115,1757,1.54,+2,590,2,180
Sc,Scandium,44.956,1.36,1814,3109,2.99,+3,633,18,160
Ti,Titanium,47.867,1.54,1941,3560,4.51,+2 +3 +4,659,8,140
V,Vanadium,50.942,1.63,2183,3680,6.11,+2 +3 +4 +5,651,51,135
Cr,Chromium,51.996,1.66,2180,2944,7.15,+2 +3 +6,653,65,140
Mn,Manganese,54.938,1.55,1519,2334,7.47,+2 +3 +4 +6 +7,717,,140
Fe,Iron,55.845,1.83,1811,3134,7.87,+2 +3,763,15,140
Co,Cobalt,58.933,1.88,1768,3200,8.90,+2 +3,760,64,135
Ni,Nickel,58.693,1.91,1728,3186,8.91,+2,737,112,135
Cu,Copper,63.546,1.90,1358,2835,8.96,+1 +2,746,119,135
Zn,Zinc,65.38,1.65,693,1180,7.13,+2,906,,135
Ga,Gallium,69.723,1.81,303,2477,5.91,+3,579,41,130
Ge,Germanium,72.630,2.01,1211,3106,5.32,-4 +2 +4,762,119,125
As,Arsenic,74.922,2.18,1090,887,5.73,-3 +3 +5,947,78,115
Se,Selenium,78.971,2.55,494,958,4.81,-2 +4 +6,941,195,115
Br,Bromine,79.904,2.96,266,332,3.12,-1 +1 +3 +5 +7,1140,325,115
Kr,Krypton,83.798,3.00,116,120,3.749,0 +2,1351,,88
Rb,Rubidium,85.468,0.82,312,961,1.53,+1,403,47,235
Sr,Strontium,87.62,0.95,1050,1655,2.64,+2,550,5,200
Y,Yttrium,88.906,1.22,1799,3609,4.47,+3,600,30,180
Zr,Zirconium,91.224,1.33,2128,4682,6.51,+4,640,41,155
Nb,Niobium,92.906,1.6,2750,5017,8.57,+3 +5,652,86,145
Mo,Molybdenum,95.95,2.16,2896,4912,10.28,+4 +6,684,72,145
Tc,Technetium,[98],1.9,2430,4538,11.0,+4 +7,702,53,135
Ru,Ruthenium,101.07,2.2,2607,4423,12.45,+3 +4,710,101,130
Rh,Rhodium,102.91,2.28,2237,3968,12.41,+3,720,110,135
Pd,Palladium,106.42,2.20,1828,3236,12.02,+2 +4,804,54,140
Ag,Silver,107.87,1.93,1235,2435,10.49,+1,731,126,160
Cd,Cadmium,112.41,1.69,594,1040,8.65,+2,868,,155
In,Indium,114.82,1.78,430,2345,7.31,+3,558,29,155
Sn,Tin,118.71,1.96,505,2875,7.31,+2 +4,709,107,145
Sb,Antimony,121.76,2.05,904,1860,6.70,-3 +3 +5,834,101,145
Te,Tellurium,127.60,2.1,723,1261,6.24,-2 +4 +6,869,190,140
I,Iodine,126.90,2.66,387,457,4.93,-1 +1 +5 +7,1008,295,140
Xe,Xenon,131.29,2.6,161,165,5.894,0 +2 +4 +6,1170,,108
Cs,Caesium,132.91,0.79,302,944,1.93,+1,376,46,260
Ba,Barium,137.33,0.89,1000,2170,3.51,+2,503,14,215
La,Lanthanum,138.91,1.10,1193,3737,6.15,+3,538,48,195
Ce,Cerium,140.12,1.12,1068,3716,6.77,+3 +4,534,50,185
Pr,Praseodymium,140.91,1.13,1208,3793,6.77,+3,527,,185
Nd,Neodymium,144.24,1.14,1297,3347,7.01,+3,533,,185
Pm,Promethium,[145],1.13,1315,3273,7.26,+3,540,,185
Sm,Samarium,150.36,1.17,1345,2067,7.52,+2 +3,545,,185
Eu,Europium,151.96,1.2,1099,1802,5.24,+2 +3,547,,185
Gd,Gadolinium,157.25,1.2,1585,3546,7.90,+3,593,,180
Tb,Terbium,158.93,1.1,1629,3503,8.23,+3 +4,566,,175
Dy,Dysprosium,162.50,1.22,1680,2840,8.55,+3,573,,175
Ho,Holmium,164.93,1.23,1734,2993,8.80,+3,581,,175
Er,Erbium,167.26,1.24,1802,3141,9.07,+3,589,,175
Tm,Thulium,168.93,1.25,1818,2223,9.32,+3,597,,175
Yb,Ytterbium,173.05,1.1,1097,1469,6.90,+2 +3,603,,175
Lu,Lutetium,174.97,1.27,1925,3675,9.84,+3,524,33,175
Hf,Hafnium,178.49,1.3,2506,4876,13.31,+4,659,,155
Ta,Tantalum,180.95,1.5,3290,5731,16.65,+5,761,31,145
W,Tungsten,183.84,2.36,3695,5828,19.25,+4 +6,770,79,135
Re,Rhenium,186.21,1.9,3459,5869,21.02,+4 +7,760,14,135
Os,Osmium,190.23,2.2,3306,5285,22.59,+4 +8,840,104,130
Ir,Iridium,192.22,2.20,2719,4701,22.56,+3 +4,880,151,135
Pt,Platinum,195.08,2.28,2041,4098,21.45,+2 +4,870,205,135
Au,Gold,196.97,2.54,1337,3129,19.30,+1 +3,890,223,135
Hg,Mercury,200.59,2.00,234,630,13.53,+1 +2,1007,,150
Tl,Thallium,204.38,1.62,577,1746,11.85,+1 +3,589,36,190
Pb,Lead,207.2,2.33,601,2022,11.34,+2 +4,716,35,180
Bi,Bismuth,208.98,2.02,544,1837,9.78,+3 +5,703,91,160
Po,Polonium,[209],2.0,527,1235,9.20,+2 +4,812,136,190
At,Astatine,[210],2.2,575,,,-1 +1,899,233,
Rn,Radon,[222],2.2,202,211,9.73,0,1037,,120
Fr,Francium,[223],0.7,300,,,+1,393,47,
Ra,Radium,[226],0.9,973,2010,5.5,+2,509,10,215
Ac,Actinium,[227],1.1,1323,3471,10.07,+3,499,34,195
Th,Thorium,232.04,1.3,2115,5061,11.72,+4,587,,180
Pa,Protactinium,231.04,1.5,1841,,15.37,+4 +5,568,53,180
U,Uranium,238.03,1.38,1405,4404,19.05,+3 +4 +5 +6,598,51,175
Np,Neptunium,[237],1.36,917,4175,20.45,+3 +4 +5 +6,605,46,175
Pu,Plutonium,[244],1.28,912,3505,19.82,+3 +4,585,,175
Am,Americium,[243],1.3,1449,2880,13.67,+3,578,10,175
Cm,Curium,[247],1.3,1613,3383,13.51,+3,581,,
Bk,Berkelium,[247],1.3,1259,,14.78,+3 +4,601,,
Cf,Californium,[251],1.3,1173,,15.1,+3,608,,
Es,Einsteinium,[252],1.3,1133,,8.84,+3,619,,
Fm,Fermium,[257],1.3,1800,,,+3,627,,
Md,Mendelevium,[258],1.3,1100,,,+3,635,,
No,Nobelium,[259],1.3,1100,,,+2,642,,
Lr,Lawrencium,[266],1.3,1900,,,+3,470,,
Rf,Rutherfordium,[267],,,,,,,,
Db,Dubnium,[268],,,,,,,,
Sg,Seaborgium,[269],,,,,,,,
Bh,Bohrium,[270],,,,,,,,
Hs,Hassium,[277],,,,,,,,
Mt,Meitnerium,[278],,,,,,,,
Ds,Darmstadtium,[281],,,,,,,,
Rg,Roentgenium,[282],,,,,,,,
Cn,Copernicium,[285],,,,,,,,
Nh,Nihonium,[286],,,,,,,,
Fl,Flerovium,[289],,,,,,,,
Mc,Moscovium,[290],,,,,,,,
Lv,Livermorium,[293],,,,,,,,
Ts,Tennessine,[294],,,,,,,,
Og,Oganesson,[294],,,,,,,,`;

// ---- layout (IUPAC 2021: group 3 = Sc, Y, Lu, Lr; f-block = La–Yb, Ac–No) ----
function pos(z){
  let g,p;
  if(z==1){g=1;p=1}else if(z==2){g=18;p=1}
  else if(z<=4){g=z-2;p=2}else if(z<=10){g=z+8;p=2}
  else if(z<=12){g=z-10;p=3}else if(z<=18){g=z;p=3}
  else if(z<=36){g=z-18;p=4}
  else if(z<=54){g=z-36;p=5}
  else if(z<=56){g=z-54;p=6}
  else if(z<=70)return{g:null,p:6,row:9,col:z-54,block:'f'};
  else if(z<=86){g=z-68;p=6}
  else if(z<=88){g=z-86;p=7}
  else if(z<=102)return{g:null,p:7,row:10,col:z-86,block:'f'};
  else{g=z-100;p=7}
  const block=(g<=2||z==2)?'s':(g>=13?'p':'d');
  return{g,p,row:p,col:g,block};
}
function category(e){
  const z=e.z;
  if(z==71)return'Lanthanide';
  if(z==103)return'Actinide';
  if(e.block==='f')return z<=70?'Lanthanide':'Actinide';
  if([2,10,18,36,54,86,118].includes(z))return'Noble gas';
  if([9,17,35,53,85,117].includes(z))return'Halogen';
  if([1,6,7,8,15,16,34].includes(z))return'Nonmetal';
  if([5,14,32,33,51,52].includes(z))return'Metalloid';
  if(e.g==1)return'Alkali metal';
  if(e.g==2)return'Alkaline earth metal';
  if(e.g>=3&&e.g<=12)return'Transition metal';
  return'Post-transition metal';
}
const num=v=>(v===undefined||v==='')?null:+v;
const EL=RAW.trim().split('\n').map((l,i)=>{
  const[s,n,m,en,mp,bp,d,ox,ie,ea,r]=l.split(',');
  const e={z:i+1,s,n,m,en:num(en),mp:num(mp),bp:num(bp),d:num(d),ox:ox||'',ie:num(ie),ea:num(ea),r:num(r)};
  Object.assign(e,pos(e.z));
  e.cat=category(e);
  return e;
});

const CAT={'Alkali metal':'#ff6b6b','Alkaline earth metal':'#ffa94d','Transition metal':'#ffd43b','Post-transition metal':'#74c0fc','Metalloid':'#a78bfa','Nonmetal':'#69db7c','Halogen':'#22d3ee','Noble gas':'#e879f9','Lanthanide':'#f9a8d4','Actinide':'#5eead4'};
const BLK={s:'#ff6b6b',p:'#74c0fc',d:'#ffd43b',f:'#69db7c'};
const STATE={Solid:'#cbd5e1',Liquid:'#ffa94d',Gas:'#74c0fc',Unknown:'#334155'};
const GN={1:'Alkali metals',2:'Alkaline earth metals',13:'Boron group',14:'Carbon group',15:'Pnictogens',16:'Chalcogens',17:'Halogens',18:'Noble gases'};

// ---- electron configuration ----
const ORDER=['1s','2s','2p','3s','3p','4s','3d','4p','5s','4d','5p','6s','4f','5d','6p','7s','5f','6d','7p'];
const CAP={s:2,p:6,d:10,f:14};
const OV={24:{'4s':1,'3d':5},29:{'4s':1,'3d':10},41:{'5s':1,'4d':4},42:{'5s':1,'4d':5},44:{'5s':1,'4d':7},45:{'5s':1,'4d':8},46:{'5s':0,'4d':10},47:{'5s':1,'4d':10},57:{'4f':0,'5d':1},58:{'4f':1,'5d':1},64:{'4f':7,'5d':1},78:{'6s':1,'5d':9},79:{'6s':1,'5d':10},89:{'5f':0,'6d':1},90:{'5f':0,'6d':2},91:{'5f':2,'6d':1},92:{'5f':3,'6d':1},93:{'5f':4,'6d':1},96:{'5f':7,'6d':1},103:{'6d':0,'7p':1}};
const LORD={s:0,p:1,d:2,f:3};
const sortSubs=a=>a.sort((x,y)=>(+x[0][0])-(+y[0][0])||LORD[x[0][1]]-LORD[y[0][1]]);
function occupancy(z){
  let r=z;const o={};
  for(const sub of ORDER){const t=Math.min(CAP[sub[1]],r);o[sub]=t;r-=t;if(!r)break;}
  Object.assign(o,OV[z]||{});
  return o;
}
function configParts(z){return sortSubs(Object.entries(occupancy(z)).filter(([,c])=>c>0));}
function configShortParts(z){
  const nb=[[86,'Rn'],[54,'Xe'],[36,'Kr'],[18,'Ar'],[10,'Ne'],[2,'He']].find(n=>n[0]<z);
  if(!nb)return{core:'',rest:configParts(z)};
  const core=occupancy(nb[0]);
  return{core:'['+nb[1]+']',rest:configParts(z).filter(([s])=>!(core[s]>0))};
}
const sup=(s,c)=>s+'<sup>'+c+'</sup>';
function configShortHTML(z){const x=configShortParts(z);return(x.core?x.core+' ':'')+x.rest.map(([s,c])=>sup(s,c)).join(' ');}
function configShortText(z){const x=configShortParts(z);return(x.core?x.core+' ':'')+x.rest.map(([s,c])=>s+c).join(' ');}
function shells(z){
  const t={};configParts(z).forEach(([s,c])=>{t[s[0]]=(t[s[0]]||0)+c});
  return Object.keys(t).sort((a,b)=>a-b).map(k=>t[k]);
}
const SHELL_LETTERS='KLMNOPQ';
function orbitalHTML(z){
  const N={s:1,p:3,d:5,f:7};
  return configParts(z).map(([sub,c])=>{
    const n=N[sub[1]],up=Math.min(c,n),dn=Math.max(0,c-n);let b='';
    for(let i=0;i<n;i++)b+='<i class="bx">'+(i<up?'↑':'')+(i<dn?'↓':'')+'</i>';
    return'<span class="orb"><span class="ol">'+sub+'</span>'+b+'</span>';
  }).join('');
}

// ---- helpers ----
function phase(e){
  if(e.bp!=null&&e.bp<298)return'Gas';
  if(e.mp==null)return'Unknown';
  return e.mp<298?'Liquid':'Solid';
}
const fmtT=k=>k==null?'—':k+' K ('+Math.round(k-273.15)+' °C)';
const fmtM=m=>m[0]=='['?m:(+m).toString();
const fmtOx=e=>e.ox?e.ox.replace(/ /g,', '):'—';
const fmtD=e=>e.d==null?'—':e.d+(phase(e)==='Gas'?' g/L':' g/cm³');
function valence(e){
  if(e.z==2)return 2;
  if(e.g==null||e.g>=3&&e.g<=12)return null;
  return e.g<=2?e.g:e.g-10;
}

// ---- full detail card (used by index sheet and viewer) ----
function detailHTML(e){
  const R=(k,v,w)=>'<div'+(w?' class="w"':'')+'><span>'+k+'</span><b>'+v+'</b></div>';
  const chips=configParts(e.z).map(([s,c])=>'<span class="sub '+s[1]+'">'+sup(s,c)+'</span>').join('');
  const sh=shells(e.z).map((n,i)=>SHELL_LETTERS[i]+' '+n).join(' · ');
  const gname=e.g?(GN[e.g]?e.g+' · '+GN[e.g]:e.g):'— (f-block)';
  const v=valence(e);
  return'<div class="top"><div class="big" style="background:'+CAT[e.cat]+'"><small>'+e.z+'</small><b>'+e.s+'</b></div>'+
   '<div><h2>'+e.n+'</h2><p>'+e.cat+' · '+phase(e)+'</p></div></div>'+
   '<h3>Position</h3><div class="rows">'+
   R('Atomic number',e.z)+R('Atomic mass',fmtM(e.m))+
   R('Group',gname)+R('Period',e.p)+
   R('Block',e.block+'-block')+R('Valence electrons',v==null?'varies':v)+
   '</div>'+
   '<h3>Atomic properties</h3><div class="rows">'+
   R('Electronegativity (Pauling)',e.en??'—')+R('Oxidation states',fmtOx(e))+
   R('1st ionization energy',e.ie==null?'—':e.ie+' kJ/mol')+R('Electron affinity',e.ea==null?'—':e.ea+' kJ/mol')+
   R('Atomic radius',e.r==null?'—':e.r+' pm')+R('Electrons per shell',sh)+
   '</div>'+
   '<h3>Electron configuration</h3><div class="rows">'+
   R('Short form','<span class="cfg">'+configShortHTML(e.z)+'</span>',1)+
   '<div class="w"><span>Full form</span><div class="cfg">'+chips+'</div></div>'+
   '<div class="w"><span>Orbital diagram</span><div class="cfg orbs">'+orbitalHTML(e.z)+'</div></div>'+
   '</div>'+
   '<h3>Physical properties</h3><div class="rows">'+
   R('State at 25 °C',phase(e))+R('Density',fmtD(e))+
   R('Melting point',fmtT(e.mp))+R('Boiling point',fmtT(e.bp))+
   '</div>'+
   '<p class="foot">Names, symbols, atomic numbers and atomic weights follow IUPAC. Other values come from standard reference tables (not IUPAC) and are rounded; "—" means unknown or not defined. [x] = mass number of the most stable isotope. Configurations are ground-state.</p>';
}
