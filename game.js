const aircraft_catalog = [
  { model: "dhc dash 8-q400", type: "pax", cap: 78, range: 2040, speed: 667, cost: 3200000, wait_sec: 15, icon: "[q400]" },
  { model: "embraer e195-e2", type: "pax", cap: 132, range: 4815, speed: 870, cost: 6500000, wait_sec: 25, icon: "[e195]" },
  { model: "boeing 737 max 8", type: "pax", cap: 162, range: 6570, speed: 839, cost: 11000000, wait_sec: 35, icon: "[b38m]" },
  { model: "boeing 787-9 dreamliner", type: "pax", cap: 315, range: 14140, speed: 903, cost: 26000000, wait_sec: 50, icon: "[b789]" },
  { model: "airbus a350-1000", type: "pax", cap: 395, range: 16100, speed: 910, cost: 34000000, wait_sec: 60, icon: "[a35k]" },
  { model: "boeing 777-200lrf", type: "cargo", cap: 103, range: 9200, speed: 896, cost: 29000000, wait_sec: 45, icon: "[b77f]" }
];

const destinations = {
  domestic: [
    { code: "mqx", name: "mekelle", km: 510, demand: 180, type: "pax" },
    { code: "axu", name: "axum", km: 620, demand: 130, type: "pax" },
    { code: "shc", name: "shire", km: 650, demand: 120, type: "pax" },
    { code: "bjr", name: "bahir dar", km: 320, demand: 210, type: "pax" },
    { code: "gdq", name: "gondar", km: 420, demand: 170, type: "pax" },
    { code: "lli", name: "lalibela", km: 340, demand: 140, type: "pax" },
    { code: "dir", name: "dire dawa", km: 350, demand: 220, type: "pax" },
    { code: "jij", name: "jijiga", km: 450, demand: 160, type: "pax" },
    { code: "awa", name: "hawassa", km: 220, demand: 150, type: "pax" },
    { code: "jim", name: "jimma", km: 260, demand: 140, type: "pax" }
  ],
  africa: [
    { code: "nbo", name: "nairobi", km: 1160, demand: 420, type: "pax" },
    { code: "ebb", name: "entebbe", km: 1210, demand: 310, type: "pax" },
    { code: "kgl", name: "kigali", km: 1540, demand: 290, type: "pax" },
    { code: "dar", name: "dar es salaam", km: 1760, demand: 330, type: "pax" },
    { code: "jib", name: "djibouti", km: 560, demand: 360, type: "pax" },
    { code: "mgq", name: "mogadishu", km: 1060, demand: 270, type: "pax" },
    { code: "hga", name: "hargeisa", km: 640, demand: 260, type: "pax" },
    { code: "lfw", name: "lome", km: 4150, demand: 380, type: "pax" },
    { code: "los", name: "lagos", km: 3920, demand: 490, type: "pax" },
    { code: "acc", name: "accra", km: 4320, demand: 410, type: "pax" },
    { code: "fih", name: "kinshasa", km: 3020, demand: 430, type: "pax" },
    { code: "jnb", name: "johannesburg", km: 4070, demand: 520, type: "pax" },
    { code: "cpt", name: "cape town", km: 5230, demand: 410, type: "pax" },
    { code: "lun", name: "lusaka", km: 2860, demand: 320, type: "pax" },
    { code: "llw", name: "lilongwe", km: 2560, demand: 280, type: "pax" },
    { code: "mpm", name: "maputo", km: 3890, demand: 270, type: "pax" },
    { code: "gbe", name: "gaborone", km: 3980, demand: 250, type: "pax" },
    { code: "cai", name: "cairo", km: 2470, demand: 480, type: "pax" }
  ],
  me_asia: [
    { code: "dxb", name: "dubai", km: 2520, demand: 680, type: "pax" },
    { code: "ruh", name: "riyadh", km: 1930, demand: 590, type: "pax" },
    { code: "jed", name: "jeddah", km: 1410, demand: 640, type: "pax" },
    { code: "doh", name: "doha", km: 2360, demand: 510, type: "pax" },
    { code: "bom", name: "mumbai", km: 3830, demand: 580, type: "pax" },
    { code: "del", name: "new delhi", km: 4560, demand: 560, type: "pax" },
    { code: "pek", name: "beijing", km: 8340, demand: 620, type: "pax" },
    { code: "can", name: "guangzhou", km: 8040, demand: 690, type: "pax" },
    { code: "hkg", name: "hong kong", km: 8140, demand: 540, type: "pax" },
    { code: "icn", name: "seoul", km: 9210, demand: 490, type: "pax" },
    { code: "nrt", name: "tokyo", km: 10430, demand: 470, type: "pax" },
    { code: "sin", name: "singapore", km: 7260, demand: 480, type: "pax" }
  ],
  europe: [
    { code: "lhr", name: "london heathrow", km: 5910, demand: 650, type: "pax" },
    { code: "cdg", name: "paris", km: 5580, demand: 580, type: "pax" },
    { code: "fra", name: "frankfurt", km: 5360, demand: 610, type: "pax" },
    { code: "bru", name: "brussels", km: 5640, demand: 490, type: "pax" },
    { code: "ams", name: "amsterdam", km: 5720, demand: 510, type: "pax" },
    { code: "fco", name: "rome", km: 4480, demand: 530, type: "pax" },
    { code: "mad", name: "madrid", km: 5620, demand: 440, type: "pax" },
    { code: "ist", name: "istanbul", km: 3710, demand: 620, type: "pax" },
    { code: "arn", name: "stockholm", km: 6140, demand: 460, type: "pax" }
  ],
  americas: [
    { code: "iad", name: "washington d.c.", km: 11540, demand: 720, type: "pax" },
    { code: "jfk", name: "new york", km: 11210, demand: 640, type: "pax" },
    { code: "ord", name: "chicago", km: 12150, demand: 530, type: "pax" },
    { code: "atl", name: "atlanta", km: 12360, demand: 510, type: "pax" },
    { code: "yyz", name: "toronto", km: 11480, demand: 560, type: "pax" },
    { code: "gru", name: "sao paulo", km: 9930, demand: 490, type: "pax" }
  ]
};

const equity_partners = [
  { id: "congo", name: "air congo", share: "49%", cost: 8000000, hub: "fih", ceo: false },
  { id: "asky", name: "asky airlines", share: "40%", cost: 12000000, hub: "lfw", ceo: false },
  { id: "moz", name: "lam mozambique", share: "mgmt contract", cost: 4000000, hub: "mpm", ceo: false },
  { id: "zambia", name: "zambia airways", share: "45%", cost: 6500000, hub: "lun", ceo: false },
  { id: "malawi", name: "malawi airlines", share: "49%", cost: 5500000, hub: "llw", ceo: false },
  { id: "namibia", name: "air namibia", share: "49%", cost: 7000000, hub: "wdh", ceo: false },
  { id: "eqguinea", name: "ceiba intercontinental", share: "49%", cost: 6000000, hub: "ssg", ceo: false },
  { id: "chad", name: "tchadia airlines", share: "49%", cost: 5000000, hub: "ndj", ceo: false },
  { id: "nigeria", name: "nigeria air", share: "49%", cost: 15000000, hub: "abv", ceo: false },
  { id: "ghana", name: "ghana airlines", share: "49%", cost: 11000000, hub: "acc", ceo: false }
];

let state = {
  phase: "deputy",
  active_airline_id: "main",
  cash: 0,
  fuel: 80000,
  fuel_price: 520,
  trust: 25,
  bishoftu_fund: 0,
  flights_completed: 0,
  mro_jobs_done: 0,
  startup_offered: false,
  airlines: {},
  orders: [],
  loops_started: false
};

window.startGame = function(choice) {
  document.getElementById("screen-start").classList.add("hidden");
  document.getElementById("screen-game").classList.remove("hidden");

  state.active_airline_id = "main";
  state.fuel = 80000;
  state.flights_completed = 0;
  state.mro_jobs_done = 0;
  state.startup_offered = false;
  state.orders = [];
  state.airlines = {};

  if (choice === "somali") {
    state.cash = 4500000;
    state.trust = 25;
    state.airlines["main"] = {
      name: "somali airlines",
      hub: "mgq",
      debt_per_tick: 15000,
      fleet: [
        { id: "6o-saa", model: "airbus a320-200", type: "pax", cap: 150, range: 6100, wear: 15, route: null, flying_sec: 0, icon: "[a320]" },
        { id: "6o-sab", model: "boeing 737-400", type: "pax", cap: 140, range: 4200, wear: 22, route: null, flying_sec: 0, icon: "[b734]" },
        { id: "6o-sac", model: "dash 8-q400", type: "pax", cap: 78, range: 2040, wear: 10, route: null, flying_sec: 0, icon: "[q400]" }
      ]
    };
  } else if (choice === "botswana") {
    state.cash = 3800000;
    state.trust = 30;
    state.airlines["main"] = {
      name: "air botswana",
      hub: "gbe",
      debt_per_tick: 25000,
      fleet: [
        { id: "a2-aba", model: "atr 72-600", type: "pax", cap: 70, range: 1520, wear: 12, route: null, flying_sec: 0, icon: "[at76]" },
        { id: "a2-abb", model: "atr 72-600", type: "pax", cap: 70, range: 1520, wear: 18, route: null, flying_sec: 0, icon: "[at76]" },
        { id: "a2-abc", model: "embraer e170", type: "pax", cap: 76, range: 3980, wear: 20, route: null, flying_sec: 0, icon: "[e170]" }
      ]
    };
  } else {
    state.cash = 1800000;
    state.trust = 35;
    state.airlines["main"] = {
      name: "south african airways (saa)",
      hub: "jnb",
      debt_per_tick: 85000,
      fleet: [
        { id: "zs-sza", model: "airbus a320-200", type: "pax", cap: 150, range: 6100, wear: 45, route: null, flying_sec: 0, icon: "[a320]" },
        { id: "zs-szb", model: "airbus a320-200", type: "pax", cap: 150, range: 6100, wear: 50, route: null, flying_sec: 0, icon: "[a320]" },
        { id: "zs-szc", model: "airbus a330-300", type: "pax", cap: 249, range: 11750, wear: 55, route: null, flying_sec: 0, icon: "[a333]" }
      ]
    };
  }

  renderAll();
  if (!state.loops_started) {
    state.loops_started = true;
    setInterval(gameTick, 1000);
    setInterval(fluctuateFuel, 15000);
  }
};

function gameTick() {
  let active = state.airlines[state.active_airline_id];
  if (!active) return;

  Object.values(state.airlines).forEach(function(airline) {
    airline.fleet.forEach(function(plane) {
      if (plane.flying_sec > 0) {
        plane.flying_sec -= 1;
        if (plane.flying_sec === 0 && plane.route) {
          let profit = Math.round((plane.route.km * plane.cap * 0.28) + (plane.route.demand * 45));
          state.cash += profit;
          state.flights_completed += 1;
          if (state.phase.startsWith("et_")) {
            state.bishoftu_fund += Math.round(profit * 0.25);
          }
          plane.wear = Math.min(100, plane.wear + 4);
          setTicker("landed: " + plane.id + " at " + plane.route.code + " | earned +$" + profit.toLocaleString());
          checkProgression();
        }
      }
    });
  });

  state.orders.forEach(function(ord) {
    if (ord.remaining_sec > 0) ord.remaining_sec -= 1;
  });

  if (state.cash < -500000) {
    triggerBankruptcy();
    return;
  }

  updateHeader();
  if (!document.getElementById("tab-ops").classList.contains("hidden")) renderFleet();
  if (!document.getElementById("tab-orders").classList.contains("hidden")) renderOrders();
}

window.departAll = function() {
