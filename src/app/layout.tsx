import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

// Variable font with its width axis, so headings can go condensed (`.condensed` in globals.css).
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  axes: ["wdth"],
});

const text = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-plex",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: site.name, url: site.github }],
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    siteName: site.name,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = {
  themeColor: "#0b0f0d",
};

/*
  Runs before first paint, in plain JS so it works before React loads.
  - Turns on motion only if the visitor hasn't asked for less.
  - Drives the entry gate (components/Gate.tsx):
      * scrolling/swiping feeds `target`; `p` eases towards it every frame (0 = closed, 1 = through)
      * the word zooms around the centre of its "I": scale = 26^p, plus a slight twist
        (browsers stop drawing glyphs past ~100x, so the dark layer fades out for the last stretch)
      * past a small threshold (or any click / key press) it commits and finishes the dive
      * at commit the hero starts rising (behind the collage); at the end .gate-leaving shatters
        the collage, and once scroll momentum has been quiet
        for 250ms (3.5s at most) the page unlocks and "gate:done" fires
*/
const motionCheck = `(function(){
var d=document.documentElement,c=d.classList;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
c.add('js-motion','gate-open','gate-wait');
var p=0,target=0,committed=0,finished=0,raf=0,last=0,t0=0,cx=0,cy=0,ty=0,measured=0;
function measure(){var w=document.getElementById('gate-word');if(!w)return;
try{var b=w.getExtentOfChar(7);cx=b.x+b.width/2;cy=b.y+b.height/2}catch(e){var r=w.getBBox();cx=r.x+r.width/2;cy=r.y+r.height/2}measured=1}
function frame(){
p+=(target-p)*(committed?0.11:0.14);if(committed&&p>0.99)p=1;
if(!measured)measure();
var s=Math.pow(26,p),t='translate('+cx+' '+cy+') rotate('+(p*7)+') scale('+s+') translate('+(-cx)+' '+(-cy)+')';
document.querySelectorAll('.gate-zoom').forEach(function(g){g.setAttribute('transform',t)});
d.style.setProperty('--gp',p.toFixed(4));
var n=document.getElementById('gate-count');if(n)n.textContent=Math.round(p*100);
if(p>=1)return finish();
if(!committed&&Math.abs(target-p)<0.0005){raf=0;return}
raf=requestAnimationFrame(frame)}
function go(v){last=Date.now();if(committed)return;target=Math.min(1,target+v);
if(target>=0.12){committed=1;target=1;c.remove('gate-wait')}
if(!raf)raf=requestAnimationFrame(frame)}
function finish(){if(finished)return;finished=1;t0=Date.now();scrollTo(0,0);
c.remove('gate-open');c.add('gate-leaving');setTimeout(unlock,750)}
function unlock(){if(Date.now()-last<250&&Date.now()-t0<3500)return setTimeout(unlock,100);
['wheel','touchstart','touchmove','keydown','pointerdown'].forEach(function(t){removeEventListener(t,h[t])});
c.remove('gate-leaving');c.add('gate-done');dispatchEvent(new Event('gate:done'))}
var h={
wheel:function(e){go(Math.min(Math.abs(e.deltaY)+Math.abs(e.deltaX),200)/1400)},
touchstart:function(e){ty=e.touches[0].clientY;last=Date.now()},
touchmove:function(e){var y=e.touches[0].clientY;go(Math.abs(y-ty)/500);ty=y},
keydown:function(){go(1)},
pointerdown:function(e){if(e.pointerType==='mouse')go(1)}};
for(var k in h)addEventListener(k,h[k],{passive:true});
addEventListener('resize',function(){measured=0});
})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionCheck }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
