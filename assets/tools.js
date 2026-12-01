/* ============================================================
   GIBS Style Guide: Toolkit (v2.0)
   1.  UK/SA spelling and dash troubleshooter
   1b. GIBS approved-word register
   1c. Reword with AI (Netlify function, network)
   2.  UDL/WCAG interactive idea generator + AI build prompt
   3.  Team notes (Netlify function, network)
   ============================================================ */
(function () {
  "use strict";

  /* ==========================================================
     1 · UK / SA SPELLING TROUBLESHOOTER
     ========================================================== */

  // Explicit US -> UK/SA dictionary (most reliable). Lowercase keys.
  var DICT = {
    // -ize / -ise family
    organize:"organise", organized:"organised", organizing:"organising", organization:"organisation", organizations:"organisations", organizational:"organisational",
    realize:"realise", realized:"realised", realizing:"realising", realization:"realisation",
    recognize:"recognise", recognized:"recognised", recognizing:"recognising",
    emphasize:"emphasise", emphasized:"emphasised", emphasizing:"emphasising",
    prioritize:"prioritise", prioritized:"prioritised", prioritizing:"prioritising",
    summarize:"summarise", summarized:"summarised", summarizing:"summarising",
    maximize:"maximise", minimize:"minimise", optimize:"optimise", optimized:"optimised", optimizing:"optimising",
    specialize:"specialise", specialized:"specialised", customize:"customise", customized:"customised",
    standardize:"standardise", standardized:"standardised", categorize:"categorise", categorized:"categorised",
    characterize:"characterise", apologize:"apologise", criticize:"criticise", criticized:"criticised",
    finalize:"finalise", finalized:"finalised", finalizing:"finalising",
    formalize:"formalise", normalize:"normalise", capitalize:"capitalise", capitalized:"capitalised",
    modernize:"modernise", theorize:"theorise", hypothesize:"hypothesise", mobilize:"mobilise",
    stabilize:"stabilise", visualize:"visualise", visualized:"visualised", synthesize:"synthesise",
    memorize:"memorise", familiarize:"familiarise", civilize:"civilise", utilize:"utilise", utilized:"utilised",
    // -yze
    analyze:"analyse", analyzed:"analysed", analyzing:"analysing", analyzes:"analyses",
    paralyze:"paralyse", catalyze:"catalyse",
    // -or -> -our
    color:"colour", colored:"coloured", coloring:"colouring", colors:"colours",
    behavior:"behaviour", behaviors:"behaviours", behavioral:"behavioural",
    favor:"favour", favored:"favoured", favorite:"favourite", favorites:"favourites", favorable:"favourable",
    honor:"honour", honored:"honoured", honorable:"honourable",
    labor:"labour", labored:"laboured", neighbor:"neighbour", neighbors:"neighbours", neighborhood:"neighbourhood",
    flavor:"flavour", flavored:"flavoured", humor:"humour", humorous:"humorous",
    rumor:"rumour", vapor:"vapour", harbor:"harbour", savor:"savour", endeavor:"endeavour",
    vigor:"vigour", rigor:"rigour", odor:"odour", valor:"valour", splendor:"splendour",
    demeanor:"demeanour", parlor:"parlour", savior:"saviour", tumor:"tumour",
    // -er -> -re
    center:"centre", centered:"centred", centers:"centres", centering:"centring",
    theater:"theatre", meter:"metre", meters:"metres", liter:"litre", liters:"litres",
    fiber:"fibre", caliber:"calibre", somber:"sombre", specter:"spectre", meager:"meagre",
    maneuver:"manoeuvre",
    // -se -> -ce
    defense:"defence", offense:"offence", pretense:"pretence",
    // -og -> -ogue
    catalog:"catalogue", catalogs:"catalogues", dialog:"dialogue", analog:"analogue",
    monolog:"monologue", prolog:"prologue", epilog:"epilogue",
    // double consonant (UK doubles before -ed/-ing/-er)
    traveling:"travelling", traveled:"travelled", traveler:"traveller", travelers:"travellers",
    canceled:"cancelled", canceling:"cancelling", modeling:"modelling", modeled:"modelled",
    labeled:"labelled", labeling:"labelling", labels:"labels", fueled:"fuelled", fueling:"fuelling",
    signaling:"signalling", signaled:"signalled", counseling:"counselling", counselor:"counsellor",
    counselors:"counsellors", jeweler:"jeweller", marvelous:"marvellous", totaled:"totalled",
    // single l at word end / -ll words
    enrollment:"enrolment", enroll:"enrol", enrolled:"enrolled", fulfill:"fulfil", fulfillment:"fulfilment",
    installment:"instalment", skillful:"skilful", willful:"wilful", distill:"distil", instill:"instil",
    // misc common
    program:"programme", programs:"programmes", gray:"grey", grayer:"greyer",
    mold:"mould", molded:"moulded", smolder:"smoulder", plow:"plough",
    aluminum:"aluminium", sulfur:"sulphur", donut:"doughnut", cozy:"cosy",
    check:"cheque", tire:"tyre", curb:"kerb", mustache:"moustache", pajamas:"pyjamas",
    jewelry:"jewellery", math:"maths", acknowledgment:"acknowledgement", licorice:"liquorice",
    practiced:"practised", practicing:"practising"
  };

  // Notes attached to specific corrections
  var NOTE = {
    program:"UK 'programme'; keep 'program' only for computer code",
    programs:"UK 'programmes'; keep 'program' only for computer code",
    check:"as a bank cheque; 'check' is fine for verifying",
    practiced:"verb takes -ise; the noun stays 'practice'",
    practicing:"verb takes -ise; the noun stays 'practice'",
    utilize:"valid as 'utilise', but prefer plain 'use'",
    utilized:"valid as 'utilised', but prefer plain 'use'"
  };

  // Words that look like -ize/-ise verbs but are NOT (don't suffix-convert)
  var IZE_SAFE = {size:1,sizes:1,sized:1,sizing:1,prize:1,prizes:1,prized:1,seize:1,seizes:1,
    seized:1,seizing:1,maize:1,capsize:1,downsize:1,downsized:1,oversize:1,resize:1,resized:1,
    midsize:1,upsize:1,baize:1};

  // Light jargon / AI-tell watch (single words). value = suggested fix.
  var JARGON = {
    delve:"look at / examine", leverage:"use", leveraging:"using", leveraged:"used",
    utilize:"use", utilise:"use", utilized:"used", utilised:"used",
    elevate:"raise / improve", unlock:"open up / enable", harness:"use",
    synergy:"combined effect", synergies:"shared gains", robust:"strong / reliable",
    seamless:"smooth", holistic:"whole / rounded", paradigm:"model", myriad:"many",
    plethora:"plenty of", showcase:"show", spearhead:"lead", utilization:"use"
  };

  function matchCase(suggestion, original) {
    if (original.length > 1 && original === original.toUpperCase())
      return suggestion.toUpperCase();
    if (original[0] === original[0].toUpperCase())
      return suggestion.charAt(0).toUpperCase() + suggestion.slice(1);
    return suggestion;
  }

  // Returns {to, note} for a US spelling, or null.
  function spellingFix(lower) {
    if (DICT.hasOwnProperty(lower)) return { to: DICT[lower], note: NOTE[lower] || "" };
    if (IZE_SAFE[lower]) return null;
    // suffix fallbacks
    if (/yze$/.test(lower))   return { to: lower.replace(/yze$/, "yse"), note: "" };
    if (/yzed$/.test(lower))  return { to: lower.replace(/yzed$/, "ysed"), note: "" };
    if (/yzing$/.test(lower)) return { to: lower.replace(/yzing$/, "ysing"), note: "" };
    if (/ization$/.test(lower)) return { to: lower.replace(/ization$/, "isation"), note: "" };
    if (/ize$/.test(lower))   return { to: lower.replace(/ize$/, "ise"), note: "" };
    if (/ized$/.test(lower))  return { to: lower.replace(/ized$/, "ised"), note: "" };
    if (/izing$/.test(lower)) return { to: lower.replace(/izing$/, "ising"), note: "" };
    if (/izes$/.test(lower))  return { to: lower.replace(/izes$/, "ises"), note: "" };
    return null;
  }

  var spIn = document.getElementById("sp-in");
  var spResult = document.getElementById("sp-result");

  function runSpellCheck() {
    var text = (spIn.value || "").trim();
    if (!text) {
      spResult.innerHTML = '<div class="verdict warn"><span class="vic">!</span><div>Type or paste some text first.</div></div>';
      return;
    }
    var dashes = (text.match(/[\u2013\u2014]/g) || []).length;
    var spell = [];   // {from,to,note}
    var style = [];   // {from,to}
    var house = [];   // {from,to,note}  GIBS approved-word preferences
    var seenSpell = {}, seenStyle = {}, seenHouse = {};

    // GIBS approved-word (house style) scan: phrases and words, case-insensitive
    APPROVED.forEach(function (a) {
      if (!a.avoid) return;
      var re = new RegExp("\\b" + escapeRegex(a.avoid) + "\\b", "i");
      if (re.test(text)) {
        var key = a.avoid.toLowerCase();
        if (!seenHouse[key]) { house.push({ from: a.avoid, to: a.pref, note: a.note || "" }); seenHouse[key] = 1; }
      }
    });

    var html = escapeHtml(text).replace(/[A-Za-z][A-Za-z'\u2019-]*/g, function (word) {
      var lower = word.toLowerCase().replace(/[\u2019']/g, "'");
      var fix = spellingFix(lower.replace(/'/g, ""));
      if (fix && fix.to !== lower.replace(/'/g, "")) {
        var to = matchCase(fix.to, word);
        var key = word.toLowerCase();
        if (!seenSpell[key]) { spell.push({ from: word, to: to, note: fix.note }); seenSpell[key] = 1; }
        return '<mark class="sp-flag" title="UK/SA: ' + to + '">' + word + "</mark>";
      }
      var jbase = lower.replace(/'/g, "");
      if (JARGON.hasOwnProperty(jbase)) {
        var jk = jbase;
        if (!seenStyle[jk]) { style.push({ from: word, to: JARGON[jbase] }); seenStyle[jk] = 1; }
        return '<mark class="sp-style" title="Plainer: ' + JARGON[jbase] + '">' + word + "</mark>";
      }
      return word;
    });
    // Em and en dashes are banned in all GIBS copy (Checklist v6, section 13)
    html = html.replace(/(\d)\s*\u2013\s*(\d)/g, '$1<mark class="sp-flag" title="Use \u2018to\u2019 for ranges">\u2013</mark>$2')
               .replace(/\u2014/g, '<mark class="sp-flag" title="No em dashes: use a comma, full stop, colon or \u2018and\u2019">\u2014</mark>')
               .replace(/\u2013(?![^<]*<\/mark>)/g, '<mark class="sp-flag" title="No en dashes: use a comma, full stop, colon or \u2018and\u2019">\u2013</mark>');

    var out = "";
    var issues = spell.length + (dashes ? 1 : 0);
    if (issues === 0) {
      out += '<div class="verdict ok"><span class="vic" aria-hidden="true">\u2713</span><div><b>No US spellings or dashes found.</b> Nothing tripped our UK/SA rules. Remember this is a quick pass, not a full proofread.</div></div>';
    } else {
      var parts = [];
      if (spell.length) parts.push(spell.length + (spell.length === 1 ? " spelling" : " spellings"));
      if (dashes) parts.push(dashes + (dashes === 1 ? " em or en dash" : " em or en dashes"));
      out += '<div class="verdict warn"><span class="vic" aria-hidden="true">\u2715</span><div><b>' + parts.join(" and ") +
        ' to fix.</b>' + (spell.length ? ' Swap US forms for the GIBS UK/SA spelling.' : '') +
        (dashes ? ' Replace every dash with a comma, full stop, colon or \u201cand\u201d, and write \u201cto\u201d for ranges.' : '') + '</div></div>';
    }

    out += '<div class="sp-output">' + html.replace(/\n/g, "<br>") + "</div>";

    if (dashes) {
      out += '<ul class="fixlist"><li><span class="from">\u2014 / \u2013</span><span class="arrow" aria-hidden="true">\u2192</span><span class="to">, . : and, or \u201cto\u201d</span><span class="why">' +
        dashes + (dashes === 1 ? ' dash' : ' dashes') + ' found \u00b7 Checklist v6, section 13</span></li></ul>';
    }
    if (spell.length) {
      out += '<ul class="fixlist">';
      spell.forEach(function (f) {
        out += "<li><span class=\"from\">" + escapeHtml(f.from) + "</span><span class=\"arrow\" aria-hidden=\"true\">\u2192</span><span class=\"sr-only\"> change to </span><span class=\"to\">" +
          escapeHtml(f.to) + "</span>" + (f.note ? '<span class="why">' + escapeHtml(f.note) + "</span>" : "") + "</li>";
      });
      out += "</ul>";
    }
    if (style.length) {
      out += '<p class="field-label" style="margin-top:20px">Also worth a look: jargon &amp; AI-tells</p>';
      out += '<ul class="fixlist style">';
      style.forEach(function (f) {
        out += "<li><span class=\"from\">" + escapeHtml(f.from) + "</span><span class=\"arrow\">\u2192</span><span class=\"to\">" +
          escapeHtml(f.to) + '</span><span class="why">plainer, warmer</span></li>';
      });
      out += "</ul>";
    }
    if (house.length) {
      out += '<p class="field-label" style="margin-top:20px">GIBS house style: use the approved form</p>';
      out += '<ul class="fixlist house">';
      house.forEach(function (f) {
        out += "<li><span class=\"from\">" + escapeHtml(f.from) + "</span><span class=\"arrow\">\u2192</span><span class=\"to\">" +
          escapeHtml(f.to) + "</span>" + (f.note ? '<span class="why">' + escapeHtml(f.note) + "</span>" : '<span class="why">GIBS approved</span>') + "</li>";
      });
      out += "</ul>";
    }
    if (spell.length || style.length || house.length || dashes) {
      out += '<div class="legend"><span><i style="background:#fbe3e3;border:1px solid #9E191D"></i> US spelling or dash</span>' +
        '<span><i style="background:#fbeed6;border:1px solid #C9632F"></i> jargon / AI-tell</span>' +
        '<span><i style="background:#e4ecf8;border:1px solid #2A6FDB"></i> GIBS house style</span></div>';
    }
    spResult.innerHTML = out;
  }

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function escapeRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  if (spIn) {
    document.getElementById("sp-go").addEventListener("click", runSpellCheck);
    document.getElementById("sp-clear").addEventListener("click", function () {
      spIn.value = ""; spResult.innerHTML = ""; spIn.focus();
    });
    spIn.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") runSpellCheck();
    });
    document.querySelectorAll(".chip-btn").forEach(function (c) {
      c.addEventListener("click", function () { spIn.value = c.getAttribute("data-try"); runSpellCheck(); });
    });
  }

  /* ==========================================================
     1b · GIBS APPROVED-WORD REGISTER (house style)
     ========================================================== */
  var AW_KEY = "gibs-approved-words";
  var AW_DEFAULTS = [
    { pref: "self-reflection", avoid: "self reflection", note: "hyphenated" },
    { pref: "decision-making", avoid: "decision making", note: "hyphenated as a modifier" },
    { pref: "email", avoid: "e-mail", note: "one word, no hyphen" },
    { pref: "workplace", avoid: "work place", note: "one word" },
    { pref: "online", avoid: "on-line", note: "one word" },
    { pref: "case study", avoid: "case-study", note: "two words as a noun" }
  ];
  var APPROVED = loadApproved();

  function loadApproved() {
    try { var s = localStorage.getItem(AW_KEY); if (s) return JSON.parse(s); } catch (e) {}
    return AW_DEFAULTS.slice();
  }
  function saveApproved() {
    try { localStorage.setItem(AW_KEY, JSON.stringify(APPROVED)); } catch (e) {}
  }

  var awBody = document.getElementById("aw-body");

  function renderApproved() {
    if (!awBody) return;
    if (!APPROVED.length) {
      awBody.innerHTML = '<tr><td colspan="4" style="color:var(--ink-soft)">No words yet. Add your first preferred spelling below.</td></tr>';
      return;
    }
    awBody.innerHTML = APPROVED.map(function (a, i) {
      return "<tr><td class=\"pref\">" + escapeHtml(a.pref) + "</td><td class=\"avoid\">" +
        escapeHtml(a.avoid || "none") + "</td><td>" + escapeHtml(a.note || "") +
        "</td><td><button class=\"aw-del\" data-i=\"" + i + "\" aria-label=\"Remove " + escapeHtml(a.pref) + "\">\u00d7</button></td></tr>";
    }).join("");
    awBody.querySelectorAll(".aw-del").forEach(function (b) {
      b.addEventListener("click", function () {
        APPROVED.splice(parseInt(b.getAttribute("data-i"), 10), 1);
        saveApproved(); renderApproved();
      });
    });
  }

  if (awBody) {
    renderApproved();
    document.getElementById("aw-add").addEventListener("click", function () {
      var pref = document.getElementById("aw-pref").value.trim();
      var avoid = document.getElementById("aw-avoid").value.trim();
      var note = document.getElementById("aw-note").value.trim();
      if (!pref) { document.getElementById("aw-pref").focus(); return; }
      APPROVED.push({ pref: pref, avoid: avoid, note: note });
      saveApproved(); renderApproved();
      document.getElementById("aw-pref").value = "";
      document.getElementById("aw-avoid").value = "";
      document.getElementById("aw-note").value = "";
      document.getElementById("aw-pref").focus();
    });
    document.getElementById("aw-export").addEventListener("click", function () {
      var blob = new Blob([JSON.stringify(APPROVED, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url; a.download = "gibs-approved-words.json";
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
    document.getElementById("aw-import-btn").addEventListener("click", function () {
      document.getElementById("aw-import").click();
    });
    document.getElementById("aw-import").addEventListener("change", function (e) {
      var file = e.target.files[0]; if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var data = JSON.parse(reader.result);
          if (Array.isArray(data)) {
            APPROVED = data.filter(function (x) { return x && x.pref; }).map(function (x) {
              return { pref: String(x.pref), avoid: String(x.avoid || ""), note: String(x.note || "") };
            });
            saveApproved(); renderApproved();
          }
        } catch (err) {}
        e.target.value = "";
      };
      reader.readAsText(file);
    });
    document.getElementById("aw-reset").addEventListener("click", function () {
      APPROVED = AW_DEFAULTS.slice(); saveApproved(); renderApproved();
    });
  }

  /* ==========================================================
     1c · REWORD WITH AI  (calls /.netlify/functions/reword)
     ========================================================== */
  var rwIn = document.getElementById("rw-in");
  var rwResult = document.getElementById("rw-result");
  var rwMode = "active";

  function rwNotConnected() {
    return '<div class="verdict warn"><span class="vic">!</span><div><b>Reword isn\u2019t connected yet.</b> ' +
      'This feature needs the GIBS Netlify Function and the ANTHROPIC_API_KEY to be deployed. ' +
      'Until then, use the spelling and house-style tools above.</div></div>';
  }

  async function runReword() {
    var text = (rwIn.value || "").trim();
    if (!text) {
      rwResult.innerHTML = '<div class="verdict warn"><span class="vic">!</span><div>Paste some text first.</div></div>';
      return;
    }
    rwResult.innerHTML = '<div class="verdict ok"><span class="vic">\u2026</span><div>Rewording\u2026</div></div>';
    try {
      var res = await fetch("/.netlify/functions/reword", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text: text, mode: rwMode })
      });
      if (res.status === 404) { rwResult.innerHTML = rwNotConnected(); return; }
      if (!res.ok) {
        var err = await res.json().catch(function () { return {}; });
        rwResult.innerHTML = '<div class="verdict warn"><span class="vic">!</span><div><b>Couldn\u2019t reword.</b> ' +
          escapeHtml(err.error || ("Error " + res.status)) + "</div></div>";
        return;
      }
      var data = await res.json();
      var out = data.result || "";
      rwResult.innerHTML =
        '<p class="field-label" style="margin-top:18px">Reworded</p>' +
        '<div class="sp-output" style="white-space:pre-wrap">' + escapeHtml(out) + "</div>" +
        '<div class="btn-row"><button class="btn btn-ghost btn-copy" id="rw-copy" data-label="Copy result">Copy result</button></div>';
      var cb = document.getElementById("rw-copy");
      cb.addEventListener("click", function () {
        var done = function () {
          cb.textContent = "Copied \u2713"; cb.classList.add("copied");
          setTimeout(function () { cb.textContent = "Copy result"; cb.classList.remove("copied"); }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(out).then(done).catch(function () { fallbackCopy(out); done(); });
        } else { fallbackCopy(out); done(); }
      });
    } catch (e) {
      rwResult.innerHTML = rwNotConnected();
    }
  }

  if (rwIn) {
    var rwSeg = document.getElementById("rw-seg");
    rwSeg.querySelectorAll(".opt").forEach(function (b) {
      b.addEventListener("click", function () {
        rwSeg.querySelectorAll(".opt").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        rwMode = b.getAttribute("data-mode");
      });
    });
    document.getElementById("rw-go").addEventListener("click", runReword);
    document.getElementById("rw-clear").addEventListener("click", function () {
      rwIn.value = ""; rwResult.innerHTML = ""; rwIn.focus();
    });
  }

  /* ==========================================================
     2 · UDL / WCAG INTERACTIVE IDEA GENERATOR
     ========================================================== */

  // udl keys: eng = engagement, rep = representation, act = action & expression (CAST UDL 3.0)
  // tier: Print/Save and persistence tier from Checklist v6, section 8
  //   1 = decorative / at-a-glance, 2 = content-only, 3 = learner input
  var PATTERNS = [
    { name:"Reveal cards", intents:["recall"], udl:["rep","eng"], tier:2,
      what:"A prompt or term on each card with a button that shows and hides the answer. Active recall in one tap, without a 3D flip.",
      wcag:["Each card's trigger is a real <button type=\"button\"> with aria-expanded and aria-controls","The answer sits next in reading order in a role=\"region\" labelled by the prompt","Button names make sense out of context (include the prompt in visually hidden text)","No 3D CSS flip: it is unreliable inside Aspire's iframe renderer"],
      tip:"Best for term and definition or prompt and answer. Keep each card to one short idea." },
    { name:"Matching pairs", intents:["recall","check"], udl:["act","eng"], tier:3,
      what:"Learners pair concepts with their definitions or examples by selecting one, then its match.",
      wcag:["Select-then-select works by keyboard; dragging is never the only way (WCAG 2.5.7)","Announce correct and incorrect in an aria-live region, with text and an icon, never colour alone","Clear instruction, a Reset button and a Print/Save button at the bottom","Targets at least 44 by 44px"],
      tip:"A good low-stakes warm-up. Cap it at five or six pairs so it stays scannable." },
    { name:"Click-to-reveal list", intents:["recall","explore"], udl:["rep"], tier:2,
      what:"A list of prompts where each item expands to reveal detail on demand, so the learner controls the pace.",
      wcag:["Real <button> triggers with aria-expanded; revealed content uses the hidden attribute","Revealed content sits next in the DOM and reading order","An Expand all button so learners can read everything in one view","Don't convey state by icon colour alone"],
      tip:"Use when detail would otherwise create a wall of text. Pairs well with the accordion pattern." },
    { name:"Drag-to-categorise", intents:["apply","check"], udl:["act","eng"], tier:3,
      what:"Learners sort items into buckets (for example risk or opportunity), applying a concept to make judgements.",
      wcag:["A keyboard path: select an item, then choose its category from buttons (WCAG 2.5.7)","Status and score in an aria-live region, never colour only","State the rules up front and allow retry","Targets at least 44 by 44px; green only for affirmative states"],
      tip:"Strong for 'apply the framework' moments. Keep categories to two to four." },
    { name:"Knowledge check (quiz)", intents:["check","recall"], udl:["eng"], tier:3,
      what:"A short set of questions with immediate, explanatory feedback, not just right or wrong.",
      wcag:["Group options in a <fieldset> with a <legend>; every option has a real <label>","Feedback in words plus an icon, announced in an aria-live region","No time limit, or an adjustable one","State that it is not graded, using the standard formative-status wording"],
      tip:"Write feedback that teaches: explain why a distractor is wrong, not just that it is." },
    { name:"Tabbed views", intents:["compare","explore"], udl:["rep"], tier:2,
      what:"Parallel alternatives (for example theory, example, apply) split across tabs the learner switches between.",
      wcag:["Full ARIA tabs pattern: tablist, tab, tabpanel, aria-selected, roving tabindex","Left and Right arrows move between tabs; Home and End jump to the first and last","Render every panel once and toggle hidden; never rebuild panels on click","Don't use tabs for content meant to be read in order"],
      tip:"Ideal for comparing perspectives. Three or four tabs is the sweet spot; print shows all panels." },
    { name:"Comparison table", intents:["compare"], udl:["rep"], tier:2,
      what:"A structured side-by-side of options against shared criteria: the clearest way to compare.",
      wcag:["Use <th scope> for row and column headers","Add a <caption> describing the table","Never encode meaning in cell colour alone","Readable at 200% zoom and at 360px wide without sideways page scroll"],
      tip:"Resist decorative data. Every row and column should earn its place." },
    { name:"Before / after slider", intents:["compare","explore"], udl:["rep"], tier:1,
      what:"A divider the learner moves to reveal a 'before' and 'after' state of the same image or scenario.",
      wcag:["Expose it as role=\"slider\" with aria-valuenow and aria-valuetext","Arrow keys and buttons move it; dragging is never the only way (WCAG 2.5.7)","A text description of both states in the figure caption","Both images are figures with a title box and caption box"],
      tip:"Powerful for change, growth or design critique. Always caption what changed." },
    { name:"Branching scenario", intents:["apply"], udl:["eng","act"], tier:3,
      what:"Learners make a decision, see the consequence and continue: practising judgement in a safe space.",
      wcag:["Each choice is a real button, reachable by keyboard","Move focus to the new step's heading and announce the change","A way to go back or restart, and a text summary of the path taken","Fictional organisations and people only; no real names or quotes from public figures"],
      tip:"Anchor it in a realistic, ideally African, business situation. Keep branches two to three deep." },
    { name:"Decision tree / flow", intents:["apply","sequence"], udl:["act","rep"], tier:2,
      what:"An interactive 'if this, then that' guide learners walk through to reach a recommendation.",
      wcag:["Every node and choice operable by keyboard with a visible two-layer teal focus ring","An equivalent text or linear version of the logic","Don't rely on layout or colour alone to show the path","Announce each step as it appears"],
      tip:"Best when there's a real procedure or diagnostic to follow. Offer the linear version in print." },
    { name:"Sequence / ordering", intents:["sequence","check"], udl:["act"], tier:3,
      what:"Learners arrange steps, events or priorities into the correct order to show process understanding.",
      wcag:["Move up and move down buttons as the keyboard alternative to dragging (WCAG 2.5.7)","Announce each item's new position in an aria-live region","Clear instructions and a Reset button","Use explicit position classes, not nth-of-type selectors"],
      tip:"Ideal for processes and methodologies. Give feedback on the logic, not just the order." },
    { name:"Interactive timeline", intents:["sequence","explore"], udl:["rep"], tier:2,
      what:"A navigable timeline of events or phases, each opening to richer detail.",
      wcag:["Build on a semantic ordered list, not absolute positioning","Keyboard-navigable points with a visible focus ring","A text alternative to any horizontal-scroll-only view; no fixed-height scroll boxes","Don't lock meaning to position or colour alone"],
      tip:"Great for case histories and phased models. Keep to six to eight nodes." },
    { name:"Image hotspots", intents:["explore","apply"], udl:["rep","eng"], tier:2,
      what:"A figure where focusable markers reveal explanations: explore a diagram, workspace or map.",
      wcag:["Each hotspot is a focusable button with a descriptive label","Trigger on click or keyboard, never hover alone","The base image is a figure: title box, caption box and alt text, with no text baked into it","Markers at least 44 by 44px and high-contrast"],
      tip:"Brilliant for 'spot the issue' content. Number the hotspots only if the order means something." },
    { name:"Annotated diagram", intents:["explore"], udl:["rep"], tier:1,
      what:"A recreated diagram with callouts that explain each part, building a mental model piece by piece.",
      wcag:["It is a figure: no hero panel; title box, caption box and alt text","SVG uses role=\"img\" with <title> and <desc> referenced by aria-labelledby","A full text alternative next to it for every annotation","Scales without breaking at 200% zoom; sufficient contrast for lines and labels"],
      tip:"Use for frameworks and models. Reveal annotations on demand to avoid overload." },
    { name:"Accordion", intents:["explore"], udl:["rep"], tier:2,
      what:"Stacked, expandable panels for optional detail, FAQs or deep-dives the learner can choose to open.",
      wcag:["Real <button> headers with aria-expanded and aria-controls; panels are role=\"region\"","Up and Down arrows move between headers; Home and End jump to first and last","Expand all and Collapse all buttons; a beforeprint handler opens every panel","Round header and panel corners separately; don't clip with overflow: hidden (WebKit)"],
      tip:"Perfect for 'want to go deeper?' content. Don't hide anything assessed inside it." },
    { name:"Reflection prompt + scale", intents:["reflect"], udl:["eng","act"], tier:3,
      what:"An open prompt plus a confidence or agreement scale, inviting learners to self-assess and connect.",
      wcag:["Label the text area and the scale; expose the scale as a slider with aria-valuetext","Show the standard persistence notice near the input, word for word","A Print/Save button at the bottom and a Copy My Notes action that includes every field","Never require a response to progress; open with a short 'why' statement"],
      tip:"Anchor reflection to the learner's own organisation. Don't rely on localStorage: it is unreliable inside Aspire's iframe." },
    { name:"Self-assessment checklist", intents:["reflect","check"], udl:["eng"], tier:3,
      what:"Learners rate themselves against the learning outcomes, surfacing what to revisit.",
      wcag:["Real checkboxes with labels, grouped in a <fieldset> with a <legend>","Announce progress in an aria-live region","Persistence notice and a Print/Save button at the bottom","Operable and visible at every zoom level"],
      tip:"Tie each item directly to a learning outcome verb. End with a 'what next' nudge." },
    { name:"Scenario simulation", intents:["apply"], udl:["eng","act"], tier:3,
      what:"A short role-play where inputs change the outcome, so learners test decisions and see ripple effects.",
      wcag:["Every control keyboard-operable with a visible focus ring","A text record of states and outcomes, exportable with Print/Save","No reliance on fast reactions; any timing adjustable","Announce outcome changes in an aria-live region"],
      tip:"High effort, high reward. Reserve it for one flagship 'apply it' moment per module, and keep complexity proportional to the learning value." }
  ];

  var UDL_LABEL = { eng:"Multiple means of engagement", rep:"Multiple means of representation", act:"Multiple means of action & expression" };
  var UDL_CLASS = { rep:"rep", eng:"eng", act:"act" };
  var UDL_SHORT = { eng:"Engagement", rep:"Representation", act:"Action & Expression" };
  var TIER_TEXT = {
    1: "Tier 1 · at-a-glance: no Print/Save button, no persistence notice.",
    2: "Tier 2 · content only: Print/Save button at the bottom, no persistence notice.",
    3: "Tier 3 · learner input: Print/Save button at the bottom, a Copy My Notes export of every field, and the standard persistence notice word for word."
  };

  var currentIntent = "recall";
  var lastShown = null;
  var ideaOut = document.getElementById("idea-out");

  function generateIdea() {
    var filter = document.getElementById("udl-filter").value; // any|representation|engagement|action
    var fmap = { representation:"rep", engagement:"eng", action:"act" };
    var want = fmap[filter];

    var pool = PATTERNS.filter(function (p) { return p.intents.indexOf(currentIntent) !== -1; });
    if (want) {
      var narrowed = pool.filter(function (p) { return p.udl.indexOf(want) !== -1; });
      if (narrowed.length) pool = narrowed;
    }
    if (!pool.length) pool = PATTERNS.slice();
    // avoid immediate repeat
    var choices = pool.length > 1 ? pool.filter(function (p) { return p.name !== lastShown; }) : pool;
    var pick = choices[Math.floor(Math.random() * choices.length)];
    lastShown = pick.name;
    renderIdea(pick, pool.length);
    var t = document.getElementById("idea-title");
    if (t) t.focus();
  }

  function renderIdea(p, poolSize) {
    lastPattern = p;
    var udlTags = p.udl.map(function (u) {
      return '<span class="ut ' + UDL_CLASS[u] + '">' + UDL_SHORT[u] + "</span>";
    }).join("");
    var wcag = p.wcag.map(function (w) {
      return '<li><span class="bx" aria-hidden="true">✓</span><span>' + escapeHtml(w) + "</span></li>";
    }).join("");

    ideaOut.innerHTML =
      '<div class="idea-card">' +
        '<div class="kicker">Suggested interaction</div>' +
        '<h4 id="idea-title" tabindex="-1">' + escapeHtml(p.name) + "</h4>" +
        '<p class="what">' + escapeHtml(p.what) + "</p>" +
        '<div class="idea-sec"><div class="lab">Why it works: UDL</div><div class="udl-tags">' + udlTags + "</div></div>" +
        '<div class="idea-sec"><div class="lab">Save and print: Checklist v6, section 8</div><p class="small-note" style="margin:0">' + TIER_TEXT[p.tier] + "</p></div>" +
        '<div class="idea-sec"><div class="lab">Make it accessible: WCAG 2.2 AA</div><ul class="wcag-list">' + wcag + "</ul></div>" +
        '<div class="idea-tip"><b>GIBS tip&nbsp;·</b> ' + escapeHtml(p.tip) + "</div>" +
        '<div class="btn-row">' +
          '<button type="button" class="btn idea-prompt-btn" id="idea-prompt">Get an AI build prompt &rarr;</button>' +
          '<button type="button" class="btn btn-ghost" id="idea-again">' + (poolSize > 1 ? "Another idea" : "Regenerate") + "</button>" +
        "</div>" +
      "</div>";
    var again = document.getElementById("idea-again");
    if (again) again.addEventListener("click", generateIdea);
    var promptBtn = document.getElementById("idea-prompt");
    if (promptBtn) promptBtn.addEventListener("click", function () { openPromptModal(p); });
  }

  /* ---------- AI build-prompt pop-out ---------- */
  var GIBS_STANDARDS =
    "GOVERNING STANDARD: GIBS Interactive Build Checklist v6. Apply all of these:\n" +
    "- File: ONE self-contained .html file. One <style> block with every rule scoped under .gibs-interactive (no global selectors on body, *, h1, button). One <script> block at the bottom, wrapped in an IIFE. No external CSS, JS, fonts, icon libraries or CDNs. Inline SVG icons only. Images, if any, load with <img src> from the GIBS institutional image repository URL only.\n" +
    "- Palette (locked): define these inside .gibs-interactive, never on :root: --blue #002c77 (primary, hero, default buttons), --teal #007378 (focus rings, accents), --purple #5c2f6f, --orange #c9632f (border or tint only, never text), --maroon #7b293d (secondary accent, used moderately), --green #326430 (affirmative states only), --ink #1a1a1a (body text), --muted rgba(0,44,119,.62). Backgrounds and borders are rgba() tints of these; never invent a hex. Three-stage sequences run blue, teal, purple. Colour never carries meaning alone.\n" +
    "- Type: font-family: Arial, Helvetica, sans-serif set once on .gibs-interactive. Headings font-weight 800, scaled with clamp(). Body text at least 16px. Title Case for the page title only; sentence case for headings, buttons and labels. Never ALL CAPS on passages.\n" +
    "- Shape: every surface is rounded. 8px for buttons, callouts and the hero (via --hero-radius: 8px); 14px to 16px for cards and panels. Card shadow 0 12px 26px rgba(0,0,0,.10). Callout border-left accent 4px. Buttons are never pills. Max content width 900 to 1100px, centred; one column below 760px. No fixed heights with internal scrolling.\n" +
    "- Opening: an interactive activity opens with a navy hero panel (one <h1> with weight 800, one sentence of instruction, centred; style text via .hero h1 and .hero p). Activities state a short 'why' before the 'how to use'.\n" +
    "- Structure: a skip link to the single <main> element; headings in order with no skipped levels; all repeated content in ONE JS data array rendered by ONE function. Render once, then toggle hidden; never re-render the DOM on interaction (it wipes learner input).\n" +
    "- Accessibility (WCAG 2.2 AA): real <button type=\"button\"> elements, addEventListener only (no inline onclick). Two-layer teal focus ring: :focus-visible { outline: 3px solid var(--teal); outline-offset: 2px; box-shadow: 0 0 0 5px rgba(0,115,120,.25); }. Touch targets at least 44x44px. aria-expanded/aria-controls on toggles; role=\"region\" panels; aria-live=\"polite\" for updates. A 'Tip:' line under the controls naming the keys that work. @media (prefers-reduced-motion: reduce) disables transitions. Text reflows at 200% zoom; layout survives rotation.\n" +
    "- Print and save: Reset/Expand controls only where real state exists, ghost style, in a centred row below the content. Print/Save button at the BOTTOM, hidden in print. @media print shows ALL content (print stack from the same data array or a beforeprint expand), with print-color-adjust: exact on .gibs-interactive and break-inside: avoid on cards. Apply the tier stated below.\n" +
    "- Writing: UK / South African English (organise, colour, programme, centre). Warm, plain and credible; no jargon or AI-tells (no \"delve\", \"leverage\", \"unlock\", \"seamless\", \"elevate\"). No emoji. NO em dashes or en dashes anywhere, including code comments: use a comma, full stop, colon or 'and', and 'to' for ranges. Acronyms expanded on first use. Fictional organisations and people only in scenarios.\n" +
    "- Never: localStorage as the only save path, 3D CSS flip cards, checkbox-hack accordions, nth-of-type positioning, text baked into images, AI-generated logos.";

  var PERSIST_NOTICE = "Your responses in this activity are not automatically saved. If you leave this page, refresh it, or move to another topic, your typed responses will be lost. Please use the Print/Save button to save your work to your device before navigating away.";
  var FORMATIVE_NOTICE = "This activity is not graded. It's an opportunity to consolidate, apply, and deepen your understanding of the course content. It doesn't count towards your final mark unless the course clearly marks it as a graded assessment.";

  function buildPrompt(p, tool) {
    var wcagBullets = p.wcag.map(function (w) { return "  - " + w; }).join("\n");
    var udlText = p.udl.map(function (u) { return UDL_LABEL[u]; }).join("; ");

    var opener, closer;
    if (tool === "claude-code") {
      opener = "I'm using Claude Code. Create a new file `interactive.html` and build the learning interaction described below. After writing it, open it and confirm it renders with no console errors, is fully keyboard-operable, and meets every point of the accessibility checklist.";
      closer = "Deliver the finished, self-contained interactive.html, then list any checklist item you could not meet as a known exception with a reason.";
    } else if (tool === "editor") {
      opener = "I'm using an AI coding assistant in my editor. Generate the complete, self-contained HTML for the learning interaction described below, written into the open file.";
      closer = "Output the full HTML file, ready to save and open in a browser. Then list any checklist item you could not meet as a known exception with a reason.";
    } else { // chat
      opener = "Please build the learning interaction described below and reply with ONE complete, copy-pasteable HTML file in a single code block.";
      closer = "Return the finished HTML in one code block, then list any checklist item you could not meet as a known exception with a reason.";
    }

    var tierBlock = "SAVE AND PRINT TIER (Checklist v6, section 8)\n" + TIER_TEXT[p.tier] + "\n";
    if (p.tier === 3) {
      tierBlock += "Use this persistence notice exactly, near the input area:\n\"" + PERSIST_NOTICE + "\"\n";
    }
    tierBlock += "If the activity is not graded, include this wording exactly:\n\"" + FORMATIVE_NOTICE + "\"\n";

    return opener + "\n\n" +
      "WHAT TO BUILD\n" +
      "A \"" + p.name + "\" interaction for a GIBS online course in Aspire (the GIBS name for Blackboard Ultra).\n" +
      "How it works: " + p.what + "\n" +
      "Design tip: " + p.tip + "\n" +
      "It should support these UDL principles (CAST UDL Guidelines 3.0): " + udlText + ".\n\n" +
      "FILL IN FOR YOUR COURSE (replace the brackets):\n" +
      "- Interactive title: [TITLE IN TITLE CASE]\n" +
      "- Module / topic: [DESCRIBE YOUR TOPIC]\n" +
      "- Why this activity matters (one or two sentences for the learner): [PURPOSE]\n" +
      "- Learning outcome it serves: [e.g. \"analyse … and recommend …\"]\n" +
      "- The content to use (items / steps / questions + answers / feedback): [LIST YOUR CONTENT HERE]\n\n" +
      tierBlock + "\n" +
      GIBS_STANDARDS + "\n\n" +
      "PATTERN-SPECIFIC ACCESSIBILITY CHECKLIST (every point must be met):\n" +
      wcagBullets + "\n\n" +
      closer;
  }
  var lastPattern = null;
  var currentTool = "claude-code";
  var promptTrigger = null;
  var modal = document.getElementById("prompt-modal");

  function refreshPromptText() {
    if (!lastPattern) return;
    document.getElementById("pm-text").value = buildPrompt(lastPattern, currentTool);
    document.getElementById("pm-sub").textContent = lastPattern.name + ": ready to paste";
  }

  function openPromptModal(p) {
    lastPattern = p;
    promptTrigger = document.activeElement;
    refreshPromptText();
    modal.hidden = false;
    document.getElementById("pm-close").focus();
    document.addEventListener("keydown", onModalKey);
  }
  function closePromptModal() {
    modal.hidden = true;
    document.removeEventListener("keydown", onModalKey);
    var copied = document.getElementById("pm-copied");
    if (copied) copied.classList.remove("show");
    if (promptTrigger && promptTrigger.focus) promptTrigger.focus();
  }
  function onModalKey(e) {
    if (e.key === "Escape") { closePromptModal(); return; }
    if (e.key !== "Tab") return;
    // keep focus inside the dialog (aria-modal)
    var f = Array.prototype.slice.call(modal.querySelectorAll('button, textarea, [href], input, select, [tabindex]:not([tabindex="-1"])'))
      .filter(function (el) { return !el.disabled && el.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  if (modal) {
    document.getElementById("pm-close").addEventListener("click", closePromptModal);
    document.getElementById("pm-close2").addEventListener("click", closePromptModal);
    modal.addEventListener("click", function (e) { if (e.target === modal) closePromptModal(); });

    var toolSeg = document.getElementById("tool-seg");
    toolSeg.querySelectorAll(".opt").forEach(function (b) {
      b.addEventListener("click", function () {
        toolSeg.querySelectorAll(".opt").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        currentTool = b.getAttribute("data-tool");
        refreshPromptText();
      });
    });

    document.getElementById("pm-copy").addEventListener("click", function () {
      var ta = document.getElementById("pm-text");
      var done = function () {
        var c = document.getElementById("pm-copied");
        c.classList.add("show");
        setTimeout(function () { c.classList.remove("show"); }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(ta.value).then(done).catch(function () {
          ta.removeAttribute("readonly"); ta.select(); document.execCommand("copy"); ta.setAttribute("readonly", ""); done();
        });
      } else {
        ta.removeAttribute("readonly"); ta.select(); document.execCommand("copy"); ta.setAttribute("readonly", ""); done();
      }
    });
  }

  /* ---------- Copy-to-clipboard for code blocks ---------- */
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }
  document.querySelectorAll(".btn-copy").forEach(function (b) {
    b.addEventListener("click", function () {
      var el = document.getElementById(b.getAttribute("data-copy"));
      if (!el) return;
      var text = el.innerText;
      var orig = b.getAttribute("data-label") || "Copy";
      var done = function () {
        b.textContent = "Copied \u2713"; b.classList.add("copied");
        setTimeout(function () { b.textContent = orig; b.classList.remove("copied"); }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text); done(); });
      } else { fallbackCopy(text); done(); }
    });
  });

  var seg = document.getElementById("intent-seg");
  if (seg) {
    seg.querySelectorAll(".opt").forEach(function (b) {
      b.addEventListener("click", function () {
        seg.querySelectorAll(".opt").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        currentIntent = b.getAttribute("data-intent");
      });
    });
    document.getElementById("gen-go").addEventListener("click", generateIdea);
  }

  /* ==========================================================
     3 · TEAM NOTES (per-tab sticky notes via Netlify Blobs)
     ========================================================== */
  var fab = document.getElementById("notes-fab");
  var drawer = document.getElementById("notes-drawer");
  if (fab && drawer) {
    var notesList = document.getElementById("notes-list");
    var notesCount = document.getElementById("notes-count");
    var notesTabLabel = document.getElementById("notes-tab-label");
    var nameEl = document.getElementById("note-name");
    var passEl = document.getElementById("note-pass");
    var allNotes = [];

    function curTab() {
      // v2.0 fix: the nav uses .sidenav-item, so v1 notes all landed on Overview
      var t = document.querySelector('.sidenav-item[aria-selected="true"]');
      if (!t) return { key: "p-overview", label: "Overview" };
      var lbl = t.querySelector(".nav-label");
      return { key: t.getAttribute("aria-controls") || "p-overview", label: lbl ? lbl.textContent.trim() : t.textContent.trim() };
    }
    function fmtTime(ts) {
      var d = new Date(ts);
      return d.toLocaleDateString("en-ZA", { day: "numeric", month: "short" }) + " " +
        d.toLocaleTimeString("en-ZA", { hour: "2-digit", minute: "2-digit" });
    }
    function notesForTab() { var k = curTab().key; return allNotes.filter(function (n) { return n.tab === k; }); }
    function updateCount() {
      var open = notesForTab().filter(function (n) { return !n.resolved; }).length;
      notesCount.hidden = open === 0; notesCount.textContent = open;
      var sr = document.getElementById("notes-count-sr");
      if (sr) sr.textContent = open ? ", " + open + (open === 1 ? " open note" : " open notes") + " on this page" : "";
    }
    function getPass() { try { return localStorage.getItem("gibs-notes-pass") || ""; } catch (e) { return ""; } }
    function setPass(p) { try { localStorage.setItem("gibs-notes-pass", p); } catch (e) {} }

    function render() {
      var t = curTab();
      notesTabLabel.textContent = "On: " + t.label;
      var ns = notesForTab().slice().sort(function (a, b) { return b.ts - a.ts; });
      if (!ns.length) {
        notesList.innerHTML = '<div class="notes-empty">No notes on this page yet. Add a question or suggestion below and your colleagues will see it here.</div>';
      } else {
        notesList.innerHTML = ns.map(function (n) {
          var c = n.kind === "suggestion" ? "var(--green)" : "var(--blue)";
          return '<div class="note ' + (n.resolved ? "resolved" : "") + '" style="--c:' + c + '">' +
            '<div class="note-top"><span class="note-name">' + escapeHtml(n.name || "Anonymous") + "</span>" +
            '<span class="note-kind ' + (n.kind === "suggestion" ? "suggestion" : "question") + '">' + (n.kind === "suggestion" ? "Suggestion" : "Question") + "</span>" +
            '<span class="note-time">' + fmtTime(n.ts) + "</span></div>" +
            '<div class="note-text">' + escapeHtml(n.text) + "</div>" +
            '<div class="note-tools"><button type="button" data-act="resolve" data-id="' + escapeHtml(n.id) + '">' + (n.resolved ? "Reopen" : "Mark resolved") + "</button>" +
            '<button type="button" data-act="delete" data-id="' + escapeHtml(n.id) + '">Delete<span class="sr-only"> note from ' + escapeHtml(n.name || "Anonymous") + "</span></button></div></div>";
        }).join("");
        notesList.querySelectorAll(".note-tools button").forEach(function (b) {
          b.addEventListener("click", function () { mutateNote(b.getAttribute("data-act"), b.getAttribute("data-id")); });
        });
      }
      updateCount();
    }

    async function loadNotes() {
      try {
        var res = await fetch("/.netlify/functions/notes");
        if (!res.ok) throw 0;
        var data = await res.json();
        allNotes = data.notes || [];
        fab.hidden = false;
        render();
      } catch (e) { fab.hidden = true; }
    }

    async function mutateNote(act, id) {
      if (act === "delete" && !confirm("Delete this note for everyone? This can't be undone.")) return;
      var pass = getPass();
      if (!pass) { pass = prompt("Enter the team passcode to " + act + " this note:") || ""; if (!pass) return; }
      try {
        var res = await fetch("/.netlify/functions/notes", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ action: act, id: id, passcode: pass })
        });
        if (res.status === 401) { setPass(""); alert("Wrong passcode."); return; }
        if (!res.ok) throw 0;
        setPass(pass); await loadNotes();
      } catch (e) {}
    }

    function closeDrawer() {
      drawer.hidden = true; fab.setAttribute("aria-expanded", "false"); fab.focus();
    }
    fab.addEventListener("click", function () {
      var opening = drawer.hidden;
      if (!opening) { closeDrawer(); return; }
      drawer.hidden = false;
      fab.setAttribute("aria-expanded", "true");
      render();
      document.getElementById("notes-close").focus();
    });
    document.getElementById("notes-close").addEventListener("click", closeDrawer);
    drawer.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDrawer(); });
    document.addEventListener("gibs:tabchange", function () {
      if (!drawer.hidden) render(); else updateCount();
    });

    try { var sn = localStorage.getItem("gibs-notes-name"); if (sn) nameEl.value = sn; } catch (e) {}
    passEl.value = getPass();

    document.getElementById("notes-form").addEventListener("submit", async function (e) {
      e.preventDefault();
      var msg = document.getElementById("note-msg"); msg.className = ""; msg.textContent = "";
      var text = document.getElementById("note-text").value.trim();
      var name = nameEl.value.trim() || "Anonymous";
      var kind = document.getElementById("note-kind").value;
      var pass = passEl.value.trim();
      if (!text) { msg.className = "err"; msg.textContent = "Write something first."; return; }
      if (!pass) { msg.className = "err"; msg.textContent = "Enter the team passcode."; return; }
      var t = curTab();
      try {
        var res = await fetch("/.netlify/functions/notes", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ action: "add", tab: t.key, name: name, kind: kind, text: text, passcode: pass })
        });
        if (res.status === 401) { msg.className = "err"; msg.textContent = "Wrong passcode."; return; }
        if (!res.ok) { var er = await res.json().catch(function () { return {}; }); msg.className = "err"; msg.textContent = er.error || "Could not post."; return; }
        setPass(pass);
        try { localStorage.setItem("gibs-notes-name", name); } catch (e2) {}
        document.getElementById("note-text").value = "";
        msg.className = "ok"; msg.textContent = "Posted \u2713";
        await loadNotes();
      } catch (e3) { msg.className = "err"; msg.textContent = "Notes service unavailable."; }
    });

    loadNotes();
  }
})();
