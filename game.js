function startGame(choice) {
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
}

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
    if (ord.remaining_sec > 0) {
      ord.remaining_sec -= 1;
    }
  });

  if (state.cash < -500000) {
    triggerBankruptcy();
    return;
  }

  updateHeader();
  if (!document.getElementById("tab-ops").classList.contains("hidden")) renderFleet();
  if (!document.getElementById("tab-orders").classList.contains("hidden")) renderOrders();
}

function departAll() {
  let airline = state.airlines[state.active_airline_id];
  if (!airline) return;
  let launched = 0;

  airline.fleet.forEach(function(plane) {
    if (plane.route && plane.flying_sec === 0) {
      if (plane.wear >= 90) {
        setTicker("warning: " + plane.id + " grounded at 90%+ wear! repair in mro.");
        return;
      }
      let fuel_needed = Math.round(plane.route.km * 6.5);
      if (state.fuel >= fuel_needed) {
        state.fuel -= fuel_needed;
        plane.flying_sec = Math.max(8, Math.round(plane.route.km / 250));
        launched++;
      } else {
        setTicker("fuel low: buy fuel before launching " + plane.id + "!");
      }
    }
  });

  if (launched > 0) {
    state.cash -= airline.debt_per_tick;
    setTicker("departed " + launched + " flight(s) for " + airline.name + "!");
    renderFleet();
    updateHeader();
  } else {
    setTicker("no ready flights with assigned routes to depart.");
  }
}

function buyFuel() {
  let cost = state.fuel_price * 50;
  if (state.cash >= cost) {
    state.cash -= cost;
    state.fuel += 50000;
    setTicker("bought 50,000 lbs fuel for $" + cost.toLocaleString());
    updateHeader();
  } else {
    setTicker("insufficient cash to buy fuel!");
  }
}

function fluctuateFuel() {
  state.fuel_price = Math.floor(380 + Math.random() * 340);
  let el = document.getElementById("fuel-price");
  if (el) el.innerText = state.fuel_price;
}

function assignRoute(region, index) {
  let select = document.getElementById("assign-aircraft-select");
  let plane_id = select.value;
  if (!plane_id) return;

  let dest = destinations[region][index];
  let airline = state.airlines[state.active_airline_id];
  let plane = airline.fleet.find(function(p) { return p.id === plane_id; });
  if (!plane) return;

  if (plane.range < dest.km) {
    setTicker("range error: " + plane.model + " (" + plane.range + "km) cannot reach " + dest.name + " (" + dest.km + "km)!");
    return;
  }

  plane.route = dest;
  setTicker("assigned " + plane.id + " to persistent route " + airline.hub + " -> " + dest.code);
  switchTab("ops");
}

function sellAircraft(plane_id) {
  let airline = state.airlines[state.active_airline_id];
  let idx = airline.fleet.findIndex(function(p) { return p.id === plane_id; });
  if (idx === -1) return;
  let plane = airline.fleet[idx];
  if (plane.flying_sec > 0) {
    setTicker("cannot sell " + plane.id + " while in flight!");
    return;
  }
  let resale = Math.max(800000, Math.round((100 - plane.wear) * 35000));
  state.cash += resale;
  airline.fleet.splice(idx, 1);
  setTicker("sold " + plane.model + " (" + plane.id + ") for $" + resale.toLocaleString());
  renderAll();
}

function checkProgression() {
  if (state.phase === "deputy") {
    let target_cash = state.airlines["main"].name.includes("south african") ? 3500000 : 6500000;
    if (state.cash >= target_cash && state.flights_completed >= 5) {
      state.trust = 80;
      state.phase = "et_tigray";
      state.cash += 15000000;
      state.airlines["main"] = {
        name: "ethiopian airlines (tigray station)",
        hub: "mqx",
        debt_per_tick: 10000,
        fleet: [
          { id: "et-aqp", model: "dash 8-q400", type: "pax", cap: 78, range: 2040, wear: 10, route: null, flying_sec: 0, icon: "[q400]" },
          { id: "et-aqq", model: "dash 8-q400", type: "pax", cap: 78, range: 2040, wear: 12, route: null, flying_sec: 0, icon: "[q400]" }
        ]
      };
      showModal(
        "scouted by ethiopian airlines!",
        "your turnaround raised your trust level to 80%! ethiopian airlines posted you to tigray regional station (mekelle) first to test your discipline."
      );
      renderAll();
    }
  } else if (state.phase === "et_tigray" && state.flights_completed >= 10) {
    state.phase = "et_mro";
    state.airlines["main"].name = "ethiopian airlines (mro division)";
    state.airlines["main"].hub = "add";
    showModal(
      "transferred to ethiopian mro!",
      "good discipline in tigray! next: learn cost control at ethiopian mro in addis ababa. complete 2 mro contracts to fund bishoftu mega-airport."
    );
    renderAll();
  } else if (state.phase === "et_mro" && state.mro_jobs_done >= 2 && !state.startup_offered) {
    state.startup_offered = true;
    showModalWithChoices(
      "secret offer: build your own empire!",
      "investors want to poach you: 'leave ethiopian airlines! come be our founding ceo with full freedom — buy whatever jets you want and build your empire!'",
      [
        { label: "accept & build my empire (startup ceo)", action: acceptStartupOffer },
        { label: "stay patient at ethiopian airlines", action: closeModal }
      ]
    );
  } else if (state.phase === "et_mro" && state.mro_jobs_done >= 3 && state.flights_completed >= 15) {
    state.phase = "et_hq";
    state.airlines["main"].name = "ethiopian airlines group (bole hq)";
    state.airlines["main"].fleet.push(
      { id: "et-avn", model: "boeing 787-9 dreamliner", type: "pax", cap: 315, range: 14140, wear: 8, route: null, flying_sec: 0, icon: "[b789]" },
      { id: "et-awm", model: "airbus a350-900", type: "pax", cap: 348, range: 15000, wear: 5, route: null, flying_sec: 0, icon: "[a359]" }
    );
    showModal(
      "promoted to bole hq corporate strategy!",
      "you proved your patience through tigray, mro, and fco! all 10 african equity airlines are now unlocked for ai board negotiation."
    );
    renderAll();
  }
}

function acceptStartupOffer() {
  closeModal();
  state.phase = "startup";
  state.cash = 18000000;
  state.airlines = {
    main: {
      name: "pan-africa express (my empire)",
      hub: "add",
      debt_per_tick: 95000,
      fleet: [
        { id: "pa-001", model: "boeing 737 max 8 (lease)", type: "pax", cap: 162, range: 6570, wear: 20, route: null, flying_sec: 0, icon: "[b38m]" }
      ]
    }
  };
  setTicker("you are now ceo of your own startup airline! find the key to profit without et safety net!");
  renderAll();
}

function triggerBankruptcy() {
  if (state.active_airline_id !== "main") {
    let eq = equity_partners.find(function(e) { return e.id === state.active_airline_id; });
    if (eq) {
      eq.ceo = false;
      state.airlines[eq.id].fleet = [];
      state.cash = 2000000;
      state.active_airline_id = "main";
      showModal(
