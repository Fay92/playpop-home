const r=new Set,i=new Intl.DisplayNames(["en"],{type:"region",fallback:"none"}),s="ABCDEFGHIJKLMNOPQRSTUVWXYZ";for(const n of s)for(const t of s){const e=n+t;["EU","EZ","QO","UN","XA","XB","ZZ"].includes(e)||i.of(e)&&new Intl.Locale("und-"+e).region===e&&r.add(e)}function a(n){try{const t=JSON.parse(n||"[]");if(!Array.isArray(t))return[];const e=t.filter(o=>typeof o=="string"&&/^[A-Z]{2}$/.test(o));return[...new Set(e.map(o=>r.has(o)?o:new Intl.Locale("und-"+o).region).filter(o=>r.has(o)))]}catch{return[]}}function c(n){return"./stamps/"+(["FR","JP","US"].includes(n)?n:"world")+".svg"}function l(n,t){return"🌍 "+(t?n?`不用一句话，我已经和来自 ${n} 个国家和地区的人聊过天！`:"我的环球聊天之旅，等你一起出发！":n?`No words needed. I’ve chatted with people from ${n} ${n===1?"country or region":"countries and regions"}!`:"Join me on my first emoji trip around the world!")+`

`+(t?"你的环球聊天足迹能有多少？":"How far can your emojis take you?")+`

SocialPop.
No words. Just vibes.`}export{l as caption,a as collection,r as regions,c as stampArt};
