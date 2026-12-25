// GoatCounter settings: enter your OWN registered site code below, not a password or API token.
(() => {
  const code = 'thontibeeraiah'; // Example: thontibeeraiah (only if you registered that code)
  const label = document.getElementById('visitCount');
  if (!/^[a-z0-9-]+$/i.test(code)) {if(label)label.textContent='Setup required';return;}
  if (location.hostname !== 'thontibeeraiah.github.io' || location.protocol !== 'https:') {if(label)label.textContent='Live site only';return;}
  const base='https://'+code+'.goatcounter.com';
  const tracker=document.createElement('script');tracker.async=true;tracker.dataset.goatcounter=base+'/count';tracker.src='https://gc.zgo.at/count.js';document.head.append(tracker);
  if(!label)return;
  label.textContent='Loading…';
  fetch(base+'/counter/TOTAL.json').then(r=>{if(!r.ok)throw Error('Counter unavailable');return r.json();}).then(data=>{label.textContent=data.count ?? 'Unavailable';}).catch(()=>{label.textContent='Unavailable';});
})();
