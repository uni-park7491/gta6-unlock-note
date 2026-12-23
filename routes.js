// Shared by the static publisher and pushState router. IDs in existing saves never change.
function publicRoutes(data, pages) {
 const paths=new Map([['guide','/'],['all','/guides'],['story','/story'],
  ...Object.keys(window.GTA_UPDATES.sections).map(k=>['bugs-'+k,'/bugs/'+k]),
  ['bugs','/bugs'],['updates','/updates'],['tips','/tips'],['garage','/garage'],
  ['next','/next'],['vehicles','/vehicles'],['outfits','/outfits'],['items','/items'],['hair','/hair'],
  ['containers','/containers'],['collectibles','/collectibles'],['stats','/stats'],['easter-eggs','/easter-eggs'],
  ...pages.map(p=>[p.id,p.path])])
 for(let ch=1;ch<=5;ch++)paths.set('chapter-'+ch,'/chapters/'+ch)
 for(const g of data.guides){
  paths.set(g.id,g.id==='car-street-racer-14'?'/vehicles/tsunami-zorrusso':
   (g.cat==='이동수단'?'/vehicles/':'/guide/')+g.id)
 }
 for(const g of data.story)paths.set(g.id,'/story/'+g.id.replace(/^story-/,''))
 for(const {code,path} of window.VehicleRanks.views.values())paths.set(code,path)
 return paths
}
