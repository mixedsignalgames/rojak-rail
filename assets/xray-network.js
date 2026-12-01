/* Rojak Rail hero background: the MRT network seen through an x-ray lens.
   Lines and trains are faint everywhere; a lens that follows the pointer (or drifts on its own)
   shows them full colour, magnified, with station names. Network © OpenStreetMap contributors (ODbL). */
(function () {
  var RAW = "NS:656,493 639,505 631,504 620,495 611,471 616,447 606,432 556,415 560,396 578,382 596,354 600,336 595,318 597,294 615,245 602,221 599,199 581,169 545,140 547,111 562,81 564,51 555,29 533,1 495,7 471,24 437,32 407,47 378,50 354,71 321,83 323,122 308,167 306,203 310,217 328,235 330,272 299,316 303,330\n" +
    "EW:886,216 870,263 904,309 907,323 900,335 861,351 685,378 648,396 612,432 616,449 609,471 600,486 591,489 558,462 490,446 446,403 421,399 398,387 373,387 349,349 306,335 295,318 268,298 247,296 193,315 166,317 145,343 89,346 58,377 1,327 8,299\n" +
    "EW:903,334 916,330 932,306 950,298 970,257 982,254 1000,261\n" +
    "NE:522,519 537,516 594,459 597,447 591,425 613,391 656,346 669,287 723,234 729,177 760,106 786,96\n" +
    "CC:637,437 637,463 618,494 560,499 537,520 521,520 498,506 420,481 412,468 411,457 441,398 462,381 479,378 503,365 513,353 517,333 536,326 575,324 577,277 583,271 627,282 660,275 674,281 680,296 708,310 725,371 724,394 641,424 637,437\n" +
    "CC:636,446 589,423\n" +
    "DT:922,322 917,314 926,284 924,263 876,262 855,280 860,310 854,317 806,327 782,319 714,349 690,345 633,388 588,448 586,462 619,482 626,480 637,465 637,437 593,394 576,387 562,372 496,356 471,340 400,313 394,296 381,283 372,257 373,239 339,167\n" +
    "TE:872,383 777,406 723,430 660,431 656,440 666,466 651,490 635,500 596,477 582,478 562,466 560,421 547,409 523,414 518,399 536,373 543,349 578,333 572,287 546,257 565,235 576,194 564,179 519,152 512,136 493,125 483,102 454,67 433,56 434,21 424,3";
  var ST = "Jurong East|302|328;Boon Lay|199|313;Tuas Link|5|308;Woodlands|430|38;Yishun|564|57;Ang Mo Kio|605|224;Bishan|603|278;Toa Payoh|598|330;Novena|589|364;Newton|572|385;Orchard|554|413;Somerset|575|421;Dhoby Ghaut|593|423;City Hall|613|441;Raffles Place|611|468;Marina Bay|621|491;Bugis|624|422;Lavender|642|401;Kallang|666|389;Aljunied|699|375;Paya Lebar|726|372;Eunos|755|366;Kembangan|783|363;Bedok|832|354;Tanah Merah|878|345;Expo|924|323;Changi Airport|997|259;Tampines|871|269;Pasir Ris|886|221;Outram Park|576|476;Tiong Bahru|541|461;Redhill|512|451;Queenstown|482|437;Buona Vista|438|403;Clementi|369|376;HarbourFront|526|520;Chinatown|589|465;Clarke Quay|596|455;Little India|604|402;Farrer Park|618|387;Serangoon|670|281;Kovan|705|252;Hougang|722|222;Sengkang|734|163;Punggol|754|125;Stadium|677|414;Promenade|636|441;Esplanade|622|440;Bayfront|633|471;Botanic Gardens|509|359;Holland Village|455|389;one-north|429|423;Caldecott|577|316;Stevens|538|365;Bukit Panjang|356|199;Beauty World|397|306;Bencoolen|607|426;Rochor|613|411;MacPherson|718|348;Ubi|745|337;Bedok North|799|324;Upper Changi|920|304;Gardens by the Bay|657|480;Marine Parade|767|411;Bayshore|866|386;Upper Thomson|558|268;Springleaf|515|145;Kranji|358|69;Admiralty|468|25;Choa Chu Kang|308|181;Bukit Batok|323|283;Lakeside|241|297;Pioneer|176|316;Commonwealth|460|415;Dover|405|390;Mountbatten|697|404;Tai Seng|714|322;Bartley|690|301;Woodleigh|664|311;Potong Pasir|660|333;Boon Keng|639|368;Pasir Panjang|441|489;Keppel|552|505;Great World|559|437;Havelock|560|454;Maxwell|589|477;Shenton Way|609|485;Tanjong Pagar|594|488;Mayflower|569|218;Lentor|568|183;Simei|898|300;Bright Hill|563|244;Marymount|576|285;Lorong Chuan|645|276;Kent Ridge|422|441;Telok Blangah|493|504;Labrador Park|473|500;Woodlands South|447|64;Canberra|548|18;Sembawang|521|1;Khatib|558|91;Yew Tee|317|147;Hillview|373|246;Cashew|365|226;King Albert Park|419|321;Sixth Avenue|457|334;Tan Kah Kee|485|349;Fort Canning|590|443;Downtown|614|480;Telok Ayer|601|472;Jalan Besar|622|407;Bendemeer|642|383;Geylang Bahru|668|361;Mattar|700|346;Kaki Bukit|771|323;Bedok Reservoir|839|319;Tampines West|856|293;Tampines East|901|264;Buangkok|728|188;Nicoll Highway|645|422;Dakota|715|398;Tanjong Katong|740|423;Katong Park|708|428;Tanjong Rhu|672|429;Marine Terrace|789|403;Siglap|832|395;Bedok South|885|375;Sungei Bedok|908|364;Napier|519|403;Orchard Boulevard|532|413;Prince Edward Road|598|497;Cantonment|569|498;Marina South Pier|642|502;Haw Par Villa|413|471;Gul Circle|72|366;Joo Koon|121|344;Chinese Garden|275|302";
  var COL = { NS: "#E2492F", EW: "#16B25C", NE: "#B83FCB", CC: "#FA9E0D", DT: "#2F86E8", TE: "#C27A3E" };

  var canvas = document.getElementById("xray");
  if (!canvas || !canvas.getContext) return;
  var cx = canvas.getContext("2d");
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var lines = RAW.split("\n").map(function (r) {
    var parts = r.split(":"), pts = parts[1].trim().split(" ").map(function (s) { return s.split(",").map(Number); });
    var cum = [0];
    for (var i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return { c: parts[0], pts: pts, cum: cum, len: cum[cum.length - 1] };
  });
  var stations = ST.split(";").map(function (s) { var a = s.split("|"); return [a[0], +a[1], +a[2]]; });

  function at(l, d) {
    d = Math.max(0, Math.min(l.len, d));
    var i = 1;
    while (i < l.cum.length - 1 && l.cum[i] < d) i++;
    var t = (d - l.cum[i - 1]) / ((l.cum[i] - l.cum[i - 1]) || 1), a = l.pts[i - 1], b = l.pts[i];
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Math.atan2(b[1] - a[1], b[0] - a[0])];
  }

  var trains = [];
  lines.forEach(function (l) {
    var n = Math.max(1, Math.round(l.len / 90));
    for (var k = 0; k < n; k++) trains.push({ l: l, s: (2 * l.len) * k / n + Math.random() * 20, v: (reduced ? 8 : 26) + Math.random() * 8 });
  });

  var W, H, S, OX, OY, R;
  function size() {
    var r = canvas.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    canvas.width = r.width * dpr; canvas.height = r.height * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    W = r.width; H = r.height;
    // fill the hero: cover rather than contain, so the network reaches the edges
    S = Math.max(W / 1000, H / 530) * 1.05;
    // frame the city centre (around Dhoby Ghaut / City Hall), a little right of the page title
    OX = W * (W > 700 ? 0.62 : 0.5) - 600 * S; OY = H * 0.52 - 430 * S;
    R = Math.max(70, Math.min(140, Math.min(W, H) * 0.2));
  }
  size();
  window.addEventListener("resize", size);
  function P(x, y) { return [OX + x * S, OY + y * S]; }

  var start = P(605, 420), lx = start[0], ly = start[1], tx = lx, ty = ly, user = -1e9;
  function aim(e) { var r = canvas.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; user = performance.now(); }
  // mouse follows; on touch screens a tap moves the lens, so the page still scrolls normally
  var hero = canvas.parentNode;
  hero.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse") aim(e); });
  hero.addEventListener("pointerdown", aim);

  function drawNet(thick, alpha, cars) {
    cx.globalAlpha = alpha;
    lines.forEach(function (l) {
      cx.strokeStyle = COL[l.c]; cx.lineWidth = thick; cx.lineJoin = "round"; cx.lineCap = "round";
      cx.beginPath();
      l.pts.forEach(function (p, i) { var q = P(p[0], p[1]); if (i) cx.lineTo(q[0], q[1]); else cx.moveTo(q[0], q[1]); });
      cx.stroke();
    });
    trains.forEach(function (t) {
      var fw = t.s < t.l.len, d = fw ? t.s : 2 * t.l.len - t.s, a = at(t.l, d), q = P(a[0], a[1]);
      if (cars) {
        cx.save(); cx.translate(q[0], q[1]); cx.rotate(a[2]); cx.translate(0, (fw ? -1 : 1) * thick * 0.55);
        cx.fillStyle = "#E9EEF4"; cx.beginPath();
        if (cx.roundRect) cx.roundRect(-11, -3.2, 22, 6.4, 3); else cx.rect(-11, -3.2, 22, 6.4);
        cx.fill();
        cx.fillStyle = COL[t.l.c]; cx.fillRect(-11, -0.6, 22, 1.6);
        cx.fillStyle = "#FFE08A"; cx.fillRect(fw ? 9 : -11, -1.6, 2, 3.2);
        cx.restore();
      } else {
        cx.fillStyle = "#F4EFE4"; cx.beginPath(); cx.arc(q[0], q[1], 1.6, 0, 7); cx.fill();
      }
    });
  }

  var last = performance.now();
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (now - user > 2500) {
      var k = now / 1000 * (reduced ? 0.3 : 1);
      // drift around the busy centre so the lens always has trains in it
      var c = P(605, 420);
      tx = c[0] + Math.cos(k * 0.35) * Math.min(W * 0.16, 260);
      ty = c[1] + Math.sin(k * 0.5) * Math.min(H * 0.2, 160);
    }
    lx += (tx - lx) * Math.min(1, dt * 6); ly += (ty - ly) * Math.min(1, dt * 6);
    trains.forEach(function (t) { t.s = (t.s + t.v * dt) % (2 * t.l.len); });

    cx.clearRect(0, 0, W, H); cx.globalAlpha = 1;
    cx.strokeStyle = "rgba(244,239,228,0.05)"; cx.lineWidth = 1;
    for (var x = 0; x < W; x += 40) { cx.beginPath(); cx.moveTo(x, 0); cx.lineTo(x, H); cx.stroke(); }
    for (var y = 0; y < H; y += 40) { cx.beginPath(); cx.moveTo(0, y); cx.lineTo(W, y); cx.stroke(); }
    drawNet(1.5, 0.28, false);

    cx.save();
    cx.beginPath(); cx.arc(lx, ly, R, 0, 7); cx.clip();
    cx.globalAlpha = 1; cx.fillStyle = "#161B24"; cx.fillRect(lx - R, ly - R, 2 * R, 2 * R);
    cx.translate(lx, ly); cx.scale(1.9, 1.9); cx.translate(-lx, -ly);
    drawNet(5, 1, true);
    cx.globalAlpha = 1; cx.font = "500 6.5px system-ui, -apple-system, sans-serif";
    stations.forEach(function (s) {
      var q = P(s[1], s[2]);
      if (Math.hypot(q[0] - lx, q[1] - ly) > R / 1.9) return;
      cx.fillStyle = "#F4EFE4"; cx.beginPath(); cx.arc(q[0], q[1], 2.2, 0, 7); cx.fill();
      cx.strokeStyle = "#0D1117"; cx.lineWidth = 0.8; cx.stroke();
      cx.fillStyle = "#F4EFE4"; cx.fillText(s[0], q[0] + 4, q[1] - 3);
    });
    cx.restore();
    cx.globalAlpha = 1; cx.strokeStyle = "#F4EFE4"; cx.lineWidth = 1.5;
    cx.beginPath(); cx.arc(lx, ly, R, 0, 7); cx.stroke();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
