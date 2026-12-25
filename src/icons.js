const paths={
 radar:'<circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M12 12 21 3M14 2.2A10 10 0 1 0 21.8 10M11 6a6 6 0 1 0 7 7"/>',
 compass:'<circle cx="12" cy="12" r="9.5"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5z"/>',
 book:'<path d="M5.3 4.5A2 2 0 0 1 7.3 2.5h9.4a2 2 0 0 1 2 2v17L12 17l-6.7 4.5z"/>',
 saved:'<path fill="currentColor" d="M5.3 4.5A2 2 0 0 1 7.3 2.5h9.4a2 2 0 0 1 2 2v17L12 17l-6.7 4.5z"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 14h.1M12 14h.1M16 14h.1M8 17h.1M12 17h.1"/>',
 tune:'<path d="M3 6h5m4 0h9M3 18h9m4 0h5M3 12h11m4 0h3"/><circle cx="10" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="14" cy="18" r="2"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 7 0 0 1 16 0"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>',
 place:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
 filter:'<path d="M2 5h20M5 12h14M9 19h6"/>',sort:'<path d="M3 5h18M3 10h12M3 15h8M3 20h4"/>',
 x:'<path d="m5 5 14 14M5 19 19 5"/>',check:'<path d="m4 12 5 5L20 6"/>',
 prev:'<path d="m14 6-6 6 6 6"/>',next:'<path d="m10 6 6 6-6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',
 warn:'<circle cx="12" cy="12" r="9.5"/><path d="M12 7v6M12 17h.01"/>',
 info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 17v-6M12 7h.01"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1"/>',
 link:'<path d="m10 14 4-4M8 10l-2 2a5 5 0 1 0 6 6l2-2M10 8l2-2a5 5 0 1 1 6 6l-2 2"/>',
 spark:'<path d="M10 4q1 9 8 9-7 1-8 9-1-8-8-9 7 0 8-9ZM19 2v6M16 5h6"/>',
 gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9m-7-4v13m0-13q-9 0-6-5 4-3 6 5 9 0 6-5-4-3-6 5"/>',
 code:'<path d="m7 6-6 6 6 6M17 6l6 6-6 6M14 3l-4 18"/>',
 cap:'<path d="M2 9 12 4l10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7"/>',
 bell:'<path d="M18 10a6 6 0 0 0-12 0q0 6-3 7h18q-3-1-3-7M10 21h4M12 4V2"/>'
}
function icon(name,size=20){
 return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">'+paths[name]+'</svg>'
}
function logo(id) {
 const grok='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="19" cy="21" r="12.5" stroke="white" stroke-width="3.3" fill="none"/><path d="M1 39 38 1 20 29Z" stroke="#101112" stroke-width="4" fill="white"/><path d="M5 36 38 1 20 28Z" fill="white"/></svg>'
 const google='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285f4" d="M45 24q0-2-.5-4H24v8h12q-1 5-5 7l7 5q7-6 7-16"/><path fill="#34a853" d="M38 40l-7-5c-8 5-16 1-19-7l-7 6q10 18 33 6"/><path fill="#fbbc05" d="M12 28q-1.5-4 0-8l-7-6q-5 10 0 20"/><path fill="#ea4335" d="M5 14l7 6c3-9 13-12 21-6l6-6C28-2 11 2 5 14"/></svg>'
 const records={
  grok:['#101112','white',grok],google:['#fff','',google],ms:['#fff','','<i class="window"></i>'],
  cosmo:['#332460','#d8caff','<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><g transform="rotate(-33 20 20)"><circle cx="20" cy="20" r="11" fill="#cebcff"/><ellipse cx="20" cy="20" rx="19" ry="4" stroke="white" stroke-width="1.8"/><path d="M10 19a10 9 0 0 1 20 0" fill="#cebcff"/></g><path d="M10 3v6M7 6h6" stroke="#fff" stroke-width="2"/></svg>'],
  sw:['#e9efff','#305ae6',icon('code',30)],forge:['#ff623d','#24150b','<i class="flame">F</i>'],
  comap:['#e1e5fa','#31347c','∑'],github:['#191c22','white','GH'],epfl:['#fbeeed','#bf1d28','EP'],twilio:['#fb204d','#fff','⠿'],
  syntax:['#262442','#d0ff69',icon('code',27)],agent:['#e6f2ff','#0b55cf','C'],lfx:['#036496','#fff','LF'],
  mbzuai:['#e0e6f8','#174ad2','M'],sun:['#ffefba','#c46806','☀'],apple:['#191a1b','#fff','<svg viewBox="0 0 40 40" fill="white" aria-hidden="true"><path d="M29 20q-1 5 4 7c-3 7-6 10-9 9q-4-2-8 0C8 38-1 15 11 11c4-2 7 1 9 1q9-4 13 2-4 2-4 6M20 10q-1-7 8-9 0 8-8 9"/></svg>']
 }
 const [bg,fg,body]=records[id]||(['#edf1f4','#284840',icon(id.startsWith('cf')?'code':id.startsWith('dv')?'globe':'cap',25)])
 return '<span class="logo" style="background:'+bg+';color:'+fg+'">'+body+'</span>'
}
function radarArt(){
 const rays=Array.from({length:48},(_,i)=>'<path d="M0 -'+(i%4?193:30)+'V-205" transform="rotate('+i*7.5+')"/>').join('')
 const rings=[49,99,149,199,249,299].map(r=>'<circle r="'+r+'"/>').join('')
 const dots=[[-78,60],[40,20],[-169,106],[-92,-94],[191,35],[6,-145],[225,-57],[48,91],[-232,-34]].map(([x,y],i)=>'<g transform="translate('+x+' '+y+')"><circle r="11" opacity=".16"/><circle r="'+(i%2?3:4)+'" /><circle r="7" opacity=".28"/></g>').join('')
 return '<svg class="radarsvg" viewBox="0 0 540 260" preserveAspectRatio="xMidYMid slice"><defs><pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".9" fill="#c6ffd4" opacity=".23"/></pattern><linearGradient id="beam" x1="0" x2="1"><stop stop-color="#b9ff54" stop-opacity=".0"/><stop offset="1" stop-color="#c6ff68" stop-opacity=".9"/></linearGradient></defs><rect width="540" height="260" fill="url(#grid)"/><g transform="translate(276 139)"><g fill="none" stroke="#a7eb94" stroke-opacity=".23" stroke-width=".85">'+rings+rays+'</g><g class="sweep"><path d="M0 0 0-238A238 238 0 0 1 206-119Z" fill="url(#beam)" opacity=".65"/><path d="m0 0 206-119" stroke="#c8ff60" stroke-width="1.7"/></g><g fill="#c4ff69">'+dots+'<circle r="17" opacity=".15"/><circle r="7" /><circle r="3" fill="white"/></g></g></svg><span class="sat s1">'+logo('grok')+'</span><span class="sat s2">'+logo('google')+'</span><span class="sat s3">'+logo('ms')+'</span>'
}
