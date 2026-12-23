// Install only our guild commands. Never overwrite the full guild list or modify global commands.
import {pathToFileURL} from 'node:url'
export const commands=[
 ['공략','아이템, 스토리, 해금 조건을 찾아봐요','예시  DSLR, 고급추적기, 사냥'],
 ['차량','차량의 위치와 등록비, 판매가를 찾아봐요','예시  에메루스, 후토, 코메트'],
 ['지도','상점과 차량, 수집품 등의 위치를 지도에서 열어요','예시  헬스장, 에메루스, 햄릿 경찰서']
].map(([name,description,example])=>({name,description,type:1,options:[
 {name:'검색어',description:example,type:3,required:true,autocomplete:true,min_length:1,max_length:80}
]}))

commands.push({type:1,name:'질문',description:'바로 실행하면 질문창이 열려요. GTA6 공략 답변은 나만 볼 수 있어요.',options:[
 {name:'내용',description:'바로 입력해도 돼요. 한글이 깨지면 이 칸을 비우고 /질문만 실행하세요.',type:3,required:false,min_length:2,max_length:180}
]})

function matches(actual,spec){
 return actual?.name===spec.name&&actual.type===spec.type&&actual.description===spec.description&&
  actual.options?.length===1&&Object.entries(spec.options[0]).every(([k,v])=>
   (actual.options[0]?.[k]??(k==='required'?false:undefined))===v)
}

export async function register(env=process.env,send=fetch){
 const {DISCORD_APPLICATION_ID:app,DISCORD_GUILD_ID:guild,DISCORD_CHANNEL_ID:channel,DISCORD_BOT_TOKEN:token}=env
 if(!token||![app,guild,channel].every(v=>/^\d{16,20}$/.test(v)))throw Error('Discord 설정이 비어 있습니다.')
 async function api(path,body){
  const result=await send('https://discord.com/api/v10'+path,{
   method:body?'POST':'GET',body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(10000),
   headers:{Authorization:'Bot '+token,'Content-Type':'application/json'},redirect:'error'
  }).catch(()=>null)
  if(!result?.ok)throw Error('Discord API 응답 '+(result?.status||'연결 실패'))
  return result.json().catch(()=>null)
 }
 const me=await api('/users/@me')
 if(!me?.bot||me.id!==app)throw Error('봇 계정이 다릅니다.')
 const info=await api('/channels/'+channel)
 if(info?.guild_id!==guild||info?.id!==channel||info.type!==0)throw Error('알림 채널을 확인해 주세요.')
 const path='/applications/'+app+'/guilds/'+guild+'/commands'
 const existing=await api(path)
 if(!Array.isArray(existing))throw Error('명령어 목록을 읽을 수 없습니다.')
 for(const spec of commands){
  if(!existing.some(it=>matches(it,spec)))await api(path,spec)
 }
 const current=await api(path)
 if(!commands.every(spec=>current?.some(it=>matches(it,spec))))throw Error('명령어 등록을 확인하지 못했습니다.')
 return commands.map(c=>'/'+c.name).join(' ')+' 등록 확인'
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{console.log(await register())}
 catch(err){console.error(/^(Discord |봇 계정|알림 채널|명령어 )/.test(err.message)?err.message:'Discord 설정을 확인해 주세요.');process.exitCode=1}
}
