function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n["return"]; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
(function (root) {
  var st = function st(n, g, p, c) {
      for (var _len = arguments.length, r = new Array(_len > 4 ? _len - 4 : 0), _key = 4; _key < _len; _key++) {
        r[_key - 4] = arguments[_key];
      }
      return {
        t: 'st',
        n: n,
        g: g,
        p: p,
        c: c,
        r: r
      };
    },
    tr = function tr(n) {
      return {
        t: 'tr',
        n: n,
        g: 'tr',
        p: 200
      };
    },
    sv = function sv(n) {
      return {
        t: 'sv',
        n: n,
        g: 'sv',
        p: 150
      };
    };
  var T = [{
    t: 'go',
    n: 'Salida'
  }, st('Charco Tibio', 'ma', 60, 50, 2, 10, 30, 90, 160, 250), {
    t: 'cc',
    n: 'Arca Comunal'
  }, st('Charco Hondo', 'ma', 60, 50, 4, 20, 60, 180, 320, 450), {
    t: 'tax',
    n: 'Peaje del ogro',
    x: 200
  }, tr('Vagoneta'), st('Cueva Azul', 'ce', 100, 50, 6, 30, 90, 270, 400, 550), {
    t: 'ch',
    n: 'Fortuna'
  }, st('Cueva del Eco', 'ce', 100, 50, 6, 30, 90, 270, 400, 550), st('Cueva de Cristal', 'ce', 120, 50, 8, 40, 100, 300, 450, 600), {
    t: 'jail',
    n: 'Calabozo / de visita'
  }, st('Bosque Rosa', 'ro', 140, 100, 10, 50, 150, 450, 625, 750), sv('Molino'), st('Bosque Torcido', 'ro', 140, 100, 10, 50, 150, 450, 625, 750), st('Bosque Cantor', 'ro', 160, 100, 12, 60, 180, 500, 700, 900), tr('Globo'), st('Duna Baja', 'na', 180, 100, 14, 70, 200, 550, 750, 950), {
    t: 'cc',
    n: 'Arca Comunal'
  }, st('Duna Larga', 'na', 180, 100, 14, 70, 200, 550, 750, 950), st('Duna del Viento', 'na', 200, 100, 16, 80, 220, 600, 800, 1000), {
    t: 'free',
    n: 'Fogata'
  }, st('Volcán Chico', 'rj', 220, 150, 18, 90, 250, 700, 875, 1050), {
    t: 'ch',
    n: 'Fortuna'
  }, st('Volcán Ronco', 'rj', 220, 150, 18, 90, 250, 700, 875, 1050), st('Volcán Mayor', 'rj', 240, 150, 20, 100, 300, 750, 925, 1100), tr('Catapulta'), st('Ruinas del Sol', 'am', 260, 150, 22, 110, 330, 800, 975, 1150), st('Ruinas Quietas', 'am', 260, 150, 22, 110, 330, 800, 975, 1150), sv('Manantial'), st('Ruinas Doradas', 'am', 280, 150, 24, 120, 360, 850, 1025, 1200), {
    t: 'gj',
    n: 'Trampa'
  }, st('Selva Alta', 've', 300, 200, 26, 130, 390, 900, 1100, 1275), st('Selva Húmeda', 've', 300, 200, 26, 130, 390, 900, 1100, 1275), {
    t: 'cc',
    n: 'Arca Comunal'
  }, st('Selva Perdida', 've', 320, 200, 28, 150, 450, 1000, 1200, 1400), tr('Teleférico'), {
    t: 'ch',
    n: 'Fortuna'
  }, st('Torre de Nubes', 'az', 350, 200, 35, 175, 500, 1100, 1300, 1500), {
    t: 'tax',
    n: 'Peaje del dragón',
    x: 100
  }, st('Palacio Flotante', 'az', 400, 200, 50, 200, 600, 1400, 1700, 2000)];
  var G = {};
  T.forEach(function (c, i) {
    var _c$g, _G$_c$g;
    if (c.p) ((_G$_c$g = G[_c$g = c.g]) !== null && _G$_c$g !== void 0 ? _G$_c$g : G[_c$g] = []).push(i);
  });
  var CH = [['Avanzá hasta la Salida', 'to', 0], ['Una corriente de lava te lleva al Volcán Mayor', 'to', 24], ['Seguí las luciérnagas hasta el Bosque Rosa', 'to', 11], ['Una nube te sube al Palacio Flotante', 'to', 39], ['Se rompió el puente: andá al transporte más cercano. Si tiene dueño, pagás doble', 'nt'], ['Otro transporte: andá al más cercano. Si tiene dueño, pagás doble', 'nt'], ['Andá al servicio más cercano. Si tiene dueño, pagás 10 veces los dados', 'ns'], ['Tu huerto de cristales dio ganancias', 'get', 50], ['Encontrás una llave: salís gratis del calabozo', 'free'], ['Retrocedé tres casillas', 'back'], ['Vas preso', 'jail'], ['Pasó un terremoto: $25 por casa y $100 por hotel', 'rep', [25, 100]], ['Pisaste una baldosa floja', 'pay', 15], ['Subite a la Vagoneta', 'to', 5], ['Perdiste la carrera de caracoles: $50 a cada jugador', 'each', 50], ['Abriste una bóveda secreta', 'get', 150]];
  var CC = [['Avanzá hasta la Salida', 'to', 0], ['El banco contó mal a tu favor', 'get', 200], ['Poción para el raspón', 'pay', 50], ['Vendiste un mapa viejo', 'get', 50], ['Encontrás una llave: salís gratis del calabozo', 'free'], ['Vas preso', 'jail'], ['Completaste una misión', 'get', 100], ['El ogro te devuelve un vuelto', 'get', 20], ['Es tu cumpleaños: $10 de cada jugador', 'bday', 10], ['Ganaste el torneo de saltos', 'get', 100], ['Reparación del traje', 'pay', 100], ['Clase de doble salto', 'pay', 50], ['Guiaste a un viajero', 'get', 25], ['Se cayeron unas plataformas: $40 por casa y $115 por hotel', 'rep', [40, 115]], ['Encontrás monedas en un arbusto', 'get', 10], ['Tesoro de un pirata olvidado', 'get', 100]];
  var DEF = {
    mass: 20580,
    start: 1500,
    go: 200,
    t0: 10,
    t1: 7,
    t5: 5,
    houses: 32,
    hotels: 12,
    max: 0,
    manual: false,
    seed: 0,
    players: [{
      n: 'J1',
      bot: false
    }, {
      n: 'J2',
      bot: true
    }, {
      n: 'J3',
      bot: true
    }, {
      n: 'J4',
      bot: true
    }]
  };
  var S;
  function rnd(k) {
    var a = S.rng[k] = S.rng[k] + 0x6D2B79F5 | 0;
    var t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  function shuffle(n) {
    var a = _toConsumableArray(Array(n).keys());
    for (var i = n - 1; i > 0; i--) {
      var j = Math.floor(rnd(1) * (i + 1));
      var _ref = [a[j], a[i]];
      a[i] = _ref[0];
      a[j] = _ref[1];
    }
    return a;
  }
  function create(cfg) {
    cfg = Object.assign({}, DEF, cfg);
    cfg.seed = cfg.seed || 1 + Math.floor(Math.random() * 999999);
    S = {
      cfg: cfg,
      rng: [cfg.seed, cfg.seed ^ 0x5bd1e995],
      pl: cfg.players.map(function (p) {
        return {
          n: p.n,
          bot: !!p.bot,
          cash: 0,
          pos: 0,
          jail: false,
          jt: 0,
          cards: [],
          alive: true
        };
      }),
      bank: cfg.mass,
      pr: {},
      houses: cfg.houses,
      hotels: cfg.hotels,
      queue: [],
      qn: 0,
      turn: 1,
      round: 1,
      cur: 0,
      phase: 'roll',
      dice: [0, 0],
      rolled: false,
      again: false,
      dbl: 0,
      debts: [],
      auc: null,
      aucQ: [],
      buy: null,
      pm: null,
      tr: null,
      led: [],
      log: [],
      tax: {
        t0: 0,
        t1: 0,
        t5: 0
      },
      gross: {
        t0: 0,
        t1: 0,
        t5: 0
      },
      cnt: {
        t0: 0,
        t1: 0,
        t5: 0
      },
      rnd: 0,
      goPaid: 0,
      out: [],
      hist: [],
      st: {
        dry: null,
        low: null,
        maxQ: 0,
        minB: cfg.mass,
        qTurns: 0
      },
      cool: {},
      tried: -1,
      dk: {},
      end: null
    };
    T.forEach(function (c, i) {
      if (c.p) S.pr[i] = {
        o: null,
        h: 0,
        m: false
      };
    });
    S.dk = {
      ch: shuffle(16),
      cc: shuffle(16)
    };
    S.pl.forEach(function (p, i) {
      return mv('B', i, cfg.start, 'Saldo inicial');
    });
    S.st.minB = S.bank;
    snap();
    say("Arranca la partida: banco ".concat(S.bank, ", jugadores ").concat(sum(), "."));
    return S;
  }
  var sum = function sum() {
      return S.pl.reduce(function (a, p) {
        return a + p.cash;
      }, 0);
    },
    total = function total() {
      return sum() + S.bank;
    },
    nm = function nm(i) {
      return i === 'B' ? 'Banco' : S.pl[i].n;
    };
  var alive = function alive() {
    return S.pl.map(function (p, i) {
      return i;
    }).filter(function (i) {
      return S.pl[i].alive;
    });
  };
  var say = function say(t, k) {
    return S.log.push({
      t: S.turn,
      m: t,
      k: k || ''
    });
  };
  function mv(a, b, x, why) {
    if (!(x > 0)) return;
    if (!Number.isInteger(x) || (a === 'B' ? S.bank : S.pl[a].cash) < x) throw Error('Movimiento inválido: ' + why + ' ' + x);
    if (a === 'B') S.bank -= x;else S.pl[a].cash -= x;
    if (b === 'B') S.bank += x;else S.pl[b].cash += x;
    S.led.push([S.turn, a, b, x, why, S.bank]);
    if (S.bank < S.st.minB) S.st.minB = S.bank;
    if (S.st.low === null && S.bank < 1000) S.st.low = S.turn;
    if (total() !== S.cfg.mass) throw Error('No cierra la caja: ' + total());
    if (b === 'B') flush();
  }
  var qSum = function qSum(p) {
    return S.queue.reduce(function (a, q) {
      return a + (p === undefined || q.p === p ? q.x : 0);
    }, 0);
  };
  function bankPay(p, x, why) {
    if (!(x > 0)) return;
    var q = {
      id: ++S.qn,
      p: p,
      x: x,
      o: x,
      why: why,
      t: S.turn
    };
    S.queue.push(q);
    flush();
    if (q.x > 0) {
      if (S.st.dry === null) S.st.dry = S.turn;
      S.st.maxQ = Math.max(S.st.maxQ, qSum());
      say("El banco no llega: a ".concat(nm(p), " le quedan ").concat(q.x, " en cola (").concat(why, ")."), 'q');
    }
  }
  function flush() {
    while (S.queue.length && S.bank > 0) {
      var q = S.queue[0],
        x = Math.min(S.bank, q.x);
      q.x -= x;
      if (!q.x) S.queue.shift();
      if (/^Salida/.test(q.why)) S.goPaid += x;
      mv('B', q.p, x, q.why + (x < q.o ? ' (parcial)' : ''));
      if (q.t < S.turn || x < q.o) say("Cola: el banco paga ".concat(x, " a ").concat(nm(q.p), " (").concat(q.why, ", turno ").concat(q.t, ")."), 'q');
    }
  }
  function compensate(d) {
    for (var _i = 0, _arr = _toConsumableArray(S.queue); _i < _arr.length; _i++) {
      var q = _arr[_i];
      if (q.p !== d.from || !d.x) continue;
      var x = Math.min(q.x, d.x);
      q.x -= x;
      d.x -= x;
      say("Se compensan ".concat(x, " de ").concat(nm(d.from), " con lo que le deb\xEDa el banco."), 'q');
      if (!q.x) S.queue.splice(S.queue.indexOf(q), 1);
    }
  }
  var own = function own(p, g) {
      return G[g].filter(function (i) {
        return S.pr[i].o === p;
      });
    },
    mono = function mono(p, g) {
      return own(p, g).length === G[g].length;
    };
  var key = function key(h) {
    return h === 0 ? 't0' : h < 5 ? 't1' : 't5';
  };
  function rentOf(i) {
    var o = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    var c = T[i],
      q = S.pr[i];
    if (q.o === null || q.m) return 0;
    if (c.t === 'st') return q.h ? c.r[q.h] : c.r[0] * (mono(q.o, c.g) ? 2 : 1);
    if (c.t === 'tr') return 25 * Math.pow(2, own(q.o, 'tr').length - 1) * (o.dbl ? 2 : 1);
    return (S.dice[0] + S.dice[1]) * (o.ten || own(q.o, 'sv').length === 2 ? 10 : 4);
  }
  function split(x, h) {
    var k = key(h),
      t = Math.round(x * S.cfg[k] / 100);
    return {
      k: k,
      t: t,
      net: x - t,
      exact: x * S.cfg[k] / 100
    };
  }
  function payRent(d, x) {
    var s = split(x, d.h);
    S.tax[s.k] += s.t;
    S.gross[s.k] += x;
    S.cnt[s.k]++;
    S.rnd += s.t - s.exact;
    mv(d.from, d.to, s.net, d.why);
    mv(d.from, 'B', s.t, "Retenci\xF3n ".concat(S.cfg[s.k], "% \xB7 ").concat(T[d.i].n));
    say("".concat(nm(d.from), " paga ").concat(x, " por ").concat(T[d.i].n, ": ").concat(s.net, " a ").concat(nm(d.to), ", ").concat(s.t, " al banco (").concat(S.cfg[s.k], "%)."), 'r');
  }
  var owe = function owe(from, to, x, why, o) {
    if (x > 0) S.debts.push(Object.assign({
      from: from,
      to: to,
      x: x,
      why: why
    }, o));
  };
  function go() {
    for (;;) {
      while (S.debts.length) {
        var d = S.debts[0];
        if (d.to === 'B' && S.pl[d.from].cash < d.x) compensate(d);
        if (S.pl[d.from].cash < d.x) break;
        S.debts.shift();
        if (d.rent) payRent(d, d.x);else if (d.x) {
          mv(d.from, d.to, d.x, d.why);
          say("".concat(nm(d.from), " paga ").concat(d.x, " a ").concat(nm(d.to), " (").concat(d.why, ")."));
        }
      }
      if (S.tr) return S.phase = 'trade';
      if (S.debts.length) return S.phase = 'debt';
      if (alive().length <= 1) return finish('quiebra');
      if (S.auc) return S.phase = 'auction';
      if (S.aucQ.length) {
        startAuc(S.aucQ.shift());
        continue;
      }
      if (!S.pl[S.cur].alive) {
        next();
        return;
      }
      if (S.pm !== null) {
        var k = S.pm;
        S.pm = null;
        step(k);
        continue;
      }
      if (S.buy !== null) return S.phase = 'buy';
      return S.phase = S.rolled && !S.again ? 'end' : 'roll';
    }
  }
  function finish(why) {
    S.phase = 'over';
    var a = alive();
    S.end = {
      why: why,
      turn: S.turn,
      win: a.sort(function (x, y) {
        return net(y) - net(x);
      })[0]
    };
    snap();
    say("Fin de la partida: gana ".concat(nm(S.end.win), "."), 'x');
  }
  var net = function net(p) {
    return S.pl[p].cash + qSum(p) + Object.entries(S.pr).reduce(function (a, _ref2) {
      var _ref3 = _slicedToArray(_ref2, 2),
        i = _ref3[0],
        q = _ref3[1];
      return q.o === p ? a + (q.m ? T[i].p / 2 : T[i].p) + q.h * (T[i].c || 0) : a;
    }, 0);
  };
  var mort = function mort(p) {
    return Object.entries(S.pr).reduce(function (a, _ref4) {
      var _ref5 = _slicedToArray(_ref4, 2),
        i = _ref5[0],
        q = _ref5[1];
      return q.o === p && !q.m ? a + T[i].p / 2 : a;
    }, 0);
  };
  function snap() {
    S.hist.push([S.turn, S.bank, qSum()].concat(_toConsumableArray(S.pl.map(function (p) {
      return p.cash;
    }))));
    if (S.queue.length) S.st.qTurns++;
  }
  function next() {
    snap();
    var c = S.cur;
    do {
      c = (c + 1) % S.pl.length;
      if (c === 0) S.round++;
    } while (!S.pl[c].alive);
    S.cur = c;
    S.turn++;
    S.rolled = S.again = false;
    S.dbl = 0;
    S.buy = null;
    S.pm = null;
    if (S.cfg.max && S.round > S.cfg.max) return finish('límite de rondas');
    S.phase = 'roll';
  }
  function toJail() {
    var p = S.pl[S.cur];
    p.pos = 10;
    p.jail = true;
    p.jt = 0;
    S.again = false;
    say("".concat(p.n, " va preso."));
  }
  function step(n) {
    var p = S.pl[S.cur];
    var d = (p.pos + n + 40) % 40;
    if (n > 0 && d < p.pos) {
      bankPay(S.cur, S.cfg.go, 'Salida');
      say("".concat(p.n, " pasa por la Salida."));
    }
    p.pos = d;
    land();
  }
  function land() {
    var o = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    var p = S.pl[S.cur],
      i = p.pos,
      c = T[i];
    if (c.p) {
      var q = S.pr[i];
      if (q.o === null) S.buy = i;else if (q.o !== S.cur && !q.m) owe(S.cur, q.o, rentOf(i, o), 'Alquiler ' + c.n, {
        rent: 1,
        h: q.h,
        i: i
      });
    } else if (c.t === 'tax') owe(S.cur, 'B', c.x, c.n);else if (c.t === 'gj') toJail();else if (c.t === 'ch' || c.t === 'cc') card(c.t);
  }
  function card(k) {
    var D = k === 'ch' ? CH : CC,
      id = S.dk[k].shift(),
      _D$id = _slicedToArray(D[id], 3),
      m = _D$id[0],
      f = _D$id[1],
      x = _D$id[2],
      p = S.pl[S.cur];
    if (f === 'free') p.cards.push([k, id]);else S.dk[k].push(id);
    say("".concat(p.n, " saca ").concat(k === 'ch' ? 'Fortuna' : 'Arca Comunal', ": ").concat(m, "."), 'c');
    S.last = m;
    if (f === 'to') step((x - p.pos + 40) % 40 || 40);else if (f === 'get') bankPay(S.cur, x, 'Tarjeta');else if (f === 'pay') owe(S.cur, 'B', x, 'Tarjeta');else if (f === 'jail') toJail();else if (f === 'back') {
      p.pos -= 3;
      land();
    } else if (f === 'each') alive().forEach(function (j) {
      return j !== S.cur && owe(S.cur, j, x, 'Tarjeta');
    });else if (f === 'bday') alive().forEach(function (j) {
      return j !== S.cur && owe(j, S.cur, x, 'Tarjeta');
    });else if (f === 'rep') {
      var t = 0;
      for (var i in S.pr) {
        var q = S.pr[i];
        if (q.o === S.cur) t += q.h === 5 ? x[1] : q.h * x[0];
      }
      owe(S.cur, 'B', t, 'Refacciones');
    } else if (f === 'nt' || f === 'ns') {
      var _g$find;
      var g = G[f === 'nt' ? 'tr' : 'sv'],
        d = (_g$find = g.find(function (i) {
          return i > p.pos;
        })) !== null && _g$find !== void 0 ? _g$find : g[0];
      if (d < p.pos) {
        bankPay(S.cur, S.cfg.go, 'Salida');
      }
      p.pos = d;
      land({
        dbl: f === 'nt',
        ten: f === 'ns'
      });
    }
  }
  function startAuc(i) {
    S.auc = {
      i: i,
      bid: 0,
      who: null,
      cur: (S.cur + S.pl.length - 1) % S.pl.length,
      out: S.pl.map(function (p) {
        return !p.alive;
      })
    };
    say("Se remata ".concat(T[i].n, "."));
    advAuc();
  }
  function advAuc() {
    var a = S.auc,
      n = S.pl.length;
    for (var k = 1; k <= n; k++) {
      var j = (a.cur + k) % n;
      if (j === a.who) break;
      if (a.out[j]) continue;
      if (S.pl[j].cash <= a.bid) {
        a.out[j] = true;
        continue;
      }
      a.cur = j;
      return;
    }
    S.auc = null;
    if (a.who === null) say("Nadie ofert\xF3 por ".concat(T[a.i].n, ": queda en el banco."));else {
      mv(a.who, 'B', a.bid, 'Remate ' + T[a.i].n);
      S.pr[a.i].o = a.who;
      say("".concat(nm(a.who), " gana el remate de ").concat(T[a.i].n, " por ").concat(a.bid, "."));
    }
  }
  var actor = function actor() {
    return S.phase === 'debt' ? S.debts[0].from : S.phase === 'auction' ? S.auc.cur : S.phase === 'trade' ? S.tr.b : S.cur;
  };
  var bare = function bare(i) {
    return G[T[i].g].every(function (j) {
      return !S.pr[j].h;
    });
  };
  var can = {
    build: function build(p, i) {
      var c = T[i],
        q = S.pr[i];
      if (c.t !== 'st' || q.o !== p) return '';
      if (!mono(p, c.g)) return 'Te falta el grupo completo';
      if (G[c.g].some(function (j) {
        return S.pr[j].m;
      })) return 'Hay una hipoteca en el grupo';
      if (q.h >= 5) return 'Ya tiene hotel';
      if (q.h > _callSpread(Math.min, Math, _toConsumableArray(G[c.g].map(function (j) {
        return S.pr[j].h;
      })))) return 'Primero emparejá el grupo';
      if (q.h < 4 && !S.houses) return 'No quedan casas';
      if (q.h === 4 && !S.hotels) return 'No quedan hoteles';
      if (S.pl[p].cash < c.c) return 'No te alcanza';
      return true;
    },
    sell: function sell(p, i) {
      var q = S.pr[i];
      return q.o === p && q.h > 0 && (q.h === _callSpread(Math.max, Math, _toConsumableArray(G[T[i].g].map(function (j) {
        return S.pr[j].h;
      }))) || 'Vendé parejo en el grupo');
    },
    mort: function mort(p, i) {
      var q = S.pr[i];
      return q.o === p && !q.m && (bare(i) || 'Primero vendé las casas del grupo');
    },
    lift: function lift(p, i) {
      var q = S.pr[i];
      return q.o === p && q.m && (S.pl[p].cash >= Math.ceil(T[i].p * .55) || 'No te alcanza');
    }
  };
  var need = function need(ok) {
    if (ok !== true) throw Error(typeof ok === 'string' && ok ? ok : 'Esa jugada no se puede hacer ahora');
  };
  var A = {
    roll: function roll(a, b) {
      need(S.phase === 'roll');
      var p = S.pl[S.cur];
      if (!a) {
        a = 1 + Math.floor(rnd(0) * 6);
        b = 1 + Math.floor(rnd(0) * 6);
      }
      S.dice = [a, b];
      S.rolled = true;
      S.again = false;
      S.last = '';
      say("".concat(p.n, " tira ").concat(a, " y ").concat(b, "."));
      var d = a === b;
      if (p.jail) {
        if (d) {
          p.jail = false;
          say("".concat(p.n, " sale con dobles."));
          S.pm = a + b;
        } else if (++p.jt >= 3) {
          p.jail = false;
          owe(S.cur, 'B', 50, 'Rescate');
          S.pm = a + b;
        }
      } else if (d && ++S.dbl === 3) toJail();else {
        S.again = d;
        S.pm = a + b;
      }
      go();
    },
    bail: function bail() {
      need(S.phase === 'roll' && S.pl[S.cur].jail && S.pl[S.cur].cash >= 50);
      S.pl[S.cur].jail = false;
      mv(S.cur, 'B', 50, 'Rescate');
      say("".concat(nm(S.cur), " paga el rescate."));
    },
    card: function card() {
      var p = S.pl[S.cur];
      need(S.phase === 'roll' && p.jail && p.cards.length > 0);
      var _p$cards$pop = p.cards.pop(),
        _p$cards$pop2 = _slicedToArray(_p$cards$pop, 2),
        k = _p$cards$pop2[0],
        id = _p$cards$pop2[1];
      S.dk[k].push(id);
      p.jail = false;
      say("".concat(p.n, " usa la llave y sale."));
    },
    buy: function buy() {
      need(S.phase === 'buy');
      var i = S.buy;
      need(S.pl[S.cur].cash >= T[i].p || 'No te alcanza');
      S.buy = null;
      mv(S.cur, 'B', T[i].p, 'Compra ' + T[i].n);
      S.pr[i].o = S.cur;
      say("".concat(nm(S.cur), " compra ").concat(T[i].n, " por ").concat(T[i].p, "."));
      go();
    },
    pass: function pass() {
      need(S.phase === 'buy');
      var i = S.buy;
      S.buy = null;
      startAuc(i);
      go();
    },
    bid: function bid(x) {
      need(S.phase === 'auction');
      var a = S.auc;
      need(Number.isInteger(x) && x > a.bid && x <= S.pl[a.cur].cash || 'Oferta inválida');
      a.bid = x;
      a.who = a.cur;
      say("".concat(nm(a.cur), " ofrece ").concat(x, "."));
      advAuc();
      go();
    },
    fold: function fold() {
      need(S.phase === 'auction');
      S.auc.out[S.auc.cur] = true;
      advAuc();
      go();
    },
    build: function build(i) {
      var p = actor();
      need(S.phase === 'roll' || S.phase === 'end');
      need(can.build(p, i));
      var q = S.pr[i];
      mv(p, 'B', T[i].c, (q.h === 4 ? 'Hotel ' : 'Casa ') + T[i].n);
      if (q.h === 4) {
        S.hotels--;
        S.houses += 4;
      } else S.houses--;
      q.h++;
      say("".concat(nm(p), " construye ").concat(q.h === 5 ? 'un hotel' : 'una casa', " en ").concat(T[i].n, "."));
    },
    sell: function sell(i) {
      var p = actor();
      need(['roll', 'end', 'debt', 'buy'].includes(S.phase));
      need(can.sell(p, i));
      sellOne(p, i);
      if (S.debts.length) go();
    },
    mort: function mort(i) {
      var p = actor();
      need(['roll', 'end', 'debt', 'buy'].includes(S.phase));
      need(can.mort(p, i));
      S.pr[i].m = true;
      say("".concat(nm(p), " hipoteca ").concat(T[i].n, "."));
      bankPay(p, T[i].p / 2, 'Hipoteca ' + T[i].n);
      if (S.debts.length) go();
    },
    lift: function lift(i) {
      var p = actor();
      need(['roll', 'end'].includes(S.phase));
      need(can.lift(p, i));
      S.pr[i].m = false;
      mv(p, 'B', Math.ceil(T[i].p * .55), 'Levanta hipoteca ' + T[i].n);
      say("".concat(nm(p), " levanta la hipoteca de ").concat(T[i].n, "."));
    },
    bust: function bust() {
      need(S.phase === 'debt');
      var d = S.debts.shift(),
        p = d.from,
        P = S.pl[p],
        toP = d.to !== 'B';
      var mine = Object.keys(S.pr).filter(function (i) {
        return S.pr[i].o === p;
      });
      var _iterator = _createForOfIteratorHelper(mine),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var i = _step.value;
          var _q = S.pr[i];
          if (_q.h) {
            var v = _q.h * T[i].c / 2;
            if (_q.h === 5) S.hotels++;else S.houses += _q.h;
            _q.h = 0;
            bankPay(p, v, 'Venta de mejoras ' + T[i].n);
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      if (toP) {
        var _S$pl$d$to$cards;
        var _iterator2 = _createForOfIteratorHelper(S.queue),
          _step2;
        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var q = _step2.value;
            if (q.p === p) q.p = d.to;
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
        if (P.cash) {
          if (d.rent) payRent(d, P.cash);else mv(p, d.to, P.cash, 'Quiebra');
        }
        mine.forEach(function (i) {
          return S.pr[i].o = d.to;
        });
        _callSpread((_S$pl$d$to$cards = S.pl[d.to].cards).push, _S$pl$d$to$cards, _toConsumableArray(P.cards));
      } else {
        S.queue = S.queue.filter(function (q) {
          return q.p !== p;
        });
        mv(p, 'B', P.cash, 'Quiebra');
        mine.forEach(function (i) {
          S.pr[i].o = null;
          S.pr[i].m = false;
          S.aucQ.push(+i);
        });
        P.cards.forEach(function (_ref6) {
          var _ref7 = _slicedToArray(_ref6, 2),
            k = _ref7[0],
            id = _ref7[1];
          return S.dk[k].push(id);
        });
      }
      P.cards = [];
      P.alive = false;
      P.jail = false;
      S.debts = S.debts.filter(function (x) {
        return x.from !== p && x.to !== p;
      });
      if (p === S.cur) {
        S.pm = null;
        S.buy = null;
      }
      S.out.push({
        p: p,
        turn: S.turn,
        by: d.to,
        why: d.why,
        x: d.x
      });
      say("".concat(P.n, " quiebra: deb\xEDa ").concat(d.x, " a ").concat(nm(d.to), " (").concat(d.why, ")."), 'x');
      go();
    },
    offer: function offer(o) {
      var _S$pl$b;
      need(['roll', 'end', 'debt'].includes(S.phase) && !S.tr);
      var a = actor(),
        b = o.b,
        give = o.give,
        get = o.get,
        cash = o.cash;
      need(a !== b && ((_S$pl$b = S.pl[b]) === null || _S$pl$b === void 0 ? void 0 : _S$pl$b.alive));
      need(give.length + get.length > 0 || 'Elegí al menos una propiedad');
      need(give.every(function (i) {
        return S.pr[i].o === a && bare(i);
      }) && get.every(function (i) {
        return S.pr[i].o === b && bare(i);
      }) || 'Un grupo con casas no se canjea');
      need(Number.isInteger(cash) && (cash >= 0 ? S.pl[a].cash >= cash : S.pl[b].cash >= -cash) || 'No alcanza el efectivo');
      S.tr = {
        a: a,
        b: b,
        give: give,
        get: get,
        cash: cash
      };
      S.phase = 'trade';
    },
    answer: function answer(ok) {
      need(S.phase === 'trade');
      var t = S.tr;
      S.tr = null;
      var L = function L(a) {
        return a.map(function (i) {
          return T[i].n;
        }).join(', ') || 'nada';
      };
      if (ok) {
        if (t.cash > 0) mv(t.a, t.b, t.cash, 'Canje');else mv(t.b, t.a, -t.cash, 'Canje');
        t.give.forEach(function (i) {
          return S.pr[i].o = t.b;
        });
        t.get.forEach(function (i) {
          return S.pr[i].o = t.a;
        });
        say("Canje: ".concat(nm(t.a), " entrega ").concat(L(t.give)).concat(t.cash > 0 ? ' y ' + t.cash : '', "; ").concat(nm(t.b), " entrega ").concat(L(t.get)).concat(t.cash < 0 ? ' y ' + -t.cash : '', "."));
      } else say("".concat(nm(t.b), " rechaza el canje de ").concat(nm(t.a), "."));
      go();
    },
    end: function end() {
      need(S.phase === 'end');
      next();
    }
  };
  function sellOne(p, i) {
    var q = S.pr[i],
      c = T[i].c / 2;
    var v = c;
    if (q.h === 5) {
      S.hotels++;
      var k = Math.min(4, S.houses);
      S.houses -= k;
      q.h = k;
      v = (5 - k) * c;
    } else {
      q.h--;
      S.houses++;
    }
    say("".concat(nm(p), " vende mejoras en ").concat(T[i].n, "."));
    bankPay(p, v, 'Venta de mejoras ' + T[i].n);
  }
  var miss = function miss(p, g) {
      return G[g].filter(function (i) {
        return S.pr[i].o !== p;
      });
    },
    comp = function comp(p, i) {
      var m = miss(p, T[i].g);
      return m.length === 1 && m[0] === i;
    };
  var val = function val(p, i) {
    return T[i].p * (S.pr[i].m ? .6 : 1) * (comp(p, i) ? 2.2 : own(p, T[i].g).length ? 1.2 : 1);
  };
  function fair(t) {
    var loss = t.get.reduce(function (a, i) {
      return a + T[i].p * (S.pr[i].m ? .6 : 1) * (comp(t.a, i) ? 1.9 : mono(t.b, T[i].g) ? 2.5 : 1.1);
    }, 0);
    return t.give.reduce(function (a, i) {
      return a + val(t.b, i);
    }, 0) + t.cash >= loss;
  }
  function idea(p) {
    for (var g in G) {
      if (g === 'sv') continue;
      var m = miss(p, g);
      if (m.length !== 1) continue;
      var i = m[0],
        o = S.pr[i].o;
      if (o === null || !bare(i) || (S.cool[p + '-' + i] || 0) > S.turn) continue;
      var free = S.pl[p].cash - 150;
      for (var j in S.pr) {
        var k = +j;
        if (S.pr[k].o === p && T[k].g !== g && comp(o, k) && bare(k) && !mono(p, T[k].g)) {
          var t = {
            a: p,
            b: o,
            give: [k],
            get: [i],
            cash: Math.max(0, Math.min(free, T[i].p - T[k].p))
          };
          S.cool[p + '-' + i] = S.turn + 16;
          return t;
        }
      }
      var c = Math.min(free, Math.ceil(T[i].p * 2 / 10) * 10);
      if (c >= T[i].p * 1.5) {
        S.cool[p + '-' + i] = S.turn + 16;
        return {
          a: p,
          b: o,
          give: [],
          get: [i],
          cash: c
        };
      }
    }
    return null;
  }
  function bot() {
    var p = actor(),
      P = S.pl[p],
      ph = S.phase,
      ids = Object.keys(S.pr).map(Number).filter(function (i) {
        return S.pr[i].o === p;
      });
    if (ph === 'trade') return A.answer(fair(S.tr));
    if (ph === 'auction') {
      var a = S.auc,
        i = a.i;
      var top = Math.min(P.cash - 40, T[i].p * (comp(p, i) ? 1.6 : alive().some(function (j) {
        return j !== p && comp(j, i);
      }) ? 1.15 : .85));
      var b = a.bid ? a.bid + (a.bid < 100 ? 10 : 20) : Math.max(10, Math.round(T[i].p * .03) * 10);
      return b <= top ? A.bid(b) : A.fold();
    }
    if (ph === 'buy') return P.cash - T[S.buy].p >= (comp(p, S.buy) ? 0 : 80) ? A.buy() : A.pass();
    if (ph === 'debt') {
      var d = S.debts[0];
      var liq = ids.reduce(function (a, i) {
        return a + (S.pr[i].m ? 0 : T[i].p / 2) + S.pr[i].h * (T[i].c || 0) / 2;
      }, 0);
      var real = d.to === 'B' ? liq : Math.min(liq, Math.max(0, S.bank - qSum()));
      if (P.cash + real < d.x) return A.bust();
      var m = ids.filter(function (i) {
        return can.mort(p, i) === true;
      }).sort(function (x, y) {
        return mono(p, T[x].g) - mono(p, T[y].g) || T[x].p - T[y].p;
      })[0];
      var h = ids.filter(function (i) {
        return can.sell(p, i) === true;
      }).sort(function (x, y) {
        return T[x].p - T[y].p;
      })[0];
      if (m !== undefined && (!mono(p, T[m].g) || h === undefined)) return A.mort(m);
      if (h !== undefined) return A.sell(h);
      return A.bust();
    }
    if (ph === 'end') return A.end();
    if (ph === 'roll') {
      var _b = ids.filter(function (i) {
        return can.build(p, i) === true && P.cash - T[i].c >= 200;
      }).sort(function (x, y) {
        return S.pr[x].h - S.pr[y].h || T[y].p - T[x].p;
      })[0];
      if (_b !== undefined) return A.build(_b);
      var l = ids.filter(function (i) {
        return can.lift(p, i) === true && P.cash - T[i].p * .55 >= (mono(p, T[i].g) ? 200 : 500);
      })[0];
      if (l !== undefined) return A.lift(l);
      if (S.tried !== S.turn) {
        S.tried = S.turn;
        var t = idea(p);
        if (t) return A.offer(t);
      }
      if (P.jail) {
        var open = Object.values(S.pr).some(function (q) {
          return q.o === null;
        });
        if (open && P.cards.length) return A.card();
        if (open && P.cash > 250) return A.bail();
      }
      if (S.cfg.manual) return 'dice';
      A.roll();
    }
  }
  function informe() {
    var f = function f(x) {
        return (x < 0 ? '-$' : '$') + Math.abs(Math.round(x)).toLocaleString('es-AR');
      },
      L = [],
      w = function w() {
        return L.push.apply(L, arguments);
      },
      c = S.cfg,
      n = S.pl.length,
      ini = c.start * n;
    var P = S.pl.map(function () {
        return {
          cob: 0,
          pag: 0,
          go: 0,
          com: 0,
          obra: 0,
          imp: 0,
          max: c.start,
          maxT: 1
        };
      }),
      prop = {},
      cash = S.pl.map(function () {
        return 0;
      });
    var _iterator3 = _createForOfIteratorHelper(S.led),
      _step3;
    try {
      for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
        var _step3$value = _slicedToArray(_step3.value, 5),
          t = _step3$value[0],
          a = _step3$value[1],
          b = _step3$value[2],
          x = _step3$value[3],
          y = _step3$value[4];
        var u = a !== 'B' ? P[a] : null,
          z = b !== 'B' ? P[b] : null;
        if (a !== 'B') cash[a] -= x;
        if (b !== 'B') {
          cash[b] += x;
          if (cash[b] > z.max) {
            z.max = cash[b];
            z.maxT = t;
          }
        }
        if (/^Alquiler /.test(y)) {
          var _prop$_k;
          u.pag += x;
          z.cob += x;
          var _k = y.slice(9),
            q = (_prop$_k = prop[_k]) !== null && _prop$_k !== void 0 ? _prop$_k : prop[_k] = {
              x: 0,
              v: 0
            };
          q.x += x;
          q.v++;
        } else if (/^Retención/.test(y)) {
          u.pag += x;
          u.imp += x;
        } else if (/^Salida/.test(y)) z.go += x;else if (/^(Compra|Remate) /.test(y)) u.com += x;else if (/^(Casa|Hotel) /.test(y)) u.obra += x;
      }
    } catch (err) {
      _iterator3.e(err);
    } finally {
      _iterator3.f();
    }
    var win = S.end ? S.end.win : null;
    _callSpread(w, void 0, ['LOG DE PARTIDA - CAJA FIJA', "Semilla ".concat(c.seed, ". Impuestos: terreno ").concat(c.t0, "%, casas ").concat(c.t1, "%, hotel ").concat(c.t5, "%. Jugadores: ").concat(S.pl.map(function (p) {
      return p.n + (p.bot ? ' (máquina)' : ' (persona)');
    }).join(', '), "."), '', '1. VERIFICACIÓN INICIAL', "Jugadores ".concat(f(ini), " + banco ").concat(f(c.mass - ini), " = ").concat(f(c.mass)), '', '2. RESULTADO', S.end ? "Gan\xF3 ".concat(nm(win), " en el turno ").concat(S.turn, " (").concat(S.end.why === 'quiebra' ? 'quebraron todos los demás' : S.end.why, ").") : "Partida sin terminar, turno ".concat(S.turn, ".")].concat(_toConsumableArray(S.out.map(function (q, i) {
      return "Quiebra ".concat(i + 1, ": ").concat(nm(q.p), " en el turno ").concat(q.turn, ". Deb\xEDa ").concat(f(q.x), " a ").concat(nm(q.by), " (").concat(q.why, ").");
    })), ['', '3. LIQUIDEZ E IMPUESTOS', "Banco: m\xEDnimo ".concat(f(S.st.minB), ". ").concat(S.st.dry === null ? 'Siempre pudo pagar.' : "Primer turno sin poder pagar: ".concat(S.st.dry, ". Cola m\xE1xima ").concat(f(S.st.maxQ), ", ").concat(S.st.qTurns, " turnos con cola.")), "Salidas pagadas: ".concat(f(S.goPaid), ".")], _toConsumableArray([['terreno', 't0'], ['con casas', 't1'], ['con hotel', 't5']].map(function (_ref8) {
      var _ref9 = _slicedToArray(_ref8, 2),
        a = _ref9[0],
        k = _ref9[1];
      return "Alquiler ".concat(a, " (").concat(c[k], "%): ").concat(f(S.tax[k]), " para el banco sobre ").concat(f(S.gross[k]), ", en ").concat(S.cnt[k], " pagos.");
    })), ['Redondeo al entero más cercano; los 50 centavos suben.', '', '4. CIERRE POR JUGADOR']));
    S.pl.forEach(function (p, i) {
      var I = Object.keys(S.pr).filter(function (k) {
          return S.pr[k].o === i;
        }),
        h = I.map(function (k) {
          return S.pr[k].h;
        });
      w("".concat(p.n, ": ").concat(p.alive ? 'activo' : 'quebrado', ", efectivo ").concat(f(p.cash), ", ").concat(I.length, " propiedades, ").concat(Object.keys(G).filter(function (g) {
        return mono(i, g);
      }).length, " grupos completos, ").concat(h.reduce(function (a, x) {
        return a + (x < 5 ? x : 0);
      }, 0), " casas, ").concat(h.filter(function (x) {
        return x === 5;
      }).length, " hoteles, valor hipotecario ").concat(f(mort(i)), ", patrimonio ").concat(f(net(i)), "."));
    });
    w('', '5. AUDITORÍA FINAL', "Jugadores ".concat(f(sum()), " + banco ").concat(f(S.bank), " = ").concat(f(total()), ". ").concat(total() === c.mass ? 'Cierra.' : 'NO CIERRA.'), '', '6. ANÁLISIS');
    S.pl.forEach(function (p, i) {
      var q = P[i];
      w("".concat(p.n, ": cobr\xF3 ").concat(f(q.cob), " de alquileres y pag\xF3 ").concat(f(q.pag), " (").concat(f(q.imp), " fueron impuesto). Saldo por alquileres ").concat(f(q.cob - q.pag), ". Salidas ").concat(f(q.go), ", compras ").concat(f(q.com), ", obras ").concat(f(q.obra), ". M\xE1ximo efectivo ").concat(f(q.max), " en el turno ").concat(q.maxT, "."));
    });
    var top = Object.entries(prop).sort(function (a, b) {
      return b[1].x - a[1].x;
    }).slice(0, 5);
    if (top.length) w('Lugares que más cobraron: ' + top.map(function (_ref0) {
      var _ref1 = _slicedToArray(_ref0, 2),
        k = _ref1[0],
        q = _ref1[1];
      return "".concat(k, " ").concat(f(q.x), " (").concat(q.v, " ").concat(q.v === 1 ? 'pago' : 'pagos', ")");
    }).join(', ') + '.');
    var al = S.gross.t0 + S.gross.t1 + S.gross.t5,
      ti = S.tax.t0 + S.tax.t1 + S.tax.t5;
    if (al) w("El impuesto se llev\xF3 ".concat((ti / al * 100).toFixed(1).replace('.', ','), "% de los alquileres."));
    w("Efectivo en manos de jugadores: ".concat(f(ini), " al inicio, ").concat(f(sum()), " al final. ").concat(S.bank > c.mass - ini ? 'La plata se fue concentrando en el banco.' : 'El banco terminó con menos plata que al inicio.'));
    if (S.out.length) {
      var k = S.out.filter(function (q) {
        return q.by === 'B';
      }).length;
      w("Quiebras contra el banco: ".concat(k, ". Contra otro jugador: ").concat(S.out.length - k, "."));
    }
    _callSpread(w, void 0, ['', '7. EFECTIVO POR TURNO', ['Turno', 'Banco', 'En cola'].concat(_toConsumableArray(S.pl.map(function (p) {
      return p.n;
    }))).join('\t')].concat(_toConsumableArray(S.hist.map(function (r) {
      return r.join('\t');
    })), ['', '8. RELATO'], _toConsumableArray(S.log.map(function (l) {
      return "Turno ".concat(l.t, ": ").concat(l.m);
    })), ['', '9. MOVIMIENTOS', 'Turno\tSale de\tEntra a\tImporte\tConcepto\tSaldo banco'], _toConsumableArray(S.led.map(function (l) {
      return [l[0], nm(l[1]), nm(l[2]), l[3], l[4], l[5]].join('\t');
    }))));
    return L.join('\r\n');
  }
  root.Motor = {
    informe: informe,
    T: T,
    G: G,
    DEF: DEF,
    A: A,
    can: can,
    create: create,
    load: function load(s) {
      return S = s;
    },
    get S() {
      return S;
    },
    actor: actor,
    bot: bot,
    rentOf: rentOf,
    split: split,
    net: net,
    mort: mort,
    qSum: qSum,
    total: total,
    mono: mono,
    own: own,
    bare: bare,
    alive: alive,
    key: key
  };
})(typeof window === 'undefined' ? globalThis : window);
;
(function () {
  var CC = ['#e0661a', '#2c7fc0', '#8a55c9', '#2f8f4e'];
  var M = Motor,
    T = M.T,
    $ = function $(i) {
      return document.getElementById(i);
    },
    A = M.A;
  var esc = function esc(s) {
      return String(s).replace(/[&<>"']/g, function (c) {
        return '&#' + c.charCodeAt() + ';';
      });
    },
    f = function f(x) {
      return '$' + String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, '.');
    };
  var COL = {
      ma: '#7b4a2d',
      ce: '#2f9fc4',
      ro: '#c9447f',
      na: '#e07a16',
      rj: '#cf2f2a',
      am: '#a88a00',
      ve: '#2c8a4b',
      az: '#23489e',
      tr: '#38464e',
      sv: '#6d7b83'
    },
    GN = {
      ma: 'Pantano',
      ce: 'Cuevas',
      ro: 'Bosque',
      na: 'Dunas',
      rj: 'Volcanes',
      am: 'Ruinas',
      ve: 'Selva',
      az: 'Cielo',
      tr: 'Transportes',
      sv: 'Servicios'
    };
  var PX = [['F..........F', 'FF.FFFFFF.FF', '.FFFFFFFFFF.', 'FFFFFFFFFFFF', '.FFKFFFFKFF.', 'FFFKFFFFKFFF', '.FLFFKKFFLF.', '..FFFFFFFF..', '...LLLLLL...', '..FLLLLLLF..', '...FFFFFF...', '...FF..FF...'], ['.....KK.....', '.....FF.....', '..FFFFFFFF..', '..FWWWWWWF..', '..FWKWWKWF..', '..FWWWWWWF..', '..FFFFFFFF..', 'FF.FLLLLF.FF', 'F..FLFFLF..F', '...FFFFFF...', '...KK..KK...', '..KKK..KKK..'], ['............', '............', '.........K.K', '..FFFF...K.K', '.FFLLFF..LLL', 'FFLFFLFF.LKL', 'FFLFLLFFLLLL', 'FFLFFFFFLLL.', 'FFFLLLFFLLL.', '.FFFFFFLLLL.', 'LLLLLLLLLL..', 'LLLLLLLLL...'], ['.....WW.....', '....FFFF....', '....FFFF....', '.F.FFFFFF.F.', '.F.FKFFKF.F.', '.F.FKFFKF.F.', '.FFFFFFFFFF.', '...FFKKFF...', '...LFFFFL...', '...FFFFFF...', '...KK..KK...', '..KKK..KKK..']];
  var SPC = PX.map(function (g, i) {
      var o = {};
      g.forEach(function (r, y) {
        return _toConsumableArray(r).forEach(function (c, x) {
          if (c !== '.') o[c] = (o[c] || '') + "M".concat(x, " ").concat(y, "h1v1h-1z");
        });
      });
      return Object.keys(o).map(function (c) {
        return "<path d=\"".concat(o[c], "\" fill=\"").concat({
          F: CC[i],
          L: '#ffe9c9',
          K: '#33103f',
          W: '#fff'
        }[c], "\"/>");
      }).join('');
    }),
    spr = function spr(i) {
      return SPC[i];
    };
  var tk = function tk(i) {
    return "<svg viewBox=\"0 0 16 16\" role=\"img\" aria-label=\"".concat(esc(M.S.pl[i].n), "\" shape-rendering=\"crispEdges\"><path d=\"M2 0h12v1h1v1h1v12h-1v1h-1v1H2v-1H1v-1H0V2h1V1h1z\" fill=\"").concat(CC[i], "\"/><path d=\"M2 1h12v1h1v12h-1v1H2v-1H1V2h1z\" fill=\"#fff\"/><g transform=\"translate(2 2)\">").concat(spr(i), "</g></svg>");
  };
  var die = function die(n) {
    var p = {
      1: [4],
      2: [0, 8],
      3: [0, 4, 8],
      4: [0, 2, 6, 8],
      5: [0, 2, 4, 6, 8],
      6: [0, 2, 3, 5, 6, 8]
    }[n] || [];
    return "<svg viewBox=\"0 0 60 60\" role=\"img\" aria-label=\"Dado ".concat(n, "\"><rect x=\"3\" y=\"5\" width=\"55\" height=\"55\" rx=\"4\" fill=\"#33103f\"/><rect x=\"1\" y=\"1\" width=\"55\" height=\"55\" rx=\"4\" fill=\"#fff\"/>").concat(p.map(function (k) {
      return "<rect x=\"".concat(9 + k % 3 * 15, "\" y=\"").concat(9 + (k / 3 | 0) * 15, "\" width=\"10\" height=\"10\" fill=\"#33103f\"/>");
    }).join(''), "</svg>");
  };
  var R = function R(x, y, w, h, c) {
    return "<rect x=\"".concat(x, "\" y=\"").concat(y, "\" width=\"").concat(w, "\" height=\"").concat(h, "\" fill=\"").concat(c, "\"/>");
  };
  var isla = function isla(x, y, w) {
    var g = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '#8a4be0';
    var g2 = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : '#6330b5';
    return R(x, y, w, 12, g) + _toConsumableArray(Array(Math.floor(w / 20))).map(function (_, k) {
      return R(x + k * 20, y + 12, 10, k % 3 ? 6 : 12, g);
    }).join('') + R(x + 6, y + 12, w - 12, 14, '#ff9d4d') + R(x + 18, y + 26, w - 36, 12, '#ee7a2e') + R(x + w * .28, y + 38, w * .44, 12, '#c9571c') + R(x + w * .4, y + 50, w * .2, 10, '#9c3f12') + _toConsumableArray(Array(Math.floor(w / 20))).map(function (_, k) {
      return R(x + k * 20, y + 12, 10, k % 3 ? 6 : 12, g);
    }).join('') + R(x, y + 8, w, 4, g2);
  };
  var cris = function cris(x, y, c, d) {
    return R(x + 6, y, 6, 6, c) + R(x + 3, y + 6, 12, 18, c) + R(x + 9, y + 6, 6, 18, d) + R(x, y + 16, 6, 14, c) + R(x + 12, y + 12, 8, 18, d);
  };
  var nube = function nube(x, y) {
    return R(x + 12, y, 36, 10, '#ffffff') + R(x, y + 10, 68, 10, '#ffffff');
  };
  var SEA = "<svg viewBox=\"0 0 400 400\" preserveAspectRatio=\"xMidYMax slice\" shape-rendering=\"crispEdges\" aria-hidden=\"true\">".concat(R(286, 128, 60, 60, '#fff3a8') + R(278, 136, 76, 44, '#fff3a8') + R(294, 120, 44, 76, '#fff3a8') + nube(18, 150) + nube(318, 206) + nube(180, 226) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (k) {
    return R(k * 40, 300 - [20, 44, 30, 60, 36, 14, 40, 70, 48, 24][k], 40, 110, '#4fcfc6');
  }).join('') + [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) {
    return R(k * 50, 340 - [30, 12, 36, 20, 6, 28, 44, 18][k], 50, 110, '#2fb0b4');
  }).join('') + isla(52, 236, 140) + cris(156, 206, '#ff5fa8', '#d23682') + isla(238, 268, 120) + R(262, 222, 14, 46, '#ffffff') + R(258, 214, 22, 10, '#ee7a2e') + R(276, 226, 30, 16, '#8a4be0') + cris(322, 238, '#ffe14d', '#e6b800') + [0, 1, 2, 3, 4, 5].map(function (k) {
    return R(194 + k * 8, 246 + (k > 2 ? 5 - k + 1 : k) * 3 + k * 3, 6, 5, '#c9571c');
  }).join('') + isla(110, 336, 100) + R(150, 314, 10, 22, '#ee7a2e') + R(134, 300, 42, 16, '#6330b5') + R(142, 290, 26, 12, '#8a4be0'), "</svg>");
  var auto = location.hash === '#auto';
  var verP = false;
  var S,
    undo = [],
    timer = null,
    man = [0, 0],
    msg = '';
  var LS = {
    get: function get(k) {
      try {
        return JSON.parse(localStorage.getItem(k));
      } catch (_unused) {
        return null;
      }
    },
    set: function set(k, v) {
      try {
        localStorage.setItem(k, JSON.stringify(v));
      } catch (_unused2) {}
    }
  };
  var old = LS.get('cf-old') || [];
  var hum = function hum() {
      return S.phase !== 'over' && !S.pl[M.actor()].bot;
    },
    nm = function nm(i) {
      return i === 'B' ? 'Banco' : esc(S.pl[i].n);
    };
  function act(k) {
    var b = JSON.stringify(S);
    msg = '';
    try {
      for (var _len2 = arguments.length, a = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
        a[_key2 - 1] = arguments[_key2];
      }
      A[k].apply(A, a);
      undo.push(b);
      if (undo.length > 25) undo.shift();
    } catch (e) {
      msg = e.message;
      S = M.load(JSON.parse(b));
    }
    done();
  }
  function done() {
    if (S.phase === 'over' && !S.saved) {
      S.saved = 1;
      old.unshift({
        d: function (d) {
          return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear();
        }(new Date()),
        s: S.cfg.seed,
        r: [S.cfg.t0, S.cfg.t1, S.cfg.t5],
        m: S.cfg.mass,
        n: S.pl.length,
        t: S.turn,
        g: S.pl[S.end.win].n,
        w: S.end.why,
        q: S.out.map(function (o) {
          return [S.pl[o.p].n, o.turn];
        }),
        mb: S.st.minB,
        mq: S.st.maxQ,
        x: S.tax.t0 + S.tax.t1 + S.tax.t5
      });
      old = old.slice(0, 30);
      LS.set('cf-old', old);
      if (local) log();
    }
    if (!auto) LS.set('cf-game', S);
    draw();
    run();
  }
  function run() {
    clearTimeout(timer);
    var v = +$('vel').value;
    if (S.phase === 'over' || hum() || v < 0 || $('dlg').open) return;
    timer = setTimeout(function () {
      var b = JSON.stringify(S);
      try {
        var k = 0,
          r;
        do r = M.bot(); while (v === 0 && r !== 'dice' && S.phase !== 'over' && !hum() && ++k < 400);
        if (r === 'dice') {
          draw();
          return;
        }
      } catch (e) {
        S = M.load(JSON.parse(b));
        msg = e.message;
        draw();
        return;
      }
      done();
    }, v);
  }
  var ac = null,
    son = LS.get('cf-son') === 1,
    prev = null,
    nlog = 0,
    wt = [];
  var SND = {
    paso: [[330, 0, .05]],
    compra: [[392, 0, .08], [494, .08, .08], [740, .16, .16]],
    pago: [[294, 0, .1], [220, .1, .16]],
    obra: [[220, 0, .06], [330, .07, .06], [440, .14, .12]],
    preso: [[260, 0, .14], [196, .14, .14], [147, .28, .26]],
    fin: [[392, 0, .12], [523, .12, .12], [466, .24, .12], [698, .36, .4]]
  };
  function snd(k) {
    if (!son) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      var _iterator4 = _createForOfIteratorHelper(SND[k]),
        _step4;
      try {
        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
          var _step4$value = _slicedToArray(_step4.value, 3),
            q = _step4$value[0],
            d = _step4$value[1],
            l = _step4$value[2];
          var o = ac.createOscillator(),
            g = ac.createGain(),
            t = ac.currentTime + d;
          o.type = 'square';
          o.frequency.value = q;
          g.gain.setValueAtTime(.05, t);
          g.gain.exponentialRampToValueAtTime(.001, t + l);
          o.connect(g).connect(ac.destination);
          o.start(t);
          o.stop(t + l);
        }
      } catch (err) {
        _iterator4.e(err);
      } finally {
        _iterator4.f();
      }
    } catch (_unused3) {}
  }
  function suena() {
    var L = S.log.slice(nlog).map(function (l) {
      return l.m;
    }).join('|');
    var n = nlog;
    nlog = S.log.length;
    if (!n || !L || n > nlog) return;
    var k = /Fin de la/.test(L) ? 'fin' : /va preso|quiebra:/.test(L) ? 'preso' : /construye/.test(L) ? 'obra' : / compra |gana el remate/.test(L) ? 'compra' : / paga \d/.test(L) ? 'pago' : '';
    if (k) snd(k);
  }
  function camina() {
    document.querySelectorAll('.fly').forEach(function (e) {
      return e.parentNode.removeChild(e);
    });
    wt.forEach(clearTimeout);
    wt = [];
    var now = S.pl.map(function (p) {
        return p.pos;
      }),
      was = prev;
    prev = now;
    if (!was || was.length !== now.length || $('vel').value === '0' || false) return;
    now.forEach(function (b, i) {
      var a = was[i];
      if (a === b || !S.pl[i].alive) return;
      var n = (b - a + 40) % 40,
        path = n <= 12 && !S.pl[i].jail ? _toConsumableArray(Array(n + 1).keys()).map(function (k) {
          return (a + k) % 40;
        }) : [a, b],
        bd = $('board').getBoundingClientRect(),
        e = document.createElement('div'),
        dt = path.length > 2 ? 85 : 350;
      e.className = 'fly';
      e.innerHTML = tk(i);
      $('board').appendChild(e);
      var w = e.offsetWidth,
        P = path.map(function (k) {
          var q = $('t' + k).getBoundingClientRect();
          return [q.left - bd.left + q.width / 2 - w / 2, q.top - bd.top + q.height / 2 - w / 2];
        });
      var va = function va(x, y) {
        e.style.webkitTransform = e.style.transform = "translate(".concat(x, "px,").concat(y, "px)");
      };
      _callSpread(va, void 0, _toConsumableArray(P[0]));
      var real = $('t' + b).querySelectorAll('.tk svg')[S.pl.slice(0, i).filter(function (p) {
        return p.alive && p.pos === b;
      }).length];
      if (real) real.style.visibility = 'hidden';
      var _loop = function _loop(k) {
        wt.push(setTimeout(function () {
          return va((P[k][0] + P[k - 1][0]) / 2, (P[k][1] + P[k - 1][1]) / 2 - w * .7);
        }, (k - 1) * dt + 10));
        wt.push(setTimeout(function () {
          _callSpread(va, void 0, _toConsumableArray(P[k]));
          snd('paso');
        }, (k - .5) * dt));
      };
      for (var k = 1; k < path.length; k++) {
        _loop(k);
      }
      wt.push(setTimeout(function () {
        if (e.parentNode) e.parentNode.removeChild(e);
        if (real) real.style.visibility = '';
      }, (path.length - 1) * dt + 80));
    });
  }
  var U = 100 / 12,
    off = function off(k) {
      return k === 0 ? 0 : (k + .5) * U;
    },
    sz = function sz(k) {
      return k === 0 || k === 10 ? 1.5 * U : U;
    };
  var geo = function geo(i) {
    var _ref10 = i <= 10 ? [10, 10 - i] : i <= 20 ? [20 - i, 0] : i <= 30 ? [0, i - 20] : [i - 30, 10],
      _ref11 = _slicedToArray(_ref10, 2),
      r = _ref11[0],
      k = _ref11[1];
    return "left:".concat(off(k), "%;top:").concat(off(r), "%;width:").concat(sz(k), "%;height:").concat(sz(r), "%");
  };
  $('board').innerHTML = T.map(function (c, i) {
    return "<div class=\"cel\" style=\"".concat(geo(i), "\"><button class=\"t").concat(c.p ? '' : ' x', "\" data-i=\"").concat(i, "\" id=\"t").concat(i, "\"></button></div>");
  }).join('') + "<div class=\"mid\">".concat(SEA, "<div class=\"hero\" id=\"hero\"></div><div class=\"in\" id=\"in\"></div></div>");
  var CAS = '<svg viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 0h1v1h1v1h1v1h1v1h1v2H8v3H1V6H0V4h1V3h1V2h1V1h1z" fill="#33103f"/><path d="M4 1h1v1h1v1h1v1h1v1H1V4h1V3h1V2h1z" fill="#ffe14d"/><path d="M2 5h5v3H2z" fill="#fff"/><path d="M4 6h1v2H4z" fill="#33103f"/></svg>',
    HOT = '<svg class="ho" viewBox="0 0 19 9" shape-rendering="crispEdges" aria-hidden="true"><path d="M0 0h19v9H0z" fill="#33103f"/><path d="M1 1h17v2H1z" fill="#ffe14d"/><path d="M1 3h17v5H1z" fill="#fff"/><path d="M3 4h2v2H3zM6 4h2v2H6zM11 4h2v2h-2zM14 4h2v2h-2zM9 5h1v3H9z" fill="#33103f"/></svg>';
  var SH = {
    go: 'Salida',
    cc: 'Arca Comunal',
    ch: 'Fortuna',
    tax: '',
    jail: 'Calabozo',
    free: 'Fogata',
    gj: 'Trampa'
  };
  function draw() {
    var mass = S.cfg.mass,
      seg = function seg(x, l, c, s) {
        return "<div class=\"".concat(c, "\" style=\"width:").concat(x / mass * 100, "%;").concat(s || '').concat(x / mass < .07 ? 'padding:0' : '', "\">").concat(x / mass < .07 ? '' : "<b>".concat(f(x), "</b>").concat(l), "</div>");
      };
    $('caja').innerHTML = seg(S.bank, 'Banco', 'b') + S.pl.map(function (p, i) {
      return seg(p.cash, esc(p.n), '', 'background:' + CC[i]);
    }).join('');
    $('caja').setAttribute('aria-label', "Banco ".concat(f(S.bank), ", ") + S.pl.map(function (p) {
      return p.n + ' ' + f(p.cash);
    }).join(', '));
    $('cap').textContent = "Toda la plata del juego: ".concat(f(mass), ", siempre la misma. ").concat(S.queue.length ? 'El banco debe ' + f(M.qSum()) + ' y paga por orden de llegada.' : 'El banco no tiene pagos pendientes.', " ").concat(function () {
      var h = Object.values(S.pr).map(function (q) {
          return q.h;
        }),
        a = h.reduce(function (x, y) {
          return x + (y < 5 ? y : 0);
        }, 0),
        b = h.filter(function (x) {
          return x === 5;
        }).length;
      return "En el tablero hay ".concat(a, " ").concat(a === 1 ? 'casa' : 'casas', " y ").concat(b, " ").concat(b === 1 ? 'hotel' : 'hoteles', ".");
    }());
    T.forEach(function (c, i) {
      var e = $('t' + i),
        q = S.pr[i],
        here = S.pl.map(function (p, j) {
          return p.alive && p.pos === i ? tk(j) : '';
        }).join('');
      e.className = 't' + (c.p ? '' : ' x') + (q && q.o !== null ? ' own' : '') + (q && q.m ? ' h' : '') + (S.pl[S.cur].pos === i ? ' now' : '');
      if (q && q.o !== null) e.style.boxShadow = 'inset 0 -5px ' + CC[q.o];else e.style.boxShadow = '';
      e.setAttribute('aria-label', c.n + (q ? q.o === null ? ', libre, ' + f(c.p) : ', de ' + S.pl[q.o].n + (q.h === 5 ? ', con hotel' : q.h ? ', casas: ' + q.h : '') : ''));
      e.innerHTML = (c.p ? "<i".concat(q.h ? ' class="ob"' : '', " style=\"background:").concat(COL[c.g], "\">").concat(q.h === 5 ? HOT : q.h ? CAS.repeat(q.h) : '', "</i><span>").concat(c.n, "</span><small>").concat(q.m ? 'hipot.' : q.o === null ? f(c.p) : f(M.rentOf(i) || 0), "</small>") : "<span>".concat(c.t === 'tax' ? (c.x === 200 ? 'Ogro ' : 'Dragón ') + f(c.x) : SH[c.t], "</span>")) + "<div class=\"tk\">".concat(here, "</div>");
    });
    var hk = S.phase === 'over' ? S.end.win : S.cur;
    if ($('hero').dataset.p !== hk + '-' + S.turn) {
      $('hero').dataset.p = hk + '-' + S.turn;
      $('hero').innerHTML = "<svg viewBox=\"0 0 12 12\" shape-rendering=\"crispEdges\" aria-hidden=\"true\">".concat(spr(hk), "</svg>");
    }
    var p = S.pl[S.cur];
    $('in').innerHTML = "<h2>".concat(S.phase === 'over' ? 'Ganó ' + nm(S.end.win) : 'Turno de ' + esc(p.n), "</h2><div class=\"dice\">").concat(S.dice[0] ? die(S.dice[0]) + die(S.dice[1]) : '', "</div><p>").concat(S.rolled && S.last ? esc(S.last) : esc(T[p.pos].n) + (p.jail ? ' (preso)' : ''), "</p>");
    acc();
    $('pls').innerHTML = S.pl.map(function (p, i) {
      var _S$out$find;
      return "<div class=\"pl".concat(S.phase !== 'over' && M.actor() === i ? ' on' : '').concat(p.alive ? '' : ' dead', "\">").concat(tk(i), "<b>").concat(esc(p.n), "</b><span class=\"ef\">").concat(f(p.cash), "</span><div class=\"pr\">").concat(p.alive ? Object.keys(S.pr).filter(function (k) {
        return S.pr[k].o === i;
      }).sort(function (a, b) {
        return a - b;
      }).map(function (k) {
        return "<button data-i=\"".concat(k, "\" class=\"").concat(S.pr[k].m ? 'm' : '', "\" style=\"background-color:").concat(COL[T[k].g], "\" title=\"").concat(T[k].n, "\">").concat(T[k].n.split(' ').pop().slice(0, 4)).concat(S.pr[k].h ? ' ' + (S.pr[k].h === 5 ? 'H' : S.pr[k].h) : '', "</button>");
      }).join('') || 'Sin propiedades' : 'Quebró en el turno ' + ((_S$out$find = S.out.find(function (o) {
        return o.p === i;
      })) === null || _S$out$find === void 0 ? void 0 : _S$out$find.turn)).concat(M.qSum(i) ? "<span>Le deben ".concat(f(M.qSum(i)), "</span>") : '').concat(p.cards.length ? '<span>Llave del calabozo</span>' : '', "</div></div>");
    }).join('');
    $('log').innerHTML = S.log.slice(-60).map(function (l) {
      return "<div class=\"".concat(l.k, "\">").concat(l.t, ". ").concat(esc(l.m), "</div>");
    }).join('');
    $('log').scrollTop = 1e6;
    $('undo').disabled = !undo.length;
    if (verP) plan();
    camina();
    suena();
  }
  var B = function B(k, t, g, d) {
    return "<button data-k=\"".concat(k, "\"").concat(g ? ' class="go"' : '').concat(d ? ' disabled' : '', ">").concat(t, "</button>");
  };
  function acc() {
    var h = '',
      t = '',
      b = '';
    var a = S.phase === 'over' ? null : M.actor(),
      P = a === null ? null : S.pl[a],
      me = P && !P.bot,
      ph = S.phase,
      man2 = S.cfg.manual && ph === 'roll';
    var extra = B('trade', 'Proponer canje') + B('mine', 'Mis propiedades');
    if (ph === 'over') {
      h = "Gan\xF3 ".concat(nm(S.end.win));
      t = "La partida termin\xF3 en el turno ".concat(S.turn, " por ").concat(S.end.why, ". Abajo est\xE1 la planilla completa.");
      b = B('new', 'Jugar otra', 1) + B('log', bl);
      if (local) t += ' El log quedó en Descargas.';
    } else if (ph === 'roll' && (me || man2)) {
      h = "".concat(esc(P.n), ", te toca tirar");
      t = P.jail ? "Est\xE1s preso (intento ".concat(P.jt + 1, " de 3). Sal\xEDs con dobles, con $50 o con la llave.") : S.dbl ? 'Sacaste dobles: tirás de nuevo.' : 'Antes de tirar podés construir, hipotecar o canjear.';
      if (man2) {
        t = (me ? t + ' ' : '') + 'Cargá lo que salió en los dados reales.';
        b = "<div class=\"row\">".concat([0, 1].map(function (k) {
          return "<select id=\"d".concat(k, "\" aria-label=\"Dado ").concat(k + 1, "\">").concat([0, 1, 2, 3, 4, 5, 6].map(function (n) {
            return "<option value=\"".concat(n, "\">").concat(n || 'Dado ' + (k + 1), "</option>");
          }).join(''), "</select>");
        }).join(''), "</div>");
      }
      b += B('roll', man2 ? 'Mover' : 'Tirar los dados', 1);
      if (me) {
        if (P.jail) b += B('bail', 'Pagar $50', 0, P.cash < 50) + (P.cards.length ? B('card', 'Usar la llave') : '');
        b += extra;
      }
    } else if (!me) {
      h = "Juega ".concat(esc(P.n));
      t = +$('vel').value < 0 ? 'Las máquinas están en pausa.' : 'La máquina está pensando su jugada.';
      b = +$('vel').value < 0 ? B('one', 'Hacer una jugada', 1) : '';
    } else if (ph === 'buy') {
      var c = T[S.buy];
      h = "\xBFCompr\xE1s ".concat(c.n, "?");
      t = "Cuesta ".concat(f(c.p), " y ten\xE9s ").concat(f(P.cash), ". Si no la compr\xE1s, sale a remate.");
      b = B('buy', 'Comprar por ' + f(c.p), 1, P.cash < c.p) + B('pass', 'Mandar a remate') + B('mine', 'Mis propiedades');
    } else if (ph === 'auction') {
      var u = S.auc;
      h = "Remate de ".concat(T[u.i].n);
      t = "Le toca a ".concat(esc(P.n), ", con ").concat(f(P.cash), ". ").concat(u.who === null ? 'Todavía no hay ofertas.' : 'Va ganando ' + nm(u.who) + ' con ' + f(u.bid) + '.', " Precio de lista: ").concat(f(T[u.i].p), ".");
      b = [10, 50, 100].map(function (x, n) {
        return B('bid:' + (u.bid + x), 'Ofrecer ' + f(u.bid + x), !n, P.cash < u.bid + x);
      }).join('') + B('fold', 'Retirarse');
    } else if (ph === 'debt') {
      var d = S.debts[0];
      h = "".concat(esc(P.n), ", te faltan ").concat(f(d.x - P.cash));
      t = "Deb\xE9s ".concat(f(d.x), " a ").concat(nm(d.to), " (").concat(esc(d.why), "). Hipotec\xE1, vend\xE9 mejoras o canje\xE1.").concat(S.bank < M.mort(a) ? " Ojo: el banco tiene solo ".concat(f(S.bank), "; lo que no pueda pagar queda en cola.") : '');
      b = B('mine', 'Mis propiedades', 1) + B('trade', 'Proponer canje') + B('bust', 'Declarar la quiebra');
    } else if (ph === 'trade') {
      var o = S.tr,
        L = function L(x, m) {
          return [].concat(_toConsumableArray(x.map(function (i) {
            return T[i].n;
          })), _toConsumableArray(m > 0 ? [f(m)] : [])).join(', ') || 'nada';
        };
      h = "".concat(esc(P.n), ", ten\xE9s una oferta");
      t = "".concat(nm(o.a), " te da ").concat(L(o.give, o.cash), " a cambio de ").concat(L(o.get, -o.cash), ".");
      b = B('yes', 'Aceptar', 1) + B('no', 'Rechazar');
    } else if (ph === 'end') {
      h = "".concat(esc(P.n), ", cerr\xE1 tu turno");
      t = 'Todavía podés construir, hipotecar o canjear.';
      b = B('end', 'Terminar turno', 1) + extra;
    }
    $('acc').innerHTML = "<h2>".concat(h, "</h2><p>").concat(t, "</p>").concat(msg ? "<p style=\"color:#b3261e;font-weight:600\">".concat(esc(msg), "</p>") : '', "<div class=\"row\">").concat(b, "</div>");
  }
  document.addEventListener('click', function (e) {
    var i = e.target.closest('[data-i]');
    if (i) return tile(+i.dataset.i);
    var b = e.target.closest('[data-k]');
    if (!b) return;
    var _b$dataset$k$split = b.dataset.k.split(':'),
      _b$dataset$k$split2 = _slicedToArray(_b$dataset$k$split, 2),
      k = _b$dataset$k$split2[0],
      x = _b$dataset$k$split2[1];
    if (k === 'roll') {
      if (S.cfg.manual) {
        var d = [+$('d0').value, +$('d1').value];
        if (!d[0] || !d[1]) {
          msg = 'Elegí el valor de los dos dados.';
          return acc();
        }
        return act.apply(void 0, ['roll'].concat(d));
      }
      return act('roll');
    }
    if (k === 'bid') return act('bid', +x);
    if (k === 'yes' || k === 'no') return act('answer', k === 'yes');
    if (k === 'one') {
      try {
        undo.push(JSON.stringify(S));
        M.bot();
      } catch (r) {
        msg = r.message;
      }
      return done();
    }
    if (k === 'trade') return trade();
    if (k === 'mine') return mine();
    if (k === 'new') return nueva();
    if (k === 'log') return log();
    if (k === 'close') return shut();
    if (k === 'bust') return dlg("<h2>\xBFDeclarar la quiebra?</h2><p>".concat(nm(M.actor()), " sale de la partida y entrega todo lo que tiene.</p><div class=\"row\">").concat(B('bust2', 'Sí, declarar la quiebra', 1)).concat(B('close', 'Seguir jugando'), "</div>"));
    if (k === 'bust2') {
      $('dlg').close();
      return act('bust');
    }
    if (['build', 'sell', 'mort', 'lift'].includes(k)) {
      act(k, +x);
      if ($('dlg').open) {
        if (S.phase !== 'over' && hum()) $('dlg').dataset.v === 'mine' ? mine() : tile(+x);else shut();
      }
      return;
    }
    if (A[k]) act(k);
  });
  var DG = $('dlg');
  DG.open = false;
  DG.showModal = function () {
    DG.open = true;
    $('velo').style.display = 'block';
    $('velo').scrollTop = 0;
  };
  DG.close = function () {
    DG.open = false;
    $('velo').style.display = 'none';
  };
  var dlg = function dlg(h, v) {
      var d = DG;
      d.innerHTML = h;
      d.dataset.v = v || '';
      clearTimeout(timer);
      if (!d.open) d.showModal();
    },
    shut = function shut() {
      $('dlg').close();
      run();
    };
  function ops(i) {
    if (S.phase === 'over' || !hum()) return '';
    var p = M.actor(),
      q = S.pr[i];
    if (q.o !== p) return '';
    var o = function o(k, t) {
      var r = M.can[k](p, i);
      return r === true ? B(k + ':' + i, t) : typeof r === 'string' && r ? "<button disabled title=\"".concat(r, "\">").concat(t, "</button>") : '';
    };
    var ph = S.phase,
      c = T[i];
    var s = '';
    if (ph === 'roll' || ph === 'end') s += (c.t === 'st' ? o('build', (q.h === 4 ? 'Hotel ' : 'Casa ') + f(c.c)) : '') + o('lift', 'Levantar ' + f(Math.ceil(c.p * .55)));
    if (['roll', 'end', 'debt', 'buy'].includes(ph)) s += (q.h ? o('sell', 'Vender mejora') : '') + o('mort', 'Hipotecar ' + f(c.p / 2));
    return s;
  }
  function tile(i) {
    var c = T[i],
      q = S.pr[i];
    if (!q) return dlg("<h2>".concat(c.n, "</h2><p>").concat({
      go: "Al pasar, el banco te paga ".concat(f(S.cfg.go), ". Si no tiene saldo, entr\xE1s en la cola."),
      tax: "Pag\xE1s ".concat(f(c.x || 0), " al banco."),
      cc: 'Sacás una tarjeta de Arca Comunal.',
      ch: 'Sacás una tarjeta de Fortuna.',
      jail: 'De visita no pasa nada.',
      free: 'No pasa nada.',
      gj: 'Caés directo al calabozo, sin cobrar la Salida.'
    }[c.t], "</p>").concat(B('close', 'Cerrar')));
    var rows = c.r ? c.r.map(function (x, h) {
      return [h ? h === 5 ? 'Con hotel' : "Con ".concat(h, " casa").concat(h > 1 ? 's' : '') : 'Terreno', x, h];
    }) : c.t === 'tr' ? [1, 2, 3, 4].map(function (n) {
      return ["Con ".concat(n, " transporte").concat(n > 1 ? 's' : ''), 25 * Math.pow(2, n - 1), 0];
    }) : [];
    dlg("<h2 style=\"background:".concat(COL[c.g], ";color:#fff;margin:-20px -20px 12px;padding:18px 20px\">").concat(c.n, "</h2><p>").concat(GN[c.g], ". Precio ").concat(f(c.p), ", hipoteca ").concat(f(c.p / 2)).concat(c.c ? ', casa u hotel ' + f(c.c) : '', ". ").concat(q.o === null ? 'Está libre.' : 'Es de ' + nm(q.o) + (q.m ? ' y está hipotecada.' : '.'), "</p>").concat(rows.length ? "<table><tr><th>Alquiler</th><th>Paga</th><th>Due\xF1o</th><th>Banco</th></tr>".concat(rows.map(function (_ref12) {
      var _ref13 = _slicedToArray(_ref12, 3),
        n = _ref13[0],
        x = _ref13[1],
        h = _ref13[2];
      var s = M.split(x, h);
      return "<tr><td>".concat(n, "</td><td>").concat(f(x), "</td><td>").concat(f(s.net), "</td><td>").concat(f(s.t), " (").concat(S.cfg[s.k], "%)</td></tr>");
    }).join(''), "</table>") : '<p>El alquiler es 4 veces los dados, o 10 veces si el dueño tiene los dos servicios. Retención del ' + S.cfg.t0 + '%.</p>').concat(c.r ? '<p>El terreno paga doble si el dueño tiene el grupo completo.</p>' : '', "<div class=\"row\" style=\"margin-top:14px\">").concat(ops(i)).concat(B('close', 'Cerrar'), "</div>"));
  }
  function mine() {
    var p = M.actor(),
      L = Object.keys(S.pr).map(Number).filter(function (i) {
        return S.pr[i].o === p;
      });
    dlg("<h2>Propiedades de ".concat(nm(p), "</h2><p>Efectivo ").concat(f(S.pl[p].cash), ". Quedan ").concat(S.houses, " casas y ").concat(S.hotels, " hoteles. El banco tiene ").concat(f(S.bank), ".</p>").concat(L.map(function (i) {
      return "<div style=\"padding:10px 0;border-top:1px solid #cfdbe0\"><b style=\"color:#fff;background:".concat(COL[T[i].g], ";padding:2px 8px;border-radius:4px\">").concat(T[i].n, "</b> ").concat(S.pr[i].m ? 'hipotecada' : S.pr[i].h === 5 ? 'hotel' : S.pr[i].h ? S.pr[i].h + ' casas' : 'terreno', "<div class=\"row\" style=\"margin-top:8px\">").concat(ops(i), "</div></div>");
    }).join('') || '<p>Todavía no tiene ninguna.</p>', "<div class=\"row\" style=\"margin-top:12px\">").concat(B('close', 'Cerrar', 1), "</div>"), 'mine');
  }
  function trade(b) {
    var a = M.actor(),
      R = M.alive().filter(function (i) {
        return i !== a;
      });
    b !== null && b !== void 0 ? b : b = R[0];
    var L = function L(p, k) {
      return Object.keys(S.pr).map(Number).filter(function (i) {
        return S.pr[i].o === p;
      }).map(function (i) {
        return "<label class=\"ck\"><input type=\"checkbox\" data-c=\"".concat(k, "\" value=\"").concat(i, "\"").concat(M.bare(i) ? '' : ' disabled', "><span style=\"background:").concat(COL[T[i].g], ";width:14px;height:14px;border-radius:3px\"></span>").concat(T[i].n).concat(S.pr[i].m ? ' (hip.)' : '', "</label>");
      }).join('') || '<p>No tiene propiedades.</p>';
    };
    dlg("<h2>Proponer un canje</h2><label>Con qui\xE9n<select id=\"tb\">".concat(R.map(function (i) {
      return "<option value=\"".concat(i, "\"").concat(i === b ? ' selected' : '', ">").concat(nm(i), "</option>");
    }).join(''), "</select></label><div class=\"two\"><div><h3 style=\"font-size:20px;margin:14px 0 4px\">Das</h3>").concat(L(a, 'g'), "<label>Efectivo (ten\xE9s ").concat(f(S.pl[a].cash), ")<input id=\"tg\" type=\"number\" min=\"0\" inputmode=\"numeric\" value=\"0\"></label></div><div><h3 style=\"font-size:20px;margin:14px 0 4px\">Recib\xEDs</h3>").concat(L(b, 'r'), "<label>Efectivo (tiene ").concat(f(S.pl[b].cash), ")<input id=\"trr\" type=\"number\" min=\"0\" inputmode=\"numeric\" value=\"0\"></label></div></div><p id=\"te\" style=\"color:#b3261e\"></p><div class=\"row\"><button class=\"go\" id=\"tok\">Enviar oferta</button>").concat(B('close', 'Cancelar'), "</div>"));
    $('tb').onchange = function (e) {
      return trade(+e.target.value);
    };
    $('tok').onclick = function () {
      var g = function g(k) {
          return _toConsumableArray(document.querySelectorAll("[data-c=\"".concat(k, "\"]:checked"))).map(function (x) {
            return +x.value;
          });
        },
        o = {
          b: b,
          give: g('g'),
          get: g('r'),
          cash: (+$('tg').value || 0) - (+$('trr').value || 0)
        };
      var s = JSON.stringify(S);
      try {
        A.offer(o);
        undo.push(s);
        msg = '';
        $('dlg').close();
        done();
      } catch (e) {
        S = M.load(JSON.parse(s));
        $('te').textContent = e.message;
      }
    };
  }
  function nueva() {
    var c = S.cfg,
      N = function N(id, l, v) {
        return "<label>".concat(l, "<input id=\"").concat(id, "\" type=\"number\" min=\"0\" inputmode=\"decimal\" value=\"").concat(v, "\"></label>");
      };
    dlg("<h2>Nueva partida</h2><div class=\"f dos\">".concat([0, 1, 2, 3].map(function (i) {
      var _c$players$i, _c$players$i2;
      return "<label>Jugador ".concat(i + 1, "<input id=\"n").concat(i, "\" maxlength=\"14\" value=\"").concat(esc(((_c$players$i = c.players[i]) === null || _c$players$i === void 0 ? void 0 : _c$players$i.n) || 'J' + (i + 1)), "\"></label><label>Lo maneja<select id=\"k").concat(i, "\"><option value=\"h\">Una persona</option><option value=\"b\"").concat((_c$players$i2 = c.players[i]) !== null && _c$players$i2 !== void 0 && _c$players$i2.bot ? ' selected' : '', ">La m\xE1quina</option>").concat(i > 1 ? "<option value=\"x\"".concat(c.players[i] ? '' : ' selected', ">No juega</option>") : '', "</select></label>");
    }).join(''), "</div>\n  <div class=\"row\"><button id=\"p1\">Impuestos 10 / 7 / 5</button><button id=\"p0\">Sin impuestos</button></div><div class=\"f\">").concat(N('g0', '% terreno', c.t0) + N('g1', '% con casas', c.t1) + N('g5', '% con hotel', c.t5) + N('gm', 'Plata total', c.mass) + N('gs', 'Inicial por jugador', c.start) + N('gg', 'Salida', c.go) + N('gx', 'Límite de rondas (0: sin límite)', c.max) + N('gd', 'Semilla de dados (0: al azar)', 0), "<label>Dados<select id=\"gh\"><option value=\"v\">Los tira la p\xE1gina</option><option value=\"r\"").concat(c.manual ? ' selected' : '', ">Reales, los cargo yo</option></select></label></div>\n  <p>Semilla actual: ").concat(c.seed, ". Con la misma semilla se repite la secuencia de dados y pod\xE9s comparar con y sin impuestos.</p><p id=\"ne\" style=\"color:#b3261e\"></p><div class=\"row\"><button class=\"go\" id=\"nk\">Empezar</button>").concat(B('close', 'Cancelar'), "</div>"));
    var set = function set(a, b, d) {
      $('g0').value = a;
      $('g1').value = b;
      $('g5').value = d;
    };
    $('p1').onclick = function () {
      return set(10, 7, 5);
    };
    $('p0').onclick = function () {
      return set(0, 0, 0);
    };
    $('nk').onclick = function () {
      var v = function v(i) {
          return +$(i).value;
        },
        pl = [0, 1, 2, 3].filter(function (i) {
          return $('k' + i).value !== 'x';
        }).map(function (i) {
          return {
            n: $('n' + i).value.trim() || 'J' + (i + 1),
            bot: $('k' + i).value === 'b'
          };
        }),
        o = {
          players: pl,
          t0: v('g0'),
          t1: v('g1'),
          t5: v('g5'),
          mass: v('gm'),
          start: v('gs'),
          go: v('gg'),
          max: v('gx'),
          seed: v('gd'),
          manual: $('gh').value === 'r'
        };
      var bad = [o.t0, o.t1, o.t5].some(function (x) {
        return !(x >= 0 && x <= 100);
      }) ? 'Los impuestos van de 0 a 100.' : [o.mass, o.start, o.go, o.max, o.seed].some(function (x) {
        return !Number.isInteger(x) || x < 0;
      }) ? 'Usá números enteros, sin decimales, en plata, rondas y semilla.' : o.start < 1 ? 'Cada jugador necesita plata inicial.' : o.mass < o.start * pl.length ? "La plata total tiene que cubrir ".concat(f(o.start * pl.length), " para los jugadores.") : '';
      if (bad) return $('ne').textContent = bad;
      S = M.create(o);
      undo = [];
      msg = '';
      $('dlg').close();
      done();
    };
  }
  var sumP = function sumP() {
    return S.pl.reduce(function (a, p) {
      return a + p.cash;
    }, 0);
  };
  var taxR = function taxR() {
    return [['t0', 'Terreno'], ['t1', 'Con casas'], ['t5', 'Con hotel']];
  };
  function dxT() {
    var a = S.phase === 'over' ? old[0] : null,
      cur = old.filter(function (o) {
        return o.r.some(function (x) {
          return x > 0;
        });
      }),
      z = old.filter(function (o) {
        return !o.r.some(function (x) {
          return x > 0;
        });
      }),
      av = function av(l) {
        return Math.round(l.reduce(function (x, o) {
          return x + o.t;
        }, 0) / l.length);
      };
    if (!old.length) return 'Cuando termines una partida queda guardada acá, en este navegador. Jugá algunas con impuestos y otras sin, y se comparan solas.';
    if (!cur.length || !z.length) return "Falta ".concat(cur.length ? 'al menos una partida sin impuestos' : 'al menos una partida con impuestos', " para poder comparar.");
    var x = av(cur),
      y = av(z);
    return "Con impuestos duraron ".concat(x, " turnos en promedio (").concat(cur.length, " ").concat(cur.length > 1 ? 'partidas' : 'partida', ") y sin impuestos ").concat(y, " (").concat(z.length, "). ").concat(x === y ? 'Duraron lo mismo.' : x < y ? 'En estas partidas, el impuesto coincidió con finales más rápidos.' : 'En estas partidas, el impuesto coincidió con finales más lentos.').concat(Math.min(cur.length, z.length) < 10 ? ' Son pocas para sacar una conclusión: los dados pesan mucho.' : '');
  }
  function plan() {
    var _st$low, _st$dry;
    var J = sumP(),
      n = S.pl.length,
      ini = S.cfg.start * n;
    $('ok').textContent = "Jugadores ".concat(f(J), " + banco ").concat(f(S.bank), " = ").concat(f(J + S.bank), ". ").concat(J + S.bank === S.cfg.mass ? 'La caja cierra.' : 'Diferencia: ' + f(J + S.bank - S.cfg.mass), " Al inicio: ").concat(f(ini), " + ").concat(f(S.cfg.mass - ini), ".");
    var mx = Math.max(1, S.tax.t0, S.tax.t1, S.tax.t5);
    $('tax').innerHTML = taxR().map(function (_ref14) {
      var _ref15 = _slicedToArray(_ref14, 2),
        k = _ref15[0],
        l = _ref15[1];
      return "<div class=\"bar\"><span>".concat(l, " (").concat(S.cfg[k], "%)</span><u style=\"width:").concat(S.tax[k] / mx * 100, "%\"></u><b>").concat(f(S.tax[k]), "</b></div>");
    }).join('') + "<p>Total ".concat(f(S.tax.t0 + S.tax.t1 + S.tax.t5), " sobre ").concat(f(S.gross.t0 + S.gross.t1 + S.gross.t5), " de alquileres, en ").concat(S.cnt.t0 + S.cnt.t1 + S.cnt.t5, " pagos. Se redondea al entero m\xE1s cercano y los 50 centavos suben; el redondeo acumulado es $").concat(S.rnd.toFixed(2).replace('-0.00', '0.00').replace('.', ','), ".</p>");
    var st = S.st;
    $('liq').innerHTML = "<table>".concat([['Saldo mínimo del banco', f(st.minB)], ['Primer turno con menos de $1.000', (_st$low = st.low) !== null && _st$low !== void 0 ? _st$low : 'Nunca'], ['Primer turno sin poder pagar', (_st$dry = st.dry) !== null && _st$dry !== void 0 ? _st$dry : 'Nunca'], ['Turnos con cola pendiente', st.qTurns], ['Cola máxima', f(st.maxQ)], ['Salidas pagadas', f(S.goPaid)], ['Casas y hoteles disponibles', S.houses + ' y ' + S.hotels]].map(function (r) {
      return "<tr><td>".concat(r[0], "</td><td><b>").concat(r[1], "</b></td></tr>");
    }).join(''), "</table>").concat(S.queue.length ? '<p>En cola: ' + S.queue.map(function (q) {
      return "".concat(nm(q.p), " ").concat(f(q.x), " (").concat(esc(q.why), ", turno ").concat(q.t, ")");
    }).join('; ') + '.</p>' : '');
    $('tab').innerHTML = "<table><tr><th>Jugador</th><th>Efectivo</th><th>Propiedades</th><th>Grupos completos</th><th>Casas / hoteles</th><th>Valor hipotecario</th><th>Patrimonio</th><th>Estado</th></tr>".concat(tabR().map(function (r) {
      return "<tr>".concat(r.map(function (x) {
        return "<td>".concat(esc(x), "</td>");
      }).join(''), "</tr>");
    }).join(''), "</table>");
    $('dx').textContent = dxT();
    $('old').innerHTML = old.length ? "<table><tr><th>Fecha</th><th>Impuestos</th><th>Semilla</th><th>Turnos</th><th>Ganador</th><th>Quiebras (turno)</th><th>M\xEDnimo del banco</th><th>Cola m\xE1xima</th><th>Recaudado</th></tr>".concat(old.map(function (o) {
      return "<tr>".concat([o.d, o.r.join(' / '), o.s, o.t, o.g, o.q.map(function (q) {
        return q.join(' ');
      }).join(', ') || 'Ninguna', f(o.mb), f(o.mq), f(o.x)].map(function (x) {
        return "<td>".concat(esc(x), "</td>");
      }).join(''), "</tr>");
    }).join(''), "</table>") : '';
    $('led').innerHTML = "<table><tr><th>Turno</th><th>Sale de</th><th>Entra a</th><th>Importe</th><th>Concepto</th><th>Saldo banco</th></tr>".concat(S.led.slice(-15).reverse().map(function (l) {
      return "<tr><td>".concat(l[0], "</td><td>").concat(nm(l[1]), "</td><td>").concat(nm(l[2]), "</td><td>").concat(f(l[3]), "</td><td>").concat(esc(l[4]), "</td><td>").concat(f(l[5]), "</td></tr>");
    }).join(''), "</table><p>Se ven los \xFAltimos 15 de ").concat(S.led.length, ".</p>");
    chart();
  }
  var tabR = function tabR() {
    return S.pl.map(function (p, i) {
      var L = Object.keys(S.pr).filter(function (k) {
          return S.pr[k].o === i;
        }),
        h = L.map(function (k) {
          return S.pr[k].h;
        });
      return [p.n, f(p.cash), L.length, Object.keys(M.G).filter(function (g) {
        return M.mono(i, g);
      }).map(function (g) {
        return GN[g];
      }).join(', ') || 'Ninguno', h.reduce(function (a, x) {
        return a + (x < 5 ? x : 0);
      }, 0) + ' / ' + h.filter(function (x) {
        return x === 5;
      }).length, f(M.mort(i)), f(M.net(i)), p.alive ? 'Activo' : 'Quebrado'];
    });
  };
  function chart() {
    var box = $('ch'),
      W = box.clientWidth || 600,
      h = S.hist,
      X = function X(k) {
        return 4 + k / Math.max(1, h.length - 1) * (W - 110);
      };
    var pan = function pan(top, H, mx, L) {
      var Y = function Y(v) {
        return top + H - v / mx * (H - 18);
      };
      var y = -99;
      return [0, 1].map(function (k) {
        return "<line x1=\"0\" x2=\"".concat(W - 104, "\" y1=\"").concat(Y(mx * k), "\" y2=\"").concat(Y(mx * k), "\" stroke=\"#cfdbe0\"/>");
      }).join('') + "<text x=\"0\" y=\"".concat(Y(mx) - 4, "\" font-size=\"13\" fill=\"#4b626d\">").concat(f(mx), "</text>") + L.sort(function (a, b) {
        return a[1] - b[1];
      }).map(function (_ref16, i) {
        var _ref17 = _slicedToArray(_ref16, 3),
          n = _ref17[0],
          k = _ref17[1],
          c = _ref17[2];
        return [n, h.at(-1)[k], c, k];
      }).sort(function (a, b) {
        return b[1] - a[1];
      }).map(function (_ref18, i, A) {
        var _ref19 = _slicedToArray(_ref18, 4),
          n = _ref19[0],
          v = _ref19[1],
          c = _ref19[2],
          k = _ref19[3];
        y = Math.min(Math.max(Y(v) + 4, y + 15), top + H + 4 - (A.length - 1 - i) * 15);
        return "<polyline points=\"".concat(h.map(function (r, j) {
          return X(j) + ',' + Y(r[k]);
        }).join(' '), "\" fill=\"none\" stroke=\"").concat(c, "\" stroke-width=\"2.5\"/><text x=\"").concat(W - 98, "\" y=\"").concat(y, "\" font-size=\"14\" font-weight=\"600\" fill=\"").concat(c, "\">").concat(esc(n), "</text>");
      }).join('');
    };
    box.innerHTML = "<svg width=\"".concat(W, "\" height=\"320\">") + pan(4, 110, S.cfg.mass, [['Banco', 1, '#0c2430']]) + pan(140, 170, _callSpread(Math.max, Math, [100].concat(_toConsumableArray(h.flatMap(function (r) {
      return r.slice(3);
    })))), S.pl.map(function (p, i) {
      return [p.n, 3 + i, CC[i]];
    })) + '</svg>';
  }
  function medir() {
    var tot = $('main').clientWidth - 24,
      ancho = tot >= 900,
      al = window.innerHeight - $('cab').offsetHeight - 14,
      w = Math.floor(ancho ? Math.min(tot * .64, Math.max(420, al)) : tot);
    $('izq').style.width = w + 'px';
    $('izq').style.height = w + 'px';
    $('board').style.fontSize = w / 100 + 'px';
    $('der').style.width = ancho ? tot - w - 14 + 'px' : '100%';
    $('der').style.marginLeft = ancho ? '14px' : 0;
    $('main').className = 'w main' + (ancho ? ' ancho' : '');
    if (S && verP) chart();
  }
  window.addEventListener('resize', medir);
  window.addEventListener('orientationchange', function () {
    return setTimeout(medir, 300);
  });
  var verTexto = function verTexto(t, ti) {
    dlg("<h2>".concat(ti, "</h2><p id=\"cm2\">Toc\xE1 Copiar y pegalo en Notas o en un mail.</p><textarea id=\"tx\" readonly></textarea><div class=\"row\"><button class=\"go\" id=\"tcp\">Copiar</button>").concat(B('close', 'Cerrar'), "</div>"));
    var x = $('tx');
    x.value = t;
    $('tcp').onclick = function () {
      var ok = false;
      try {
        x.focus();
        x.setSelectionRange(0, t.length);
        ok = document.execCommand('copy');
      } catch (_unused4) {}
      $('cm2').textContent = ok ? 'Copiado.' : 'Tu iPad no dejó copiar solo: mantené apretado el texto, elegí Seleccionar todo y después Copiar.';
    };
  };
  var pn = function pn(i) {
    return i === 'B' ? 'Banco' : S.pl[i].n;
  };
  $('cp').onclick = function () {
    return verTexto('Turno\tSale de\tEntra a\tImporte\tConcepto\tSaldo banco\n' + S.led.map(function (l) {
      return [l[0], pn(l[1]), pn(l[2]), l[3], l[4], l[5]].join('\t');
    }).join('\n'), 'Movimientos');
  };
  var local = false,
    bl = 'Ver log completo';
  $('ci').textContent = bl;
  var log = function log() {
    return verTexto(M.informe(), 'Log de la partida');
  };
  $('ci').onclick = log;
  $('reg').innerHTML = [['Banco sin emisión', 'Todo pago del banco (Salida, Fortuna, Arca Comunal, hipotecas y venta de casas) entra en una sola cola. Se paga por orden de llegada y en parte si no alcanza.'], ['Compensación', 'Si no podés pagarle una deuda al banco y él te debe a vos, se descuenta una cosa de la otra. Con otro jugador no se compensa.'], ['Impuesto a los alquileres', 'Se retiene al cobrar. Transportes y servicios tributan como terreno. Si el que paga quiebra, la retención se aplica sobre lo que llegó a pagar.'], ['Quiebra', 'Las mejoras se venden al banco a mitad de precio. Lo demás pasa al acreedor; si es el banco, las propiedades se rematan.'], ['Construcción', 'Hay 32 casas y 12 hoteles. Se construye parejo y con el grupo completo, sin hipotecas.'], ['Hipotecas y canjes', 'El banco presta la mitad del precio y se levanta con 10% de recargo. Una propiedad hipotecada se puede canjear y sigue hipotecada, sin recargo extra.'], ['Final', 'Gana el último en pie. Si ponés límite de rondas, gana el de mayor patrimonio.']].map(function (r) {
    return "<p><b>".concat(r[0], ".</b> ").concat(r[1], "</p>");
  }).join('');
  $('undo').onclick = function () {
    if (!undo.length) return;
    if (S.phase === 'over' && S.saved) {
      old.shift();
      LS.set('cf-old', old);
    }
    S = M.load(JSON.parse(undo.pop()));
    msg = '';
    done();
  };
  var sb = function sb() {
    $('son').textContent = 'Sonido: ' + (son ? 'sí' : 'no');
    $('son').setAttribute('aria-pressed', son);
  };
  sb();
  $('son').onclick = function () {
    son = !son;
    LS.set('cf-son', son ? 1 : 0);
    sb();
    snd('compra');
  };
  $('nueva').onclick = nueva;
  $('vp').onclick = function () {
    verP = !verP;
    $('pla').style.display = verP ? 'block' : 'none';
    $('vp').textContent = verP ? 'Ocultar planilla' : 'Ver planilla';
    if (verP) {
      plan();
      $('pla').scrollIntoView();
    }
  };
  $('vel').onchange = function () {
    LS.set('cf-vel', $('vel').value);
    acc();
    run();
  };
  function start(d) {
    var v = LS.get('cf-vel');
    if (v !== null && _toConsumableArray($('vel').options).some(function (o) {
      return o.value === v;
    })) $('vel').value = v;
    if (auto && !(d !== null && d !== void 0 && d.pl)) {
      if (+$('vel').value <= 0) $('vel').value = '900';
      S = M.create({
        players: [1, 2, 3, 4].map(function (i) {
          return {
            n: 'J' + i,
            bot: true
          };
        })
      });
      draw();
      return run();
    }
    var g = d !== null && d !== void 0 && d.pl ? d : LS.get('cf-game');
    try {
      if (!(g !== null && g !== void 0 && g.pl)) throw 0;
      S = M.load(g);
      draw();
    } catch (_unused5) {
      S = M.create({});
      draw();
    }
    run();
  }
  medir();
  start({});
  medir();
  var lista = function lista() {
      $('off').textContent = 'Lista para jugar sin internet.';
    },
    ap = window.applicationCache;
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').then(function () {
    return navigator.serviceWorker.ready;
  }).then(lista)["catch"](function () {});
  if (ap) {
    if (ap.status === 1) lista();
    ['cached', 'noupdate', 'updateready'].forEach(function (n) {
      return ap.addEventListener(n, lista);
    });
  }
})();
