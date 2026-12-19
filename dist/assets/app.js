(() => {
  if (!["bycomfortline.com", "www.bycomfortline.com"].includes(location.hostname)) return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const tagManager = document.createElement("script");
  tagManager.async = true;
  tagManager.src = "https://www.googletagmanager.com/gtm.js?id=GTM-PDPTL8MR";
  document.head.appendChild(tagManager);
})();

(() => {

  // Wikimedia can throttle external image requests. If that happens, display
  // the already-hosted WebP of the actual Belarus destination, and update the
  // visible credit/caption so it never mislabels a landmark or photographer.
  document.addEventListener("error", (event) => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || !image.matches("[data-heritage-photo]")) return;
    if (image.dataset.heritageFallbackUsed === "true") return;
    const fallback = image.getAttribute("data-fallback-src");
    if (!fallback || !fallback.startsWith("/assets/cities/")) return;
    image.dataset.heritageFallbackUsed = "true";
    image.src = fallback;
    image.alt = image.getAttribute("data-fallback-caption") || "Belarus destination landmark";
    image.title = image.alt;
    const figure = image.closest(".geo-heritage-photo");
    const primary = figure?.querySelector(".heritage-caption-main");
    const replacement = figure?.querySelector(".heritage-caption-fallback");
    if (primary) primary.hidden = true;
    if (replacement) replacement.hidden = false;
  }, true);


  const subjects = {
    en: "ComfortLine private transfer enquiry",
    ru: "Запрос трансфера ComfortLine",
    pl: "Zapytanie o transfer ComfortLine",
    lt: "ComfortLine pervežimo užklausa",
    lv: "ComfortLine transfēra pieprasījums"
  };

  (function setMinimumDate() {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    const minDate = now.toISOString().slice(0, 16);
    document.querySelectorAll('input[name="date"]').forEach((input) => {
      input.min = input.type === "date" ? minDate.slice(0, 10) : minDate;
    });
  })();

  function getControl(form, field) {
    return form.elements.namedItem(field);
  }


  // iOS Safari's on-screen keyboard changes the visual viewport but not always
  // the CSS layout viewport. Keep dialogs inside the visible portion of screen.
  function syncMobileDialogViewport() {
    const viewport = window.visualViewport;
    const mobile = window.matchMedia("(max-width: 760px)").matches;
    const root = document.documentElement;
    if (!mobile) {
      root.style.removeProperty("--booking-visual-height");
      root.style.removeProperty("--booking-visual-top");
      return;
    }
    root.style.setProperty("--booking-visual-height",
      Math.max(180, Math.floor(viewport?.height || window.innerHeight)) + "px");
    root.style.setProperty("--booking-visual-top",
      Math.max(0, Math.floor(viewport?.offsetTop || 0)) + "px");
  }
  syncMobileDialogViewport();
  window.addEventListener("resize", syncMobileDialogViewport, { passive: true });
  window.visualViewport?.addEventListener("resize", syncMobileDialogViewport, { passive: true });
  window.visualViewport?.addEventListener("scroll", syncMobileDialogViewport, { passive: true });

  const bookingDialog = document.getElementById("booking-dialog");
  const bookingLocations = new Map();
  function initializeLocationAutocomplete() {
    const dataNode = document.getElementById("location-autocomplete-data");
    if (!dataNode) return;
    let catalog;
    try { catalog = JSON.parse(dataNode.textContent); }
    catch (error) { console.error("Location suggestions unavailable", error); return; }
    const entries = Array.isArray(catalog.entries) ? catalog.entries : [];
    for (const entry of entries) bookingLocations.set(entry.label, entry.id);
    const words = catalog.text || {};
    const pickers = [...document.querySelectorAll("[data-location-picker]")];
    let activePicker = null;
    const setLocationEditing = () => {
      document.body.classList.toggle("location-is-editing",
        pickers.some(picker => picker.querySelector("input") === document.activeElement));
    };
  
    const normalize = (text) => String(text || "")
      .normalize("NFD").replace(/[\u0300-\u036f]/g,"")
      .toLowerCase().replace(/ё/g,"е").replace(/ł/g,"l").replace(/æ/g,"ae")
      .replace(/[^\p{L}\p{N}]+/gu," ").trim();
  
    const candidates = (mode, value) => {
      const term = normalize(value);
      // Route requests work in both directions: Belarus, Europe and airports
      // must be discoverable as either the departure or the destination.
      const pool = entries;
      if (!term) {
        return [...pool].sort((a,b) => Number(b.mode === mode) - Number(a.mode === mode)
          || Number(b.popular) - Number(a.popular)
          || a.label.localeCompare(b.label, document.documentElement.lang));
      }
      const scored = pool.map(item => {
        const label = normalize(item.label);
        const all = normalize(item.terms || item.label);
        const words = all.split(" ");
        const value = normalize(item.id);
        const score = label.startsWith(term) || value.startsWith(term) ? 0
          : words.some(word => word.startsWith(term)) ? 1
          : all.includes(term) ? 2 : 99;
        return { item, score };
      }).filter(result => result.score < 99);
      scored.sort((a,b) => a.score-b.score || Number(b.item.popular)-Number(a.item.popular)
        || a.item.label.localeCompare(b.item.label));
      return scored.map(result=>result.item);
    };
  
    function updatePosition(picker) {
      if (!picker || picker !== activePicker) return;
      const input = picker.querySelector("input");
      const panel = picker.querySelector(".location-suggestions");
      if (panel.hidden) return;
      const viewport = window.visualViewport;
      const topLimit = viewport?.offsetTop || 0;
      const bottomLimit = topLimit+(viewport?.height || window.innerHeight);
      const rect = picker.getBoundingClientRect();
      const width = Math.min(Math.max(270,rect.width),window.innerWidth-24);
      const left = Math.max(12,Math.min(rect.left,window.innerWidth-width-12));
      const below = bottomLimit-rect.bottom-15;
      const above = rect.top-topLimit-15;
      const upward = below < 205 && above > below;
      const available = upward ? above : below;
      const height = Math.min(340,Math.max(118,available-5));
      panel.style.width = width+"px";
      panel.style.left = left+"px";
      panel.style.maxHeight = height+"px";
      panel.style.top = (upward ? Math.max(topLimit+8,rect.top-height-9) : rect.bottom+9)+"px";
      panel.classList.toggle("location-suggestions-up",upward);
    }
  
    function closePicker(picker) {
      if (!picker) return;
      const input = picker.querySelector("input");
      const panel = picker.querySelector(".location-suggestions");
      panel.hidden = true;
      panel.replaceChildren();
      input.setAttribute("aria-expanded","false");
      input.removeAttribute("aria-activedescendant");
      picker.classList.remove("is-suggesting");
      picker._activeIndex = -1;
      picker._suggestions = [];
      if (activePicker === picker) activePicker = null;
      setLocationEditing();
    }
  
    function activate(picker,index) {
      const panel = picker.querySelector(".location-suggestions");
      const opts = [...panel.querySelectorAll("[role=option]")];
      if (!opts.length) return;
      const active = (index+opts.length)%opts.length;
      opts.forEach((option,i)=>option.setAttribute("aria-selected",String(i===active)));
      picker._activeIndex = active;
      const target = opts[active];
      picker.querySelector("input").setAttribute("aria-activedescendant",target.id);
      target.scrollIntoView({block:"nearest"});
    }
  
    function choose(picker,value) {
      const input = picker.querySelector("input");
      input.value = value;
      input.dispatchEvent(new Event("change",{bubbles:true}));
      picker.querySelector(".location-clear").hidden = !input.value.trim();
      closePicker(picker);
      const nextInput = picker.closest(".quick-booking, .booking-form")?.querySelector(
        'input[name="to"]'
      );
      if (input.name === "fromPreset" && nextInput && nextInput !== input) {
        nextInput.focus();
      } else {
        input.blur();
      }
    }
  
    function render(picker,query) {
      if (activePicker && activePicker!==picker) closePicker(activePicker);
      activePicker=picker;
      picker.classList.add("is-suggesting");
      const input=picker.querySelector("input");
      const panel=picker.querySelector(".location-suggestions");
      const mode=picker.dataset.locationMode;

      picker._fullList = !query.trim();
      const matches=candidates(mode,query);
      picker._suggestions=matches;
      picker._activeIndex=-1;
      input.removeAttribute("aria-activedescendant");
      panel.replaceChildren();
  
      panel.scrollTop = 0;
      if (!matches.length && normalize(query).length < 3) {
        closePicker(picker);
        return;
      }
      matches.forEach((item,i)=>{
        const opt=document.createElement("button");
        opt.type="button";
        opt.tabIndex=-1;
        opt.className="location-suggestion";
        opt.id=panel.id+"-option-"+i;
        opt.setAttribute("role","option");
        opt.setAttribute("aria-selected","false");
        const icon=document.createElement("span");
        icon.className="location-suggestion-icon";
        icon.setAttribute("aria-hidden","true");
        icon.textContent=item.type==="airport"?"✈":"⌖";
        const names=document.createElement("span");
        names.className="location-suggestion-copy";
        const heading=document.createElement("strong");
        heading.textContent=item.label;
        const supporting=document.createElement("small");
        const category=item.type==="airport" ? words.airport : words.city;
        const area=words.country?.[item.country] || item.country;
        supporting.textContent=[category,area].filter(Boolean).join(" · ");
        names.append(heading,supporting);
        opt.append(icon,names);
        opt.addEventListener("pointerdown",(event)=>event.preventDefault());
        opt.addEventListener("click",()=>choose(picker,item.label));
        panel.append(opt);
      });
  
      const customText=query.trim();
      const exact=matches.some(item=>normalize(item.label)===normalize(customText));
      // A single character should show matches, not a distracting "use X" row.
      if (customText.length >= 3 && !exact) {
        const custom=document.createElement("button");
        custom.type="button";
        custom.tabIndex=-1;
        custom.id=panel.id+"-option-custom";
        custom.className="location-suggestion location-suggestion-custom";
        custom.setAttribute("role","option");
        custom.setAttribute("aria-selected","false");
        const icon=document.createElement("span");
        icon.className="location-suggestion-icon";
        icon.setAttribute("aria-hidden","true");
        icon.textContent="+";
        const title=document.createElement("span");
        title.className="location-suggestion-copy";
        const strong=document.createElement("strong");
        strong.textContent=words.custom || "Use entered address";
        const small=document.createElement("small");
        small.textContent=customText;
        title.append(strong,small);
        custom.append(icon,title);
        custom.addEventListener("pointerdown",(event)=>event.preventDefault());
        custom.addEventListener("click",()=>choose(picker,customText));
        panel.append(custom);
      }
  
      panel.hidden=false;
      input.setAttribute("aria-expanded","true");
      updatePosition(picker);
    }
  
    pickers.forEach((picker)=>{
      const input=picker.querySelector("input");
      const clear=picker.querySelector(".location-clear");
      const labels = {
        en:["Clear","Show all locations"],ru:["Очистить","Показать все места"],pl:["Wyczyść","Pokaż wszystkie miejsca"],
        lt:["Išvalyti","Rodyti visas vietas"],lv:["Notīrīt","Rādīt visas vietas"],de:["Löschen","Alle Orte anzeigen"],fr:["Effacer","Afficher tous les lieux"]
      }[document.documentElement.lang] || ["Clear","Show all locations"];
      clear.hidden=!input.value.trim();
      clear.title=labels[0];
      clear.setAttribute("aria-label",labels[0]+" · "+input.getAttribute("aria-label"));
      const browse=document.createElement("button");
      browse.type="button";
      browse.className="location-browse";
      browse.title=labels[1];
      browse.setAttribute("aria-label",labels[1]+" · "+input.getAttribute("aria-label"));
      browse.setAttribute("aria-haspopup","listbox");
      browse.setAttribute("aria-controls",input.getAttribute("aria-controls"));
      clear.after(browse);
      browse.addEventListener("pointerdown",event=>event.preventDefault());
      browse.addEventListener("click",()=>{
        const close=activePicker===picker && picker._fullList;
        input.focus({preventScroll:true});
        if (close) closePicker(picker);
        else render(picker,"");
      });
      input.addEventListener("click",()=>{if (activePicker!==picker) render(picker,"");});
      input.addEventListener("change",()=>{clear.hidden=!input.value.trim();});
      input.addEventListener("focus",()=>{
        setLocationEditing();
        if (input.value) input.select();
        render(picker,"");
      });
      input.addEventListener("blur",()=>{
        closePicker(picker);
        document.body.classList.toggle("location-is-editing",
          pickers.some(p => p.querySelector("input") === document.activeElement));
      });
      input.addEventListener("input",()=>{
        clear.hidden=!input.value.trim();
        setLocationEditing();
        render(picker,input.value);
      });
      input.addEventListener("keydown",(event)=>{
        if (event.key==="ArrowDown" || event.key==="ArrowUp"){
          event.preventDefault();
          if (picker!==activePicker) {
            render(picker,"");
          }
          const total=picker.querySelectorAll(".location-suggestions [role=option]").length;
          if (total) activate(picker,event.key==="ArrowDown"?picker._activeIndex+1:picker._activeIndex===-1?total-1:picker._activeIndex-1);
        } else if (event.key==="Enter" && picker===activePicker) {
          const options=[...picker.querySelectorAll(".location-suggestions [role=option]")];
          if (picker._activeIndex >= 0 && options[picker._activeIndex]) {
            event.preventDefault();
            options[picker._activeIndex].click();
          } else {
            event.preventDefault();
            closePicker(picker);
            const next=picker.closest(".quick-booking, .booking-form")?.querySelector('input[name="to"]');
            if (input.name==="fromPreset" && next) next.focus();
            else input.blur();
          }
        } else if (event.key==="Escape" && picker===activePicker) {
          event.preventDefault();
          event.stopPropagation();
          closePicker(picker);
        } else if (event.key==="Tab") closePicker(picker);
      });
      clear.addEventListener("click",()=>{
        input.value="";
        input.dispatchEvent(new Event("change",{bubbles:true}));
        input.focus({preventScroll:true});
        render(picker,"");
        clear.hidden=true;
      });
    });
    document.addEventListener("pointerdown",(event)=>{
      if (!activePicker) return;
      const panel=activePicker.querySelector(".location-suggestions");
      if (!activePicker.contains(event.target) && !panel.contains(event.target)) closePicker(activePicker);
    },true);
    document.addEventListener("focusin",(event)=>{
      if (activePicker && !activePicker.contains(event.target)) closePicker(activePicker);
    });
    const reposition=()=>{if(activePicker) updatePosition(activePicker)};
    window.addEventListener("resize",reposition,{passive:true});
    document.addEventListener("scroll",reposition,true);
    window.visualViewport?.addEventListener("resize",reposition,{passive:true});
    window.visualViewport?.addEventListener("scroll",reposition,{passive:true});
  }
  initializeLocationAutocomplete();

  document.querySelectorAll("[data-open-booking]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      syncMobileDialogViewport();
      bookingDialog?.showModal();
    });
  });
  bookingDialog?.querySelector("[data-close-booking]")?.addEventListener("click", () => bookingDialog.close());
  bookingDialog?.addEventListener("click", (event) => {
    if (event.target === bookingDialog) bookingDialog.close();
  });
  // Passenger counts are kept as individual booking fields. Children and infants
  // count towards the maximum of eight seats; pets and suitcases are separate.
  const passengerPickers = [...document.querySelectorAll("[data-passenger-picker]")];

  function formatPassengerCount(picker, total) {
    if (picker.dataset.language === "ru" && total > 1 && total < 5) {
      return total + " пассажира";
    }
    const word = total === 1 ? picker.dataset.passengerOne : picker.dataset.passengerMany;
    return total + " " + word;
  }

  function updatePassengerPicker(picker) {
    const form = picker.closest("form");
    if (!form) return;
    const field = (name) => getControl(form, name);
    const number = (name) => Number(field(name)?.value || 0);
    const total = number("adults") + number("children") + number("infants");
    field("passengers").value = String(total);

    picker.querySelectorAll("[data-count-output]").forEach((output) => {
      const name = output.dataset.countOutput;
      output.textContent = String(number(name));
    });
    picker.querySelectorAll("[data-count-row]").forEach((row) => {
      const name = row.dataset.countRow;
      const min = name === "adults" ? 1 : 0;
      const max = name === "luggage" ? 25 : 8;
      const value = number(name);
      const minus = row.querySelector('[data-step="-1"]');
      const plus = row.querySelector('[data-step="1"]');
      if (minus) minus.disabled = value <= min;
      if (plus) plus.disabled = value >= max ||
        (["adults", "children", "infants"].includes(name) && total >= 8);
    });
    let classLabel = "";
    picker.querySelectorAll("[data-vehicle-class]").forEach((button) => {
      const selected = button.dataset.vehicleClass === field("carClass")?.value;
      button.setAttribute("aria-pressed", String(selected));
      if (selected) classLabel = button.textContent.trim();
    });
    const summary = picker.querySelector("[data-passenger-summary]");
    if (summary) summary.textContent = formatPassengerCount(picker, total) + " · " + classLabel;
  }

  function closePassengerPicker(picker, restoreFocus = false) {
    const panel = picker.querySelector(".passenger-panel");
    const toggle = picker.querySelector(".passenger-toggle");
    if (panel) panel.hidden = true;
    if (toggle) toggle.setAttribute("aria-expanded", "false");
    if (restoreFocus) toggle?.focus({ preventScroll: true });
  }

  passengerPickers.forEach((picker) => {
    const form = picker.closest("form");
    const panel = picker.querySelector(".passenger-panel");
    const toggle = picker.querySelector(".passenger-toggle");
    const warning = picker.querySelector(".passenger-limit-warning");
    if (!form || !panel || !toggle) return;

    toggle.addEventListener("click", () => {
      const wasOpen = !panel.hidden;
      passengerPickers.forEach((other) => closePassengerPicker(other));
      panel.hidden = wasOpen;
      toggle.setAttribute("aria-expanded", String(!wasOpen));
      if (warning) warning.hidden = true;
    });

    picker.querySelectorAll("[data-step][data-field]").forEach((button) => {
      button.addEventListener("click", () => {
        const name = button.dataset.field;
        const field = getControl(form, name);
        if (!field) return;
        const current = Number(field.value || 0);
        const change = Number(button.dataset.step);
        const min = name === "adults" ? 1 : 0;
        const max = name === "luggage" ? 25 : 8;
        const total = ["adults", "children", "infants"].reduce(
          (sum, key) => sum + Number(getControl(form, key)?.value || 0), 0);
        if (change > 0 && ["adults", "children", "infants"].includes(name) && total >= 8) {
          if (warning) warning.hidden = false;
          return;
        }
        field.value = String(Math.max(min, Math.min(max, current + change)));
        if (warning) warning.hidden = true;
        updatePassengerPicker(picker);
      });
    });

    picker.querySelectorAll("[data-vehicle-class]").forEach((button) => {
      button.addEventListener("click", () => {
        getControl(form, "carClass").value = button.dataset.vehicleClass;
        const model = getControl(form, "vehicleModel");
        if (model?.value) {
          const matching = document.querySelector(`[data-request-model="${model.value}"]`);
          if (matching?.dataset.requestClass !== button.dataset.vehicleClass) {
            model.value = "";
            model.dispatchEvent(new Event("change", { bubbles: true }));
          }
        }
        updatePassengerPicker(picker);
      });
    });
    picker.querySelector("[data-apply-passengers]")?.addEventListener("click", () => {
      closePassengerPicker(picker, true);
    });
    picker.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !panel.hidden) {
        event.preventDefault();
        event.stopPropagation();
        closePassengerPicker(picker, true);
      }
    });
    updatePassengerPicker(picker);
  });

  document.addEventListener("click", (event) => {
    passengerPickers.forEach((picker) => {
      if (!picker.contains(event.target)) closePassengerPicker(picker);
    });
  });


  // Show actual fleet models as optional preferences. This never confirms a
  // vehicle or a price; the coordinator checks availability per route.
  const modelForm = bookingDialog?.querySelector(".booking-form");
  const modelSelect = modelForm?.elements.namedItem("vehicleModel");
  const carPicker = modelForm?.querySelector("[data-passenger-picker]");
  const modelButtons = [...document.querySelectorAll("[data-request-model]")];
  const modelKind = Object.fromEntries(modelButtons.map(button => [
    button.dataset.requestModel, button.dataset.requestClass
  ]));

  function highlightRequestedModel() {
    const selected = modelSelect?.value || "";
    modelButtons.forEach((button) => {
      const active = selected !== "" && button.dataset.requestModel === selected;
      button.setAttribute("aria-pressed", String(active));
      button.closest(".fleet-show-card")?.classList.toggle("fleet-selected", active);
    });
  }

  modelSelect?.addEventListener("change", () => {
    const matchedClass = modelKind[modelSelect.value];
    if (matchedClass && modelForm) {
      const classInput = getControl(modelForm, "carClass");
      if (classInput) classInput.value = matchedClass;
      if (carPicker) updatePassengerPicker(carPicker);
    }
    highlightRequestedModel();
  });

  modelButtons.forEach(button => button.addEventListener("click", () => {
    if (!modelSelect || !bookingDialog || !modelForm) return;
    modelSelect.value = button.dataset.requestModel;
    modelSelect.dispatchEvent(new Event("change", { bubbles: true }));
    if (!bookingDialog.open) bookingDialog.showModal();
    syncMobileDialogViewport();
    const extras = modelSelect.closest("details");
    if (extras) extras.open = true;
    const field = modelSelect.closest(".vehicle-model-field");
    field?.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    // Do not focus the select here: focusing it may open the iPhone picker
    // and cover the dialog before the visitor can review the choice.
  }));

  // Photos are served by ComfortLine's original fleet site and a licensed
  // city photographer. Retain a useful local fallback when remote images fail.
  document.querySelectorAll(".fleet-photo img, .route-local-scene img").forEach((img) => {
    img.addEventListener("error", () => {
      if (img.getAttribute("src") === "/assets/comfortline-transfer-van.webp") return;
      img.setAttribute("src", "/assets/comfortline-transfer-van.webp");
    });
  });

  document.querySelectorAll(".quick-booking").forEach((quick) => {
    quick.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!quick.reportValidity()) return;
      // The date and passenger details are completed inside the booking dialog.
      const details = document.querySelector(".booking-form");
      if (!details || !bookingDialog) return;
      for (const name of ["fromPreset", "to"]) {
        const source = getControl(quick, name);
        const target = getControl(details, name);
        if (source && target) {
          target.value = source.value;
          target.dispatchEvent(new Event("change",{bubbles:true}));
        }
      }
      const detailedPicker = details.querySelector("[data-passenger-picker]");
      if (detailedPicker) updatePassengerPicker(detailedPicker);
      syncMobileDialogViewport();
      bookingDialog.showModal();
      // Do not show the mobile keyboard immediately: allow the user to review the form.
      if (!window.matchMedia("(max-width: 760px)").matches) {
        getControl(details, "date")?.focus({ preventScroll: true });
      }
    });
  });

  // Only send catalog IDs. Both route inputs also accept private street addresses.
  function bookingContext(form) {
    const locationId = name => bookingLocations.get(form.elements.namedItem(name)?.value.trim()) || "other";
    return {
      pickup_location: locationId("fromPreset"),
      dropoff_location: locationId("to"),
      enquiry_language: form.dataset.lang || "en"
    };
  }

  function trackBookingEvent(name, params) {
    if (typeof window.gtag !== "function") return false;
    try {
      window.gtag("event", name, {
        send_to: ["G-8KRPFYH7RZ", "G-4P26GE2YPD"],
        ...params
      });
      return true;
    } catch (_) {
      return false;
    }
  }

  // Contact clicks are expressions of interest, separate from accepted leads.
  document.addEventListener("click", (event) => {
    const link = event.target.closest?.("a[href]");
    if (!link) return;
    const channel = {
      "tel:": "phone", "mailto:": "email", "viber:": "viber",
      "wa.me": "whatsapp", "t.me": "telegram", "m.me": "messenger"
    }[link.protocol === "https:" ? link.hostname : link.protocol];
    if (channel) trackBookingEvent("contact_click", { contact_channel: channel });
  }, true);

  function confirmBooking(reference, context) {
    // The booking API has confirmed acceptance. Never replay a lead on page load.
    const marker = "comfortline-lead:" + reference;
    try {
      if (sessionStorage.getItem(marker)) {
        window.location.assign("/thank-you/");
        return;
      }
      sessionStorage.setItem(marker, "1");
    } catch (_) { /* Storage is optional for the single submission path. */ }

    let redirected = false;
    function redirect() {
      if (redirected) return;
      redirected = true;
      clearTimeout(fallback);
      window.location.assign("/thank-you/");
    }
    const fallback = setTimeout(redirect, 900);
    try {
      window.dataLayer?.push({
        event: "booking_enquiry_email_accepted",
        enquiry_reference: reference,
        enquiry_language: context.enquiry_language
      });
    } catch (_) { /* A third-party tag must never block confirmation. */ }
    const queued = trackBookingEvent("generate_lead", {
      ...context,
      event_callback: redirect,
      event_timeout: 800
    });
    if (!queued) redirect();
  }

  document.querySelectorAll(".booking-form").forEach((form) => {
    let sending = false;
    form.addEventListener("input", () => {
      trackBookingEvent("booking_start", bookingContext(form));
    }, { once: true });
    const phoneInput = form.elements.namedItem("phone");
    const status = form.querySelector(".booking-status");

    function showBookingError(text) {
      if (!status) return;
      status.hidden = false;
      status.classList.add("booking-error");
      status.textContent = text;
    }

    phoneInput?.addEventListener("input", () => {
      phoneInput.setCustomValidity("");
      if (status?.classList.contains("booking-error")) status.hidden = true;
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (sending || !form.reportValidity()) return;

      const enteredPhone = String(phoneInput?.value || "").trim();
      const dial = form.querySelector("[data-dial-code]")?.value || "";
      const phone = enteredPhone.startsWith("+") ? enteredPhone : enteredPhone.startsWith("00") ? "+" + enteredPhone.slice(2) : dial + enteredPhone;
      const digits = phone.replace(/\D/g, "");
      if (enteredPhone.replace(/\D/g, "").length < 6 || digits.length < 6 || digits.length > 16 || !/^[+\d()\s.-]+$/.test(phone)) {
        const explanation = form.dataset.invalidPhone || "Enter a valid contact phone number.";
        phoneInput.setCustomValidity(explanation);
        phoneInput.reportValidity();
        showBookingError(explanation);
        return;
      }

      const from = String(form.elements.namedItem("fromPreset")?.value || "").trim();
      const to = String(form.elements.namedItem("to")?.value || "").trim();
      if (from.toLocaleLowerCase() === to.toLocaleLowerCase()) {
        showBookingError(form.dataset.invalidRoute || "Departure and destination must be different.");
        form.elements.namedItem("fromPreset")?.focus();
        return;
      }

      const modelChoice = form.elements.namedItem("vehicleModel");
      const modelOption = modelChoice?.selectedOptions?.[0];
      const maximumSeats = Number(modelOption?.dataset.seats || 0);
      const people = Number(form.elements.namedItem("passengers")?.value || 1);
      if (modelChoice?.value && maximumSeats > 0 && people > maximumSeats) {
        const explanation = (form.dataset.capacityError || "Choose a larger vehicle for your group.")
          .replace("{seats}", String(maximumSeats))
          .replace("{people}", String(people));
        showBookingError(explanation);
        const extras = modelChoice.closest("details");
        if (extras) extras.open = true;
        modelChoice.focus({ preventScroll: true });
        modelChoice.closest("label")?.scrollIntoView({ block: "center", behavior: "smooth" });
        return;
      }

      const lang = form.dataset.lang || "en";
      const sendButton = form.querySelector(".booking-prepare");
      const message = status;
      const originalButtonMarkup = sendButton?.innerHTML || "";
      const payload = Object.fromEntries(new FormData(form).entries());
      const context = bookingContext(form);
      payload.phone = phone;
      const lines = [...form.querySelectorAll("input[name], select[name], textarea[name]")]
        .filter((control) => control.name !== "website")
        .map((control) => {
          const label = control.id ? form.querySelector('label[for="' + control.id + '"]') : null;
          const labelText = label?.textContent?.trim() ||
            control.closest("label")?.querySelector("span")?.textContent?.trim() ||
            control.name;
          const fieldValue = control.tagName === "SELECT"
            ? control.selectedOptions[0]?.textContent?.trim()
            : control.value.trim();
          return labelText + ": " + (fieldValue || "—");
        });

      sending = true;
      if (message) { message.hidden = false; message.classList.remove("booking-error"); message.textContent = form.dataset.sending || "Sending…"; }
      if (sendButton) { sendButton.disabled = true; sendButton.textContent = form.dataset.sending || "Sending…"; }

      let accepted = false;
      try {
        const response = await fetch("/api/booking", {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ lang, fields: payload })
        });
        const result = await response.json();
        if (!response.ok || result.success !== true || !/^CL-[0-9]{8}-[A-F0-9]{10}$/.test(result.reference)) {
          throw new Error(result?.code || "email_dispatch_failed");
        }

        accepted = true; // Server confirms the mail service accepted the email for delivery.
        const reference = result.reference;
        const subject = subjects[lang] || subjects.en;
        const enquiry = { reference, subject, summary: lines.join("\n"), createdAt: new Date().toISOString(), emailAccepted: true };
        try {
          sessionStorage.setItem("comfortline-enquiry:" + reference, JSON.stringify(enquiry));
          sessionStorage.setItem("comfortline-last-booking", JSON.stringify({ lang, reference }));
        } catch (_) {
          // Keep only the language and reference when browser storage is unavailable.
          window.name = "comfortline-confirmation:" + lang + ":" + reference;
        }
        window.addEventListener("pageshow", (event) => {
          if (!event.persisted) return;
          sending = false;
          if (message) message.hidden = true;
          if (sendButton) { sendButton.disabled = false; sendButton.innerHTML = originalButtonMarkup; }
        }, { once: true });
        confirmBooking(reference, context);
      } catch (error) {
        // Keep all entered details and explain validation vs email-service errors.
        const code = error?.message;
        let explanation;
        if (code === "invalid_phone") {
          explanation = form.dataset.invalidPhone;
          phoneInput?.setCustomValidity(explanation);
          phoneInput?.reportValidity();
        } else if (code === "invalid_payload") {
          explanation = form.dataset.invalidForm;
        } else if (code === "rate_limited") {
          explanation = form.dataset.rateLimited;
        } else if (code === "email_unavailable") {
          explanation = form.dataset.serviceUnavailable;
        } else if (error?.name === "TypeError") {
          explanation = form.dataset.networkError;
        }
        showBookingError(explanation || form.dataset.sendError || "Email sending failed. Please try again.");
      } finally {
        if (!accepted) sending = false;
        if (!accepted && sendButton) { sendButton.disabled = false; sendButton.innerHTML = originalButtonMarkup; }
      }
    });
  });

  let thankyou = document.querySelector("[data-booking-thankyou]");
  if (thankyou) {
    let ref = new URLSearchParams(window.location.search).get("ref") || "";
    let minimal = false;
    let draft = null;
    if (location.pathname === "/thank-you/") {
      let receipt;
      const fallback = /^comfortline-confirmation:([a-z]{2}):(CL-[0-9]{8}-[A-F0-9]{10})$/.exec(window.name);
      if (fallback) {
        window.name = "";
        receipt = { lang: fallback[1], reference: fallback[2], minimal: true };
        history.replaceState({ bookingReceipt: receipt }, "");
      } else {
        receipt = history.state?.bookingReceipt;
        if (!receipt) {
          try {
            receipt = JSON.parse(sessionStorage.getItem("comfortline-last-booking"));
            sessionStorage.removeItem("comfortline-last-booking");
          } catch (_) {}
          if (receipt) history.replaceState({ bookingReceipt: receipt }, "");
        }
      }
      ref = receipt?.reference || "";
      minimal = receipt?.minimal === true;
      const localized = Array.from(document.querySelectorAll("template[data-thanks-language]"))
        .find(template => template.dataset.thanksLanguage === receipt?.lang);
      if (localized) {
        thankyou.replaceWith(localized.content.cloneNode(true));
        thankyou = document.querySelector("[data-booking-thankyou]");
        document.documentElement.lang = receipt.lang;
        const home = document.querySelector(".thanks-header .brand");
        if (home) home.href = "/" + receipt.lang + "/";
        document.title = localized.dataset.title;
      }
    }
    try { if (ref) draft = JSON.parse(sessionStorage.getItem("comfortline-enquiry:" + ref) || "null"); }
    catch (_) {}
    const refNode = thankyou.querySelector("[data-inquiry-reference]");
    const details = thankyou.querySelector("[data-inquiry-summary]");
    const actions = thankyou.querySelector(".thanks-actions");
    const missing = thankyou.querySelector(".thanks-missing");
    const confirmation = thankyou.querySelector("[data-inquiry-confirmation]");
    if (refNode) refNode.textContent = ref || "—";
    if (draft?.reference === ref && draft.emailAccepted === true) {
      if (confirmation) confirmation.hidden = false;
      if (missing) missing.hidden = true;
      const text = draft.subject + "\nReference: " + ref + "\n\n" + draft.summary;
      if (details) details.textContent = draft.summary;
      const wa = thankyou.querySelector("[data-inquiry-whatsapp]");
      const em = thankyou.querySelector("[data-inquiry-email]");
      if (wa) wa.href = "https://wa.me/375291552776?text=" + encodeURIComponent(text);
      if (em) em.href = "mailto:info@comfortline.by?subject=" + encodeURIComponent(draft.subject + " " + ref) + "&body=" + encodeURIComponent(text);
      [wa, em].forEach(link => link?.addEventListener("click", () => {
        if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: "booking_enquiry_send_intent", enquiry_reference: ref, channel: link === wa ? "whatsapp" : "email" });
      }));
    } else {
      if (details?.parentElement) details.parentElement.hidden = true;
      if (actions) actions.hidden = true;
      if (minimal && confirmation) confirmation.hidden = false;
      if (missing) missing.hidden = minimal;
    }
    const copy = thankyou.querySelector("[data-copy-reference]");
    copy?.addEventListener("click", async () => {
      if (!ref) return;
      try { await navigator.clipboard.writeText(ref); }
      catch (error) { window.prompt("Copy reference:", ref); }
    });
  }
  const navigationMenus = [...document.querySelectorAll(".language-menu, .mobile-nav")];
  navigationMenus.forEach((menu) => {
    menu.addEventListener("toggle", () => {
      if (!menu.open) return;
      navigationMenus.forEach((other) => {
        if (other !== menu) other.open = false;
      });
    });
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => { menu.open = false; });
    });
  });

  document.addEventListener("click", (event) => {
    navigationMenus.forEach((menu) => {
      if (!menu.contains(event.target)) menu.open = false;
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    navigationMenus.forEach((menu) => {
      if (menu.open) {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    });
  });

  // Reader suggestions and anonymised travel stories (Travel Guide only).
  document.querySelectorAll("[data-travel-guide-submission]").forEach((form) => {
    const status=form.querySelector(".guide-story-form-status");
    const sendButton=form.querySelector(".guide-story-submit");
    let sending=false;
    form.addEventListener("submit",async(event)=>{
      event.preventDefault();
      if(sending||!form.reportValidity())return;
      const data=Object.fromEntries(new FormData(form).entries());
      const payload={
        lang:form.dataset.lang||"en",
        type:data.type||"idea",
        title:data.title||"",
        message:data.message||"",
        name:data.name||"",
        email:data.email||"",
        website:data.website||"",
        consent:data.consent==="yes"
      };
      const original=sendButton.textContent;
      sending=true;
      sendButton.disabled=true;
      sendButton.textContent=form.dataset.sending||"Sending…";
      if(status){status.hidden=false;status.classList.remove("guide-story-form-error");status.textContent=form.dataset.sending||"Sending…";}
      try{
        const response=await fetch("/api/travel-guide-submission",{
          method:"POST",
          credentials:"same-origin",
          headers:{"Content-Type":"application/json"},
          body:JSON.stringify(payload)
        });
        const result=await response.json();
        if(!response.ok||result.success!==true||!/^TG-[0-9]{8}-[A-F0-9]{10}$/.test(result.reference||"")){
          throw new Error(result?.code||"email_unavailable");
        }
        form.reset();
        if(status){
          status.hidden=false;
          status.textContent=(form.dataset.success||"Thank you! Reference:")+" "+result.reference;
        }
      }catch(error){
        if(status){
          const code=error?.message;
          status.hidden=false;
          status.classList.add("guide-story-form-error");
          status.textContent=code==="rate_limited"?(form.dataset.rateLimited||"Please try again later.")
            :code==="invalid_payload"?(form.dataset.validation||"Please check your fields.")
            :(form.dataset.error||"Could not send. Please try again.");
        }
      }finally{
        sending=false;
        sendButton.disabled=false;
        sendButton.textContent=original;
      }
    });
  });

})();

// A single seasonal crossing per page, away from the booking controls.
(() => {
  const today = new Date();
  const month = today.getMonth();
  const day = today.getDate();
  const festive = (month === 10 && day >= 24) || month === 11 || (month === 0 && day <= 7);
  if (!festive || !document.querySelector(".atlas-hero") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const sleigh = document.createElement("img");
  sleigh.className = "christmas-sleigh";
  sleigh.alt = "";
  sleigh.setAttribute("aria-hidden", "true");
  sleigh.draggable = false;
  sleigh.addEventListener("load", () => {
    document.body.append(sleigh);
    sleigh.addEventListener("animationend", () => sleigh.remove(), {once:true});
  }, {once:true});
  sleigh.src = "/assets/christmas-sleigh.svg";
})();

/* Load public Instagram posts only as the journal approaches the viewport. */
(() => {
  const grid = document.querySelector("[data-instagram-feed]");
  if (!grid) return;
  const load = async () => {
    try {
      const response = await fetch("/api/instagram-feed",{credentials:"omit",signal:AbortSignal.timeout(10000)});
      if (!response.ok) return;
      const {success,posts} = await response.json();
      if (!success || !Array.isArray(posts) || !posts.length) return;
      for (let index = posts.length - 1; index > 0; index--) {
        const other = Math.floor(Math.random() * (index + 1));
        [posts[index], posts[other]] = [posts[other], posts[index]];
      }
      for (const post of posts.slice(0,6)) {
        const link = document.createElement("a");
        link.className = "instagram-journal-post";
        link.href = post.permalink;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label",post.caption || grid.dataset.postLabel || "Instagram");
        const image = document.createElement("img");
        image.src = post.image;
        image.alt = post.caption || grid.dataset.postLabel || "Instagram";
        image.loading = "lazy";
        image.decoding = "async";
        image.referrerPolicy = "no-referrer";
        image.addEventListener("error",()=>{link.remove();if(!grid.children.length)grid.hidden=true;},{once:true});
        link.append(image);
        if (post.type === "VIDEO" || post.type === "CAROUSEL_ALBUM") {
          const mark = document.createElement("span");
          mark.className = "instagram-post-mark";
          mark.setAttribute("aria-hidden","true");
          mark.textContent = post.type === "VIDEO" ? "▶" : "▣";
          link.append(mark);
        }
        grid.append(link);
      }
      grid.hidden = !grid.children.length;
    } catch {}
  };
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {observer.disconnect();load();}
    },{rootMargin:"400px"});
    observer.observe(grid.closest(".instagram-journal"));
  } else load();
})();
