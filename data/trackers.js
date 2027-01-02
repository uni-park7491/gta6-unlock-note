// Group by exact model and variant. Unlisted names remain unknown. See checks/tracker-sources.md.
window.VehicleTrackers=(()=>{
 const reports={
  "없음":[
   "Airgator Airboat 09","Airgator Big Game Airboat","Airgator Dr Sheehan's Airboat","Airgator Kowaachobee Airboat",
   "Airgator Naughty Boy Airboat","Airgator Will O' The Wisp Airboat","Albany Buccaneer '65","Albany Cereza Manana",
   "Albany DriveShaft Devanity","Albany Emperor '85","Albany Manana '77","Albany Primo",
   "Albany Sunrise Emperor","Albany Verdant Buccaneer","Annis Hellion '95","Annis Pixel Elegy",
   "Annis Venturas BLVD Elegy '90","Annis Yago's Elegy","B3000 Excavator","BF Bandito '77",
   "BF Beer Buggy Bandito","BF Blood Moon Bandito","BF Greta","BF Injection '73",
   "BF Muckspreader Bandito","BF Sludge Wraith Injection","Benefactor DWNPLY's Schutzen","Benefactor Freddie's Dubsta",
   "Benefactor Nightlight Schafter","Blade 500","Bombora S23 CCS","Bottcher Duster",
   "Bottcher Meteor Duster","Bravado Acid Youga","Bravado Allegiance Dorado","Bravado Aphid",
   "Bravado Bison","Bravado Bison 1800 Police","Bravado Bison 900 '95","Bravado Bogan",
   "Bravado Buffalo '07","Bravado Circles of Hell Youga","Bravado Devil's Rope Gauntlet","Bravado Dorado",
   "Bravado DriveShaft Gauntlet","Bravado DriveShaft Youga","Bravado Elven Queen Youga","Bravado Gator Shack Bison",
   "Bravado Interdimensional Youga","Bravado King of Swing Youga","Bravado Love Fist Youga","Bravado Revenant Gauntlet",
   "Bravado Sojourn","Bravado Sojourn Taxi","Bravado Swamp Blaster","Bravado Third Eye Youga",
   "Bravado Tropic Dawn Youga","Bravado Youga '74","Bravado Youga XL '79","Brute Boxville",
   "Brute Cherry Popper Boxville","Brute Rental Bus","Brute Taco Van","Buckingham Atlantic Volatus",
   "Buckingham Avalanche Supervolito","Buckingham Black Dragon Maverick","Buckingham Dragonfly Volatus","Buckingham Maverick",
   "Buckingham Supervolito","Buckingham Swift","Buckingham Volatus","Calder Ambergris Torlan",
   "Calder Marquis","Calder Shasa","Calder Torlan","Calder Yakuruna",
   "Canis Crawler '82","Canis Gunrunner Kamacho","Canis Mesa","Canis Nancy's Crawler",
   "Cartright Biff","Cartright Hauler","Clarion","Classique Apocalypse Stallion",
   "Classique Emancipator Stallion","Crest Kayak","Decker Crake","Declasse Akane",
   "Declasse Ambulance '90s","Declasse Battler Picador","Declasse Beach Candy Bobcat","Declasse Beer Nuts Yosemite",
   "Declasse Blue Silk Walton","Declasse Bobcat XL '84","Declasse Bugstars Burrito","Declasse Burrito '98",
   "Declasse Caliente Picador","Declasse Cousin Carlo's Akane","Declasse Felipe’s Impaler ’80","Declasse Flamingo Bobcat",
   "Declasse Flower Powered Rancher","Declasse Fruit Outlet Walton","Declasse Ghosts Exposed Parkland","Declasse Granger Taxi",
   "Declasse Gravekeeper Walton","Declasse Impaler '20","Declasse Impaler '80","Declasse Impaler SZ '95",
   "Declasse Martha's Vamos","Declasse Mud Crasher Rancher","Declasse Parkland '71","Declasse Picador '72",
   "Declasse Pink Gin Tulip","Declasse Rancher '86","Declasse Red Apple Orchard Rancher","Declasse Seafoam Picador",
   "Declasse Tap-Tap Walton","Declasse Trippin' Picador","Declasse Truther Burrito","Declasse Tulip M-100 '78",
   "Declasse Vamos '74","Declasse Walton '81","Declasse Yosemite 1500","Del Perro Candyman Scorcher",
   "Del Perro Erode","Del Perro Glacier Erode","Del Perro Midsummer Erode","Del Perro Scorcher",
   "Dingus Nepa","Dinka Ahol Blista","Dinka Blista '85","Dinka Crushed Velvet Double-T",
   "Dinka Donk Verus","Dinka Double-T","Dinka Enduro '72","Dinka Flipside Enduro",
   "Dinka She's All That Blista","Dinka Verus","Dundreary Arcturus '93","Dundreary Sal's Chino",
   "Emperor Moses' Sultan","Emperor Sultan","Endurex Aerobike","Fathom FR36",
   "Gallivanter Big Shot Baller-STD","Gallivanter Pink Sunset Baller","Grotti Cheetah 1010","Grotti Preziosa Cheetah",
   "HVY Airtug","HVY Bulldozer","HVY Wastelander","Hauners Ridgway",
   "Hulls Flatdeck","Hulls Pontoon","Hulls Sea Enchantress","Hulls Seacab",
   "Imponte Blazin' Phoenix","Imponte Bloodbath Phoenix","Imponte Ruiner '82","Imponte Soaring Phoenix",
   "Imponte Turbo Ruiner","Interstate Benson '97","Interstate Yankee '80","Invetero Raul's Coquette Classic",
   "Jack Sheepe Fieldmaster '99","JoBuilt MB2-10","JoBuilt Phantom 1776","JoBuilt Phantom Custom '81",
   "JoBuilt Rubble","Karin Allander","Karin Allander Taxi","Karin Asterope GZ",
   "Karin Bret's Rebel","Karin Busted Cheater Rebel","Karin Cheshire Rebel","Karin Feroci '98",
   "Karin Futo '85","Karin Intruder","Karin Monster Futo","Karin Rebel '84",
   "Karin Trash Rebel","Karin Vivanite","Karin Vivanite Taxi","LCC Avarus",
   "LCC Final Chapter Avarus","LCC Hellraiser Avarus","LCC Midnight Sun Avarus","LCC Monarch Avarus",
   "Lapwing 300-H","Lapwing Black Dragon Mallard","Lapwing Blazing Mallard","Lapwing Kyle's Mallard",
   "Lapwing Mallard","Lapwing Mammatus","Lapwing Pussycat Mammatus","Lapwing Silver Bullet Mallard",
   "Lapwing Stolen Valor 300-H","Lapwing Streamer 216-C","Lifta","Lure Predator Cold Case L35P",
   "Lure Predator L20S","Lure Predator L35P","Lure Predator Rainbow Ripple L20S","MTL CR5013",
   "MTL Dump","MTL Packer","Maibatsu EJ's Sanchez","Maibatsu AudaCity Sanchez","Maibatsu Berserker Sanchez",
   "Maibatsu Boomazoom","Maibatsu Caddy","Maibatsu Caddy '82","Maibatsu Camo Caddy",
   "Maibatsu Celebration Caddy","Maibatsu Cellerica Caddy","Maibatsu Donk Boomazoom","Maibatsu Donk Caddy",
   "Maibatsu Glamor Caddy","Maibatsu Highwayman Sanchez","Maibatsu Independence Boomazoom","Maibatsu Iota",
   "Maibatsu Jackals Sanchez","Maibatsu Lowrider Boomazoom","Maibatsu Lowrider Caddy","Maibatsu Manchez",
   "Maibatsu Memorial Sanchez","Maibatsu Mule","Maibatsu MyWays Manchez","Maibatsu Nugget Boomazoom",
   "Maibatsu Pacific Manchez","Maibatsu Party Girl Penumbra","Maibatsu Partytime Caddy","Maibatsu Penumbra",
   "Maibatsu Penumbra (Paul Walker Tribute)","Maibatsu Pharaoh Sanchez","Maibatsu Pink Champagne Caddy","Maibatsu Punk Putter Caddy",
   "Maibatsu Royal Sanchez","Maibatsu Sanchez","Maibatsu Seashell Boomazoom","Maibatsu Spec Ops Boomazoom",
   "Maibatsu Speedy Boomazoom","Maibatsu Sunset Sanchez","Maibatsu Swampy Sal's Caddy","Maibatsu Sweet Land Caddy",
   "Maibatsu Tactical Caddy","Maibatsu Tropical Manchez","Maibatsu Yesteryear Boomazoom","Mammoth Dodo",
   "Mer-Can Blast","Mer-Can Love Buggy Outlaw","Mer-Can Outlaw","Nagasaki Azalea Street Blazer",
   "Nagasaki Bogskimmer Sea Sparrow","Nagasaki Carbon RS","Nagasaki Chrome Street Blazer","Nagasaki Hung Carbon RS",
   "Nagasaki KD's SFB 1000","Nagasaki Nimbe","Nagasaki Rudolph Tao","Nagasaki SFB 1000",
   "Nagasaki Sea Sparrow","Nagasaki Smokescreen Carbon RS","Nagasaki Street Blazer","Nagasaki Tao",
   "Nagasaki Tormentor Street Blazer","Obey Animus","Obey Tailgater S","Osprey DriveShaft Journey",
   "Osprey Erotic Journey","Osprey Journey '78","Pegassi Raul's Tempesta","Pfister Gentrifier Comet",
   "Pfister Vanessa's Growler","Principe Alvino V1","Principe Burnished Alvino","Principe Emilio's Lectro",
   "Principe Esskey","Principe Lectro","Principe Thicc Esskey","Progen Black Widow Emerus",
   "Reynolds Revival Kit Car","Rugger Cretacean","Rugger Fortune","Rugger Hemming",
   "Rugger Henshaw Rhode","Schyster Born Free Deviant","Schyster Deviant '72","Schyster Flower Child Woodland",
   "Schyster Woodland '85","Seashark Azure","Seashark Hydroblast","Seashark Revolutionary Azure",
   "Seashark Sedna","Seashark Westbound Azure","Shift-E Fan-E","Shitzu Shining Sea Squalo",
   "Shitzu Squalo","Shitzu Street Art Squalo","Shitzu Typhoon Squalo","Sirius Axanthic Transgressor",
   "Sirius Transgressor '67","Speeder 700 GT","Stanley Furrow TC 2350","TH42 Telehandler",
   "Taci Ragno","Truffade Andrew Node's Thrax","Tuff BMX","Tuff Immortal BMX",
   "Tuff Millionaire BMX","Vapid Aleutian","Vapid Anarchist Dominator","Vapid AudaCity Sandking",
   "Vapid Brimstone Golfer","Vapid Citrus Ganado","Vapid Cultivator Sandking","Vapid Dominator",
   "Vapid Dominator '65","Vapid Finns Reclaimer","Vapid Firebug Dominator","Vapid Ganado '70",
   "Vapid Golfer '32","Vapid Grady's Slamvan","Vapid Lowline","Vapid Montagne",
   "Vapid Montagne Pickup","Vapid Montagne XL","Vapid Peppermint Stanier","Vapid Reclaimer '70",
   "Vapid Red Hot Hustler","Vapid Rumpo","Vapid Shrimp and Save Shifter","Vapid Shuttle",
   "Vapid Slamvan '56","Vapid Smuggler Caracara","Vapid Smush! Ganado","Vapid Stanier '98",
   "Vapid Stanier G2","Vapid Survivor Riata","Vapid Taxi","Vapid Truth & Justice Caracara",
   "Vapid Venomous Marshall","Vapid Wyman's Dominator Buggy","Walter Cruiser","Walter Crusher",
   "Walter Ghost Cruiser","Walter Lombike","Western Blood Fever Sovereign","Western Cliffhanger '72",
   "Western Cultist Nightblade","Western DriveShaft Sovereign","Western Emerald Zombie Bobber","Western Magma Cliffhanger",
   "Western Malibu Zombie Bobber","Western Nightblade","Western Obsidian Sovereign","Western Oxygen Zombie Bobber",
   "Western Peacock Sovereign","Western Sandblasted Cliffhanger","Western Searing Zombie Bobber","Western Sovereign 107",
   "Whiffler Airport Bus","Whiffler Bus","Whiffler Dashound","Willard Dr. Bill's Transient",
   "Willard Getaway Grouse","Willard Grouse '92","Willard Thirsty Grouse","Willard Transient",
   "Willard Trotter '95","Übermacht Booty FCR 1000","Übermacht Dogfight FCR","Übermacht FCR 1000",
   "Übermacht Glitterbomb APOC","Übermacht Sentinel '85"
  ],
  "일반":[
   "Albany Booty Bang Cavalcade","Albany Cavalcade XL","Albany Cotton Candy Devanity","Albany Cuban Hermes",
   "Albany Devanity '59","Albany Hermes '50","Albany Narcos Cavalcade","Annis Chameleon Elegy",
   "Annis Drifter Elegy","Annis Elegy '90","Benefactor Fatstaks Dubsta","Benefactor Gilded Dubsta",
   "Benefactor Lagoon Schafter","Benefactor Red Queen Dubsta","Benefactor Schafter S","Benefactor Schafter V12",
   "Benefactor Spritz","Benefactor XLS","Bravado Alpha Bison","Bravado Banshee",
   "Bravado Bison 3800","Bravado Buffalo '19","Bravado Bullion Gauntlet","Bravado Copperheads Gauntlet",
   "Bravado DriveShaft Banshee","Bravado Gauntlet Custom '69","Bravado Gauntlet Hellfire","Bravado Gresley XT",
   "Brute Ambulance","Calder CB69","Calder Dibnah","Calder Dot Matrix Dibnah",
   "Calder Mosaic Dibnah","Calder Ocean Pearl CB69","Canis Kamacho","Classique Rampant Stallion",
   "Classique Stallion '68","Coil Raiden","Declasse Applesauce Bobcat","Declasse Bobcat 500 '55",
   "Declasse Broken Oak Bobcat","Declasse D7700","Declasse Mountain Yosemite","Declasse Yosemite '67",
   "Dinka DIY Chavos","Dinka Sugoi","Dundreary Beast Chino","Dundreary Landstalker XL",
   "Dundreary Landstalker XL Police","Emperor Vectre","Gallivanter Baller","Gallivanter Baller ST-D",
   "Grotti Dolce Vita RSX","Imponte Phoenix '77","Invetero Coquette","Invetero Coquette '64",
   "Invetero Oubliette Coquette","Invetero Spiderweb Coquette","MTL Pumper","Maibatsu Blue Drake Penumbra",
   "Obey 8F Drafter","Ocelot Bloodless Jugular","Ocelot Jugular","Pfister Astron",
   "Pfister Bubblegum Growler","Pfister Growler","Pfister Hornet Growler","Pfister Pink Licorice Astron",
   "Piccia Dragon Gate Furia","Progen Royal Ruby Emerus","Rugger Rhode","Sirius Holdout Sungrazer",
   "Sirius Springtime Sungrazer","Sirius Sungrazer '61","Vapid Caracara 4×4","Vapid Darkling Dominator",
   "Vapid Dominator ASP","Vapid Dominator Buggy '67","Vapid Dominator GT","Vapid DriveShaft Hustler",
   "Vapid DriveShaft Marshall","Vapid Guardian TX2","Vapid Hustler '32","Vapid Jackals Caracara",
   "Vapid Kinetic Dominator","Vapid Lowline Police","Vapid Marshall","Vapid Murica Dominator",
   "Vapid Old Glory Caracara","Vapid Reclaimer","Vapid Riata","Vapid Riata '70",
   "Vapid Rocket Slamvan","Vapid Sandking XL","Vapid Sandking XT","Willard Lasso '90",
   "Willard Moocher '83","Willard Preacher's Moocher","Übermacht Bareback Cypher","Übermacht Burning Cypher",
   "Übermacht Cypher","Übermacht Pop Art Cypher","Übermacht Rebla GTS"
  ],
  "고급":[
   "Ascot Paragon","Ascot Queen Bee Paragon","Benefactor Schutzen","Brute Police Riot",
   "Buckingham Cellerica Shamal","Buckingham Diamond Jubilee","Buckingham GILF Windsor","Buckingham Gold Scarab Windsor",
   "Buckingham Jubilee","Buckingham Lacewing Maverick","Buckingham Love Fist Shamal","Buckingham Princess Jubilee",
   "Buckingham Windsor Drop","Declasse Granger Police","Declasse Mamba GT '64","Declasse Twinstripe Vigero",
   "Dingus Como","Granforma Tsunami Zorrusso","Grotti Carbonizzare","Grotti Cheetah '95",
   "Grotti Itali RSX","Grotti Status RSX","Interstate Stockade '99","Invetero Coquette D10",
   "Invetero Enforcer Coquette","Invetero Vice Vinyl Coquette","Lapwing Booty Bang Nimbus","Pegassi Dante's Vitello",
   "Pegassi Gold Rope Infernus","Pegassi Gold Rush Tempesta","Pegassi Infernus '96","Pegassi Lipgloss Vitello",
   "Pegassi Lustrous Toros","Pegassi Mojito Tempesta","Pegassi Splattered Vitello","Pegassi Tempesta",
   "Pegassi Toros","Pegassi Valiant Tempesta (Police)","Pfister Buttermilk Comet Retro","Pfister Class Act Comet",
   "Pfister Neon","Piccia Big Cat Furia","Piccia Furia","Progen Honeycomb Emerus",
   "Progen Seaspray Emerus","Truffade Thrax","Western Dirt Rocket Zombie Bobber"
  ],
  "없음 / 고급":[
   "Declasse Endurance Mamba GT","Declasse Granger","Granforma Zorrusso","Western Zombie Bobber"
  ],
  "일반 / 없음":[
   "Albany V-STR","Buckingham Bourbon Windsor","Canis Black Moth Kamacho","Declasse Granger 3600LX",
   "Declasse Tulip '72","Dundreary Cherry Bomb Chino","Pegassi Charred Toros","Progen Purple Drank Emerus",
   "Schyster PMP 700","Vapid Beer Monster Marshall","Vapid Shifter","Vapid Speedo",
   "Vapid Stanier '55"
  ],
  "없음 / 일반":[
   "Albany Teniente Manana","Bravado Bison 1800","Dinka Chavos XS","Dundreary Chino '65",
   "Maibatsu Penumbra FF '97","Übermacht Apoc"
  ],
  "고급 / 없음":[
   "Pegassi Vitello","Pfister Comet '88","Pfister Comet S2","Progen Emerus"
  ],
  "군용":[
   "Bottcher Buzzard","Brute Ripley","Buckingham Valkyrie","Hauners APC",
   "Hauners Cargobob","Hauners P-996 Lazer","Hauners Rhino Tank","Mammoth Patriot '92"
  ],
  "일반 / 고급":[
   "Benefactor Dubsta","Karin Contender"
  ],
  "고급 / 군용":[
   "Hauners Brigade"
  ],
  "고급 / 일반":[
   "Declasse Vigero ZX Convertible","Dingus Garda"
  ],
  "미확인":[
   "Airgator Airboat 09 Police","Bottcher Police Buzzard","Bravado Bison 900 Police '95","Bravado Buffalo Police Cruiser",
   "Bravado Buffalo Pursuit '19","Bravado Gauntlet Interceptor","Buckingham Air Ambulance Maverick","Buckingham News Maverick",
   "Buckingham Police Maverick","Decker Crake Police","Dinka Verus Lifeguard","Interstate Stockade Police '99",
   "Invetero Coquette D10 Pursuit","Lure Predator L35P Police","Rugger Rhode Police","Vapid Montagne Pickup (Lifeguard)",
   "Vapid Montagne Police","Vapid Police Ghost (Stanier LE)","Vapid Stanier G2 Police Cruiser","Vapid Vicki's '65 Dominator",
   "Western Sovereign 107 Police"
  ],
  "항공기용":[
   "Bottcher 015A","Bottcher 020"
  ],
  "고급 / 항공기용":[
   "Buckingham Shamal","Lapwing Nimbus"
  ],
 }
 const types=['없음','일반','고급','군용','항공기용','미확인']
 const byName=new Map()
 for(const [status,names] of Object.entries(reports)){
  for(const name of names){
   if(byName.has(name))throw Error('중복 추적기 정보 '+name)
   byName.set(name,status)
  }
 }

 // A location scan takes precedence over a model. Conflicting lists alone do
 // not establish that both versions spawn. Only documented cases get both filters.
 const examples={
  'Emperor Vectre':['일반 / 고급','일반형은 일반 추적기, 웨이닝 샌즈 차고의 금색 벡터는 고급 추적기로 확인됐어요.'],
  'Declasse Endurance Mamba GT':['없음','와이먼의 복원차 수령 화면 기준이에요.'],
  'Progen Royal Ruby Emerus':['미확인','일반으로 기록한 자료가 있지만 다른 자료와 일치하지 않아요.'],
  'Brute Ambulance':['일반','키 렌토의 해밀턴 클리닉 구급차 기준이에요. 드클라스 구급차와 구분하세요.'],
  "Pfister Comet '88":['고급 / 없음','카프리에서 추적기 없는 차가, 다른 차량에서는 고급이 확인됐어요.'],
  'Bravado Bison 1800':['일반 / 없음','일반 추적기가 달린 차와 없는 차가 모두 보고됐어요.'],
  'Dinka Chavos XS':['일반 / 없음','일반 추적기가 달린 차와 없는 차가 모두 보고됐어요.'],
  'Progen Emerus':['고급 / 없음','베이사이드 주차장 2층은 고급, 글로리아나 키 주차장은 없음 제보가 있어요. 오션 비치 창고는 미확인이에요.'],
  'Pfister Comet S2':['고급 / 없음','일반형은 고급이에요. 겔혼 레이스웨이에서 슈퍼카 경주를 연 뒤 만나는 하드톱은 추적기가 없어요.'],
  'Pegassi Charred Toros':['일반 / 없음','차드 토로스는 일반 추적기가 달린 차와 없는 차가 모두 보고됐어요.'],
  'Albany V-STR':['일반 / 없음','일반형은 일반 추적기예요. 겔혼 경주장 13번 레이스 도색 차량은 추적기가 없었다는 제보가 있어요.'],
  'Vapid Shifter':['일반 / 없음','일반형은 일반 추적기예요. 오토 월드 작업장 사다리 옆 흰 밴은 추적기가 없었던 사례가 있어요.'],
  'Benefactor Dubsta':['일반 / 고급','일반과 고급이 각각 스캔된 사례가 있어요.'],
  'Pegassi Vitello':['고급 / 없음','고급 추적기가 달린 차와 없는 차가 모두 보고됐어요.'],
  'Karin Contender':['일반 / 고급','일반과 고급이 각각 보고됐어요.'],
  'Declasse Vigero ZX Convertible':['일반 / 고급','지붕 개폐 상태로는 구분할 수 없어요. 일반과 고급 모두 보고됐어요.'],
  'Vapid Speedo':['일반 / 없음','도로에서 추적기가 없는 사례가 있고, 일부 차량에는 일반 추적기가 달렸어요.'],
  'Schyster PMP 700':['일반 / 없음','도로에서 추적기가 없는 사례가 있고, 일반 추적기 기록도 있어요.'],
  "Albany Hermes '50":['일반','일반형 기준이에요. 폐차장에서 복원하는 차량의 추적기는 미확인이에요.'],
  'Bravado Banshee':['일반','일반형 기준이에요. 랜디 의뢰 중 선라이즈 프리미엄 오토 전시장에서는 고급이 확인됐어요.'],
  'Invetero Coquette D10':['고급','일반형 기준이에요. 랜디가 지정하는 왁스맨 섬의 차량은 추적기가 없어요.'],
  'Bottcher 020':['항공기용','일부 기체의 스캔에 항공기용으로 표시됐어요.'],
  'Bravado Bison 1800 Police':['없음','마리아나 카운티 도로 공사장의 보안관 도색 픽업에서 확인된 사례예요.']
 }
 for(const name of ['Karin Allander Taxi','Karin Vivanite Taxi','Vapid Taxi','Declasse Granger Taxi','Bravado Sojourn Taxi'])
  examples[name]=['없음','택시 5종의 공통 자료 기준이에요. 차종별 스캔은 아직 확인되지 않았어요.']
 const cartPrimo=['미확인','쇼핑카트 차량의 스캔에서 추적기 칸이 비어 있어요. 현장에서 다시 확인하세요.']
 const variants={
  'ride-itali-rsx-shark':['없음','글로리아나 키 모임에서 스캔한 상어 이빨 도색 차량 기준이에요.'],
  'ride-albany-primo-cart':cartPrimo,
  'car-moses-vamos':['없음','모제스 의뢰 중 그레이슨 차고의 바모스 기준이에요.'],
  'ride-pfister-comet-s2-120':['미확인','파란 120번의 추적기와 키 클로너 필요 여부는 확인되지 않았어요.'],
  'ride-pfister-comet-s2-hardtop':['없음','피트 차고 뒤 노란 29번을 스캔한 결과예요.'],
  'ride-pfister-comet-s2-cabrio-street':['고급','일반형 기준이에요. 경주장 남쪽의 29번 하드톱은 추적기가 없어요.'],
  'ride-declasse-mamba-gt':['고급','일반형 기준이에요. 바이스 바이닐 전시차의 등급은 미확인이에요.'],
  'ride-pegassi-infernus-96':['고급 / 없음','일반형은 고급이에요. 라 펄 트레일러 차량은 추적기가 없다는 제보가 있어요.']
 }
 const points={
  'vehicle-spawn-182':cartPrimo,
  'vehicle-spawn-093':['고급','웨이닝 샌즈 차고의 금색 벡터에서 고급 추적기가 확인됐어요. 일반 모델에는 일반 추적기가 달린 경우도 있어요.'],
  'vehicle-request-011':['고급','랜디 의뢰 중 경찰서 주차장 7층의 인퍼너스 기준이에요.'],
  'vehicle-request-001':['없음','모제스 의뢰 중 그레이슨 차고의 바모스 기준이에요.'],
  'vehicle-spawn-241':['없음','택시 공통 자료 기준이에요. 차종별 스캔은 아직 확인되지 않았어요.'],
  'vehicle-spawn-335':['없음','펠리페의 1980년형 임페일러 기준이에요.'],
  'vehicle-spawn-149':['고급','베이사이드 주차장 2층 창가에서 확인했어요.'],
  'vehicle-spawn-286':['미확인','오션 비치 창고 차량의 추적기는 아직 확인되지 않았어요.'],
  'vehicle-spawn-237':['없음','글로리아나 키 주차장에서 추적기가 없는 차량이 목격됐어요.'],
  'vehicle-spawn-146':['고급','웨이닝 샌즈의 SO SALTY 번호판 차량 기준이에요.'],
  'vehicle-spawn-491':['미확인','경주장 북쪽 주차장의 일반형 목격 지점이에요. 남쪽 피트의 29번과 위치가 달라요.'],
  'vehicle-spawn-279':['없음','겔혼 경주장 13번 레이스 도색 차량의 목격 기록이에요.'],
  'vehicle-spawn-067':['없음','이 지점에서 추적기가 없는 메사가 목격됐어요.'],
  'vehicle-spawn-439':['없음','야영지에서 추적기가 없는 리클레이머가 목격됐어요.'],
  'vehicle-spawn-361':['미확인','공터 옆 폐차장에서 복원하는 차량은 미확인이에요. 일반형은 일반 추적기예요.'],
  'vehicle-request-012':['없음','랜디가 왁스맨 섬에서 가져오라고 지정한 코켓 D10 기준이에요.'],
  'vehicle-request-014':['고급','랜디 의뢰 중 선라이즈 프리미엄 오토 전시장에서 스캔한 밴시 기준이에요.'],
  'vehicle-request-017':['일반','랜디 의뢰에서 스캔한 덥스타 기준이에요.'],
  'vehicle-request-006':['고급','랜디 의뢰에서 스캔한 비텔로 기준이에요.']
 }
 // Some atlas names differ from the spelling in the vehicle book. Only
 // resolve explicitly linked vehicles, never the vehicle parked near a shop pin.
 const linked=new Map()
 for(const g of D.guides){
  const v=D.vehicles.models[D.vehicles.index[g.id]]
  if(!v||!g.mapId||g.areaOnly)continue
  if(!linked.has(g.mapId))linked.set(g.mapId,v)
  else if(linked.get(g.mapId)!==v)linked.set(g.mapId,null)
 }
 const unknown='이 차량의 추적기 정보는 아직 확인되지 않았어요.'
 function get(g,v){
  if(!v&&g)v=D.vehicles.models[D.vehicles.index[g.id]]
  if(!v&&g?.key==='vehicle')v=linked.get(g.mid)
  if(!v&&g?.key!=='vehicle'&&g?.cat!=='이동수단')return null
  const name=v?.en,report=byName.get(name)
  const pin=points[D.field?.retiredPins?.[g?.mid]||g?.mid]||(g?.tracker&&!g.route?.length&&points[g.mapId])
  const example=variants[g?.id]||pin||examples[name]
  let [value,detail]=example||[report||'미확인']
  if(!example&&value.includes(' / ')){
   detail='공개 자료마다 표시가 달라요('+value+').'
   value='미확인'
  }
  const grades=value.split(' / ')
  const grade=grades.length===1?value:'복수'
  const words=grades.map(t=>t+' 추적기').join(' ')
  const label=['없음','미확인','복수'].includes(grade)?'추적기 '+value:value+' 추적기'
  if(!detail)detail=grade==='미확인'?unknown:'차종별 기록이에요. 같은 모델도 차량마다 다를 수 있어요.'
  detail+=' 탑승 전 WAiNK로 스캔하세요.'
  return {grade,grades,value,words,label,detail}
 }
 // Old price blurbs also stated the tracker grade. Keep only trading advice.
 function priceNote(p,scan){
  const note=p?.note||''
  if(!scan)return note
  if(note.startsWith('잠금이 풀려 있어도 일반 추적기'))return ''
  if(/^(일반|고급|군용) 추적기가/.test(note)){
   if(!note.startsWith(scan.grade+' 추적기'))return ''
   return note.replace(/^[^.]+\.\s*/,'')
  }
  return note
 }
 return {get,types,byName,examples,points,priceNote}
})()
