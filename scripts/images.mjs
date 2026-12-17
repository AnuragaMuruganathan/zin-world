// One-off: node scripts/images.mjs <source-dir-a> <source-dir-b>. Writes responsive WebP to public/img.
import sharp from 'sharp'; import fs from 'node:fs'; import path from 'node:path';
const [a,b]=process.argv.slice(2); const find=n=>[a,b].map(d=>path.join(d,n)).find(fs.existsSync);
const map={
 'canggu-court':'escape-to-zin-header.webp','bamboo-villa':'ZHC-Bamboo-Private-Pool-Villa-August-202165.webp','teak-villa':'ZHC-Aliena-Photoshoot-June-2022-26.webp',
 'teak-lounge':'ZHC-Aliena-Photoshoot-June-2022-29.webp','suite':'ZHC-Aliena-Photoshoot-June-2022-8.webp','junior-suite':'zin-canggu-juior-suite-650x450-1.jpg','deluxe-teak':'ZHC-105-SEPTEMBER-23-13.webp',
 'moon-door':'zin-101-scaled.webp','berawa-joglo':'ZIN-Berawa-Bungalow-1.jpg','berawa-villa':'ZIN-Berawa-Villa-1-Pool-1.webp','berawa-lounge':'DSC03058-scaled.webp','berawa-veranda':'ZIN-Berawa-Bungalow-Deluxe-12.jpg',
 'cafe':'zin-42-1.webp','cafe-garden':'ZIN-Cafe-Front-3.webp','cafe-upstairs':'ZIN-Cafe-Second-Floor.webp','cowork':'cowork2.webp','cowork-guest':'DSC_5454.webp',
 'heven':'heven-and-sin-rooftopn-breakfast-view-2.webp','middle-bar':'heven-sin-bar-4-1.jpg','sin-bar':'heven-sin-bar-2.jpg',
 'heat':'heat-room.webp','cold':'cold-plunge-copy.webp','sunset-pool':'recovery-rooftop-landscape.webp','rest':'heven-sin-rooftop.png','zycle':'ZINFIT-ZYCLE-RAW-2021-146.webp','mat':'zin-182-scaled.webp','swim':'ZHC-Riverside-August-2021-24.jpg',
 'wedding':'wedding-at-zin-1.webp','pavilion':'ZIN-Cafe-Bamboo-Pavilion-event-space-4.webp','aerial':'ZIN-Retreat-at-Canggu-Bali-1.webp',
};
for(const [k,f] of Object.entries(map)){const s=find(f);if(!s){console.log('missing',f);continue}
 const m=await sharp(s).metadata();
 for(const w of [720,1440]) await sharp(s).resize({width:Math.min(w,m.width),withoutEnlargement:true}).webp({quality:w===720?72:76}).toFile(`public/img/${k}-${w}.webp`);}
await sharp(find('app-banner.png')).webp({quality:84}).toFile('public/img/app.webp');
await sharp(find('GT-generic-gold-transparant.png')).resize({width:320}).webp({quality:88}).toFile('public/img/green-tourism.webp');

// Palm shadow: drawn, blurred once at build time so nothing is filtered at runtime.
function frond(x,y,len,ang,curve){let s='';const n=30;for(let i=3;i<n;i++){const t=i/n;const an=ang+curve*t;const px=x+Math.cos(ang+curve*t/2)*len*t,py=y+Math.sin(ang+curve*t/2)*len*t;const l=len*.34*Math.sin(Math.PI*Math.min(1,t*.86+.12));for(const d of[-1,1]){const la=an+d*(1.05-.45*t);const ex=px+Math.cos(la)*l,ey=py+Math.sin(la)*l+l*.12;const mx=(px+ex)/2+Math.cos(la+1.57)*l*.035,my=(py+ey)/2+Math.sin(la+1.57)*l*.035;const mx2=(px+ex)/2-Math.cos(la+1.57)*l*.035,my2=(py+ey)/2-Math.sin(la+1.57)*l*.035;s+=`<path d="M${px} ${py}Q${mx} ${my} ${ex} ${ey}Q${mx2} ${my2} ${px} ${py}"/>`}}return s}
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="1100"><g fill="#1c2b20">${frond(1380,40,1050,2.75,.5)}${frond(1420,200,900,2.95,-.35)}${frond(1250,-60,900,2.1,.45)}</g></svg>`;
await sharp(Buffer.from(svg)).blur(5).resize(1100).webp({quality:60,alphaQuality:60}).toFile('public/img/palm-shadow.webp');

// Tileable water normals from a sum of periodic waves.
const N=512,H=new Float32Array(N*N);let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const W=[];for(let i=0;i<90;i++){const k=2+Math.floor(R()*R()*34);const th=R()*6.283;const kx=Math.round(Math.cos(th)*k),ky=Math.round(Math.sin(th)*k);const kk=Math.hypot(kx,ky)||1;W.push([kx,ky,R()*6.283,1/Math.pow(kk,1.05)])}
for(let y=0;y<N;y++)for(let x=0;x<N;x++){let h=0;for(const[kx,ky,p,am]of W){const s=Math.sin((kx*x+ky*y)/N*6.28318+p);h+=am*(1-Math.abs(s))*1.2+am*s*.5}H[y*N+x]=h}
const buf=Buffer.alloc(N*N*3);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const g=(X,Y)=>H[((Y+N)%N)*N+(X+N)%N];let nx=(g(x-1,y)-g(x+1,y))*5,ny=(g(x,y-1)-g(x,y+1))*5,nz=1;const l=Math.hypot(nx,ny,nz);const o=(y*N+x)*3;buf[o]=(nx/l*.5+.5)*255;buf[o+1]=(ny/l*.5+.5)*255;buf[o+2]=(nz/l*.5+.5)*255}
await sharp(buf,{raw:{width:N,height:N,channels:3}}).webp({quality:90}).toFile('public/img/water-normal.webp');
