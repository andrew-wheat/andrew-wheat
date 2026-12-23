(() => {
  for (const [layout, id] of [['grid', 'plan'], ['making', 'assembly'], ['longs', 'elevations'], ['cut', 'section'], ['truss-d', 'load-path']]) {
    const el = document.querySelector('.project-story-frame--canteen-' + layout);
    if (el) el.id = id;
  }

  if (location.hash === '#elevations' && !document.getElementById('elevations')) history.replaceState(null, '', '#plan');

  // Make a direct link land on the drawing even if the photographs above it load later.
  const target = document.getElementById(location.hash.slice(1));
  if (target?.className?.includes('project-story-frame--canteen-')) {
    let moved = false;
    const cancel = () => { moved = true; };
    const events = ['wheel', 'keydown', 'touchstart', 'pointerdown'];
    events.forEach(type => window.addEventListener(type, cancel, {once:true, passive:true}));
    const preceding = [...document.querySelectorAll('.project-shell img')].filter(img =>
      img.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING && !img.closest('[hidden]'));
    const images = preceding.map(img => { img.loading = 'eager'; return img.decode(); });
    Promise.allSettled([document.fonts.ready, ...images]).then(() => requestAnimationFrame(() => {
      events.forEach(type => window.removeEventListener(type, cancel));
      if (!moved) target.scrollIntoView({block:'start', behavior:'instant'});
    }));
  }

  // Keep the portfolio's dialog, focus return and Escape behavior for all drawings.
  const dialog = document.querySelector('.project-lightbox');
  const image = dialog?.querySelector('.project-lightbox-image');
  if (!image) return;
  const figure = image.closest('figure');
  const viewport = document.createElement('div');
  viewport.className = 'canteen-viewport';
  function magnify(x = .5, y = .5) {
    const large = viewport.classList.toggle('is-magnified');
    image.setAttribute('aria-label', large ? 'Zoom out' : 'Zoom in');
    image.setAttribute('aria-pressed', String(large));
    function center() {
      viewport.scrollTo({
        left: large ? x * image.clientWidth - viewport.clientWidth / 2 : 0,
        top: large ? y * image.clientHeight - viewport.clientHeight / 2 : 0,
        behavior: 'instant'
      });
    }
    center();
    requestAnimationFrame(() => requestAnimationFrame(center));
  }
  function zoomAt(event) {
    if (event.pointerType==='touch' && viewport.classList.contains('is-magnified') &&
        image.src.endsWith('/canteen-truss-d.svg') && inspect(event,true)) return;
    const bounds = image.getBoundingClientRect();
    magnify((event.clientX - bounds.left) / bounds.width, (event.clientY - bounds.top) / bounds.height);
  }
  function zoomKey(event) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    magnify();
  }
  new MutationObserver(() => {
    const useZoom = dialog.classList.contains('is-open') && image.src.includes('/design-district-canteen/drawings/') && image.src.endsWith('.svg');
    if (useZoom === viewport.isConnected) return;
    figure.classList.toggle('canteen-zoom', useZoom);
    if (useZoom) {
      image.before(viewport);
      viewport.append(image);
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      image.setAttribute('aria-label', 'Zoom in');
      image.setAttribute('aria-pressed', 'false');
      image.addEventListener('click', zoomAt);
      image.addEventListener('keydown', zoomKey);
    } else {
      clearReading();
      viewport.replaceWith(image);
      viewport.classList.remove('is-magnified');
      for (const key of ['tabindex', 'role', 'aria-label', 'aria-pressed']) image.removeAttribute(key);
      image.removeEventListener('click', zoomAt);
      image.removeEventListener('keydown', zoomKey);
    }
  }).observe(dialog, {attributes:true, attributeFilter:['class']});
// The SVG stays a standard portfolio image. Resolve nearby members in its viewBox.
  const diagram = document.querySelector('#load-path > img');
  if (!diagram) return;
  const data = {"w":1266,"h":932,"lines":[["LO01",157.0,841.08,77.05,781.19,8.11],["LO02",77.05,781.19,30.17,658.46,8.39],["LO03",30.17,658.46,101.83,515.05,15.15],["LO04",101.83,515.05,85.59,405.71,34.27],["LO05",85.59,405.71,157.23,268.97,15.35],["LO06",157.23,268.97,252.62,222.29,7.2],["LO07",252.62,222.29,357.64,227.6,8.14],["LO08",357.64,227.6,393.79,161.23,-1.26],["LO09",393.79,161.23,472.25,111.53,-2.55],["LO10",472.25,111.53,560.06,111.16,-2.5],["LO11",560.06,111.16,624.09,145.21,-3.03],["LO12",624.09,145.21,649.53,172.42,-3.82],["LI01",157.0,841.08,158.55,800.82,-32.44],["LI02",158.55,800.82,161.41,713.71,-32.48],["LI03",161.41,713.71,164.63,615.71,-36.91],["LI04",164.63,615.71,168.92,485.05,-61.18],["LI05",168.92,485.05,204.83,451.03,-46.44],["LI06",204.83,451.03,283.63,376.38,-27.69],["LI07",283.63,376.38,368.41,296.06,-22.03],["LI08",368.41,296.06,451.34,259.59,-18.66],["LI09",451.34,259.59,514.59,231.77,-11.74],["LI10",514.59,231.77,570.82,207.04,-7.86],["LI11",570.82,207.04,627.61,182.06,-6.04],["LI12",627.61,182.06,649.53,172.42,-5.6],["LW01",77.05,781.19,158.55,800.82,0.19],["LW02",77.05,781.19,161.41,713.71,-4.7],["LW03",30.17,658.46,161.41,713.71,3.83],["LW04",30.17,658.46,164.63,615.71,-13.95],["LW05",101.83,515.05,164.63,615.71,23.62],["LW06",101.83,515.05,168.92,485.05,-0.76],["LW07",85.59,405.71,168.92,485.05,-42.82],["LW08",85.59,405.71,204.83,451.03,20.17],["LW09",157.23,268.97,204.83,451.03,-20.73],["LW10",157.23,268.97,283.63,376.38,7.75],["LW11",252.62,222.29,283.63,376.38,-9.09],["LW12",252.62,222.29,368.41,296.06,0.15],["LW13",357.64,227.6,368.41,296.06,-7.82],["LW14",357.64,227.6,451.34,259.59,10.51],["LW15",393.79,161.23,451.34,259.59,-7.16],["LW16",393.79,161.23,514.59,231.77,5.98],["LW17",472.25,111.53,514.59,231.77,-4.85],["LW18",472.25,111.53,570.82,207.04,2.72],["LW19",560.06,111.16,570.82,207.04,-2.64],["LW20",560.06,111.16,627.61,182.06,0.69],["LW21",624.09,145.21,627.61,182.06,-0.68],["RO01",1127.61,841.08,1197.87,783.69,8.32],["RO02",1197.87,783.69,1233.06,683.07,8.15],["RO03",1233.06,683.07,1182.35,569.23,12.17],["RO04",1182.35,569.23,1187.35,492.77,30.24],["RO05",1187.35,492.77,1156.9,415.76,21.41],["RO06",1156.9,415.76,1100.42,363.88,17.09],["RO07",1100.42,363.88,1035.84,341.75,22.09],["RO08",1035.84,341.75,1014.45,221.79,3.25],["RO09",1014.45,221.79,914.21,120.59,-1.91],["RO10",914.21,120.59,764.76,103.01,-2.46],["RO11",764.76,103.01,692.01,135.0,-2.6],["RO12",692.01,135.0,649.53,172.42,-2.51],["RI01",1127.61,841.08,1126.12,809.4,-27.46],["RI02",1126.12,809.4,1123.44,739.93,-27.53],["RI03",1123.44,739.93,1120.7,668.91,-31.85],["RI04",1120.7,668.91,1115.69,539.23,-50.66],["RI05",1115.69,539.23,1099.38,516.01,-47.08],["RI06",1099.38,516.01,1064.94,466.98,-37.78],["RI07",1064.94,466.98,1025.07,410.21,-36.46],["RI08",1025.07,410.21,923.67,346.01,-35.08],["RI09",923.67,346.01,824.16,282.99,-18.3],["RI10",824.16,282.99,728.4,222.36,-11.77],["RI11",728.4,222.36,677.32,190.02,-7.93],["RI12",677.32,190.02,649.53,172.42,-6.93],["RW01",1197.87,783.69,1126.12,809.4,0.24],["RW02",1197.87,783.69,1123.44,739.93,-4.62],["RW03",1233.06,683.07,1123.44,739.93,4.3],["RW04",1233.06,683.07,1120.7,668.91,-11.55],["RW05",1182.35,569.23,1120.7,668.91,20.4],["RW06",1182.35,569.23,1115.69,539.23,-4.18],["RW07",1187.35,492.77,1115.69,539.23,-25.38],["RW08",1187.35,492.77,1099.38,516.01,11.85],["RW09",1156.9,415.76,1099.38,516.01,-12.27],["RW10",1156.9,415.76,1064.94,466.98,1.59],["RW11",1100.42,363.88,1064.94,466.98,-1.95],["RW12",1100.42,363.88,1025.07,410.21,-9.01],["RW13",1035.84,341.75,1025.07,410.21,-6.43],["RW14",1035.84,341.75,923.67,346.01,21.34],["RW15",1014.45,221.79,923.67,346.01,-12.12],["RW16",1014.45,221.79,824.16,282.99,9.52],["RW17",914.21,120.59,824.16,282.99,-7.33],["RW18",914.21,120.59,728.4,222.36,5.3],["RW19",764.76,103.01,728.4,222.36,-4.81],["RW20",764.76,103.01,677.32,190.02,1.9],["RW21",692.01,135.0,677.32,190.02,-1.94]]};
  const readout = document.createElement('div');
  readout.className = 'canteen-reading';
  readout.setAttribute('role','status');
  const endpoints = [0,1].map(() => {
    const dot = document.createElement('span');
    dot.className = 'canteen-indicator';
    dot.setAttribute('aria-hidden','true');
    return dot;
  });
  let selected = -1;
  function clearReading() {
    selected = -1;
    for (const el of [readout, ...endpoints]) el.hidden = true;
  }
  clearReading();
  document.body.append(readout, ...endpoints);
  function mapping(el) {
    const b = el.getBoundingClientRect();
    const s = Math.min(b.width/data.w, b.height/data.h);
    return {s, x:b.left+(b.width-data.w*s)/2, y:b.top+(b.height-data.h*s)/2};
  }
  function label(i, map, inPreview) {
    if (i === selected) return;
    const [name, x, y, u, v, force] = data.lines[i];
    const points = [[x,y],[u,v]].map(([a,b])=>[map.x+map.s*a,map.y+map.s*b]);
    const readable = name+'   '+(force<0 ? 'Compression' : 'Tension')+'   '+Math.abs(force).toFixed(2)+'% of bay load';
    selected = i;
    readout.textContent = readable;
    readout.hidden = false;
    const below = map.y + data.h * map.s + 15;
    const previewTop = inPreview ? viewport.getBoundingClientRect().top : 0;
    const top = inPreview ? Math.max(10, previewTop - 34) :
      below < innerHeight - 45 ? below : Math.max(12, map.y - 42);
    readout.style.left = ((innerWidth-readout.offsetWidth)/2)+'px';
    readout.style.top = top+'px';
    points.forEach(([x,y],j)=>{
      const point=endpoints[j];
      const clip = inPreview ? viewport.getBoundingClientRect() : null;
      point.hidden = !!clip && (x < clip.left || x > clip.right || y < clip.top || y > clip.bottom);
      point.style.left=x+'px';
      point.style.top=y+'px';
    });
  }
  function inspect(event, tap=false) {
    if(!tap && event.pointerType==='touch')return;
    const el=event.currentTarget;
    if(!el.src.endsWith('/canteen-truss-d.svg'))return;
    const map=mapping(el);
    const x=(event.clientX-map.x)/map.s, y=(event.clientY-map.y)/map.s;
    let best=-1, threshold=(tap?16:7)/map.s;
    data.lines.forEach(([,a,b,u,v],i)=>{
      const dx=u-a,dy=v-b;
      const t=Math.min(1,Math.max(0,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy)));
      const distance=Math.hypot(x-a-t*dx,y-b-t*dy);
      if(distance<threshold){best=i;threshold=distance;}
    });
    if(best<0)clearReading();
    else label(best,map,el===image);
    return best>=0;
  }
  for (const el of [diagram,image]) {
    el.addEventListener('pointermove',inspect);
    for(const type of ['pointerleave','pointerdown','blur','click'])el.addEventListener(type,clearReading);
  }
  diagram.setAttribute('aria-keyshortcuts','ArrowLeft ArrowRight');
  diagram.setAttribute('aria-label','Frame D gravity study. Left and right arrows inspect member forces. Enter enlarges the diagram.');
  diagram.addEventListener('keydown',e=>{
    if(e.key==='Escape'){clearReading();return;}
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();
    const count=data.lines.length;
    const next=(selected<0 ? (e.key==='ArrowRight'?0:count-1) : (selected+(e.key==='ArrowRight'?1:-1)+count)%count);
    label(next,mapping(diagram));
  });
  document.addEventListener('scroll',clearReading,{capture:true,passive:true});
  window.addEventListener('resize',clearReading);
  window.addEventListener('keydown',e=>{if(e.key==='Escape')clearReading();});

})();
