// Design references for search, not trim or licensing claims. See checks/real-car-sources.md.
// Keys use the full English vehicle identity so reordering the catalog cannot change a match.
;(()=>{
 const groups=[
  ["포르쉐 Porsche 포르셰 폴쉐", [
   ["718 카이맨","718 Cayman 케이맨 카이만 카이맨",["Pfister Vanessa's Growler","Pfister Hornet Growler","Pfister Bubblegum Growler","Pfister Growler"]],
   ["911 터보 (930)","911 Turbo 930 공랭식911 구일일",["Pfister Buttermilk Comet Retro","Pfister Class Act Comet"]],
   ["911 터보 (930)","911 Turbo 930 RWB 911RWB 930RWB 공랭식911 구일일",["Pfister Comet '88"]],
   ["911 터보 S 카브리올레","911 Turbo S Cabriolet 카브리오 구일일",["Pfister Gentrifier Comet","Pfister Comet S2"]],
   ["마칸","Macan",["Pfister Pink Licorice Astron","Pfister Astron"]],
   ["타이칸","Taycan",["Pfister Neon"]],
  ]],
  ["페라리 Ferrari", [
   ["SF90 스트라달레","SF90 Stradale 에스에프90",["Grotti Dolce Vita RSX","Grotti Status RSX","Grotti Itali RSX"]],
   ["테스타로사","Testarossa 테스타로싸 테스타로자",["Grotti Cheetah 1010","Grotti Preziosa Cheetah","Grotti Cheetah '95"]],
   ["캘리포니아","California",["Grotti Carbonizzare"]],
   ["458 이탈리아","458 Italia",["Grotti Carbonizzare"]],
  ]],
  ["람보르기니 Lamborghini 람보", [
   ["우루스","Urus 우르스 우루쓰 우르쓰",["Pegassi Lustrous Toros","Pegassi Charred Toros","Pegassi Toros"]],
   ["아벤타도르","Aventador 아벤타도어 아벤타도르",["Pegassi Dante's Vitello","Pegassi Splattered Vitello","Pegassi Lipgloss Vitello","Pegassi Vitello"]],
   ["디아블로","Diablo",["Pegassi Gold Rope Infernus","Pegassi Infernus '96"]],
   ["우라칸","Huracan Huracán 후라칸 우라칸에보",["Pegassi Raul's Tempesta","Pegassi Mojito Tempesta","Pegassi Gold Rush Tempesta","Pegassi Valiant Tempesta (Police)","Pegassi Tempesta"]],
  ]],
  ["벤츠 Mercedes-Benz 메르세데스벤츠 메르세데스 Benz Mercedes 메르세데스-벤츠", [
   ["G클래스","G-Class 지바겐 G바겐 지바건 지바겐G63 지왜건 지웨건 지와겐 지클래스 G-Wagon G-Wagen G63 AMG G63AMG AMGG63 겔렌데바겐",["Benefactor Freddie's Dubsta","Benefactor Fatstaks Dubsta","Benefactor Gilded Dubsta","Benefactor Red Queen Dubsta","Benefactor Dubsta"]],
   ["C클래스","C-Class W205 씨클래스",["Benefactor Lagoon Schafter","Benefactor Nightlight Schafter","Benefactor Schafter S"]],
   ["GL클래스","GL Class",["Benefactor XLS"]],
   ["스프린터","Sprinter",["Benefactor Spritz"]],
   ["비전 마이바흐 6","Vision Mercedes-Maybach 6 Maybach 마이바흐",["Benefactor DWNPLY's Schutzen","Benefactor Schutzen"]],
   ["브라부스 E V12","Brabus E V12 브라버스 E클래스 E-Class",["Benefactor Schafter V12"]],
  ]],
  ["아우디 Audi", [
   ["RS5 쿠페","RS5 Coupe 알에스5",["Obey 8F Drafter"]],
   ["RS3 세단","RS3 Sedan 알에스3",["Obey Tailgater S"]],
   ["RS7","RS7 A7 알에스7",["Obey Animus"]],
   ["Q8","Q8",["Pegassi Lustrous Toros","Pegassi Charred Toros","Pegassi Toros"]],
  ]],
  ["쉐보레 Chevrolet 쉐보래 시보레 쉐비 셰비 Chevy", [
   ["3100","3100 태스크포스 Taskforce",["Declasse Bobcat 500 '55"]],
   ["카마로","Camaro 까마로 카마로SS",["Declasse Twinstripe Vigero","Declasse Vigero ZX Convertible","Imponte Blazin' Phoenix","Imponte Soaring Phoenix","Imponte Bloodbath Phoenix","Imponte Phoenix '77","Imponte Turbo Ruiner","Imponte Ruiner '82"]],
   ["콜벳 C8","Corvette C8 콜배트 코르벳 코벳 콜벳스팅레이 스팅레이 Stingray",["Invetero Vice Vinyl Coquette","Invetero Enforcer Coquette","Invetero Coquette D10","Invetero Coquette D10 Pursuit"]],
   ["콜벳 C7","Corvette C7 코르벳 코벳 스팅레이 Stingray",["Invetero Coquette"]],
   ["콜벳 C2","Corvette C2 코르벳 코벳",["Invetero Spiderweb Coquette","Invetero Oubliette Coquette","Invetero Coquette '64","Invetero Raul's Coquette Classic"]],
   ["임팔라","Impala",["Declasse Felipe’s Impaler ’80","Declasse Impaler '80","Declasse Impaler '20","Declasse Impaler SZ '95"]],
   ["서버번","Suburban 서버반 서버밴",["Declasse Granger 3600LX","Declasse Granger","Declasse Flower Powered Rancher","Declasse Mud Crasher Rancher","Declasse Red Apple Orchard Rancher","Declasse Rancher '86","Declasse Granger Police","Declasse Granger Taxi"]],
   ["실버라도","Silverado 실버라두",["Declasse Beer Nuts Yosemite","Declasse Yosemite 1500"]],
   ["노바","Nova",["Declasse Martha's Vamos","Declasse Vamos '74"]],
   ["C10","C10",["Declasse Mountain Yosemite","Declasse Yosemite '67"]],
   ["C/K","C/K",["Declasse Beach Candy Bobcat","Declasse Flamingo Bobcat","Declasse Bobcat XL '84"]],
   ["엘 카미노","El Camino 엘카미노",["Declasse Caliente Picador","Declasse Battler Picador","Declasse Trippin' Picador","Declasse Seafoam Picador","Declasse Picador '72"]],
   ["말리부","Malibu",["Declasse Pink Gin Tulip","Declasse Tulip M-100 '78"]],
   ["셰빌 말리부","Chevelle Malibu 쉐빌",["Declasse Tulip '72"]],
   ["코디악","Kodiak",["Declasse D7700"]],
   ["S-10","S-10",["Declasse Gravekeeper Walton","Declasse Blue Silk Walton","Declasse Tap-Tap Walton","Declasse Fruit Outlet Walton","Declasse Walton '81"]],
   ["익스프레스","Express",["Declasse Truther Burrito","Declasse Bugstars Burrito","Brute Rental Bus","Declasse Burrito '98","Vapid Speedo"]],
   ["소닉","Sonic 아베오",["Declasse Cousin Carlo's Akane","Declasse Akane"]],
  ]],
  ["BMW 비엠더블유 비엠더블류 비엠 비머", [
   ["M3 E30","E30 M3",["Übermacht Sentinel '85"]],
   ["M2 F87","F87 M2",["Übermacht Burning Cypher","Übermacht Bareback Cypher","Übermacht Pop Art Cypher","Übermacht Cypher"]],
   ["M6 E63","E63 M6",["Übermacht Glitterbomb APOC","Übermacht Apoc"]],
   ["R100","R100",["Übermacht Booty FCR 1000","Übermacht FCR 1000","Übermacht Dogfight FCR"]],
   ["X5","X5",["Übermacht Rebla GTS"]],
  ]],
  ["닛산 Nissan 니산", [
   ["스카이라인 GT-R","Skyline GT-R GTR R32 R33 스카이라인GTR 스카이라인R33",["Annis Pixel Elegy","Annis Yago's Elegy","Annis Chameleon Elegy","Annis Drifter Elegy","Annis Venturas BLVD Elegy '90","Annis Elegy '90"]],
   ["패트롤","Patrol 사파리",["Annis Hellion '95"]],
  ]],
  ["토요타 Toyota 도요타", [
   ["AE86 레빈","AE86 Levin 하치로쿠 86 이니셜D",["Karin Monster Futo","Karin Futo '85"]],
   ["캠리","Camry",["Karin Asterope GZ"]],
   ["하이럭스","Hilux 하이룩스",["Karin Busted Cheater Rebel","Karin Bret's Rebel","Karin Cheshire Rebel","Karin Trash Rebel","Karin Rebel '84"]],
   ["라브4","RAV4 라브포",["Karin Allander","Karin Allander Taxi"]],
   ["시에나","Sienna",["Karin Vivanite","Karin Vivanite Taxi"]],
   ["툰드라","Tundra",["Karin Contender"]],
  ]],
  ["미쓰비시 Mitsubishi 미츠비시 미쯔비시", [
   ["이클립스","Eclipse",["Maibatsu Blue Drake Penumbra","Maibatsu Penumbra FF '97","Maibatsu Penumbra (Paul Walker Tribute)","Maibatsu Party Girl Penumbra","Maibatsu Penumbra"]],
   ["후소 캔터","Fuso Canter",["Maibatsu Mule"]],
   ["랜서 에볼루션 VI","Lancer Evolution VI 란에보 랜에보 란서 에보6",["Emperor Moses' Sultan","Emperor Sultan"]],
  ]],
  ["스바루 Subaru", [
   ["임프레자","Impreza 임프레사",["Emperor Moses' Sultan","Emperor Sultan"]],
  ]],
  ["렉서스 Lexus", [
   ["IS","IS",["Emperor Moses' Sultan","Emperor Sultan"]],
   ["GS300","GS300",["Karin Feroci '98"]],
   ["RC F","RC F",["Emperor Vectre"]],
  ]],
  ["혼다 Honda", [
   ["어코드","Accord",["Dinka DIY Chavos","Dinka Chavos XS"]],
   ["CBR","CBR",["Dinka Crushed Velvet Double-T","Dinka Double-T"]],
   ["CR-X","CRX",["Dinka Ahol Blista","Dinka She's All That Blista","Dinka Blista '85"]],
   ["시빅 타입 R","Civic Type R FK8 시빅타입알",["Dinka Sugoi"]],
   ["XL350","XL350",["Dinka Flipside Enduro","Dinka Enduro '72"]],
  ]],
  ["포드 Ford", [
   ["머스탱","Mustang 무스탕",["Vapid Anarchist Dominator","Vapid Dominator '65","Vapid Wyman's Dominator Buggy","Vapid Dominator Buggy '67","Vapid Vicki's '65 Dominator","Vapid Firebug Dominator","Vapid Dominator"]],
   ["머스탱 GT","Mustang GT 무스탕",["Vapid Dominator GT"]],
   ["머스탱 SVT 코브라 R","Mustang SVT Cobra R",["Vapid Murica Dominator","Vapid Kinetic Dominator","Vapid Darkling Dominator","Vapid Dominator ASP"]],
   ["F-150 랩터","F-150 Raptor 렙터",["Vapid Smuggler Caracara","Vapid Jackals Caracara","Vapid Old Glory Caracara","Vapid Truth & Justice Caracara","Vapid Caracara 4×4","Karin Contender"]],
   ["F시리즈","F-Series",["Vapid Rocket Slamvan","Vapid Grady's Slamvan","Vapid Slamvan '56","Vapid Finns Reclaimer","Vapid Reclaimer '70"]],
   ["슈퍼 듀티","Super Duty",["Vapid AudaCity Sandking","Vapid Sandking XL","Vapid Cultivator Sandking","Vapid DriveShaft Marshall","Vapid Venomous Marshall","Vapid Beer Monster Marshall","Vapid Marshall","Vapid Sandking XT"]],
   ["1932 쿠페","1932 Coupe 포드쿠페",["Vapid Red Hot Hustler","Vapid DriveShaft Hustler","Vapid Hustler '32"]],
   ["토러스","Taurus",["Vapid Lowline","Vapid Lowline Police"]],
   ["레인저","Ranger",["Vapid Reclaimer"]],
   ["브롱코","Bronco",["Vapid Survivor Riata","Vapid Riata '70","Vapid Riata"]],
   ["크라운 빅토리아","Crown Victoria 크라운빅",["Vapid Peppermint Stanier","Vapid Stanier '98","Vapid Stanier G2","Vapid Stanier G2 Police Cruiser","Vapid Taxi","Vapid Police Ghost (Stanier LE)"]],
   ["E시리즈","E-Series",["Vapid Rumpo"]],
   ["이코노라인","Econoline 에코노라인 E시리즈 E-Series",["Bravado Interdimensional Youga","Bravado King of Swing Youga","Bravado Third Eye Youga","Bravado Love Fist Youga","Bravado Youga '74"]],
   ["익스페디션","Expedition",["Vapid Aleutian"]],
   ["익스플로러","Explorer",["Vapid Montagne XL","Vapid Montagne","Vapid Montagne Police"]],
   ["익스플로러 스포츠 트랙","Explorer Sport Trac",["Vapid Montagne Pickup","Vapid Montagne Pickup (Lifeguard)"]],
   ["페어레인","Fairlane",["Albany Verdant Buccaneer","Albany Buccaneer '65","Vapid Stanier '55"]],
   ["랜체로","Ranchero",["Vapid Citrus Ganado","Vapid Smush! Ganado","Vapid Ganado '70"]],
   ["트랜짓","Transit 트랜지트",["Vapid Shuttle","Vapid Shrimp and Save Shifter","Vapid Shifter"]],
  ]],
  ["닷지 Dodge", [
   ["챌린저","Challenger 챌린져",["Bravado Bullion Gauntlet","Bravado Revenant Gauntlet","Bravado DriveShaft Gauntlet","Bravado Gauntlet Custom '69"]],
   ["챌린저 SRT 데몬","Challenger SRT Demon 챌린져",["Bravado Devil's Rope Gauntlet","Bravado Copperheads Gauntlet","Bravado Gauntlet Hellfire","Bravado Gauntlet Interceptor"]],
   ["차저","Charger 챠저",["Bravado Buffalo '07","Bravado Buffalo '19","Bravado Buffalo Police Cruiser","Bravado Buffalo Pursuit '19"]],
   ["듀랑고","Durango 두랑고",["Bravado Allegiance Dorado","Bravado Dorado","Bravado Gresley XT"]],
   ["그랜드 캐러밴","Grand Caravan 카라반",["Bravado Sojourn","Bravado Sojourn Taxi"]],
   ["램","Ram 닷지램",["Bravado Gator Shack Bison","Bravado Bison 900 '95","Bravado Bison","Bravado Bison 900 Police '95"]],
   ["램 밴","Ram Van",["Bravado DriveShaft Youga","Bravado Elven Queen Youga","Bravado Acid Youga","Bravado Tropic Dawn Youga","Bravado Circles of Hell Youga","Bravado Youga XL '79"]],
   ["바이퍼","Viper",["Bravado DriveShaft Banshee","Bravado Banshee"]],
  ]],
  ["램 Ram", [
   ["1500","1500 닷지램1500",["Bravado Alpha Bison","Bravado Bison 1800","Bravado Bison 1800 Police"]],
   ["3500","3500 닷지램3500",["Bravado Bison 3800"]],
  ]],
  ["폰티악 Pontiac 폰티액", [
   ["파이어버드 트랜스 앰","Firebird Trans Am 파이어버드 트랜스암 불새",["Imponte Blazin' Phoenix","Imponte Soaring Phoenix","Imponte Bloodbath Phoenix","Imponte Phoenix '77","Imponte Turbo Ruiner","Imponte Ruiner '82"]],
   ["보네빌","Bonneville",["Albany Primo"]],
  ]],
  ["캐딜락 Cadillac 카딜락", [
   ["에스컬레이드 V","Escalade-V 에스칼레이드",["Albany Narcos Cavalcade","Albany Booty Bang Cavalcade","Albany Cavalcade XL"]],
   ["CTS-V","CTS-V",["Albany V-STR"]],
   ["엘도라도","Eldorado",["Albany DriveShaft Devanity","Albany Cotton Candy Devanity","Albany Devanity '59"]],
   ["드빌","Sedan de Ville",["Albany Sunrise Emperor","Albany Emperor '85"]],
  ]],
  ["지프 Jeep 짚", [
   ["랭글러","Wrangler 렝글러",["Canis Mesa"]],
   ["크루 치프 715","Crew Chief 715",["Canis Black Moth Kamacho","Canis Gunrunner Kamacho","Canis Kamacho"]],
   ["스크램블러","Scrambler CJ8",["Canis Nancy's Crawler","Canis Crawler '82"]],
  ]],
  ["테슬라 Tesla", [
   ["모델 S","Model S 모델에스",["Coil Raiden"]],
  ]],
  ["맥라렌 McLaren 멕라렌", [
   ["세나","Senna",["Progen Black Widow Emerus","Progen Seaspray Emerus","Progen Honeycomb Emerus","Progen Purple Drank Emerus","Progen Royal Ruby Emerus","Progen Emerus"]],
  ]],
  ["부가티 Bugatti 부가띠", [
   ["디보","Divo",["Truffade Andrew Node's Thrax","Truffade Thrax"]],
  ]],
  ["롤스로이스 Rolls-Royce 롤스", [
   ["컬리넌","Cullinan 컬리난",["Buckingham Diamond Jubilee","Buckingham Princess Jubilee","Buckingham Jubilee"]],
   ["고스트","Ghost",["Buckingham Gold Scarab Windsor","Buckingham Bourbon Windsor","Buckingham GILF Windsor"]],
   ["던","Dawn",["Buckingham Gold Scarab Windsor","Buckingham Bourbon Windsor","Buckingham GILF Windsor","Buckingham Windsor Drop"]],
  ]],
  ["벤틀리 Bentley", [
   ["컨티넨탈 GT","Continental GT 콘티넨탈",["Ascot Queen Bee Paragon","Ascot Paragon"]],
  ]],
  ["랜드로버 Land-Rover", [
   ["레인지로버","Range Rover 렌지로버",["Gallivanter Big Shot Baller-STD","Gallivanter Baller ST-D"]],
   ["레인지로버 이보크","Range Rover Evoque 렌지로버",["Gallivanter Pink Sunset Baller","Gallivanter Baller"]],
   ["레인지로버 스포츠","Range Rover Sport 렌지로버스포츠",["Gallivanter Pink Sunset Baller","Gallivanter Baller"]],
  ]],
  ["재규어 Jaguar", [
   ["XE SV 프로젝트 8","XE SV Project 8",["Ocelot Bloodless Jugular","Ocelot Jugular"]],
  ]],
  ["폭스바겐 Volkswagen VW", [
   ["제타","Jetta",["BF Greta"]],
   ["바하 버그","Baja Bug 비틀 Beetle",["BF Sludge Wraith Injection","BF Injection '73"]],
  ]],
  ["애스턴마틴 Aston-Martin 애스톤마틴 아스톤마틴", [
   ["V12 자가토","V12 Zagato",["Grotti Carbonizzare"]],
  ]],
  ["피닌파리나 Pininfarina", [
   ["바티스타","Battista",["Piccia Dragon Gate Furia","Piccia Big Cat Furia","Piccia Furia"]],
  ]],
  ["이탈디자인 Italdesign", [
   ["제로우노","Zerouno",["Granforma Tsunami Zorrusso","Granforma Zorrusso"]],
  ]],
  ["크라이슬러 Chrysler", [
   ["300","300 300C",["Schyster PMP 700"]],
   ["르바론","LeBaron",["Schyster Flower Child Woodland","Schyster Woodland '85"]],
   ["세브링","Sebring",["Bravado Bogan"]],
  ]],
  ["링컨 Lincoln", [
   ["컨티넨탈","Continental",["Dundreary Beast Chino","Dundreary Sal's Chino","Dundreary Cherry Bomb Chino","Dundreary Chino '65"]],
   ["마크 VIII","Mark VIII",["Dundreary Arcturus '93"]],
   ["내비게이터","Navigator 네비게이터",["Dundreary Landstalker XL","Dundreary Landstalker XL Police"]],
  ]],
  ["인피니티 Infiniti", [
   ["G35","G35",["Fathom FR36"]],
   ["Q45","Q45",["Karin Intruder"]],
  ]],
  ["뷰익 Buick", [
   ["에스테이트","Estate",["Declasse Ghosts Exposed Parkland","Declasse Parkland '71"]],
   ["르세이버","LeSabre",["Albany Teniente Manana","Albany Cereza Manana","Albany Manana '77"]],
   ["리어타","Reatta",["Willard Lasso '90"]],
   ["리갈","Regal",["Willard Transient","Willard Dr. Bill's Transient"]],
   ["스카이락","Skylark",["Willard Getaway Grouse","Willard Thirsty Grouse","Willard Grouse '92"]],
  ]],
  ["허드슨 Hudson", [
   ["호넷","Hornet 허드슨호넷 닥허드슨",["Albany Hermes '50"]],
  ]],
  ["머큐리 Mercury", [
   ["코멧","Comet",["Sirius Holdout Sungrazer","Sirius Springtime Sungrazer","Sirius Sungrazer '61"]],
   ["쿠거","Cougar",["Sirius Axanthic Transgressor","Sirius Transgressor '67"]],
   ["에이트","Eight 머큐리8",["Albany Cuban Hermes","Albany Hermes '50"]],
  ]],
  ["셸비 Shelby 쉘비", [
   ["데이토나 쿠페","Daytona Coupe",["Declasse Endurance Mamba GT","Declasse Mamba GT '64"]],
  ]],
  ["허머 Hummer 험머", [
   ["H1","H1",["Mammoth Patriot '92"]],
  ]],
  ["올즈모빌 Oldsmobile", [
   ["커틀라스","Cutlass",["Classique Emancipator Stallion","Classique Apocalypse Stallion","Classique Rampant Stallion","Classique Stallion '68"]],
  ]],
  ["AMC 아메리칸모터스", [
   ["재블린","Javelin",["Schyster Born Free Deviant","Schyster Deviant '72"]],
  ]],
  ["할리데이비슨 Harley-Davidson 할리 Harley", [
   ["나이트 로드 스페셜","Night Rod Special",["Western Cultist Nightblade","Western Nightblade"]],
   ["다이나 스트리트 밥","Dyna Street Bob 스트리트밥",["Western Cultist Nightblade","Western Nightblade"]],
   ["로드킹","Road King",["Western Obsidian Sovereign","Western Blood Fever Sovereign","Western Peacock Sovereign","Western DriveShaft Sovereign","Western Sovereign 107","Western Sovereign 107 Police"]],
   ["XR750","XR750",["Western Sandblasted Cliffhanger","Western Cliffhanger '72","Western Magma Cliffhanger"]],
   ["팻 밥","Fat Bob",["Western Emerald Zombie Bobber","Western Searing Zombie Bobber","Western Dirt Rocket Zombie Bobber","Western Oxygen Zombie Bobber","Western Malibu Zombie Bobber","Western Zombie Bobber"]],
   ["아이언 883","Iron 883",["Western Emerald Zombie Bobber","Western Searing Zombie Bobber","Western Dirt Rocket Zombie Bobber","Western Oxygen Zombie Bobber","Western Malibu Zombie Bobber","Western Zombie Bobber"]],
  ]],
  ["두카티 Ducati 듀카티", [
   ["1199","1199 파니갈레1199",["Nagasaki Hung Carbon RS","Nagasaki Smokescreen Carbon RS","Nagasaki Carbon RS"]],
   ["파니갈레 V2","Panigale V2",["Principe Burnished Alvino","Principe Alvino V1"]],
   ["스크램블러","Scrambler",["Principe Thicc Esskey","Principe Esskey"]],
   ["스트리트파이터 S","Streetfighter S",["Principe Emilio's Lectro","Principe Lectro"]],
  ]],
  ["야마하 Yamaha", [
   ["YZ450F","YZ450F",["Maibatsu Highwayman Sanchez","Maibatsu AudaCity Sanchez","Maibatsu Berserker Sanchez","Maibatsu Memorial Sanchez","Maibatsu Royal Sanchez","Maibatsu Pharaoh Sanchez","Maibatsu Jackals Sanchez","Maibatsu Sunset Sanchez","Maibatsu Sanchez"]],
   ["BWs 125","BWs 125",["Nagasaki Nimbe"]],
   ["YFZ450","YFZ450",["Nagasaki Chrome Street Blazer","Nagasaki Azalea Street Blazer","Nagasaki Tormentor Street Blazer","Nagasaki Street Blazer"]],
  ]],
  ["KTM 케이티엠", [
   ["500cc","500cc",["Maibatsu Pacific Manchez","Maibatsu MyWays Manchez","Maibatsu Tropical Manchez","Maibatsu Manchez"]],
  ]],
  ["스즈키 Suzuki", [
   ["GSX-R1000","GSXR1000",["Nagasaki KD's SFB 1000","Nagasaki SFB 1000"]],
  ]],
  ["베스파 Vespa", [
   ["LX","LX",["Taci Ragno"]],
  ]],
  ["폴라리스 Polaris", [
   ["스포츠맨 MV850","Sportsman MV850",["Dinka Donk Verus","Dinka Verus","Dinka Verus Lifeguard"]],
   ["레인저","Ranger",["Mer-Can Blast"]],
  ]],
  ["캔암 Can-Am", [
   ["매버릭 X3","Maverick X3",["Mer-Can Love Buggy Outlaw","Mer-Can Outlaw"]],
  ]],
  ["이스즈 Isuzu", [
   ["엘프 250","Elf 250",["Maibatsu Iota"]],
  ]],
  ["GMC 지엠씨", [
   ["제너럴","General",["JoBuilt Phantom 1776","JoBuilt Phantom Custom '81"]],
   ["스텝 밴","Step Van",["Brute Cherry Popper Boxville","Brute Boxville"]],
  ]],
  ["켄워스 Kenworth", [
   ["T800","T800",["Cartright Biff"]],
  ]],
  ["피터빌트 Peterbilt", [
   ["359 EXHD","359 EXHD",["JoBuilt Rubble"]],
  ]],
  ["프레이트라이너 Freightliner", [
   ["M2","M2",["JoBuilt MB2-10"]],
  ]],
  ["인터내셔널 International", [
   ["4700","4700",["Interstate Benson '97","Interstate Stockade '99","Interstate Stockade Police '99"]],
   ["9000","9000",["MTL Packer"]],
   ["S시리즈","S-Series",["Interstate Yankee '80"]],
  ]],
  ["모토페드 Motoped", [
   ["크루저","Cruzer",["Bravado Aphid"]],
  ]]
 ]
 const byName=new Map(),aliases=new Set()
 const compact=s=>s.toLowerCase().normalize('NFC').replace(/á/g,'a').replace(/캘/g,'칼').replace(/코멧/g,'코메트').replace(/[^가-힣a-z0-9]/g,'')
 for(const [brand,models] of groups){
  const makes=[...new Set(brand.split(' '))]
  for(const [model,names,keys] of models){
   const words=[model,names,...names.split(' '),...model.split(' ')].filter(w=>compact(w).length>1)
   const label=makes[0]+' '+model
   // Accept both spaced and joined queries, including a Korean make with a Latin model code.
   const joined=makes.flatMap(make=>words.map(word=>make+word))
   const terms=[...new Set([...makes,...words,...joined].map(compact).filter(Boolean))]
   for(const word of terms)aliases.add(word)
   const entry={label,terms,text:terms.join(' ')}
   for(const key of keys){
    if(!byName.has(key))byName.set(key,[])
    byName.get(key).push(entry)
   }
  }
 }
 const rows=v=>byName.get(v?.en)||[]
 window.RealCars={
  byName,
  isAlias:q=>q.length>1&&!/^\d+$/.test(q)&&aliases.has(q),
  exact:(v,q)=>rows(v).some(row=>row.terms.includes(q)),
  words:v=>rows(v).map(row=>row.text).join(' '),
  labels:v=>rows(v).map(row=>row.label).join(' · '),
  match(v,words){
   if(!words.length)return ''
   const score=row=>words.reduce((n,w)=>n+Number(w.length>1&&row.terms.some(t=>t.includes(w))),0)
   let rank=0,label=''
   for(const row of rows(v)){
    const n=score(row)
    if(n>rank){rank=n;label=row.label}
   }
   return label
  }
 }
})()
