// Nessuna richiesta a Google finché il visitatore non accetta.
;(async () => {
  if (!await bpLanguageReady) return
  if (location.origin !== 'https://barpilot.it') return
  const id = 'G-PRB6Y29H02'
  const key = 'bp-statistiche-v1'
  const manage = document.getElementById('manage-cookies')
  const privacy = document.getElementById('privacy')
  const banner = document.createElement('aside')
  banner.id = 'cookie-choice'
  banner.setAttribute('aria-labelledby', 'cookie-title')
  banner.hidden = true
  banner.innerHTML = `
    <div><strong id="cookie-title">${bpText("Cookie statistici")}</strong>
      <p>${bpText("Se accetti, usiamo Google Analytics per misurare visite, uso dei preferiti e della lista della spesa e clic su Amazon.")} <a href="#privacy">${bpText("Privacy e cookie")}</a></p>
    </div>
    <div class="cookie-actions">
      <button type="button" id="reject-stats">${bpText("Rifiuta")}</button>
      <button type="button" id="accept-stats">${bpText("Accetta")}</button>
    </div>
    <button type="button" id="close-stats" aria-label="Chiudi senza accettare">×</button>`
  document.body.append(banner)
  const close = banner.querySelector('#close-stats')
  const reject = banner.querySelector('#reject-stats')
  const accept = banner.querySelector('#accept-stats')
  let running = false
  let choice = null
  let temporary = null

  function readChoice() {
    let saved = temporary
    try { saved ??= JSON.parse(localStorage.getItem(key)) } catch {}
    if (typeof saved?.allowed === 'boolean' && saved.expires > Date.now()) return saved.allowed
    return null
  }

  function gtag() { window.dataLayer.push(arguments) }
  function start() {
    if (running) return
    running = true
    window['ga-disable-' + id] = false
    window.dataLayer = window.dataLayer || []
    gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    })
    gtag('js', new Date())
    let referrer = ''
    try { referrer = new URL(document.referrer).origin } catch {}
    gtag('config', id, {
      allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_expires: 180 * 86400, cookie_update: false,
      page_location: location.origin + location.pathname, page_referrer: referrer
    })
    const tag = document.createElement('script')
    tag.async = true
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
    document.head.append(tag)
  }

  function stop() {
    window['ga-disable-' + id] = true
    for (const name of ['_ga', '_ga_' + id.slice(2)]) {
      for (const domain of ['', '; Domain=barpilot.it']) {
        try { document.cookie = name + '=; Max-Age=0; Path=/' + domain } catch {}
      }
    }
    // Rimuove anche i listener di misurazione automatica già caricati.
    if (running) {
      running = false
      location.reload()
    }
  }

  function show(visible) {
    banner.hidden = !visible
    manage.setAttribute('aria-expanded', String(visible))
    close.setAttribute('aria-label', choice === null ? bpText('Chiudi senza accettare') : bpText('Mantieni la scelta attuale'))
    banner.querySelector('strong').textContent = bpText(choice === null ? 'Cookie statistici' : choice ? 'Cookie statistici attivi' : 'Cookie statistici disattivati')
  }
  function sync() {
    choice = readChoice()
    show(choice === null)
    if (choice) start()
    else if (running) stop()
    else {
      try { if (/(?:^|;\s*)_ga(?:_PRB6Y29H02)?=/.test(document.cookie)) stop() } catch {}
    }
  }
  function save(allowed) {
    const date = new Date()
    const record = { allowed, expires: date.setMonth(date.getMonth() + 6) }
    try {
      localStorage.setItem(key, JSON.stringify(record))
      temporary = null
    } catch {
      temporary = record
      try { localStorage.removeItem(key) } catch {}
    }
    sync()
  }
  manage.hidden = false
  manage.onclick = () => { show(true); reject.focus({preventScroll:true}) }
  close.onclick = () => choice === null ? save(false) : show(false)
  reject.onclick = () => save(false)
  accept.onclick = () => save(true)
  banner.querySelector('a').onclick = event => {
    event.preventDefault()
    privacy.open = true
    privacy.querySelector('summary').focus({preventScroll:true})
    privacy.scrollIntoView({block:'start'})
  }
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) { temporary = null; sync() }
  })
  window.addEventListener('pageshow', event => { if (event.persisted) sync() })
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && readChoice() !== choice) sync()
  })
  document.addEventListener('click', event => {
    if (!running) return
    const el = event.target.closest('a,button,summary')
    if (!el) return
    let name
    if (el.hostname === 'www.amazon.it') {
      name = el.closest('.hero') ? 'amazon_carosello' : el.closest('.shopping') ? 'amazon_spesa' : 'amazon_ricetta'
    } else if (el.matches('.heart[aria-pressed="false"]')) name = 'preferito_aggiunto'
    else if (el.matches('.shopping:not([open]) > summary')) name = 'lista_aperta'
    else if (el.matches('.copyList:not(:disabled)')) name = 'clic_copia_lista'
    if (name) gtag('event', name, { send_to: id })
  }, true)
  sync()
})()
