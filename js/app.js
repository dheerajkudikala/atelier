(() => {
  "use strict";

  const params = new URLSearchParams(location.search);

  const CONFIG = {
    fallbackLat: numParam("lat", 40.7128),
    fallbackLng: numParam("lng", -74.006),
    unit: (params.get("unit") || localStorage.getItem("atelier.unit") || "F").toUpperCase() === "C" ? "C" : "F",
    showSeconds: flag("seconds", localStorage.getItem("atelier.seconds") === "1"),
    hour24: flag("clock24", localStorage.getItem("atelier.hour24") === "1"),
    matte: !flag("nomatte", localStorage.getItem("atelier.matte") === "0"),
    artIntervalMs: 12 * 60 * 1000,
    weatherIntervalMs: 20 * 60 * 1000,
    pixelShiftIntervalMs: 15 * 60 * 1000,
    reloadIntervalMs: 24 * 60 * 60 * 1000,
    wikiWidth: 3840,
  };

  function numParam(key, fallback) {
    const v = parseFloat(params.get(key));
    return Number.isFinite(v) ? v : fallback;
  }

  function flag(key, stored) {
    if (params.has(key)) {
      const v = params.get(key);
      return v === "" || v === "1" || v === "true";
    }
    return Boolean(stored);
  }

  const wiki = (file) =>
    `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${CONFIG.wikiWidth}`;

  const unsplash = (id) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=3840&q=78`;

  const CATALOG = {
    dawn: [
      {
        title: "Impression, Sunrise",
        artist: "Claude Monet",
        year: "1872",
        url: wiki("Monet_-_Impression,_Sunrise.jpg"),
      },
      {
        title: "Wanderer above the Sea of Fog",
        artist: "Caspar David Friedrich",
        year: "1818",
        url: wiki("Caspar_David_Friedrich_-_Wanderer_above_the_sea_of_fog.jpg"),
      },
      {
        title: "Norham Castle, Sunrise",
        artist: "J. M. W. Turner",
        year: "c. 1845",
        url: wiki("Joseph_Mallord_William_Turner_-_Norham_Castle,_Sunrise_-_WGA23182.jpg"),
      },
      {
        title: "Water Lilies",
        artist: "Claude Monet",
        year: "1906",
        url: wiki("Claude_Monet_-_Water_Lilies_-_1906,_Ryerson.jpg"),
      },
      {
        title: "Morning Mist, Yosemite",
        artist: "Ansel Adams region · Unsplash",
        year: "",
        url: unsplash("photo-1470252649378-9c29740c9fa8"),
      },
      {
        title: "First Light over the Valley",
        artist: "Unsplash Collection",
        year: "",
        url: unsplash("photo-1500530855697-b586d89ba3ee"),
      },
    ],
    day: [
      {
        title: "View of Delft",
        artist: "Johannes Vermeer",
        year: "c. 1660",
        url: wiki("Vermeer-view-of-delft.jpg"),
      },
      {
        title: "The Hay Wain",
        artist: "John Constable",
        year: "1821",
        url: wiki("John_Constable_The_Hay_Wain.jpg"),
      },
      {
        title: "Woman with a Parasol",
        artist: "Claude Monet",
        year: "1875",
        url: wiki("Claude_Monet_-_Woman_with_a_Parasol_-_Madame_Monet_and_Her_Son_-_Google_Art_Project.jpg"),
      },
      {
        title: "A Sunday on La Grande Jatte",
        artist: "Georges Seurat",
        year: "1884",
        url: wiki("A_Sunday_on_La_Grande_Jatte,_Georges_Seurat,_1884.jpg"),
      },
      {
        title: "The Grand Canal, Venice",
        artist: "Canaletto",
        year: "c. 1730",
        url: wiki("Canaletto_(I)_058.jpg"),
      },
      {
        title: "Poppy Field",
        artist: "Claude Monet",
        year: "1873",
        url: wiki("Claude_Monet_-_Poppy_Field_-_Google_Art_Project.jpg"),
      },
      {
        title: "Wheat Field with Cypresses",
        artist: "Vincent van Gogh",
        year: "1889",
        url: wiki("Wheat_Field_with_Cypresses.jpg"),
      },
      {
        title: "Gallery Light, the Louvre",
        artist: "Unsplash Collection",
        year: "",
        url: unsplash("photo-1554907984-15263bfd63bd"),
      },
      {
        title: "Alpine Day",
        artist: "Unsplash Collection",
        year: "",
        url: unsplash("photo-1506905925346-21bda4d32df4"),
      },
    ],
    rain: [
      {
        title: "Paris Street; Rainy Day",
        artist: "Gustave Caillebotte",
        year: "1877",
        url: wiki("Gustave_Caillebotte_-_Paris_Street;_Rainy_Day_-_Google_Art_Project.jpg"),
      },
      {
        title: "Rain, Steam and Speed",
        artist: "J. M. W. Turner",
        year: "1844",
        url: wiki("Rain_Steam_and_Speed_the_Great_Western_Railway.jpg"),
      },
      {
        title: "Waterloo Bridge, Effect of Fog",
        artist: "Claude Monet",
        year: "1903",
        url: wiki("Monet,_Claude_-_Waterloo_Bridge._Effect_of_Fog.jpg"),
      },
      {
        title: "The Boulevard Montmartre on a Winter Morning",
        artist: "Camille Pissarro",
        year: "1897",
        url: wiki("The_Boulevard_Montmartre_on_a_Winter_Morning.JPG"),
      },
      {
        title: "Waterloo Bridge, Sunlight Effect",
        artist: "Claude Monet",
        year: "1903",
        url: wiki("Claude_Monet_-_Waterloo_Bridge_-_Google_Art_Project.jpg"),
      },
      {
        title: "Rain over the City",
        artist: "Unsplash Collection",
        year: "",
        url: unsplash("photo-1515694346937-94d85e41e6f0"),
      },
    ],
    golden: [
      {
        title: "The Fighting Temeraire",
        artist: "J. M. W. Turner",
        year: "1839",
        url: wiki("The_Fighting_Temeraire,_JMW_Turner,_National_Gallery.jpg"),
      },
      {
        title: "San Giorgio Maggiore at Dusk",
        artist: "Claude Monet",
        year: "1908",
        url: wiki("Claude_Monet,_Saint-Georges_majeur_au_crépuscule.jpg"),
      },
      {
        title: "Twilight in the Wilderness",
        artist: "Frederic Edwin Church",
        year: "1860",
        url: wiki("Frederic_Edwin_Church_-_Twilight_in_the_Wilderness.jpg"),
      },
      {
        title: "Water Lilies",
        artist: "Claude Monet",
        year: "1906",
        url: wiki("Claude_Monet_-_Water_Lilies_-_1906,_Ryerson.jpg"),
      },
      {
        title: "The Oxbow",
        artist: "Thomas Cole",
        year: "1836",
        url: wiki("Cole_Thomas_The_Oxbow_(The_Connecticut_River_near_Northampton_1836).jpg"),
      },
      {
        title: "Golden Hour Ridge",
        artist: "Unsplash Collection",
        year: "",
        url: unsplash("photo-1418065460487-3e41a6c84dc5"),
      },
    ],
    dusk: [
      {
        title: "San Giorgio Maggiore at Dusk",
        artist: "Claude Monet",
        year: "1908",
        url: wiki("Claude_Monet,_Saint-Georges_majeur_au_crépuscule.jpg"),
      },
      {
        title: "Nocturne in Black and Gold",
        artist: "James McNeill Whistler",
        year: "1875",
        url: wiki("Whistler-Nocturne_in_black_and_gold.jpg"),
      },
      {
        title: "The Fighting Temeraire",
        artist: "J. M. W. Turner",
        year: "1839",
        url: wiki("The_Fighting_Temeraire,_JMW_Turner,_National_Gallery.jpg"),
      },
      {
        title: "Moonrise over the Sea",
        artist: "Caspar David Friedrich",
        year: "1822",
        url: wiki("Caspar_David_Friedrich_-_Mondaufgang_am_Meer.jpg"),
      },
      {
        title: "Evening Architecture",
        artist: "Unsplash Collection",
        year: "",
        url: unsplash("photo-1449824913935-59a10b8d2000"),
      },
    ],
    night: [
      {
        title: "The Starry Night",
        artist: "Vincent van Gogh",
        year: "1889",
        url: wiki("Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg"),
      },
      {
        title: "Starry Night Over the Rhône",
        artist: "Vincent van Gogh",
        year: "1888",
        url: wiki("Starry_Night_Over_the_Rhone.jpg"),
      },
      {
        title: "Café Terrace at Night",
        artist: "Vincent van Gogh",
        year: "1888",
        url: wiki("Van_Gogh_-_Terrasse_des_Cafés_an_der_Place_du_Forum_in_Arles_am_Abend1.jpeg"),
      },
      {
        title: "The Night Watch",
        artist: "Rembrandt van Rijn",
        year: "1642",
        url: wiki("The_Night_Watch_-_HD.jpg"),
      },
      {
        title: "Nocturne in Black and Gold",
        artist: "James McNeill Whistler",
        year: "1875",
        url: wiki("Whistler-Nocturne_in_black_and_gold.jpg"),
      },
      {
        title: "Two Men Contemplating the Moon",
        artist: "Caspar David Friedrich",
        year: "c. 1820",
        url: wiki("Caspar_David_Friedrich_-_Two_Men_Contemplating_the_Moon_-_Google_Art_Project.jpg"),
      },
      {
        title: "Philosopher in Meditation",
        artist: "Rembrandt van Rijn",
        year: "1632",
        url: wiki("Rembrandt_-_The_Philosopher_in_Meditation.jpg"),
      },
      {
        title: "The Milky Way",
        artist: "Unsplash Collection",
        year: "",
        url: unsplash("photo-1419242902214-272b3f66ee7a"),
      },
    ],
    snow: [
      {
        title: "The Magpie",
        artist: "Claude Monet",
        year: "1868",
        url: wiki("Claude_Monet_-_The_Magpie_-_Google_Art_Project.jpg"),
      },
      {
        title: "Hunters in the Snow",
        artist: "Pieter Bruegel the Elder",
        year: "1565",
        url: wiki("Pieter_Bruegel_the_Elder_-_Hunters_in_the_Snow_(Winter)_-_Google_Art_Project.jpg"),
      },
      {
        title: "Winter Landscape",
        artist: "Caspar David Friedrich",
        year: "1811",
        url: wiki("Caspar_David_Friedrich_-_Winterlandschaft.jpg"),
      },
      {
        title: "Snowbound Forest",
        artist: "Unsplash Collection",
        year: "",
        url: unsplash("photo-1483664852095-d6ccdc1da3a5"),
      },
      {
        title: "Fresh Snow",
        artist: "Unsplash Collection",
        year: "",
        url: unsplash("photo-1491002052546-bf38f186af1d"),
      },
    ],
  };

  const MOODS = ["dawn", "day", "golden", "dusk", "night"];
  const WEATHERS = ["clear", "clouds", "rain", "storm", "snow"];

  const ICONS = {
    clear: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`,
    clouds: `<svg viewBox="0 0 24 24"><path d="M17.5 19a4.5 4.5 0 0 0 .5-9 7 7 0 0 0-13.5 1.5A4.5 4.5 0 0 0 6.5 19Z"/></svg>`,
    rain: `<svg viewBox="0 0 24 24"><path d="M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 0 9H6"/><path d="M16 19v2M8 19v2M12 21v2"/></svg>`,
    storm: `<svg viewBox="0 0 24 24"><path d="M6.5 19A4.5 4.5 0 0 1 6 10a7 7 0 0 1 13.5 1.5 4.5 4.5 0 0 1 .5 9H6.5"/><path d="m13 12-3 5h4l-3 5"/></svg>`,
    snow: `<svg viewBox="0 0 24 24"><path d="M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 0 9H6"/><path d="M8 20h.01M12 20h.01M16 20h.01"/></svg>`,
    night: `<svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  };

  const els = {
    app: document.getElementById("app"),
    stage: document.getElementById("stage"),
    layerA: document.getElementById("layer-a"),
    layerB: document.getElementById("layer-b"),
    clock: document.getElementById("clock"),
    date: document.getElementById("date"),
    weather: document.getElementById("weather"),
    weatherIcon: document.getElementById("weather-icon"),
    weatherLine: document.getElementById("weather-line"),
    weatherRange: document.getElementById("weather-range"),
    caption: document.getElementById("caption"),
    simBadge: document.getElementById("sim-badge"),
    boot: document.getElementById("boot"),
    help: document.getElementById("help"),
  };

  const state = {
    lat: CONFIG.fallbackLat,
    lng: CONFIG.fallbackLng,
    unit: CONFIG.unit,
    showSeconds: CONFIG.showSeconds,
    hour24: CONFIG.hour24,
    matte: CONFIG.matte,
    simMood: null,
    simWeather: null,
    weather: null,
    currentArt: null,
    recentIds: [],
    frontIsA: true,
    artTimer: 0,
    helpTimer: 0,
    lightningTimer: 0,
  };

  function persist() {
    localStorage.setItem("atelier.unit", state.unit);
    localStorage.setItem("atelier.seconds", state.showSeconds ? "1" : "0");
    localStorage.setItem("atelier.hour24", state.hour24 ? "1" : "0");
    localStorage.setItem("atelier.matte", state.matte ? "1" : "0");
  }

  function hourOfDay() {
    return new Date().getHours() + new Date().getMinutes() / 60;
  }

  function liveMood() {
    const h = hourOfDay();
    if (h >= 5 && h < 7.5) return "dawn";
    if (h >= 7.5 && h < 16.5) return "day";
    if (h >= 16.5 && h < 19) return "golden";
    if (h >= 19 && h < 21.25) return "dusk";
    return "night";
  }

  function currentMood() {
    return state.simMood || liveMood();
  }

  function decodeWeather(code) {
    if (code == null) return "clear";
    if (code === 0 || code === 1) return "clear";
    if (code === 2 || code === 3 || code === 45 || code === 48) return "clouds";
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
    if (code >= 95) return "storm";
    if (
      (code >= 51 && code <= 67) ||
      (code >= 80 && code <= 82)
    ) {
      return "rain";
    }
    return "clouds";
  }

  function weatherLabel(kind) {
    return (
      {
        clear: "Clear",
        clouds: "Cloudy",
        rain: "Rain",
        storm: "Storm",
        snow: "Snow",
      }[kind] || "Clear"
    );
  }

  function currentWeatherKind() {
    if (state.simWeather) return state.simWeather;
    if (!state.weather) return "clear";
    return decodeWeather(state.weather.code);
  }

  function catalogKey() {
    const weather = currentWeatherKind();
    if (weather === "rain" || weather === "storm") return "rain";
    if (weather === "snow") return "snow";
    return currentMood();
  }

  function formatTemp(c) {
    if (!Number.isFinite(c)) return "—";
    const v = state.unit === "C" ? Math.round(c) : Math.round((c * 9) / 5 + 32);
    return `${v}°`;
  }

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function tickClock() {
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth();
    const d = now.getDate();
    const hh24 = now.getHours();
    const mm = now.getMinutes();
    const ss = now.getSeconds();

    let timeHtml;
    if (state.hour24) {
      timeHtml = `${pad(hh24)}:${pad(mm)}${
        state.showSeconds ? `<span class="seconds">:${pad(ss)}</span>` : ""
      }`;
    } else {
      const h12 = hh24 % 12 || 12;
      const ampm = hh24 >= 12 ? "PM" : "AM";
      timeHtml = `${h12}:${pad(mm)}${
        state.showSeconds ? `<span class="seconds">:${pad(ss)}</span>` : ""
      }<span class="ampm">${ampm}</span>`;
    }

    els.clock.innerHTML = timeHtml;
    els.clock.dateTime = now.toISOString();

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    els.date.textContent = `${days[now.getDay()].toUpperCase()}, ${months[m].toUpperCase()} ${d}`;

    void y;
  }

  function renderWeather() {
    const kind = currentWeatherKind();
    const mood = currentMood();
    const iconKey = kind === "clear" && mood === "night" ? "night" : kind;
    els.weatherIcon.innerHTML = ICONS[iconKey] || ICONS.clear;

    if (!state.weather && !state.simWeather) {
      els.weatherLine.textContent = "—";
      els.weatherRange.textContent = "";
      return;
    }

    const temp = state.weather ? formatTemp(state.weather.tempC) : "";
    const label = weatherLabel(kind).toUpperCase();
    els.weatherLine.textContent = temp ? `${temp}  ·  ${label}` : label;

    if (state.weather) {
      els.weatherRange.textContent = `H ${formatTemp(state.weather.highC)}    L ${formatTemp(state.weather.lowC)}`;
    } else {
      els.weatherRange.textContent = "SIMULATED";
    }
  }

  function applyChrome() {
    const mood = currentMood();
    const weather = currentWeatherKind();
    els.app.dataset.mood = mood;
    els.app.dataset.weather = weather;
    els.app.dataset.matte = state.matte ? "on" : "off";

    const bits = [];
    if (state.simMood) bits.push(state.simMood.replace("golden", "golden hour"));
    if (state.simWeather) bits.push(state.simWeather);
    if (bits.length) {
      els.simBadge.hidden = false;
      els.simBadge.textContent = `Sim  ·  ${bits.join("  ·  ")}`;
    } else {
      els.simBadge.hidden = true;
      els.simBadge.textContent = "";
    }
  }

  function pickArt(list) {
    const pool = list.filter((a) => !state.recentIds.includes(a.url));
    const source = pool.length ? pool : list;
    const choice = source[Math.floor(Math.random() * source.length)];
    state.recentIds.push(choice.url);
    if (state.recentIds.length > 8) state.recentIds.shift();
    return choice;
  }

  function loadImage(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => resolve(url);
      img.onerror = () => reject(new Error("image"));
      img.src = url;
    });
  }

  function frontLayer() {
    return state.frontIsA ? els.layerA : els.layerB;
  }

  function backLayer() {
    return state.frontIsA ? els.layerB : els.layerA;
  }

  async function showArt(art, { first } = {}) {
    if (!art) return;
    const back = backLayer();
    const img = back.querySelector("img");
    try {
      await loadImage(art.url);
    } catch {
      return false;
    }
    img.src = art.url;
    img.alt = `${art.title} — ${art.artist}`;
    img.style.transformOrigin = `${40 + Math.random() * 20}% ${40 + Math.random() * 20}%`;
    img.style.animationDuration = `${72 + Math.random() * 24}s`;

    if (first) {
      back.style.transition = "none";
    }
    back.classList.add("is-visible");
    frontLayer().classList.remove("is-visible");
    if (first) {
      void back.offsetWidth;
      back.style.transition = "";
    }

    state.frontIsA = back === els.layerA;
    state.currentArt = art;
    const year = art.year ? `, ${art.year}` : "";
    els.caption.textContent = `${art.title}  —  ${art.artist}${year}`;
    return true;
  }

  async function cycleArt({ forceKey } = {}) {
    const key = forceKey || catalogKey();
    const list = CATALOG[key] || CATALOG.day;
    const shuffled = list.slice();
    for (let i = 0; i < shuffled.length; i += 1) {
      const art = pickArt(shuffled);
      const ok = await showArt(art, { first: !state.currentArt });
      if (ok) return;
    }
    const fallback = CATALOG.day[0];
    await showArt(fallback, { first: !state.currentArt });
  }

  function scheduleArt() {
    clearInterval(state.artTimer);
    state.artTimer = setInterval(() => {
      cycleArt();
    }, CONFIG.artIntervalMs);
  }

  function pixelShift() {
    const x = (Math.random() * 6 - 3).toFixed(1);
    const y = (Math.random() * 6 - 3).toFixed(1);
    els.stage.style.transform = `translate(${x}px, ${y}px)`;
  }

  async function locate() {
    const geo = () =>
      new Promise((resolve) => {
        if (!navigator.geolocation) return resolve(null);
        navigator.geolocation.getCurrentPosition(
          (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
          () => resolve(null),
          { timeout: 4000, maximumAge: 36e5 }
        );
      });

    const fromGeo = await geo();
    if (fromGeo) {
      state.lat = fromGeo.lat;
      state.lng = fromGeo.lng;
      return;
    }

    try {
      const res = await fetch("https://get.geojs.io/v1/ip/geo.json");
      if (res.ok) {
        const data = await res.json();
        const lat = parseFloat(data.latitude);
        const lng = parseFloat(data.longitude);
        if (Number.isFinite(lat) && Number.isFinite(lng)) {
          state.lat = lat;
          state.lng = lng;
        }
      }
    } catch {
      /* keep fallback */
    }
  }

  async function fetchWeather() {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${state.lat}` +
      `&longitude=${state.lng}` +
      `&current=temperature_2m,weather_code,is_day` +
      `&daily=temperature_2m_max,temperature_2m_min` +
      `&timezone=auto`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("weather");
    const data = await res.json();
    state.weather = {
      tempC: data.current && data.current.temperature_2m,
      code: data.current && data.current.weather_code,
      highC: data.daily && data.daily.temperature_2m_max && data.daily.temperature_2m_max[0],
      lowC: data.daily && data.daily.temperature_2m_min && data.daily.temperature_2m_min[0],
    };
    renderWeather();
    applyChrome();
  }

  function flashLightning() {
    if (currentWeatherKind() !== "storm") return;
    els.app.classList.add("is-flashing");
    setTimeout(() => els.app.classList.remove("is-flashing"), 500);
  }

  function scheduleLightning() {
    clearTimeout(state.lightningTimer);
    const loop = () => {
      const wait = 14000 + Math.random() * 22000;
      state.lightningTimer = setTimeout(() => {
        flashLightning();
        loop();
      }, wait);
    };
    loop();
  }

  function showHelp(ms = 7000) {
    els.help.hidden = false;
    clearTimeout(state.helpTimer);
    state.helpTimer = setTimeout(() => {
      els.help.hidden = true;
    }, ms);
  }

  function toggleFullscreen() {
    const root = document.documentElement;
    if (!document.fullscreenElement) {
      const req =
        root.requestFullscreen ||
        root.webkitRequestFullscreen ||
        root.msRequestFullscreen;
      if (req) req.call(root);
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  }

  async function onMoodChange() {
    applyChrome();
    renderWeather();
    await cycleArt();
    scheduleArt();
  }

  function onKey(e) {
    if (e.repeat) return;
    const k = e.key;

    if (k === "f" || k === "F") {
      e.preventDefault();
      toggleFullscreen();
      return;
    }
    if (k === " " || k === "ArrowRight") {
      e.preventDefault();
      cycleArt();
      scheduleArt();
      return;
    }
    if (k === "ArrowLeft") {
      e.preventDefault();
      state.recentIds.pop();
      cycleArt();
      scheduleArt();
      return;
    }
    if (k === "t" || k === "T") {
      e.preventDefault();
      if (state.simMood == null) {
        state.simMood = MOODS[0];
      } else {
        const i = MOODS.indexOf(state.simMood);
        state.simMood = i >= MOODS.length - 1 ? null : MOODS[i + 1];
      }
      onMoodChange();
      return;
    }
    if (k === "w" || k === "W") {
      e.preventDefault();
      if (state.simWeather == null) {
        state.simWeather = WEATHERS[0];
      } else {
        const i = WEATHERS.indexOf(state.simWeather);
        state.simWeather = i >= WEATHERS.length - 1 ? null : WEATHERS[i + 1];
      }
      onMoodChange();
      return;
    }
    if (k === "c" || k === "C") {
      state.unit = state.unit === "F" ? "C" : "F";
      persist();
      renderWeather();
      return;
    }
    if (k === "s" || k === "S") {
      state.showSeconds = !state.showSeconds;
      persist();
      tickClock();
      return;
    }
    if (k === "h" || k === "H") {
      state.hour24 = !state.hour24;
      persist();
      tickClock();
      return;
    }
    if (k === "m" || k === "M") {
      state.matte = !state.matte;
      persist();
      applyChrome();
      return;
    }
    if (k === "?" || k === "/") {
      e.preventDefault();
      if (els.help.hidden) showHelp(10000);
      else els.help.hidden = true;
    }
  }

  async function init() {
    applyChrome();
    tickClock();
    setInterval(tickClock, 1000);
    persist();

    document.addEventListener("keydown", onKey);
    document.addEventListener("contextmenu", (e) => e.preventDefault());
    els.clock.addEventListener("click", (e) => {
      e.stopPropagation();
      state.showSeconds = !state.showSeconds;
      persist();
      tickClock();
    });
    els.weather.addEventListener("click", (e) => {
      e.stopPropagation();
      state.unit = state.unit === "F" ? "C" : "F";
      persist();
      renderWeather();
    });
    document.addEventListener("click", () => {
      cycleArt();
      scheduleArt();
    });
    els.help.addEventListener("click", (e) => e.stopPropagation());

    if (!(params.has("lat") && params.has("lng"))) {
      await locate();
    }
    try {
      await fetchWeather();
    } catch {
      renderWeather();
    }
    applyChrome();
    await cycleArt();
    els.boot.classList.add("is-gone");
    setTimeout(() => els.boot.remove(), 2000);

    scheduleArt();
    pixelShift();
    setInterval(pixelShift, CONFIG.pixelShiftIntervalMs);
    setInterval(() => {
      fetchWeather().catch(() => {});
    }, CONFIG.weatherIntervalMs);
    setInterval(() => {
      if (!state.simMood && liveMood() !== els.app.dataset.mood) {
        onMoodChange();
      }
    }, 60 * 1000);
    scheduleLightning();
    setTimeout(() => location.reload(), CONFIG.reloadIntervalMs);

    if (!localStorage.getItem("atelier.seenHelp")) {
      showHelp(6500);
      localStorage.setItem("atelier.seenHelp", "1");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
