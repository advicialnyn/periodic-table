// sym,name,atomic mass (IUPAC; [x] = mass number of most stable isotope),electronegativity (Pauling),melting K,boiling K
const RAW=`H,Hydrogen,1.008,2.20,14,20
He,Helium,4.0026,,,4.2
Li,Lithium,6.94,0.98,454,1615
Be,Beryllium,9.0122,1.57,1560,2742
B,Boron,10.81,2.04,2349,4200
C,Carbon,12.011,2.55,3800,4300
N,Nitrogen,14.007,3.04,63,77
O,Oxygen,15.999,3.44,54,90
F,Fluorine,18.998,3.98,53,85
Ne,Neon,20.180,,25,27
Na,Sodium,22.990,0.93,371,1156
Mg,Magnesium,24.305,1.31,923,1363
Al,Aluminium,26.982,1.61,933,2792
Si,Silicon,28.085,1.90,1687,3538
P,Phosphorus,30.974,2.19,317,554
S,Sulfur,32.06,2.58,388,718
Cl,Chlorine,35.45,3.16,172,239
Ar,Argon,39.95,,84,87
K,Potassium,39.098,0.82,337,1032
Ca,Calcium,40.078,1.00,1115,1757
Sc,Scandium,44.956,1.36,1814,3109
Ti,Titanium,47.867,1.54,1941,3560
V,Vanadium,50.942,1.63,2183,3680
Cr,Chromium,51.996,1.66,2180,2944
Mn,Manganese,54.938,1.55,1519,2334
Fe,Iron,55.845,1.83,1811,3134
Co,Cobalt,58.933,1.88,1768,3200
Ni,Nickel,58.693,1.91,1728,3186
Cu,Copper,63.546,1.90,1358,2835
Zn,Zinc,65.38,1.65,693,1180
Ga,Gallium,69.723,1.81,303,2477
Ge,Germanium,72.630,2.01,1211,3106
As,Arsenic,74.922,2.18,1090,887
Se,Selenium,78.971,2.55,494,958
Br,Bromine,79.904,2.96,266,332
Kr,Krypton,83.798,3.00,116,120
Rb,Rubidium,85.468,0.82,312,961
Sr,Strontium,87.62,0.95,1050,1655
Y,Yttrium,88.906,1.22,1799,3609
Zr,Zirconium,91.224,1.33,2128,4682
Nb,Niobium,92.906,1.6,2750,5017
Mo,Molybdenum,95.95,2.16,2896,4912
Tc,Technetium,[98],1.9,2430,4538
Ru,Ruthenium,101.07,2.2,2607,4423
Rh,Rhodium,102.91,2.28,2237,3968
Pd,Palladium,106.42,2.20,1828,3236
Ag,Silver,107.87,1.93,1235,2435
Cd,Cadmium,112.41,1.69,594,1040
In,Indium,114.82,1.78,430,2345
Sn,Tin,118.71,1.96,505,2875
Sb,Antimony,121.76,2.05,904,1860
Te,Tellurium,127.60,2.1,723,1261
I,Iodine,126.90,2.66,387,457
Xe,Xenon,131.29,2.6,161,165
Cs,Caesium,132.91,0.79,302,944
Ba,Barium,137.33,0.89,1000,2170
La,Lanthanum,138.91,1.10,1193,3737
Ce,Cerium,140.12,1.12,1068,3716
Pr,Praseodymium,140.91,1.13,1208,3793
Nd,Neodymium,144.24,1.14,1297,3347
Pm,Promethium,[145],1.13,1315,3273
Sm,Samarium,150.36,1.17,1345,2067
Eu,Europium,151.96,1.2,1099,1802
Gd,Gadolinium,157.25,1.2,1585,3546
Tb,Terbium,158.93,1.1,1629,3503
Dy,Dysprosium,162.50,1.22,1680,2840
Ho,Holmium,164.93,1.23,1734,2993
Er,Erbium,167.26,1.24,1802,3141
Tm,Thulium,168.93,1.25,1818,2223
Yb,Ytterbium,173.05,1.1,1097,1469
Lu,Lutetium,174.97,1.27,1925,3675
Hf,Hafnium,178.49,1.3,2506,4876
Ta,Tantalum,180.95,1.5,3290,5731
W,Tungsten,183.84,2.36,3695,5828
Re,Rhenium,186.21,1.9,3459,5869
Os,Osmium,190.23,2.2,3306,5285
Ir,Iridium,192.22,2.20,2719,4701
Pt,Platinum,195.08,2.28,2041,4098
Au,Gold,196.97,2.54,1337,3129
Hg,Mercury,200.59,2.00,234,630
Tl,Thallium,204.38,1.62,577,1746
Pb,Lead,207.2,2.33,601,2022
Bi,Bismuth,208.98,2.02,544,1837
Po,Polonium,[209],2.0,527,1235
At,Astatine,[210],2.2,575,
Rn,Radon,[222],2.2,202,211
Fr,Francium,[223],0.7,300,
Ra,Radium,[226],0.9,973,2010
Ac,Actinium,[227],1.1,1323,3471
Th,Thorium,232.04,1.3,2115,5061
Pa,Protactinium,231.04,1.5,1841,
U,Uranium,238.03,1.38,1405,4404
Np,Neptunium,[237],1.36,917,4175
Pu,Plutonium,[244],1.28,912,3505
Am,Americium,[243],1.3,1449,2880
Cm,Curium,[247],1.3,1613,3383
Bk,Berkelium,[247],1.3,1259,
Cf,Californium,[251],1.3,1173,
Es,Einsteinium,[252],1.3,1133,
Fm,Fermium,[257],1.3,1800,
Md,Mendelevium,[258],1.3,1100,
No,Nobelium,[259],1.3,1100,
Lr,Lawrencium,[266],1.3,1900,
Rf,Rutherfordium,[267],,,
Db,Dubnium,[268],,,
Sg,Seaborgium,[269],,,
Bh,Bohrium,[270],,,
Hs,Hassium,[277],,,
Mt,Meitnerium,[278],,,
Ds,Darmstadtium,[281],,,
Rg,Roentgenium,[282],,,
Cn,Copernicium,[285],,,
Nh,Nihonium,[286],,,
Fl,Flerovium,[289],,,
Mc,Moscovium,[290],,,
Lv,Livermorium,[293],,,
Ts,Tennessine,[294],,,
Og,Oganesson,[294],,,`;

// Layout: IUPAC 2021 style — group 3 = Sc, Y, Lu, Lr ; f-block = La–Yb, Ac–No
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

const EL=RAW.trim().split('\n').map((l,i)=>{
  const[s,n,m,en,mp,bp]=l.split(',');
  const e={z:i+1,s,n,m,en:en?+en:null,mp:mp?+mp:null,bp:bp?+bp:null};
  Object.assign(e,pos(e.z));
  e.cat=category(e);
  return e;
});

// ---- electron configuration ----
const ORDER=['1s','2s','2p','3s','3p','4s','3d','4p','5s','4d','5p','6s','4f','5d','6p','7s','5f','6d','7p'];
const CAP={s:2,p:6,d:10,f:14};
// known ground-state exceptions to the Madelung (Aufbau) rule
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
function configFull(z){return configParts(z).map(([s,c])=>s+c);}
function configShort(z){
  const nobles=[[86,'Rn'],[54,'Xe'],[36,'Kr'],[18,'Ar'],[10,'Ne'],[2,'He']];
  const nb=nobles.find(n=>n[0]<z);
  if(!nb)return configFull(z).join(' ');
  const core=occupancy(nb[0]);
  const rest=configParts(z).filter(([s])=>!(core[s]>0));
  return'['+nb[1]+'] '+rest.map(([s,c])=>s+c).join(' ');
}
function shells(z){
  const t={};
  configParts(z).forEach(([s,c])=>{t[s[0]]=(t[s[0]]||0)+c});
  return Object.keys(t).sort((a,b)=>a-b).map(k=>t[k]);
}
const SHELL_LETTERS='KLMNOPQ';

function phase(e){
  if(e.bp!=null&&e.bp<298)return'Gas';
  if(e.mp==null)return'Unknown';
  return e.mp<298?'Liquid':'Solid';
}
const fmtT=k=>k==null?'—':k+' K ('+Math.round(k-273.15)+' °C)';
const fmtM=m=>m[0]=='['?m:(+m).toString();
