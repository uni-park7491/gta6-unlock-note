// Use separate stores for visitors and signed-in accounts. A sign-in never sends
// the browser's guest lists to the server unless the visitor chooses to merge.
window.Sync = (() => {
  'use strict'
  const lists = ['book', 'done']
  const empty = () => ({book: [], done: [], version: 0})
  const valid = value => lists.every(k => Array.isArray(value?.[k]) &&
    value[k].every(id => typeof id === 'string' && /^[\w.-]{1,80}$/.test(id)))
  let guest, catalogue, active = null, notify = () => {}, ready = false, serial = 0
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)) } catch { return null }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true } catch { return false }
  }
  function remove(key) {
    try { localStorage.removeItem(key); return true } catch { return false }
  }
  function own(a) { return active === a && a.id === Membership.id() }
  function diff(before, after) {
    const edits = []
    for (const k of lists) {
      for (const id of before[k]) if (!after[k].has(id)) edits.push([k, id, false])
      for (const id of after[k]) if (!before[k].has(id)) edits.push([k, id, true])
    }
    return edits
  }

  // Unacknowledged edits each have a unique key. Two tabs can write without
  // replacing each other's queue. The local account snapshot is never used
  // as a replacement for the authoritative server lists.
  function pending(a) {
    const queue = new Map(a.memory)
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        if (!key?.startsWith(a.prefix) || a.ignored.has(key)) continue
        const edits = read(key)
        if (Array.isArray(edits) && edits.length && edits.length <= 1000 &&
          edits.every(op => Array.isArray(op) && lists.includes(op[0]) &&
          typeof op[1] === 'string' && /^[\w.-]{1,80}$/.test(op[1]) && typeof op[2] === 'boolean')) {
          queue.set(key, edits)
        }
      }
    } catch {}
    return [...queue].sort(([x], [y]) => x < y ? -1 : x > y ? 1 : 0)
  }
  function enqueue(a, edits) {
    for (let i = 0; i < edits.length; i += 1000) {
      const key = a.prefix + Date.now() + '-' + String(++serial).padStart(8,'0') + '-' + Math.random().toString(36).slice(2)
      const batch = edits.slice(i,i+1000)
      if (!write(key,batch)) a.memory.set(key,batch)
    }
    a.waiting = true
  }
  function project(a, refresh = true) {
    const queue = pending(a)
    const visible = k => new Set(a.snapshot[k].filter(id => catalogue.has(id)))
    const view = {book:visible('book'), done:visible('done')}
    for (const [, edits] of queue) {
      for (const [k, id, on] of edits) {
        if (!catalogue.has(id)) continue
        if (on) view[k].add(id)
        else view[k].delete(id)
      }
    }
    const modified = lists.some(k => a.view[k].size !== view[k].size ||
      [...view[k]].some((id,i) => a.order[k][i] !== id))
    a.waiting = !!queue.length
    a.view = view
    a.order = {book:[...view.book], done:[...view.done]}
    if (modified && refresh) notify({})
    paint()
  }
  function save() {
    const a = active
    if (!a) return guest.save()
    const before = {book:new Set(a.order.book), done:new Set(a.order.done)}
    const edits = diff(before,a.view)
    if (!edits.length) return guest.save() // Map theme stays on this device.
    enqueue(a,edits)
    project(a,false)
    sync(a)
    return !a.memory.size
  }
  async function flush(a) {
    let attempts = 0
    while (own(a)) {
      const [key,changes] = pending(a)[0] || []
      const payload = {memberId:a.id,version:a.snapshot.version}
      if (changes) payload.changes = changes
      const result = await Account.rpc('member_shelf',payload)
      if (!own(a)) return
      if (!valid(result) || !Number.isSafeInteger(result.version)) throw Error('shelf')
      // Publish the snapshot before retiring its outbox entry. Other tabs
      // can now drop the edit without briefly reverting to the old snapshot.
      const newer = read(a.cache)
      a.snapshot = valid(newer) && Number.isSafeInteger(newer.version) && newer.version > result.version ? newer : result
      if (!newer || newer.version !== a.snapshot.version) write(a.cache,a.snapshot)
      if (key && !result.conflict) {
        if (!remove(key)) a.ignored.add(key)
        a.memory.delete(key)
      }
      a.error = false
      a.checked = Date.now()
      project(a)
      if (!a.waiting) return
      if (result.conflict && ++attempts >= 4) throw Error('stale')
    }
  }
  async function sync(a) {
    if (!a || !own(a)) return
    if (a.busy) { a.repeat = true; return }
    clearTimeout(a.timer)
    a.busy = true
    paint()
    try {
      if (navigator.locks?.request) await navigator.locks.request(a.cache, () => flush(a))
      else await flush(a)
      a.retries = 0
    } catch {
      if (!own(a)) return
      if (!a.error) toast(a.waiting ? '동기화 대기 중이에요. 보관함에서 다시 시도할 수 있어요.' : '계정 기록을 불러오지 못했어요. 보관함에서 다시 시도해 주세요.')
      a.error = true
      a.timer = setTimeout(() => { if (!document.hidden) sync(a) }, Math.min(300000,5000*2**a.retries++))
    } finally {
      a.busy = false
      if (own(a)) {
        paint()
        if (a.repeat) { a.repeat = false; if (a.waiting || a.error) sync(a) }
      }
    }
  }

  function changed() {
    if (!guest || !ready) return
    const id = Membership.id()
    if (id === (active?.id || '')) return
    if (active) {
      clearTimeout(active.timer)
      remove(active.cache)
      active = null
    }
    if (id) {
      const base = 'gta6kr-shelf-v1:' + id
      const cache = base + ':records', prior = read(cache)
      active = {id,cache,prefix:base+':edit:',decision:base+':import',memory:new Map(),ignored:new Set(),
        snapshot:valid(prior) && Number.isSafeInteger(prior.version) ? prior : empty(),
        view:{book:new Set(),done:new Set()},order:empty(),retries:0}
      project(active,false)
    }
    notify({identityChanged:true})
    paint()
    sync(active)
  }
  // Account deletion also removes this browser's retry queue. Ordinary
  // sign-out only drops the snapshot, so unsent edits can resume after login.
  function forget(id = active?.id) {
    if (!id) return
    const base = 'gta6kr-shelf-v1:' + id + ':'
    if (active?.id === id) {
      clearTimeout(active.timer)
      active = null
      notify({identityChanged:true})
      paint()
    }
    try {
      // The browser may reorder storage keys after each deletion.
      for (const key of Object.keys(localStorage)) if (key.startsWith(base)) remove(key)
    } catch {}
  }
  function init() {
    ready = true
    changed()
  }
  function attach(device,index) {
    guest = device
    catalogue = index
    const state = {
      get book() { return (active?.view || guest.state).book },
      get done() { return (active?.view || guest.state).done },
      get day() { return guest.state.day },
      set day(day) { guest.state.day = day }
    }
    function listen(callback) {
      notify = callback
      guest.listen(event => {
        if (!active || event.themeChanged) notify(event)
        paint()
      })
      const resume = () => {
        changed()
        if (active && !document.hidden && (active.error || !active.checked || Date.now()-active.checked > 2000)) sync(active)
      }
      window.addEventListener('online',resume)
      window.addEventListener('pageshow',resume)
      document.addEventListener('visibilitychange',resume)
      window.addEventListener('storage',event => {
        const a = active
        if (!a || !own(a)) return
        if (event.key === a.cache) {
          const value = read(a.cache)
          if (valid(value) && Number.isSafeInteger(value.version) && value.version > a.snapshot.version) {
            a.snapshot = value
            project(a)
          }
        } else if (event.key?.startsWith(a.prefix)) {
          project(a)
          if (a.waiting) sync(a)
        } else if (event.key === a.decision) paint()
      })
      changed()
    }
    return {state,save,listen,sync:() => { guest.sync(); if (active) sync(active) },
      get memberId() { return active?.id || '' },
      get persistent() { return active ? !active.memory.size : guest.persistent },
      get warning() { return active?.memory.size ? '기기 저장 공간이 부족해요. 동기화가 끝날 때까지 창을 닫지 마세요.' : guest.warning }}
  }

  function missing(a) {
    return lists.flatMap(k => [...guest.state[k]].filter(id => !a.view[k].has(id)).map(id => [k,id,true]))
  }
  function choice(a,value) {
    a.choice = value
    write(a.decision,value)
  }
  function skip(a) { return (read(a.decision) || a.choice) === 'later' }
  function content() {
    const a = active
    const button = (cmd,text) => '<button type="button" data-shelf="'+cmd+'">'+text+'</button>'
    const line = (label,action,mode='') => '<div class="shelf-line '+mode+'"><span role="status">'+label+'</span>'+action+'</div>'
    if (!a) return line(guest.persistent ? '이 기기에 저장 중' : '기기 저장 불가 · 백업 필요','<a href="#me" data-shelf="login">로그인하고 동기화</a>',guest.persistent ? 'is-guest' : 'is-error')
    let text = a.error ? (a.waiting ? '변경 내용 전송 대기 중' : '계정 기록을 불러오지 못했어요') :
      a.waiting ? '계정에 저장 중…' : a.busy || !a.checked ? '계정 보관함 확인 중…' : '계정에 동기화됨'
    if (a.error && a.memory.size) text = '전송 실패 · 창을 닫기 전에 백업하세요'
    let html = line(text,button('sync',a.error ? '다시 시도' : '새로고침'),a.error ? 'is-error' : '')
    if (a.checked) {
      const edits = missing(a)
      if (edits.length) {
        if (skip(a)) html += '<div class="shelf-later">'+button('show','이 기기의 비회원 기록 보기')+'</div>'
        else {
          const book = edits.filter(([k]) => k==='book').length
          html += '<div class="shelf-merge"><strong>이 기기의 기록을 합칠까요?</strong>'+
            '<p>로그인 전에 저장한 책갈피 '+book+'건과 완료 '+(edits.length-book)+'건을 계정에 추가해요. 기기 기록도 그대로 남아요.</p>'+
            '<div>'+button('later','나중에')+button('merge','기기 기록 합치기')+'</div></div>'
        }
      }
    }
    return html
  }
  function panel() { return '<div class="shelf-sync" data-shelf-panel>'+content()+'</div>' }
  function paint() {
    const html = content()
    document.querySelectorAll('[data-shelf-panel]').forEach(node => {
      if (node.innerHTML === html) return
      const control = node.contains(document.activeElement) && document.activeElement.dataset.shelf
      node.innerHTML = html
      if (control) node.querySelector('[data-shelf="'+control+'"]')?.focus({preventScroll:true})
    })
    const a = active
    const inView = [...document.querySelectorAll('[data-shelf-panel]')].some(node => node.offsetWidth && node.checkVisibility?.({visibilityProperty:true})!==false)
    let hint = document.getElementById('shelfInvite')
    const offer = a?.checked && !a.error && !skip(a) && !a.offered && missing(a).length
    if (!offer || inView) { hint?.remove(); return }
    if (!hint) {
      hint = document.createElement('div')
      hint.className = 'shelf-sync'
      hint.id = 'shelfInvite'
      hint.innerHTML = '<div class="shelf-line"><a href="#saved" data-shelf="open">이 기기의 기록을 계정에 합치기</a><button type="button" data-shelf="later">나중에</button></div>'
      document.body.append(hint)
      setTimeout(() => {
        if (hint.isConnected && !hint.contains(document.activeElement)) { a.offered = true; hint.remove() }
      },16000)
    }
  }
  document.addEventListener('click',ev => {
    const button = ev.target.closest('[data-shelf]')
    const a = active
    if (!button || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return
    const cmd = button.dataset.shelf
    if (cmd === 'login') { ev.preventDefault(); action('myAccount'); return }
    if (!a || !own(a)) return
    if (cmd === 'sync') { sync(a); return }
    if (cmd === 'open') { ev.preventDefault(); a.offered = true; action('nav:saved') }
    if (cmd === 'later') choice(a,'later')
    if (cmd === 'show') choice(a,'show')
    if (cmd === 'merge' && a.checked) {
      const edits = missing(a)
      if (edits.length) {
        enqueue(a,edits)
        choice(a,'later')
        project(a)
        sync(a)
        toast(a.memory.size ? '기기 저장 공간이 부족해요. 동기화가 끝날 때까지 기다려 주세요.' : '기기 기록을 합쳤어요. 계정에 저장 중이에요.')
      }
    }
    paint()
  })
  function opened() {
    const a = active
    if (a) { a.offered = true; if (!a.busy) sync(a) }
    paint()
  }
  return {attach,init,changed,panel,opened,forget}
})()
