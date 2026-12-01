// Feature previews (2026-12-01): tap a feature card → the finished app screen for it, with demo data, in a sheet styled
// like the Casa app. Everything here is a mock-up: no real house, people, cameras or readings.
(() => {
  const D = {
    es: {
      console: "Pantalla de entrada", consoleSt: "3 en casa · todo cerrado", c_date: "martes 1 de diciembre", c_weather: "24° · Soleado",
      c_today: "Hoy", c_ev1: "Clase de natación", c_ev1h: "5:00 p.m.", c_ev2: "Cena con los abuelos", c_ev2h: "8:00 p.m.",
      c_shop: "Compras", c_shopd: "5 cosas · leche, huevo, café…", c_bye: "Adiós", c_byed: "Apaga todo al salir",
      sc_party: "Fiesta",
      weather: "Clima", weatherSt: "Soleado · 24°", w_alert: "Viento fuerte esta tarde · guarda los cojines del patio", w_feels: "Se siente como 26° · humedad 48 %",
      w_in: "Adentro", w_in1: "Sala 23°", w_in2: "Recámaras 22°",
      d0: "Hoy", d1: "Mié", d2: "Jue", d3: "Vie", d4: "Sáb",
      voice: "Voz", voiceSt: "Español · English · Siri",
      v1: "Agrega leche a la lista", v1r: "Listo, agregué leche a Compras.",
      v2: "¿Cuánto gas queda?", v2r: "72 %. Te alcanza para unos 41 días.",
      v3: "Buenas noches", v3r: "Apagué la planta baja. La escalera se queda prendida 5 minutos.",
      appliances: "Aparatos y limpieza", appliancesSt: "2 trabajando",
      a_wash: "Lavadora", a_washd: "Lavando · faltan 23 min", a_dry: "Secadora", a_dryd: "Terminó · la ropa está seca",
      a_dish: "Lavavajillas", a_dishd: "Limpio · ¿ya lo vaciaste?", a_dishb: "Ya lo vacié", a_heat: "Calentador", a_heatd: "Listo · agua caliente",
      a_robot: "Aspiradora robot", a_robotd: "Limpiando la cocina · 64 %", a_rooms: "Cuartos", a_go: "Limpiar",
      demo: "Vista de ejemplo · datos de demostración",
      light: "Iluminación", lightSt: "{n} luces encendidas", lightNone: "Todo apagado",
      scenes: "Escenas", rooms: "Cuartos", tap: "Toca un cuarto para prender o apagar",
      sc_movie: "Película", sc_dinner: "Cena", sc_night: "Buenas noches", sc_all: "Todo encendido",
      r_sala: "Sala", r_comedor: "Comedor", r_cocina: "Cocina", r_recibidor: "Recibidor", r_ppal: "Recámara principal",
      r_rec2: "Recámara 2", r_rec3: "Recámara 3", r_porche: "Porche",
      off: "Apagada",
      sec: "Seguridad", secSt: "Todo en orden", cams: "Cámaras", c_front: "Entrada", c_back: "Patio", c_side: "Pasillo lateral", c_door: "Timbre",
      live: "EN VIVO", events: "Hoy", e_ring: "Tocaron el timbre", e_pkg: "Paquete en la puerta", e_move: "Movimiento en el patio",
      alarms: "Alarmas de humo y CO", alarmsOk: "4 alarmas · todo bien", alarmsTest: "Probadas hace 12 días",
      gateCam: "Portón · entrada", gate: "Acceso", gateSt: "Portón del fraccionamiento", open: "Abrir portón", opening: "Abriendo…", opened: "Abierto · se cierra solo",
      keys: "Llaves temporales", k1: "Visita de la familia", k1d: "Vence hoy 11:00 p.m.", k2: "Jardinero", k2d: "Martes 8:00–12:00",
      newKey: "+ Nueva llave",
      tank: "Agua y gas", tankSt: "Todo normal", t_tank: "Tinaco", t_tankd: "880 L · dura ~3 días", t_gas: "Gas LP", t_gasd: "~41 días · pide a los 20 %",
      t_pump: "Bomba", t_pumpd: "12 min hoy · 6 arranques", t_house: "Casa hoy", t_housed: "412 L · 18 L/min ahora", t_filt: "Filtros", t_filtd: "Cambiar en 46 días", pumpBig: "En espera", filtBig: "Bien",
      energy: "Energía", energySt: "Consumo normal", today: "Hoy", kwh: "kWh", month: "Este mes", top: "Lo que más gasta hoy",
      u_heat: "Calentador", u_ac: "Aire / minisplit", u_wash: "Lavadora y secadora", u_fridge: "Refrigerador", ups: "Respaldo de luz", upsd: "Listo · 45 min para internet y cámaras",
      av: "Audio y video", avSt: "Sala · tele encendida", np: "Reproduciendo", npT: "Noche de película", npS: "Prime Video · 1 h 12 min",
      back: "Atrás", home: "Inicio", menu: "Menú", vol: "Volumen", rooms2: "Sala · Recámara · Bocinas",
    },
    en: {
      console: "Entry screen", consoleSt: "3 home · all locked up", c_date: "Tuesday, December 1", c_weather: "24° · Sunny",
      c_today: "Today", c_ev1: "Swim class", c_ev1h: "5:00 p.m.", c_ev2: "Dinner with the grandparents", c_ev2h: "8:00 p.m.",
      c_shop: "Shopping", c_shopd: "5 items · milk, eggs, coffee…", c_bye: "Goodbye", c_byed: "Turns everything off as you leave",
      sc_party: "Party",
      weather: "Weather", weatherSt: "Sunny · 24°", w_alert: "Strong wind this afternoon · bring in the patio cushions", w_feels: "Feels like 26° · humidity 48 %",
      w_in: "Inside", w_in1: "Living room 23°", w_in2: "Bedrooms 22°",
      d0: "Today", d1: "Wed", d2: "Thu", d3: "Fri", d4: "Sat",
      voice: "Voice", voiceSt: "Español · English · Siri",
      v1: "Add milk to the list", v1r: "Done, I added milk to Shopping.",
      v2: "How much gas is left?", v2r: "72 %. That's about 41 days.",
      v3: "Good night", v3r: "Downstairs is off. The stairs stay on for 5 minutes.",
      appliances: "Appliances & cleaning", appliancesSt: "2 running",
      a_wash: "Washer", a_washd: "Washing · 23 min left", a_dry: "Dryer", a_dryd: "Done · clothes are dry",
      a_dish: "Dishwasher", a_dishd: "Clean · emptied it yet?", a_dishb: "I emptied it", a_heat: "Water heater", a_heatd: "Ready · hot water",
      a_robot: "Robot vacuum", a_robotd: "Cleaning the kitchen · 64 %", a_rooms: "Rooms", a_go: "Clean",
      demo: "Example view · demo data",
      light: "Lighting", lightSt: "{n} lights on", lightNone: "All off",
      scenes: "Scenes", rooms: "Rooms", tap: "Tap a room to turn it on or off",
      sc_movie: "Movie", sc_dinner: "Dinner", sc_night: "Good night", sc_all: "All on",
      r_sala: "Living room", r_comedor: "Dining room", r_cocina: "Kitchen", r_recibidor: "Entry", r_ppal: "Master bedroom",
      r_rec2: "Bedroom 2", r_rec3: "Bedroom 3", r_porche: "Porch",
      off: "Off",
      sec: "Security", secSt: "All clear", cams: "Cameras", c_front: "Front", c_back: "Backyard", c_side: "Side path", c_door: "Doorbell",
      live: "LIVE", events: "Today", e_ring: "Someone rang the doorbell", e_pkg: "Package at the door", e_move: "Motion in the backyard",
      alarms: "Smoke & CO alarms", alarmsOk: "4 alarms · all good", alarmsTest: "Tested 12 days ago",
      gateCam: "Gate · entrance", gate: "Access", gateSt: "Community gate", open: "Open gate", opening: "Opening…", opened: "Open · closes by itself",
      keys: "Temporary keys", k1: "Family visit", k1d: "Expires today 11:00 p.m.", k2: "Gardener", k2d: "Tuesdays 8:00–12:00",
      newKey: "+ New key",
      tank: "Water & gas", tankSt: "All normal", t_tank: "Water tank", t_tankd: "880 L · lasts ~3 days", t_gas: "LP gas", t_gasd: "~41 days · reorder at 20 %",
      t_pump: "Pump", t_pumpd: "12 min today · 6 starts", t_house: "House today", t_housed: "412 L · 18 L/min now", t_filt: "Filters", t_filtd: "Change in 46 days", pumpBig: "Standby", filtBig: "Good",
      energy: "Energy", energySt: "Normal use", today: "Today", kwh: "kWh", month: "This month", top: "Biggest users today",
      u_heat: "Water heater", u_ac: "Air conditioning", u_wash: "Washer & dryer", u_fridge: "Fridge", ups: "Battery backup", upsd: "Ready · 45 min for internet and cameras",
      av: "Audio & video", avSt: "Living room · TV on", np: "Now playing", npT: "Movie night", npS: "Prime Video · 1 h 12 min",
      back: "Back", home: "Home", menu: "Menu", vol: "Volume", rooms2: "Living room · Bedroom · Speakers",
    },
  };
  const t = (k, v = {}) => (D[document.documentElement.lang === "en" ? "en" : "es"][k] || k).replace(/\{(\w+)\}/g, (_, x) => v[x]);
  const ic = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const I = {
    light: ic('<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>'),
    sec: ic('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'),
    gate: ic('<rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),
    tank: ic('<path d="M12 2.7 6.3 9.5a7.5 7.5 0 1 0 11.4 0z"/>'),
    energy: ic('<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>'),
    av: ic('<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>'),
    console: ic('<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M7 21h10M12 17v4M7 9h4M7 12h6"/>'),
    weather: ic('<path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.8A6 6 0 0 0 4.5 13 3 3 0 0 0 6 19z"/>'),
    voice: ic('<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>'),
    appliances: ic('<rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="13" r="5"/><path d="M8 6h.01M11 6h.01"/>'),
    sun: ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    cloud: ic('<path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.8A6 6 0 0 0 4.5 13 3 3 0 0 0 6 19z"/>'),
    wind: ic('<path d="M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>'),
    rain: ic('<path d="M17.5 15a4.5 4.5 0 1 0-1.4-8.8A6 6 0 0 0 4.5 9 3 3 0 0 0 6 15zM8 19l-1 2M12 19l-1 2M16 19l-1 2"/>'),
    cal: ic('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>'),
    cart: ic('<circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 7H6"/>'),
    door: ic('<path d="M13 4h3a2 2 0 0 1 2 2v14M2 20h20M13 4 6 6v14M10 12v.01"/>'),
    robot: ic('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>'),
    flame: ic('<path d="M12 22a7 7 0 0 0 7-7c0-5-7-13-7-13S5 10 5 15a7 7 0 0 0 7 7z"/>'),
    bell: ic('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/>'),
    box: ic('<path d="M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"/>'),
    walk: ic('<circle cx="13" cy="4" r="2"/><path d="m9 20 3-6 3 3v4M6 12l3-4 4 1 3 3"/>'),
  };
  const head = (k, st) => `<div class="app-head"><span class="hi" style="color:var(--on)">${I[k]}</span>
    <div><h3>${t(k)}</h3><div class="st" data-st>${st}</div></div><button class="x" data-close aria-label="Cerrar">✕</button></div>`;
  const note = () => `<p class="demo-note">${t("demo")}</p>`;

  // ---------------------------------------------------------------- screens
  const ROOMS = [["r_sala", 70], ["r_comedor", 0], ["r_cocina", 100], ["r_recibidor", 40], ["r_ppal", 0], ["r_rec2", 0], ["r_rec3", 30], ["r_porche", 100]];
  const SCENES = { sc_movie: { r_sala: 15 }, sc_dinner: { r_comedor: 70, r_cocina: 50, r_sala: 30, r_porche: 100 }, sc_night: { r_porche: 30 },
                   sc_all: Object.fromEntries(ROOMS.map(([r]) => [r, 100])) };
  const S = {
    console: () => `${head("console", t("consoleSt"))}
      <div class="console">
        <div class="tile c-clock"><div class="clock">7:42 <small>p.m.</small></div><small>${t("c_date")}</small>
          <div class="c-wx">${I.sun}<b>${t("c_weather")}</b></div></div>
        <div class="tile c-photo"><span class="ph"></span></div>
        <div class="tile"><div class="row-i">${I.cal}<b>${t("c_today")}</b></div>
          <div class="ev"><span>${t("c_ev1")}</span><small>${t("c_ev1h")}</small></div><div class="ev"><span>${t("c_ev2")}</span><small>${t("c_ev2h")}</small></div></div>
        <div class="tile"><div class="row-i">${I.cart}<b>${t("c_shop")}</b></div><small>${t("c_shopd")}</small></div>
      </div>
      <div class="g g4" style="margin-top:10px">${["sc_movie", "sc_dinner", "sc_night", "sc_party"].map((k, i) =>
        `<div class="tile scene s${i}"><b>${t(k)}</b></div>`).join("")}</div>
      <button class="pill on bye" id="bye">${I.door}<span>${t("c_bye")}</span><small>${t("c_byed")}</small></button>${note()}`,
    weather: () => `${head("weather", t("weatherSt"))}
      <div class="tile w-alert">${I.wind}<b>${t("w_alert")}</b></div>
      <div class="g g2" style="margin-top:10px"><div class="tile w-now"><span class="w-ic">${I.sun}</span><div><div class="big">24°</div><small>${t("w_feels")}</small></div></div>
        <div class="tile"><small>${t("w_in")}</small><b>${t("w_in1")}</b><b>${t("w_in2")}</b></div></div>
      <div class="g w-days" style="margin-top:10px">${[["d0", "sun", 27, 15], ["d1", "wind", 23, 14], ["d2", "cloud", 22, 13], ["d3", "rain", 19, 12], ["d4", "sun", 25, 14]].map(([d, i, h, l]) =>
        `<div class="tile day"><small>${t(d)}</small><span class="w-ic">${I[i]}</span><b>${h}°</b><small>${l}°</small></div>`).join("")}</div>${note()}`,
    voice: () => `${head("voice", t("voiceSt"))}
      <div class="chat">${[["v1", "v1r"], ["v2", "v2r"], ["v3", "v3r"]].map(([q, a], i) =>
        `<div class="msg me" style="animation-delay:${i * 2.2}s">${t(q)}</div><div class="msg house" style="animation-delay:${i * 2.2 + 1}s">${t(a)}</div>`).join("")}</div>
      <div class="mic"><span>${I.voice}</span></div>${note()}`,
    appliances: () => `${head("appliances", t("appliancesSt"))}
      <div class="g g2">
        ${apl("a_wash", "a_washd", 62, "run")}${apl("a_dry", "a_dryd", 100, "done")}
        <div class="tile apl done"><div class="ring" style="--p:100"><span>${I.appliances}</span></div><div><b>${t("a_dish")}</b><small>${t("a_dishd")}</small>
          <button class="pill mini" id="dish">${t("a_dishb")}</button></div></div>
        ${apl("a_heat", "a_heatd", 100, "ok", I.flame)}
      </div>
      <div class="tile robot" style="margin-top:10px"><div class="ring run" style="--p:64"><span>${I.robot}</span></div><div style="flex:1">
        <b>${t("a_robot")}</b><small>${t("a_robotd")}</small>
        <div class="chips2">${["r_cocina", "r_sala", "r_comedor", "r_recibidor"].map((r, i) => `<span class="${i < 2 ? "on" : ""}">${t(r)}</span>`).join("")}</div></div></div>${note()}`,
    light: () => `${head("light", "")}
      <div class="sec-label">${t("scenes")}</div>
      <div class="g g4">${Object.keys(SCENES).map(s => `<button class="pill" data-scene="${s}">${t(s)}</button>`).join("")}</div>
      <div class="sec-label">${t("rooms")}</div>
      <div class="g g4">${ROOMS.map(([r, v]) => `<div class="tile room${v ? " on" : ""}" data-room="${r}" data-v="${v || 80}">
        <span class="fill" style="height:${v}%"></span><span class="bulb">${I.light}</span><b>${t(r)}</b><small data-pct>${v ? v + " %" : t("off")}</small></div>`).join("")}</div>
      <p class="demo-note">${t("tap")}</p>${note()}`,
    sec: () => `${head("sec", `<span class="ok">● ${t("secSt")}</span>`)}
      <div class="g g2">${[["c_front", 0], ["c_door", 1], ["c_back", 2], ["c_side", 3]].map(([c, i]) => `<div class="cam">${camArt(i)}<span class="lab">${t(c)}</span><span class="live">${t("live")}</span></div>`).join("")}</div>
      <div class="sec-label">${t("events")}</div>
      <div class="g">${[[I.bell, "e_ring", "7:42 p.m."], [I.box, "e_pkg", "1:15 p.m."], [I.walk, "e_move", "10:03 a.m."]].map(([i, k, h]) =>
        `<div class="tile event"><span class="dot">${i}</span><div><b>${t(k)}</b><small>${h}</small></div></div>`).join("")}</div>
      <div class="sec-label">${t("alarms")}</div>
      <div class="tile"><b class="ok">✓ ${t("alarmsOk")}</b><small>${t("alarmsTest")}</small></div>${note()}`,
    gate: () => `${head("gate", t("gateSt"))}
      <div class="gate-wrap"><div class="gate-vis cam" id="gv"><img src="assets/porton.jpg" alt=""><span class="lab">${t("gateCam")}</span><span class="live">${t("live")}</span><span class="gate-state" id="gs"></span></div>
        <div class="g" style="align-content:center"><button class="pill on gate-btn" id="gb">${t("open")}</button></div></div>
      <div class="sec-label">${t("keys")}</div>
      <div class="g">${[["k1", "k1d"], ["k2", "k2d"]].map(([a, b]) => `<div class="tile key"><span class="qr"></span><div><b>${t(a)}</b><small>${t(b)}</small></div></div>`).join("")}
        <button class="pill">${t("newKey")}</button></div>${note()}`,
    tank: () => `${head("tank", `<span class="ok">● ${t("tankSt")}</span>`)}
      <div data-flow></div>
      <div class="g g3" style="margin-top:10px">
        ${stat("t_tank", "80 %", "t_tankd", 80, "var(--water)")}${stat("t_gas", "72 %", "t_gasd", 72, "var(--gas)")}${stat("t_house", "412 L", "t_housed", 55, "var(--water)")}
        ${stat("t_pump", t("pumpBig"), "t_pumpd", 20, "var(--on)")}${stat("t_filt", t("filtBig"), "t_filtd", 75, "var(--ok)")}</div>${note()}`,
    energy: () => `${head("energy", `<span class="ok">● ${t("energySt")}</span>`)}
      <div class="g g2"><div class="tile"><small>${t("today")}</small><div class="big">14.2 ${t("kwh")}</div></div>
        <div class="tile"><small>${t("month")}</small><div class="big">286 ${t("kwh")}</div></div></div>
      <div class="tile" style="margin-top:10px"><div class="chart">${[2,2,1,1,1,2,4,6,5,4,3,3,4,5,4,3,4,6,8,9,7,6,4,3].map((v, i) =>
        `<i class="${i === 19 ? "now" : ""}" style="height:${v * 10}%;animation-delay:${i * 25}ms"></i>`).join("")}</div>
        <div class="axis"><span>12 a.m.</span><span>6</span><span>12 p.m.</span><span>6</span><span>11</span></div></div>
      <div class="sec-label">${t("top")}</div>
      <div class="g">${[["u_heat", 38, "4.1"], ["u_ac", 27, "2.9"], ["u_wash", 18, "1.9"], ["u_fridge", 12, "1.3"]].map(([k, p, v]) =>
        `<div class="tile use"><b style="min-width:150px">${t(k)}</b><span class="bar"><i style="width:${p * 2.4}%;background:var(--on)"></i></span><small>${v} kWh</small></div>`).join("")}</div>
      <div class="tile" style="margin-top:10px"><b>🔋 ${t("ups")}</b><small>${t("upsd")}</small></div>${note()}`,
    av: () => `${head("av", t("avSt"))}
      <div class="tile np"><span class="art"></span><div style="flex:1;min-width:0"><small>${t("np")}</small><b style="font-size:18px">${t("npT")}</b>
        <small>${t("npS")}</small><div class="prog"><i></i></div></div></div>
      <div class="apps" style="margin-top:10px"><span style="background:#b20710">NETFLIX</span><span style="background:#0f79af">prime video</span>
        <span style="background:#0e2a6e">Disney+</span><span style="background:#5a24b0">HBO Max</span></div>
      <div class="remote"><div class="keys"><button class="pill">↩ ${t("back")}</button><button class="pill">⌂ ${t("home")}</button><button class="pill">☰ ${t("menu")}</button></div>
        <div class="pad"><button class="u">⌃</button><button class="l">‹</button><button class="ok">OK</button><button class="r">›</button><button class="d">⌄</button></div>
        <div class="keys"><button class="pill">⏪</button><button class="pill">⏯</button><button class="pill">⏩</button></div></div>
      <div class="g g2" style="margin-top:12px"><button class="pill">🔉 ${t("vol")} −</button><button class="pill">🔊 ${t("vol")} +</button></div>
      <p class="demo-note">${t("rooms2")}</p>${note()}`,
  };
  function apl(k, d, p, st, icon) {
    return `<div class="tile apl ${st}"><div class="ring${st === "run" ? " run" : ""}" style="--p:${p}"><span>${icon || I.appliances}</span></div><div><b>${t(k)}</b><small>${t(d)}</small></div></div>`;
  }
  function stat(k, big, d, pct, color) {
    return `<div class="tile"><small>${t(k)}</small><div class="big">${big}</div><small>${t(d)}</small><div class="bar"><i style="width:${pct}%;background:${color}"></i></div></div>`;
  }
  function camArt(i) {
    // simple stylized scenes, no real footage
    const scenes = [
      '<rect x="0" y="62" width="160" height="38" fill="#3f4d58"/><rect x="18" y="28" width="46" height="36" fill="#56677a"/><rect x="98" y="34" width="44" height="30" fill="#4b5b6e"/><circle cx="130" cy="18" r="6" fill="#f2d48a" opacity=".7"/>',
      '<rect x="0" y="66" width="160" height="34" fill="#46525c"/><rect x="58" y="18" width="44" height="50" fill="#6b5a48"/><circle cx="94" cy="44" r="2" fill="#f2b04c"/><rect x="66" y="58" width="26" height="12" fill="#a1825c"/>',
      '<rect x="0" y="60" width="160" height="40" fill="#4e6a4a"/><rect x="0" y="40" width="160" height="22" fill="#5d6a76"/><circle cx="40" cy="48" r="10" fill="#3d5a3a"/><circle cx="120" cy="46" r="12" fill="#3d5a3a"/>',
      '<rect x="0" y="62" width="160" height="38" fill="#5a5f63"/><rect x="0" y="10" width="34" height="54" fill="#6d7884"/><rect x="126" y="10" width="34" height="54" fill="#6d7884"/>',
    ];
    return `<svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice">${scenes[i]}</svg>`;
  }

  // ---------------------------------------------------------------- behaviour
  const dlg = document.createElement("dialog");
  dlg.className = "pv-dlg";
  dlg.innerHTML = '<div class="app" id="pv-app"></div>';
  document.body.appendChild(dlg);
  const app = dlg.querySelector("#pv-app");

  function lightState() {
    const on = [...app.querySelectorAll(".room.on")].length;
    app.querySelector("[data-st]").textContent = on ? t("lightSt", { n: on }) : t("lightNone");
  }
  function setRoom(el, v) {
    el.classList.toggle("on", v > 0);
    el.querySelector(".fill").style.height = v + "%";
    el.querySelector("[data-pct]").textContent = v ? v + " %" : t("off");
    if (v) el.dataset.v = v;
  }
  function open(k) {
    app.innerHTML = S[k]();
    if (k === "light") lightState();
    if (k === "tank") {
      const fig = document.querySelector("#agua .flow");
      if (fig) app.querySelector("[data-flow]").appendChild(fig.cloneNode(true));
    }
    dlg.showModal();
  }
  app.addEventListener("click", e => {
    if (e.target.closest("[data-close]")) return dlg.close();
    const room = e.target.closest("[data-room]");
    if (room) { setRoom(room, room.classList.contains("on") ? 0 : +room.dataset.v || 80); lightState(); }
    const sc = e.target.closest("[data-scene]");
    if (sc) {
      app.querySelectorAll("[data-scene]").forEach(b => b.classList.toggle("on", b === sc));
      const m = SCENES[sc.dataset.scene];
      app.querySelectorAll("[data-room]").forEach((r, i) => setTimeout(() => { setRoom(r, m[r.dataset.room] || 0); lightState(); }, i * 90));
    }
    const gb = e.target.closest("#gb");
    if (gb && !gb.disabled) {
      const gv = app.querySelector("#gv");
      gb.disabled = true; gb.textContent = t("opening"); gv.classList.add("open"); app.querySelector("#gs").textContent = t("opening");
      setTimeout(() => { gb.textContent = t("opened"); app.querySelector("#gs").textContent = "✓ " + t("opened"); }, 2400);
      setTimeout(() => { gv.classList.remove("open"); gb.textContent = t("open"); gb.disabled = false; }, 6500);
    }
    const bye = e.target.closest("#bye");
    if (bye) { bye.classList.add("done"); bye.querySelector("small").textContent = "✓"; }
    const dish = e.target.closest("#dish");
    if (dish) { const tl = dish.closest(".apl"); tl.classList.remove("done"); tl.querySelector("small").textContent = "—"; dish.remove(); }
    const pad = e.target.closest(".pad button");
    if (pad) { pad.classList.add("hit"); setTimeout(() => pad.classList.remove("hit"), 180); }
  });
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });   // tap outside the sheet
  document.querySelectorAll(".card.pv").forEach(c => {
    c.addEventListener("click", () => open(c.dataset.pv));
    c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(c.dataset.pv); } });
  });
})();
