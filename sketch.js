// Leaflet CRS.Simple. Approximate districts and simplified land/transport coordinates.
// Map data from Open GTA 6 Map (fbritoferreira), CC BY 4.0. Geometry simplified and redrawn.
// https://github.com/fbritoferreira/gta6 · https://creativecommons.org/licenses/by/4.0/
// The blue bands are a kernel density plot of reported points, not terrain or roads.
;(function () {
  'use strict'
  const SIZE = 256
  const face = '"Pretendard","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif'
  const major = new Map([
    ['Lake Leonida', '리오나이다 호수'], ['Mount Kalaga National Park', '칼라가산 국립공원'],
    ['Grassrivers', '그래스리버스'], ['Leonida Keys', '리오나이다 키스'], ['Millport', '밀포트'],
    ['Port Vice City', '바이스 시티 항구'], ['Vice City International Airport', '바이스 시티 국제공항'],
    ['Ambrosia Raceway Park', '앰브로시아 레이스웨이'], ['Gellhorn International Raceway', '겔혼 국제 경주장'],
    ['Ocean View Hotel', '오션 뷰 호텔'], ['Vice City Ferris Wheel', '바이스 시티 대관람차'],
    ['Leonida Penitentiary', '리오나이다 교도소'], ['Sahara Arena', '사하라 아레나'],
    ['Fleeca Field', '플리카 필드'], ['Vice City Oceanarium', '바이스 시티 해양 수족관'],
    ['Evergreen Shopping Mall', '에버그린 쇼핑몰'], ['Catalan Key Lighthouse', '카탈란 키 등대'],
    ['Emerald Springs', '에메랄드 스프링스'], ['Capri Concert Hall', '카프리 콘서트홀'],
    ['Belville', '벨빌'], ['Draper Island', '드레이퍼섬'], ['Southwind', '사우스윈드'],
    ['Seven Mile Bridge', '세븐 마일 브리지'], ['Vice City Courthouse', '바이스 시티 법원'],
    ['Macalister Gold Mine', '매캘리스터 금광']
  ])
  const regional = new Set(['Grassrivers','Leonida Keys','Millport','Mount Kalaga National Park','Lake Leonida'])
  const priorities = {building: 2, transport: 3, civic: 4, leisure: 4, shop: 5, food: 5}

  // Index the real coordinates once, in small world cells independent of the current zoom.
  function indexPoints(D) {
    const cells = new Map(), names = []
    const districts = new Set(D.districts.map(d => d.name))
    for (const [id, group, x, y, title] of D.atlas) {
      if (Object.hasOwn(D.field.retiredPins,id)) continue
      if (!Number.isFinite(x) || !Number.isFinite(y)) continue
      const key = Math.floor(y / 10) * 4096 + Math.floor(x / 10)
      if (!cells.has(key)) cells.set(key, [])
      cells.get(key).push([x,y,group === 'building' || group === 'civic'])
      if (!title || districts.has(title) || priorities[group] === undefined) continue
      if (group === 'transport' && !/station|airport|marina|terminal|airfield/i.test(title)) continue
      if (group === 'shop' && /ammun|gun|arms|shoot|weapon/i.test(title)) continue
      const rank = group === 'building' && regional.has(title) ? 0 : major.has(title) ? 1 : priorities[group]
      names.push({x,y, title, label:major.get(title) || title, rank})
    }
    names.sort((a,b) => a.rank-b.rank)
    return {names, query(x,y,s,pad) {
      const out = []
      const l = Math.floor((x-pad)/(10*s)), r = Math.floor((x+SIZE+pad)/(10*s))
      const t = Math.floor((y-pad)/(10*s)), b = Math.floor((y+SIZE+pad)/(10*s))
      for(let j=t; j<=b; j++) for(let i=l; i<=r; i++) {
        const cell = cells.get(j*4096+i)
        if(!cell) continue
        for (const [u,v,p] of cell) {
          const a=u*s-x, b=v*s-y
          if(a>=-pad && a<=SIZE+pad && b>=-pad && b<=SIZE+pad) out.push([a,b,p])
        }
      }
      return out
    }}
  }

  function areas(D) {
    return D.boundaries.map((rings,i) => {
      const path = new Path2D()
      let x0=Infinity, y0=Infinity, x1=-Infinity, y1=-Infinity
      for(const ring of rings) {
        ring.forEach(([x,y],j) => {
          if(j) path.lineTo(x,y)
          else path.moveTo(x,y)
          x0=Math.min(x0,x); y0=Math.min(y0,y); x1=Math.max(x1,x); y1=Math.max(y1,y)
        })
        path.closePath()
      }
      return {path,i,x0,y0,x1,y1}
    })
  }

  // A compact quartic kernel, sampled on a grid anchored to global map pixels.
  // Padded observations make adjacent tiles agree, even where a contour crosses a seam.
  function density(ctx, points, z, radius) {
    if (!points.length) return
    const step=8, N=SIZE/step+1, field=new Float32Array(N*N)
    const r=radius/step, k=1/(r*r)
    for (const [ax,ay] of points) {
      const x=ax/step, y=ay/step
      const a=Math.max(0,Math.ceil(x-r)), b=Math.min(N-1,Math.floor(x+r))
      const e=Math.max(0,Math.ceil(y-r)), f=Math.min(N-1,Math.floor(y+r))
      for(let j=e; j<=f; j++) {
        const V=1-(j-y)*(j-y)*k
        for(let i=a; i<=b; i++) {
          const w=V-(i-x)*(i-x)*k
          if (w>0) field[N*j+i]+=w*w
        }
      }
    }
    const falloff = 0.68 + 15*Math.pow(0.24,z)
    const image=document.createElement('canvas')
    image.width=image.height=N
    const small=image.getContext('2d'), pixels=small.createImageData(N,N)
    for(let i=0;i<field.length;i++) {
      const u=Math.log1p(field[i]/falloff)
      field[i]=u
      pixels.data[i*4]=26
      pixels.data[i*4+1]=95+Math.min(48,13*u)
      pixels.data[i*4+2]=157+Math.min(35,10*u)
      pixels.data[i*4+3]=Math.min(108,u*35)
    }
    small.putImageData(pixels,0,0)
    ctx.drawImage(image,-step/2,-step/2,N*step,N*step)

    // Marching squares. Low-support isolated reports remain dots, without artificial rings.
    ctx.lineWidth=.85
    for(const level of [.54,1.05,1.63,2.22,2.93,3.78]) {
      ctx.beginPath()
      for(let j=0;j<N-1;j++) for(let i=0;i<N-1;i++) {
        const k=i+N*j, a=field[k], b=field[k+1], c=field[k+1+N], d=field[k+N]
        if(level<=Math.min(a,b,c,d) || level>Math.max(a,b,c,d)) continue
        const x=i*step,y=j*step
        let first=true
        function hit(u,v) {if(first)ctx.moveTo(u,v);else ctx.lineTo(u,v); first=!first}
        if((a<level)!==(b<level)) hit(x+step*(level-a)/(b-a),y)
        if((b<level)!==(c<level)) hit(x+step,y+step*(level-b)/(c-b))
        if((c<level)!==(d<level)) hit(x+step*(level-d)/(c-d),y+step)
        if((d<level)!==(a<level)) hit(x,y+step*(level-a)/(d-a))
      }
      ctx.strokeStyle=level>1.6?'rgba(112,208,233,.22)':'rgba(91,180,221,.15)'
      ctx.stroke()
    }
  }

  function grid(ctx,X,Y,s,z) {
    ctx.lineWidth=.7
    for(const spacing of [32,128]) {
      ctx.beginPath()
      for(let i=0;i<=SIZE;i+=spacing) {
        if(spacing===32 && i%128===0) continue
        ctx.moveTo(i,0);ctx.lineTo(i,SIZE)
        ctx.moveTo(0,i);ctx.lineTo(SIZE,i)
      }
      ctx.strokeStyle=spacing===32?'rgba(105,161,212,.06)':'rgba(113,178,229,.15)'
      ctx.stroke()
    }
    ctx.beginPath()
    for(let i=0;i<=SIZE;i+=128) for(let j=0;j<=SIZE;j+=128) {
      ctx.moveTo(i-3,j);ctx.lineTo(i+3,j);ctx.moveTo(i,j-3);ctx.lineTo(i,j+3)
    }
    ctx.strokeStyle='rgba(144,205,241,.36)';ctx.lineWidth=1;ctx.stroke()
    if(z>=3) {
      ctx.fillStyle='rgba(147,200,236,.46)'
      ctx.font='9px ui-monospace,Menlo,monospace'
      ctx.fillText('X '+(X/s)+'   Y '+(Y/s),8,14)
    }
  }

  function drawAreas(ctx,areas,X,Y,s,z) {
    ctx.save()
    ctx.translate(-X,-Y);ctx.scale(s,s);ctx.lineJoin='round'
    for(const {path,i,x0,x1,y0,y1} of areas) {
      if(x1*s<X-10 || x0*s>X+SIZE+10 || y1*s<Y-10 || y0*s>Y+SIZE+10)continue
      const tint=ctx.createLinearGradient(x0,y0,x1,y1)
      tint.addColorStop(0,['#2e719966','#398e9d63','#506f9b64'][i%3])
      tint.addColorStop(1,['#24477555','#15577955','#303e8055'][i%3])
      ctx.fillStyle=tint;ctx.fill(path,'evenodd')
      ctx.strokeStyle='rgba(7,23,48,.7)';ctx.lineWidth=(z<2?2.4:4)/s;ctx.stroke(path)
      ctx.strokeStyle='rgba(117,207,238,.68)';ctx.lineWidth=(z<2?1:1.5)/s;ctx.stroke(path)
      if(z>=2) {
        ctx.save()
        ctx.clip(path,'evenodd')
        ctx.strokeStyle='rgba(125,215,255,.16)';ctx.lineWidth=13/s;ctx.stroke(path)
        ctx.restore()
      }
    }
    ctx.restore()
  }

  // Place text once per zoom level in world space, then paint across tile boundaries.
  function layout(ctx,D,names,opts,z,s) {
    const labels=[], bins=new Map()
    const font=(weight,size)=>weight+' '+size+'px '+face
    function add(x,y,title,sub,rank,silent) {
      const region=rank<0, size=region?(z<=0?12:z<2?14:17):rank===0?13:11.5
      const style=font(region?750:600,size)
      ctx.font=style
      const w=Math.max(ctx.measureText(title).width,sub?sub.length*6.6:0)/2+8
      if(!region && w>108)return
      const h=sub?21:size*.6+3
      const gap=region?4:rank<2?9:14
      const L=x-w-gap,R=x+w+gap,T=y-h-gap,B=y+h+gap
      const cells=[]
      for(let j=Math.floor(T/64); j<=Math.floor(B/64);j++)
        for(let i=Math.floor(L/128);i<=Math.floor(R/128);i++) {
          const k=j*16384+i
          if(bins.get(k)?.some(r=>r.L<R && r.R>L && r.B>T && r.T<B))return
          cells.push(k)
        }
      const record={x,y,title,sub,style,rank,L,R,T,B}
      for(const k of cells) {
        if(!bins.has(k)) bins.set(k,[])
        bins.get(k).push(record)
      }
      if(!silent)labels.push(record)
    }
    const capitals=['Vice City','Port Gellhorn','Ambrosia','Key Lento']
    for(const d of D.districts.slice().sort((a,b)=>Number(capitals.includes(b.name))-Number(capitals.includes(a.name)))) {
      add(d.x*s,d.y*s,d.ko||d.name,z>=2?d.name.toUpperCase():'',-1,opts.districtLabels===false)
    }
    for(const {x,y,title,label,rank} of names) {
      if(z<[0,2,3,4,5,6][rank])continue
      add(x*s,y*s+(rank===0?0:16),label,'',rank,opts.districtLabels===false && regional.has(title))
    }
    return labels
  }

  function text(ctx,labels,X,Y) {
    ctx.lineJoin='round';ctx.textAlign='center';ctx.textBaseline='middle'
    ctx.strokeStyle='rgba(7,20,39,.91)'
    for(const l of labels) {
      if(l.R<X||l.L>X+SIZE||l.B<Y||l.T>Y+SIZE)continue
      const x=l.x-X,y=l.y-Y-(l.sub?7:0)
      ctx.font=l.style;ctx.lineWidth=l.rank<0?5:3.5
      ctx.fillStyle=l.rank<0?'#eff9ff':l.rank===0?'#adcee7':'#95bad6'
      ctx.strokeText(l.title,x,y);ctx.fillText(l.title,x,y)
      if(l.sub) {
        ctx.font='600 10px '+face;ctx.lineWidth=3;ctx.fillStyle='#9cc9e0'
        ctx.strokeText(l.sub,x,y+19);ctx.fillText(l.sub,x,y+19)
      }
    }
  }

  // geo.json contains delta-encoded paths in hundredths of one source map unit.
  // Land polygons keep interior rings. Partition paths to avoid redrawing distant cities.
  function geography(geo) {
    if(!geo)return null
    const layers={}
    for(const kind of ['land','minor','street','main','highway','rail']) {
      const buckets=new Map(), wide=[]
      for(const item of geo[kind] || []) {
        let l=Infinity,t=Infinity,r=-Infinity,b=-Infinity
        const path=new Path2D()
        for(const deltas of kind==='land'?item:[item]) {
          let x=0,y=0
          for(let n=0;n<deltas.length;n+=2) {
            x+=deltas[n];y+=deltas[n+1]
            if(n===0)path.moveTo(x/100,y/100)
            else path.lineTo(x/100,y/100)
            l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y)
          }
          if(kind==='land')path.closePath()
        }
        const a={path,l:l/100,t:t/100,r:r/100,b:b/100}
        if(r-l>6000 || b-t>6000) {wide.push(a);continue}
        for(let i=Math.floor(l/1600);i<=Math.floor(r/1600);i++)
          for(let j=Math.floor(t/1600);j<=Math.floor(b/1600);j++) {
            const key=j*4096+i
            if(!buckets.has(key))buckets.set(key,[])
            buckets.get(key).push(a)
          }
      }
      layers[kind]=(x,y,s)=>{
        const L=(x-6)/s,T=(y-6)/s,R=(x+SIZE+6)/s,B=(y+SIZE+6)/s
        const hit=new Set(wide)
        for(let i=Math.floor(L/16);i<=Math.floor(R/16);i++)
          for(let j=Math.floor(T/16);j<=Math.floor(B/16);j++) {
            const group=buckets.get(j*4096+i)
            if(group)for(const a of group)hit.add(a)
          }
        const path=new Path2D()
        for(const a of hit)if(a.l<=R&&a.r>=L&&a.t<=B&&a.b>=T)path.addPath(a.path)
        return path
      }
    }
    return layers
  }

  function features(ctx,geo,X,Y,s,z,land) {
    ctx.save()
    ctx.translate(-X,-Y);ctx.scale(s,s)
    ctx.lineCap='round';ctx.lineJoin='round'
    if(land) {
      const outline=geo.land(X,Y,s)
      ctx.strokeStyle='#143d5d';ctx.lineWidth=5/s;ctx.stroke(outline)
      ctx.fillStyle='#17314c';ctx.fill(outline,'evenodd')
      ctx.strokeStyle='#39728a';ctx.lineWidth=1/s;ctx.stroke(outline)
    } else {
      function road(name,color,width,casing=0) {
        const p=geo[name](X,Y,s)
        if(casing) {
          ctx.lineWidth=(width+casing)/s;ctx.strokeStyle='#142b48';ctx.stroke(p)
        }
        ctx.lineWidth=width/s;ctx.strokeStyle=color;ctx.stroke(p)
      }
      if(z>=3) road('minor','#48657c',.7+.26*(z-3))
      if(z>=2) road('street','#537392',.68+.4*(z-2),z>=4?1.1:0)
      if(z>=1) road('main','#7397b3',.7+.43*(z-1),z>=3?1.45:0)
      road('highway','#a4c8dc',1+.52*z,z>=2?1.85:1)
      if(z>=3){
        ctx.setLineDash([3/s,3/s])
        road('rail','#b1a7d5',1.35)
      }
    }
    ctx.restore()
  }

  window.createSketchLayer = function createSketchLayer(D,options={}) {
    const index=indexPoints(D), polygons=areas(D), labels=new Map(), geo=geography(D.geo)
    const tileLayer = L.gridLayer({tileSize:SIZE,noWrap:true,minZoom:-1,maxZoom:7,
      minNativeZoom:0,maxNativeZoom:6,keepBuffer:1,updateWhenIdle:true})
    tileLayer.createTile=function(coords) {
      const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d',{alpha:false})
      const ratio=Math.min(2,Math.ceil(window.devicePixelRatio||1))
      canvas.width=canvas.height=SIZE*ratio
      canvas.setAttribute('aria-hidden','true')
      ctx.scale(ratio,ratio)
      const X=coords.x*SIZE, Y=coords.y*SIZE, z=coords.z, s=Math.pow(2,z)
      const radius=32+Math.min(16,z*4)
      ctx.fillStyle='#0b182d';ctx.fillRect(0,0,SIZE,SIZE)
      const points=index.query(X,Y,s,radius+2)
      if(geo) features(ctx,geo,X,Y,s,z,true)
      ctx.globalAlpha=geo?.46:1
      density(ctx,points,z,radius)
      ctx.globalAlpha=geo?.65:1
      drawAreas(ctx,polygons,X,Y,s,z)
      grid(ctx,X,Y,s,z)
      ctx.globalAlpha=1
      if(geo) features(ctx,geo,X,Y,s,z,false)
      if(options.hideLabels)return canvas
      const r=z<2?.78:z<4?1.08:1.55
      ctx.fillStyle=z<2?'rgba(132,199,232,.41)':'rgba(130,193,229,.58)'
      for (const [x,y,landmark] of points) {
        if(x<-4||x>SIZE+4||y<-4||y>SIZE+4)continue
        if(landmark && z>=3) {
          ctx.strokeStyle='rgba(154,216,236,.73)';ctx.lineWidth=1.2
          ctx.strokeRect(x-2.6,y-2.6,5.2,5.2)
        } else ctx.fillRect(x-r,y-r,2*r,2*r)
      }
      if(!labels.has(z))labels.set(z,layout(ctx,D,index.names,options,z,s))
      text(ctx,labels.get(z),X,Y)
      return canvas
    }
    return tileLayer
  }
})()
