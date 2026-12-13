(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.RivetLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function positive(raw,label){const v=num(raw,label);if(v<=0)throw Error(label+' يجب أن يكون أكبر من صفر.');return v;}
function geometry(pitchRaw,holeRaw){
  const p=positive(pitchRaw,'خطوة البراشيم (mm)'),d=positive(holeRaw,'قطر ثقب البرشام (mm)');
  if(d>=p)throw Error('قطر الثقب يجب أن يكون أصغر من الخطوة.');
  return {pitch:p,hole:d};
}
function tearing(pitchRaw,holeRaw){
  const G=geometry(pitchRaw,holeRaw);
  return {efficiency:(G.pitch-G.hole)/G.pitch,solid:G.pitch,removed:G.hole};
}
function shear(pitchRaw,holeRaw,thicknessRaw,tauRaw,sigmaRaw){
  const G=geometry(pitchRaw,holeRaw);
  const t=positive(thicknessRaw,'سمك الصفيحة (mm)'),tau=positive(tauRaw,'إجهاد قص البرشام (MPa)'),sigma=positive(sigmaRaw,'إجهاد شد الصفيحة (MPa)');
  const rivet=Math.PI*G.hole*G.hole/4*tau;
  const plate=G.pitch*t*sigma;
  return {efficiency:rivet/plate,rivet,plate,perPitch:rivet/plate};
}
function crushing(pitchRaw,holeRaw,sigmaCRaw,sigmaRaw){
  const G=geometry(pitchRaw,holeRaw);
  const sigmaC=positive(sigmaCRaw,'إجهاد سحق البرشام (MPa)'),sigma=positive(sigmaRaw,'إجهاد شد الصفيحة (MPa)');
  return {efficiency:G.hole*sigmaC/(G.pitch*sigma),crushing:G.hole*sigmaC,plate:G.pitch*sigma};
}
function least(pitchRaw,holeRaw,thicknessRaw,tauRaw,sigmaCRaw,sigmaRaw){
  const tear=tearing(pitchRaw,holeRaw).efficiency;
  const sh=shear(pitchRaw,holeRaw,thicknessRaw,tauRaw,sigmaRaw).efficiency;
  const cr=crushing(pitchRaw,holeRaw,sigmaCRaw,sigmaRaw).efficiency;
  const list=[{mode:'التمزق بين البراشيم',value:tear},{mode:'قص البراشيم',value:sh},{mode:'سحق البراشيم للصفيحة',value:cr}];
  const sorted=list.slice().sort((a,b)=>a.value-b.value);
  return {least:sorted[0].value,mode:sorted[0].mode,tear,shear:sh,crushing:cr};
}
return {tearing,shear,crushing,least,fmt};
}));