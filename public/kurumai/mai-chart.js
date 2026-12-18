import { A as e, B as t, D as n, E as r, I as i, L as a, M as o, N as s, Q as c, R as l, V as u, X as d, Y as f, at as p, b as m, c as h, ct as g, d as _, et as v, h as y, it as b, j as x, k as S, lt as C, nt as w, ot as T, rt as E, s as D, st as O, t as k, tt as A, ut as j, x as ee, y as te, z as ne } from "./editor-BzRwPIK9.js";
import { n as re, r as ie, t as ae } from "./files-CDFAesX2.js";
import { a as oe, c as se, i as ce, l as le, n as ue, o as de, p as et, r as tt, s as nt, t as rt } from "./assets-BDnVj-oW.js";
import { a as M, c as N, d as P, f as F, i as I, l as it, n as L, o as R, p as z, r as B, s as V, t as at, u as H } from "./geom-C1thp28j.js";
// node_modules/preact/compat/dist/compat.mjs
var U = Object.assign, ot = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/, st = Symbol.for("react.element"), ct = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, lt = /[A-Z0-9]/g, ut = typeof document < "u", dt = function(e) {
	return /fil|che|rad/.test(e);
};
j.prototype.isReactComponent = !0, [
	"componentWillMount",
	"componentWillReceiveProps",
	"componentWillUpdate"
].forEach(function(e) {
	Object.defineProperty(j.prototype, e, {
		configurable: !0,
		get: function() {
			return this["UNSAFE_" + e];
		},
		set: function(t) {
			Object.defineProperty(this, e, {
				configurable: !0,
				writable: !0,
				value: t
			});
		}
	});
});
var en = g.event;
g.event = function(e) {
	return en && (e = en(e)), e.persist = function() {}, e.isPropagationStopped = function() {
		return this.cancelBubble;
	}, e.isDefaultPrevented = function() {
		return this.defaultPrevented;
	}, e.nativeEvent = e;
};
var tn = {
	configurable: !0,
	get: function() {
		return this.class;
	}
}, nn = g.vnode;
g.vnode = function(e) {
	if (typeof e.type == "string") (function(e) {
		var t = e.props, n = e.type, r = {}, i = n.indexOf("-") == -1;
		for (var a in t) {
			var o = t[a];
			if (!(a == "value" && "defaultValue" in t && o == null || ut && a == "children" && n == "noscript" || a == "class" || a == "className")) {
				if (a == "style" && o && o.constructor == Object) {
					var s = void 0;
					for (var c in o) typeof o[c] != "number" || ot.test(c) || (s ||= o = U({}, o), o[c] += "px");
				} else if (a == "defaultValue" && "value" in t && t.value == null) a = "value";
				else if (a == "download" && !0 === o) o = "";
				else if (a == "translate" && o === "no") o = !1;
				else if (a[0] == "o" && a[1] == "n") {
					var l = a.toLowerCase();
					l == "ondoubleclick" ? a = "ondblclick" : l != "onchange" || n != "input" && n != "textarea" || dt(t.type) ? l == "onfocus" ? a = "onfocusin" : l == "onblur" && (a = "onfocusout") : l = a = "oninput", l == "oninput" && r[a = l] && (a = "oninputCapture");
				} else i && a != "children" && ct.test(a) ? a = a.replace(lt, "-$&").toLowerCase() : o === null && (o = void 0);
				r[a] = o;
			}
		}
		n == "select" && function(e, t) {
			var n = t.defaultValue == null ? t.multiple && Array.isArray(t.value) ? t.value : null : t.defaultValue;
			n != null && (t.value = C(e.children).forEach(function(e) {
				e.props.selected = t.multiple ? n.indexOf(e.props.value) != -1 : n == e.props.value;
			}));
		}(t, r), t.class && !t.className ? (r.class = t.class, Object.defineProperty(r, "className", tn)) : t.className && (r.class = r.className = t.className), e.props = r;
	})(e);
	else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
		var t = U({}, e.props);
		for (var n in e.type.defaultProps) t[n] === void 0 && (t[n] = e.type.defaultProps[n]);
		e.props = t;
	}
	e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", {
		value: e.ref,
		configurable: !0,
		writable: !0
	}), e.$$typeof = st, nn && nn(e);
};
var rn = Symbol.for("pv");
function an(e, t, n) {
	if (e) {
		var r = e.__c && e.__c.__H;
		r && (r.__.forEach(function(e) {
			e.__P != null && (typeof e.__c == "function" && e.__c(), e.__c = e.__H = void 0);
		}), r.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = U({ constructor: rn }, e)).__c != null && (e.__c.__P == n && (e.__c.__P = t), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(e) {
			return an(e, t, n);
		});
	}
	return e;
}
function on(e, t, n) {
	return e && n && (e.__v = null, e.__k = e.__k && e.__k.map(function(e) {
		return on(e, t, n);
	}), e.__c && e.__c.__P == t && (e.__e && n.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = n)), e;
}
var sn = /* @__PURE__ */ function() {
	function e() {
		this.__u = 0, this.i = null, this.__b = null;
	}
	return function() {
		var e = g.__e;
		g.__e = function(t, n, r, i) {
			if (t && t.then) {
				for (var a, o = n; o = o.__;) if ((a = o.__c) && a.__c) return r && !r.__c && (n.__c.__H = void 0), a.__c(t, n);
			}
			e(t, n, r, i);
		};
		var t = g.unmount;
		g.unmount = function(e) {
			var n = e.__c;
			n && n.__R && n.__R(), t && t(e);
		};
	}(), (e.prototype = new j()).__c = function(e, t) {
		var n = this, r = t.__c;
		this.i ??= [], this.i.push(r);
		var i = !1, a = function() {
			!i && n.__P && (i = !0, r.__R = null, s());
		};
		r.__R = a;
		var o = r.__P;
		r.__P = null;
		var s = function() {
			if (!--n.__u) {
				if (n.state.__a) {
					var e = n.state.__a;
					n.__v.__k[0] = on(e, e.__c.__P, e.__c.__O);
				}
				var t;
				for (n.setState({ __a: n.__b = null }); t = n.i.pop();) t.__n && (t.__P = o, t.forceUpdate());
			}
		};
		this.__u++ || 32 & t.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), e.then(a, a);
	}, e.prototype.componentWillUnmount = function() {
		this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a);
	}, e.prototype.render = function(e, t) {
		if (this.__m ||= [w(), 0], this.__b) {
			if (this.__v.__k) {
				var n = document.createElement("div"), r = this.__v.__k[0].__c;
				this.__v.__k[0] = an(this.__b, n, r.__O = r.__P);
			}
			this.__b = null;
		}
		return [O(p, null, t.__a ? null : e.children), t.__a && O(p, null, e.fallback)];
	}, e;
}();
function cn(e) {
	var t, n, r, i = null;
	function a(a) {
		if (t || (t = e()).then(function(e) {
			e && (i = e.default || e), r = !0;
		}, function(e) {
			n = e, r = !0;
		}), n) throw n;
		if (!r) throw t;
		return i ? O(i, a) : null;
	}
	return a.displayName = "Lazy", a;
}
// src/render/scene.ts
var ln = {
	tapSpeed: 7.5,
	touchSpeed: 7.5,
	clockCount: 4
}, un = [
	1,
	227 / 255,
	0
], dn = 21 * L, er = (e) => 7.348585 / e, tr = (e) => 3.926913 / e;
function nr(e, t) {
	let n = Math.abs(t * (e.hs || 1));
	return {
		fadeIn: e.time - tr(n),
		arrive: e.start + e.dur
	};
}
function rr(e, t = {}) {
	let n = {
		...ln,
		...t
	}, r = it(n.tapSpeed), i = z(n.touchSpeed), a = [], o = [], s = [], c = [], l = (e, t, n) => {
		s.push(e), c.push({
			t: e,
			w: n ? 5 : t,
			brk: n
		});
	}, u = /* @__PURE__ */ new Map(), d = [], f = (e) => e - L;
	e.notes.forEach((e, t) => {
		let i = Math.abs(r * (e.hs || 1));
		switch (e.type) {
			case "tap":
				if (a.push({
					note: e,
					from: e.time - er(i),
					to: f(e.time),
					order: t
				}), e.mine) break;
				ar(o, e, f(e.time), e.break), l(f(e.time), 1, e.break), sr(d, f(e.time), e);
				break;
			case "hold": {
				let n = e.time + e.dur;
				if (a.push({
					note: e,
					from: e.time - er(i),
					to: Math.max(n, f(e.time)),
					order: t
				}), e.mine) break;
				let [r, s] = R(e.key, I);
				n > f(e.time) && o.push({
					type: "glow",
					t: f(e.time),
					end: n,
					slot: `g${e.key}`,
					x: r,
					y: s,
					color: un
				}), ar(o, e, Math.max(n, f(e.time)), e.break), l(Math.max(n, f(e.time)), 2, e.break), sr(d, f(e.time), e);
				break;
			}
			case "slide":
				if (e.wifi || e.geom) {
					let { fadeIn: n, arrive: i } = nr(e, r);
					a.push({
						note: e,
						from: Math.min(n, e.time),
						to: i + .5,
						order: t
					});
				}
				if (e.mine) break;
				l(e.start + e.dur, 3, e.break), e.break ? (d.push({
					t: e.start,
					name: "slide_break_start"
				}), d.push({
					t: e.start + e.dur,
					name: "slide_break_slide"
				}, {
					t: e.start + e.dur,
					name: "break_slide"
				})) : d.push({
					t: e.start,
					name: "slide"
				});
				break;
			case "touch": {
				let r = Math.abs(n.touchSpeed * (e.hs || 1)), i = z(r), s = e.time - i.whole;
				if (a.push({
					note: e,
					from: s,
					to: f(e.time),
					order: t
				}), ir(u, e, s, f(e.time)), e.mine) break;
				let [c, p] = F(e.sensor), m = H(e.sensor), h = `s${P(e.sensor)}`;
				o.push({
					type: "touch",
					t: f(e.time),
					end: f(e.time) + 20 * L,
					slot: h,
					x: c,
					y: p,
					rot: m,
					grade: "perfect"
				}), o.push(or(e, f(e.time), .66, "perfect")), e.firework && o.push({
					type: "firework",
					t: f(e.time),
					end: f(e.time) + 1.5,
					slot: "fw",
					x: c,
					y: p
				}), l(f(e.time), 1, e.break), e.break ? d.push({
					t: f(e.time),
					name: "break_tap"
				}, {
					t: f(e.time),
					name: "break"
				}) : d.push({
					t: f(e.time),
					name: "touch"
				}), e.firework && d.push({
					t: f(e.time),
					name: "touch_hanabi"
				});
				break;
			}
			case "touchHold": {
				let r = Math.abs(n.touchSpeed * (e.hs || 1)), i = z(r), s = e.time - i.whole, c = Math.max(e.time + e.dur, f(e.time));
				if (a.push({
					note: e,
					from: s,
					to: c,
					order: t
				}), ir(u, e, s, c), e.mine) break;
				let [p, m] = F(e.sensor), h = H(e.sensor), g = `s${P(e.sensor)}`;
				c > f(e.time) && o.push({
					type: "glow",
					t: f(e.time),
					end: c,
					slot: `g${g}`,
					x: p,
					y: m,
					color: un
				}), o.push({
					type: "hit",
					t: c,
					end: c + 48 * L,
					slot: g,
					x: p,
					y: m,
					rot: h,
					kind: e.break ? "break" : "perfect"
				}), o.push(or(e, c, 1, "perfect")), e.firework && o.push({
					type: "firework",
					t: c,
					end: c + 1.5,
					slot: "fw",
					x: p,
					y: m
				}), l(c, 2, e.break), e.break ? d.push({
					t: f(e.time),
					name: "break_tap"
				}, {
					t: f(e.time),
					name: "break"
				}) : d.push({
					t: f(e.time),
					name: "tap_perfect"
				}), c > f(e.time) + .016666666666666666 && d.push({
					t: f(e.time),
					name: "touch_Hold_riser",
					stop: c
				}), d.push({
					t: c,
					name: "tap_perfect"
				}), e.firework && d.push({
					t: c,
					name: "touch_hanabi"
				});
			}
		}
	});
	let p = [], m = 0, h = e.notes;
	for (; m < h.length;) {
		let e = m;
		for (; e < h.length && h[e].groupId === h[m].groupId;) e++;
		let t = h.slice(m, e).filter((e) => (e.type === "tap" || e.type === "hold") && !e.mine && e.each).sort((e, t) => e.index - t.index);
		for (let e = 0; e + 1 < t.length; e++) {
			let n = t[e].key, i = t[e + 1].key;
			if (n === i) continue;
			let a = ((i - n) % 8 + 8) % 8;
			a > 4 && ([n, i] = [i, n], a = ((i - n) % 8 + 8) % 8);
			let o = t[e].type === "tap" ? t[e] : t[e + 1].type === "tap" ? t[e + 1] : t[e];
			p.push({
				time: o.time,
				speed: Math.abs(r * (o.hs || 1)),
				start: n,
				diff: a,
				hold: o.type === "hold"
			});
		}
		m = e;
	}
	o.sort((e, t) => e.t - t.t);
	let g = /* @__PURE__ */ new Map();
	for (let e of o) {
		let t = `${e.type === "text" ? "x" : e.type}:${e.slot}`, n = g.get(t);
		n && n.end > e.t && n.type !== "glow" && (n.end = e.t), g.set(t, e);
	}
	s.sort((e, t) => e - t), c.sort((e, t) => e.t - t.t);
	let _ = c.reduce((e, t) => e + t.w, 0) || 1, v = c.filter((e) => e.brk).length, y = [], b = 0, x = 0;
	for (let e of c) b += e.w, e.brk && x++, y.push(b / _ * 100 + (v ? x / v : 0));
	let S = 60 / (e.timing.segs[0]?.bpm || 120), C = /* @__PURE__ */ new Map();
	for (let t of e.notes) {
		if (t.type === "slide") continue;
		let e = Math.round(t.time * 1e6) / 1e6;
		t.mine || C.set(e, !0), (t.type === "hold" || t.type === "touchHold") && t.dur >= .016666666666666666 && !t.mine && C.set(Math.round((t.time + t.dur) * 1e6) / 1e6, !0);
	}
	let w = [...C.keys()].sort((e, t) => e - t), T = [];
	for (let e of w) (!T.length || e - T[T.length - 1] >= .016666666666666666) && T.push(e);
	let E = 0;
	for (let e = 0; e < n.clockCount; e++) {
		let t = -(e + 1) * S;
		E = Math.min(E, t), d.push({
			t,
			name: "answer_clock"
		});
	}
	for (let e of T) d.push({
		t: e - L,
		name: "answer"
	});
	d.sort((e, t) => e.t - t.t);
	let D = a.reduce((e, t) => Math.min(e, t.from), 1e400), O = Math.min(E, -.25) - 1;
	return isFinite(D) && (O = Math.min(O, D - 1)), O = Math.max(O, Math.min(-6, E - .5)), {
		chart: e,
		opts: n,
		noteSpeed: r,
		touch: i,
		items: a,
		eachLines: p,
		fx: o,
		comboTimes: s,
		achievement: y,
		borders: u,
		sfx: d,
		firstClock: E,
		startTime: O
	};
}
function ir(e, t, n, r) {
	let i = P(t.sensor), a = e.get(i);
	a || e.set(i, a = []), a.push({
		from: n,
		to: r,
		note: t
	});
}
function ar(e, t, n, r) {
	let [i, a] = R(t.key, I), o = V(t.key), s = `k${t.key}`;
	e.push({
		type: "hit",
		t: n,
		end: n + 48 * L,
		slot: s,
		x: i,
		y: a,
		rot: o,
		kind: r ? "break" : "perfect"
	});
	let [c, l] = R(t.key, 3.8);
	e.push({
		type: "text",
		t: n,
		end: n + dn,
		slot: s,
		x: c,
		y: l,
		rot: o,
		sprite: r ? "judge_text_cPerfect_break" : "judge_text_cPerfect",
		shine: r
	});
}
function or(e, t, n, r) {
	let [i, a] = F(e.sensor), o = H(e.sensor), s = Math.hypot(i, a), c, l;
	return s < 1e-6 ? (c = 0, l = -n) : (c = i / s * (s - n), l = a / s * (s - n)), {
		type: "text",
		t,
		end: t + dn,
		slot: `s${P(e.sensor)}`,
		x: c,
		y: l,
		rot: o,
		sprite: e.break ? "judge_text_cPerfect_break" : "judge_text_cPerfect",
		shine: e.break
	};
}
function sr(e, t, n) {
	n.break ? e.push({
		t,
		name: "break_tap"
	}, {
		t,
		name: "break"
	}) : n.ex ? e.push({
		t,
		name: "tap_ex"
	}) : e.push({
		t,
		name: "tap_perfect"
	});
}
function W(e, t) {
	let n = e.comboTimes, r = 0, i = n.length;
	for (; r < i;) {
		let e = r + i >> 1;
		n[e] <= t ? r = e + 1 : i = e;
	}
	return r;
}
function cr(e, t) {
	let n = W(e, t);
	return n > 0 ? e.achievement[n - 1] : 0;
}
function lr(e) {
	return e.achievement.length ? e.achievement[e.achievement.length - 1] : 0;
}
// src/render/anim.ts
function G(e, t, n = !1) {
	if (t <= e[0][0]) return e[0][1];
	for (let r = 1; r < e.length; r++) {
		let [i, a] = e[r];
		if (t <= i) {
			let [o, s] = e[r - 1], c = i === o ? 1 : (t - o) / (i - o);
			return n && (c = c * c * (3 - 2 * c)), s + (a - s) * c;
		}
	}
	return e[e.length - 1][1];
}
// src/render/frame.ts
var K = Math.PI / 180, ur = (e) => e.width / 100;
function dr(e, t, n, r, i) {
	new ei(e, t, n, r, i).draw();
}
var ei = class {
	ctx;
	scene;
	skin;
	t;
	o;
	B;
	k;
	cx;
	cy;
	constructor(e, t, n, r, i) {
		this.ctx = e, this.scene = t, this.skin = n, this.t = r, this.o = i;
		let a = typeof e.getTransform == "function" ? e.getTransform() : null;
		this.B = a ? {
			a: a.a,
			b: a.b,
			c: a.c,
			d: a.d,
			e: a.e,
			f: a.f
		} : {
			a: 1,
			b: 0,
			c: 0,
			d: 1,
			e: 0,
			f: 0
		}, this.k = i.size / 10.8, this.cx = i.x + i.size / 2, this.cy = i.y + i.size / 2;
	}
	T(e, t, n = 0, r = 1, i = r) {
		let a = -n * K, o = Math.cos(a), s = Math.sin(a), c = this.k, l = c * r * o, u = c * r * s, d = -c * i * s, f = c * i * o, p = this.cx + c * e, m = this.cy - c * t, h = this.B;
		this.ctx.setTransform(h.a * l + h.c * u, h.b * l + h.d * u, h.a * d + h.c * f, h.b * d + h.d * f, h.a * p + h.c * m + h.e, h.b * p + h.d * m + h.f);
	}
	spr(e, t, n, r = 0, i = 1, a = i, o = 1) {
		if (!e || o <= 0 || i === 0 || a === 0) return;
		this.T(t, n, r, i, a);
		let s = ur(e), c = e.height / 100;
		this.ctx.globalAlpha = Math.min(o, 1), this.ctx.drawImage(e, -s / 2, -c / 2, s, c);
	}
	sprSized(e, t, n, r, i, a, o = 1) {
		!e || o <= 0 || i <= 0 || a <= 0 || (this.T(t, n, r), this.ctx.globalAlpha = Math.min(o, 1), this.ctx.drawImage(e, -i / 2, -a / 2, i, a));
	}
	img(e) {
		return this.skin.get(e);
	}
	brk(e, t) {
		return e && t ? this.skin.breakShine(e, this.t) : e;
	}
	draw() {
		let { ctx: e, o: t } = this;
		e.save();
		let n = this.B;
		e.setTransform(n.a, n.b, n.c, n.d, n.e, n.f), e.beginPath(), e.rect(t.x, t.y, t.size, t.size), e.clip(), this.stage(), t.showSensor && this.sensors(), t.live && this.inputFeedback(t.live), this.hud(), e.globalAlpha = 1;
		let r = t.live, i = r ? this.scene.items.filter((e) => {
			if (r.judgedNotes.has(e.note.id)) return !1;
			let t = e.note.type === "slide" ? .65 : e.note.type === "touch" || e.note.type === "touchHold" ? .32 : .16;
			return e.from <= this.t && this.t <= e.to + t;
		}) : this.scene.items.filter((e) => e.from <= this.t && this.t <= e.to);
		if (i.reverse(), t.showSlideTrack !== !1) for (let e of i) e.note.type === "slide" && this.slideArrows(e.note);
		for (let e of i) e.note.type === "slide" && this.slideStars(e.note);
		if (r) for (let e of r.slideOks) this.liveSlideOk(e);
		else for (let e of i) e.note.type === "slide" && this.slideOk(e.note);
		for (let e of i) (e.note.type === "tap" || e.note.type === "hold") && this.guideLine(e.note);
		this.eachLines();
		for (let e of i) e.note.type === "tap" ? this.tap(e.note) : e.note.type === "hold" && this.hold(e.note);
		for (let e of i) e.note.type === "touchHold" && this.touchHoldBorder(e.note);
		this.multiTouchBorders();
		for (let e of i) e.note.type === "touch" ? this.touch(e.note) : e.note.type === "touchHold" && this.touchHoldFans(e.note);
		this.effects(), e.restore();
	}
	stage() {
		let { ctx: e, o: t, t: n } = this, r = this.B;
		if (e.setTransform(r.a, r.b, r.c, r.d, r.e, r.f), e.globalAlpha = 1, t.drawBackground === !1) {
			this.spr(this.img("outline"), 0, 0);
			return;
		}
		e.fillStyle = "#000", e.fillRect(t.x, t.y, t.size, t.size);
		let i = t.bgDim ?? .8, a = t.background;
		if (a && i < 1) {
			let r = 1 - i;
			if (n < 0) {
				let e = Math.min(this.scene.firstClock, -.25);
				r = n <= e ? 0 : M((n - e) / .25, 0, 1) * (1 - i);
			}
			if (r > 0) {
				let n = t.size / a.width, i = a.height * n;
				e.drawImage(a, t.x, t.y + (t.size - i) / 2, t.size, i), e.fillStyle = `rgba(0,0,0,${1 - r})`, e.fillRect(t.x, t.y, t.size, t.size);
			} else e.fillRect(t.x, t.y, t.size, t.size);
		}
		this.spr(this.img("outline"), 0, 0);
	}
	speedOf(e) {
		return Math.abs(this.scene.noteSpeed * (e || 1));
	}
	headState(e, t) {
		let n = this.speedOf(t), r = this.t - e, i = r * n + I;
		return {
			speed: n,
			timing: r,
			distance: i,
			destScale: i * at + (1 - B * at)
		};
	}
	guideLine(e) {
		let { distance: t, destScale: n } = this.headState(e.time, e.hs), r;
		if (n < 0) return;
		if (t < 1.225) {
			if (n <= .3) return;
			r = B / I;
		} else r = Math.abs(t / I), e.type === "hold" && (r = Math.min(r, 1));
		let i = e.type === "tap" && e.star, a = e.break ? "Break" : e.each ? "Each" : i ? "Slide" : "Normal";
		this.spr(this.img(a), 0, 0, V(e.key), r);
	}
	eachLines() {
		let e = this.t;
		for (let t of this.scene.eachLines) {
			if (e >= t.time - .016666666666666666) continue;
			let n = (e - t.time) * t.speed + I;
			if (n * .265 + (1 - 1.225 * .265) <= .3) continue;
			t.hold && (n = Math.min(n, I));
			let r = n < 1.225 ? B / I : Math.abs(n / I);
			this.spr(this.img(`EachLine${t.diff}`), 0, 0, -45 * (t.start - 1), r);
		}
	}
	tap(e) {
		let { speed: t, distance: n, destScale: r } = this.headState(e.time, e.hs), i, a, o;
		if (r < 0) return;
		n < 1.225 ? ([i, a] = R(e.key, B), o = r) : ([i, a] = R(e.key, n), o = 1);
		let s = V(e.key);
		e.star && e.rotate && (s += e.rotateSpeed * (this.t - (e.time - 7.348585 / t)));
		let c = [
			1,
			254 / 255,
			119 / 255
		], l, u;
		if (e.star) {
			let t = e.double ? "_double" : "";
			if (l = this.img((e.break ? "star_break" : e.each ? "star_each" : "star") + t), e.ex) {
				let t = this.img(e.double ? "star_ex_double" : "star_ex");
				u = t && (e.each || e.break ? this.skin.tint(t, ...c) : t);
			}
		} else if (l = this.img(e.break ? "tap_break" : e.each ? "tap_each" : "tap"), e.ex) {
			let t = this.img("tap_ex");
			u = t && (e.each || e.break ? this.skin.tint(t, ...c) : this.skin.tint(t, 1, 172 / 255, 225 / 255));
		}
		l && e.mine && (l = this.skin.grey(l)), this.spr(this.brk(l, e.break), i, a, s, o), this.spr(u, i, a, s, o);
	}
	hold(e) {
		let t = this.t, { speed: n, timing: r, distance: i, destScale: a } = this.headState(e.time, e.hs);
		if (a < 0) return;
		let o = V(e.key), s = this.o.live, c = s ? s.heldNotes.has(e.id) : t >= e.time - .016666666666666666 && !e.mine, l = !!s && !c && t > e.time + .05 && !e.mine, u, d;
		c ? (u = e.break ? "hold_break_on" : e.each ? "hold_each_on" : "hold_on", d = this.img(u), d &&= this.skin.holdShine(d, t)) : l ? d = this.img("hold_off") ?? this.img("hold") : (u = e.break ? "hold_break" : e.each ? "hold_each" : "hold", d = this.brk(this.img(u), e.break)), d && e.mine && (d = this.skin.grey(d));
		let f = e.ex ? this.img("hold_ex") : void 0;
		if (f &&= e.each || e.break ? this.skin.tint(f, 1, 254 / 255, 119 / 255) : this.skin.tint(f, 1, 172 / 255, 225 / 255), i < 1.225) {
			let [t, n] = R(e.key, B);
			this.nine(d, t, n, o, a, 1.42), this.nine(f, t, n, o, a, 1.42);
			return;
		}
		let p = (r - e.dur) * n + I, m = p >= B;
		m || (p = B);
		let h = Math.min(i, I), g = h - p + 1.4, [_, v] = R(e.key, (h + p) / 2);
		if (m) {
			let t = e.break ? "Hold_Break_End" : e.each ? "Hold_Each_End" : "Hold_End", n = .6825 - g / 2, [r, i] = R(e.key, (h + p) / 2 + n);
			this.spr(this.img(t), r, i, o);
		}
		this.nine(d, _, v, o, 1, g), this.nine(f, _, v, o, 1, g);
	}
	nine(e, t, n, r, i, a) {
		if (!e || i <= 0) return;
		let { ctx: o } = this;
		this.T(t, n, r, i), o.globalAlpha = 1;
		let s = ur(e), c = Math.min(58, e.height / 2 - 1), l = c / 100;
		a < 2 * l && (l = a / 2);
		let u = Math.max(a - 2 * l, 0), d = -a / 2;
		o.drawImage(e, 0, 0, e.width, c, -s / 2, d, s, l), u > 0 && o.drawImage(e, 0, c, e.width, e.height - 2 * c, -s / 2, d + l, s, u), o.drawImage(e, 0, e.height - c, e.width, c, -s / 2, d + l + u, s, l);
	}
	slideAlpha(e) {
		let t = this.speedOf(e.hs), n = e.time - 3.926913 / t, r = e.time - .05, i = M(r - n, 0, .2), a = n + i, o = e.wifi ? 1 : .5, s = this.t;
		return s < n ? {
			alpha: 0,
			done: !1
		} : s > r ? {
			alpha: 1,
			done: !0
		} : s > a || i <= 0 ? {
			alpha: o,
			done: !1
		} : {
			alpha: (1 - (a - s) / i) * o,
			done: !1
		};
	}
	slideImgSuffix(e) {
		return e.break ? "_break" : e.each ? "_each" : "";
	}
	slideArrows(e) {
		let t = this.t, n = this.o.live, r = e.start + e.dur;
		if (!n && t >= r || n && t >= r + .65) return;
		let { alpha: i, done: a } = this.slideAlpha(e);
		if (i <= 0) return;
		let o = e.dur > 0 ? (t - e.start) / e.dur : +(t >= e.start);
		if (e.wifi) {
			let t = 0;
			n ? t = n.slideProgress.get(e.id) ?? 0 : o > .7 ? t = 9 : o > .4 ? t = 5 : o > .15 && (t = 2);
			let r = -45 * (e.key - 1), s = Math.cos(r * K), c = Math.sin(r * K);
			for (let n = 10; n >= t; n--) {
				let [t, o] = ri[n], l = this.img(`wifi${this.slideImgSuffix(e)}_${n}`);
				l && e.mine && (l = this.skin.grey(l)), this.spr(this.brk(l, e.break && a), t * s - o * c, t * c + o * s, r, -1, 1, i);
			}
			return;
		}
		let s = e.geom;
		if (!s) return;
		let c = 0;
		if (n) c = n.slideProgress.get(e.id) ?? 0;
		else if (o > 0) {
			let e = s.judgeAreas.length, t = Math.min(Math.floor(o * e), e);
			for (let e = 0; e < t; e++) c = Math.max(c, s.judgeAreas[e].progressFinish);
		}
		let l = this.img(`slide${this.slideImgSuffix(e)}`);
		l && e.mine && (l = this.skin.grey(l)), l = this.brk(l, e.break && a);
		for (let e = s.shownArrows.length - 1; e >= c; e--) {
			let t = s.shownArrows[e];
			this.spr(l, t.x, t.y, t.rotZ, 1, 1, i);
		}
	}
	starPhase(e) {
		let t = this.t;
		if (e.head === "sudden") return t >= e.start ? {
			a: 1,
			s: 1.5
		} : null;
		if (t <= e.time) return null;
		if (t >= e.start) return {
			a: 1,
			s: 1.5
		};
		let n = e.start > e.time ? M(1 - (e.start - t) / (e.start - e.time), 0, 1) : 1;
		return {
			a: n,
			s: n + .5
		};
	}
	slideStars(e) {
		let t = this.t;
		if (t >= e.start + e.dur) return;
		let n = this.starPhase(e);
		if (!n) return;
		let r = e.dur > 0 ? M((t - e.start) / e.dur, 0, 1) : +(t >= e.start), i = this.img(e.break ? "star_break" : e.each ? "star_each" : "star");
		if (i && e.mine && (i = this.skin.grey(i)), i = this.brk(i, e.break), e.wifi) {
			let [t, a] = R(e.key, I);
			for (let o = 0; o < 3; o++) {
				let [s, c] = R(e.end - 1 + o, I), l = -22.5 * (8 + o + 2 * (e.key - 1));
				this.spr(i, N(t, s, r), N(a, c, r), l, n.s, n.s, n.a);
			}
			return;
		}
		let a = e.geom;
		if (!a || !a.starPoses.length) return;
		let o = a.starPoses, s, c, l;
		if (t <= e.start || o.length === 1) s = o[0].x, c = o[0].y, l = o[0].rotZ + 18;
		else {
			let e = (o.length - 1) * r, t = Math.min(Math.floor(e), o.length - 2), n = e - t, i = o[t], a = o[t + 1];
			s = N(i.x, a.x, n), c = N(i.y, a.y, n);
			let u = (a.rotZ - i.rotZ) % 360;
			u > 180 && (u -= 360), u < -180 && (u += 360), l = i.rotZ + u * n + 18;
		}
		this.spr(i, s, c, l, n.s, n.s, n.a);
	}
	slideOk(e) {
		let t = this.t - (e.start + e.dur);
		if (t < 0 || t >= .5 || e.mine) return;
		let n = G(ii, t * 60, !0), r, i, a, o;
		if (!(n <= 0)) {
			if (e.wifi) {
				let t = [
					7,
					8,
					1,
					2
				].includes(e.end);
				r = this.img(t ? "just_wifi_u" : "just_wifi_d");
				let n = -45 * (e.key - 1), s = Math.cos(n * K), c = Math.sin(n * K);
				i = -1.61 * s + 3.87 * c, a = -1.61 * c - 3.87 * s, o = 157.43 + n + (t ? 0 : 180);
			} else {
				let t = e.geom;
				if (!t) return;
				let n = {
					CircleL: "just_curv_l",
					CircleR: "just_curv_r",
					StraightL: "just_str_l",
					StraightR: "just_str_r"
				}[t.okType];
				r = this.img(n), i = t.okPose.x, a = t.okPose.y, o = t.okPose.rotZ;
			}
			r && e.break && (r = this.skin.adjust(r, Math.floor(t / .03333333333333333) % 2 ? 1.6 : .9, .79)), this.spr(r, i, a, o, 1, 1, n);
		}
	}
	liveSlideOk(e) {
		let t = this.t - e.t;
		if (t < 0 || t >= .5) return;
		let n = G(ii, t * 60, !0);
		if (n <= 0) return;
		let r = e.note, i = e.grade, a, o, s, c;
		if (r.wifi) {
			let e = [
				7,
				8,
				1,
				2
			].includes(r.end);
			a = this.img(`${i}_wifi_${e ? "u" : "d"}`) ?? this.img(`just_wifi_${e ? "u" : "d"}`);
			let t = -45 * (r.key - 1), n = Math.cos(t * K), l = Math.sin(t * K);
			o = -1.61 * n + 3.87 * l, s = -1.61 * l - 3.87 * n, c = 157.43 + t + (e ? 0 : 180);
		} else {
			let e = r.geom;
			if (!e) return;
			let t = {
				CircleL: "curv_l",
				CircleR: "curv_r",
				StraightL: "str_l",
				StraightR: "str_r"
			}[e.okType];
			a = this.img(`${i}_${t}`) ?? this.img(`just_${t}`), o = e.okPose.x, s = e.okPose.y, c = e.okPose.rotZ;
		}
		a && r.break && e.grade === "just" && (a = this.skin.adjust(a, Math.floor(t / .03333333333333333) % 2 ? 1.6 : .9, .79)), this.spr(a, o, s, c, 1, 1, n);
	}
	touchState(e) {
		let t = Math.abs(this.scene.opts.touchSpeed * (e.hs || 1)), { whole: n, move: r, display: i } = z(t), a = this.t - e.time;
		if (-a >= n) return null;
		let o = 1, s = .3;
		if (-a >= r) o = M((n + a) / i, 0, 1);
		else if (a < 0) {
			let e = -Math.exp(8 * (a * .43 / r) - .85) + .42;
			s = M(e * .75, 0, .3), Number.isNaN(s) && (s = 0);
		} else s = 0;
		return {
			alpha: o,
			d: s,
			timing: a
		};
	}
	touch(e) {
		let t = this.touchState(e);
		if (!t) return;
		let [n, r] = F(e.sensor), i = this.img(e.break ? "touch_break" : e.each ? "touch_each" : "touch"), a = this.img(e.break ? "touch_break_point" : e.each ? "touch_point_each" : "touch_point");
		e.mine && (i &&= this.skin.grey(i), a &&= this.skin.grey(a)), i = this.brk(i, e.break);
		let o = .226 + t.d;
		for (let e = 0; e < 4; e++) {
			let a = e * Math.PI / 2;
			this.spr(i, n + Math.sin(a) * o, r + Math.cos(a) * o, 180 - 90 * e, 1, 1, t.alpha);
		}
		this.spr(a, n, r), t.timing >= 0 && this.spr(this.img("touch_just"), n, r);
	}
	touchHoldFans(e) {
		let t = this.touchState(e);
		if (!t) return;
		let [n, r] = F(e.sensor), i = this.t >= e.time - L, a = .226 + t.d;
		for (let o = 0; o < 4; o++) {
			let s = Math.PI / 4 + o * Math.PI / 2, c = this.img(e.break ? `touchhold_break_${o}` : `touchhold_${o}`);
			c && e.mine && (c = this.skin.grey(c)), c = this.brk(c, e.break && !i), this.spr(c, n + Math.sin(s) * a, r + Math.cos(s) * a, 135 - 90 * o, 1, 1, t.alpha);
		}
		this.spr(this.img(e.break ? "touch_break_point" : e.each ? "touch_point_each" : "touch_point"), n, r);
	}
	touchHoldBorder(e) {
		let t = this.t;
		if (t < e.time - .016666666666666666) return;
		let n = e.dur > 0 ? M((t - e.time) / e.dur, 0, 1) : 1;
		if (n <= 0) return;
		let r = this.img(e.break ? "touchhold_break_border" : "touchhold_border");
		if (!r) return;
		let [i, a] = F(e.sensor), { ctx: o } = this;
		o.save(), this.T(i, a), o.beginPath(), o.moveTo(0, 0), o.arc(0, 0, 2, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * n), o.closePath(), o.clip(), this.spr(r, i, a), o.restore();
	}
	multiTouchBorders() {
		let e = this.t;
		for (let [t, n] of this.scene.borders) {
			let r, i, a, o = 0;
			for (let t of n) t.from <= e && e < t.to && (o === 0 ? r = t : o === 1 ? i = t : o === 2 && (a = t), o++);
			if (o < 2 || !r) continue;
			let [s, c] = F(t), l = (e, t) => e && this.img(e.note.break ? `touch_break_border_${t}` : e.note.each ? `touch_border_${t}_each` : `touch_border_${t}`);
			this.spr(l(i, 2), s, c), o > 2 && this.spr(l(a, 3), s, c);
		}
	}
	effects() {
		let e = this.t, t = this.o.live ? this.o.live.fx : this.scene.fx, n;
		if (this.o.live) n = t.filter((t) => t.t <= e && e < t.end);
		else {
			let r = 0, i = t.length;
			for (; r < i;) {
				let n = r + i >> 1;
				t[n].t < e - 1.6 ? r = n + 1 : i = n;
			}
			n = [];
			for (let i = r; i < t.length && t[i].t <= e; i++) e < t[i].end && n.push(t[i]);
		}
		let r = this.o;
		if (r.showEffects !== !1) {
			for (let e of n) e.type === "glow" && this.glow(e);
			for (let e of n) e.type === "hit" && this.hit(e);
			for (let e of n) e.type === "touch" && this.touchFx(e);
			for (let e of n) e.type === "firework" && this.firework(e);
		}
		if (r.showJudge !== !1) for (let e of n) e.type === "text" && (r.showFastLate !== !1 || e.sprite !== "fast" && e.sprite !== "late") && this.text(e);
	}
	inputFeedback(e) {
		if (!e.pressedKeys.size && !e.pressedSensors.size) return;
		let { ctx: t } = this;
		t.save();
		for (let n of e.pressedKeys) {
			let [e, r] = R(n, I);
			this.T(e, r), t.fillStyle = "rgba(255, 255, 255, 0.35)", t.beginPath(), t.arc(0, 0, .55, 0, Math.PI * 2), t.fill();
		}
		for (let n of e.pressedSensors) {
			if (n.startsWith("A") && e.pressedKeys.has(+n.slice(1))) continue;
			let [r, i] = F(n);
			this.T(r, i), t.fillStyle = "rgba(94, 210, 255, 0.28)", t.beginPath(), t.arc(0, 0, .52, 0, Math.PI * 2), t.fill();
		}
		t.restore();
	}
	glow(e) {
		let t = this.img("CircleMiss");
		if (!t) return;
		let n = this.skin.tint(t, ...e.color), r = this.t, i = Math.max(0, Math.ceil((r - .3 - e.t) / .1 - 1e-9)), a = Math.floor((r - e.t) / .1 + 1e-9);
		for (let t = i; t <= a; t++) {
			let i = (r - (e.t + t * .1)) / .3;
			if (i < 0 || i >= 1) continue;
			let a = 2.4 * G(ai, i);
			this.sprSized(n, e.x, e.y, 0, a, a, G(oi, i));
		}
	}
	hit(e) {
		let t = (this.t - e.t) * 60;
		if (e.kind === "perfect" || e.kind === "break") {
			let n = this.img(e.kind === "break" ? "Star" : "Hex"), r = e.rot + 90, i = G(ci, t);
			if (i <= 0) return;
			let a = G(si, t);
			this.spr(n, e.x, e.y, r, a, a, i);
			let o = G(ui, t);
			for (let a = 0; a < 4; a++) {
				let s = (a < 2 ? 1 : -1) * G(li, t), [c, l] = ta[a], u = (r + s) * K, d = c * o, f = l * o, p = e.x + d * Math.cos(u) - f * Math.sin(u), m = e.y + d * Math.sin(u) + f * Math.cos(u), h = G(a < 2 ? di : ea, t);
				this.spr(n, p, m, r, h, h, i);
			}
			return;
		}
		if (e.kind === "great") {
			let n = this.img("Hex_Pink"), r = e.rot + 120.599;
			for (let i of na) {
				let a = G(i.alpha, t), o = G(i.scale, t) * i.child;
				this.spr(n, e.x, e.y, r + i.rot, o, o, a);
			}
			return;
		}
		let n = this.img("Hex_Green"), r = e.rot + 120.088, i = .4086 * G(ra, t);
		if (i <= 0) return;
		let a = G(ia, t), o = r * K;
		for (let [t, s] of aa) {
			let c = t * a * i, l = s * a * i;
			this.spr(n, e.x + c * Math.cos(o) - l * Math.sin(o), e.y + c * Math.sin(o) + l * Math.cos(o), r, i);
		}
	}
	touchFx(e) {
		let t = (this.t - e.t) * 60;
		if (t > 19) return;
		let n = t / 19, r = 1 - n, i = oa[e.grade], a = this.img("TouchEff"), o = this.img("TouchEffparts_01"), s = this.img("TouchEffparts_02"), c = t <= 10 ? N(.1, .3, t / 10) : N(.3, .35, (t - 10) / 9), l = e.rot * K, u = (t, n) => [e.x + t * Math.cos(l) - n * Math.sin(l), e.y + t * Math.sin(l) + n * Math.cos(l)];
		a && this.spr(this.skin.tint(a, ...i[0]), e.x, e.y, e.rot, c, c, r);
		let d = N(1, 1.5, n), f = N(0, 1.2, n);
		if (s) {
			let t = this.skin.tint(s, ...i[1]);
			for (let [n, i] of [
				[0, .246],
				[0, -.246],
				[.246, 0],
				[-.246, 0]
			]) {
				let [a, o] = u(n * d, i * d);
				this.spr(t, a, o, e.rot, .17252 * d, .17252 * d, r);
			}
			for (let [n, i] of [
				[.254, .256],
				[.254, -.256],
				[-.254, -.256],
				[-.254, .256]
			]) {
				let [a, o] = u(n * f, i * f);
				this.spr(t, a, o, e.rot - 45, .31461 * f, .31461 * f, r);
			}
		}
		if (o) {
			let t = this.skin.tint(o, ...i[1]);
			for (let [n, i] of [
				[0, .359],
				[0, -.359],
				[-.359, 0],
				[.359, 0]
			]) {
				let [a, o] = u(n * f, i * f);
				this.spr(t, a, o, e.rot, .31461 * f, .31461 * f, r);
			}
		}
	}
	fireworkRays;
	firework(e) {
		let t = (this.t - e.t) * 60, n = this.img("ColorBall");
		if (n) {
			let r = G([[0, .2], [10, .5]], t);
			this.spr(n, e.x, e.y, 0, r, r, G([
				[0, .9],
				[6, .9],
				[12, .1],
				[18, 0]
			], t));
			let i = G([[0, 1], [18, 1.15]], t), a = G([
				[0, 1],
				[4, .75],
				[18, 1]
			], t);
			this.spr(this.skin.tint(n, 1, a, a), e.x, e.y, 0, i, i, G([
				[0, .5],
				[4, .5],
				[10, .1],
				[53, 0]
			], t));
		}
		let r = G([
			[0, .589],
			[30, .589],
			[80, 0]
		], t), i = G([
			[0, 0],
			[6, 0],
			[8, .6],
			[14, 1.25],
			[80, 5]
		], t);
		if (r <= .005 || i <= 0) return;
		let a = this.hanabi(r);
		if (!a) return;
		let o = G([
			[0, 0],
			[8, 0],
			[73, -72],
			[80, -78.857]
		], t);
		this.sprSized(a, e.x, e.y, o, 10.8 * i, 10.8 * i, 1);
	}
	hanabi(e) {
		let t = this.img("Firework_new");
		if (!t) return;
		let n = ti.get(t);
		if (!n) {
			let e = this.skin.createCanvas(256, 256);
			e.getContext("2d").drawImage(t, 0, 0, 256, 256), n = e, ti.set(t, n);
		}
		let r = Math.round(e * 100) / 100, i = Math.ceil(this.t * .5 * 5) * .2, a = Math.round(i % 1 * 5);
		return this.skin.custom(n, `hanabi${r},${a}`, (e, t, n) => {
			for (let a = 0; a < n; a++) for (let o = 0; o < t; o++) {
				let s = (a * t + o) * 4;
				if (e[s + 3] === 0) continue;
				let c = (o + .5) / t - .5, l = .5 - (a + .5) / n, u = M(4 * (c * c + l * l), 0, 1) * r, d = (e, t, n) => (M(e, t, n) - t) / (n - t), f = r * d(u, .018, .054) * d(1 - u, .571, .64), p = Math.atan2(l, c);
				p <= 0 && (p += 2 * Math.PI), p /= 6.28;
				let m = Math.ceil(((e) => e - Math.floor(e))(p * 3 + i) * 5) / 5, h = (e) => {
					let t = M(Math.abs((m * 6 + e) % 6 - 3) - 1, 0, 1);
					return t * t * (3 - 2 * t);
				}, g = .9;
				e[s] *= +N(1, h(0), g), e[s + 1] *= +N(1, h(4), g), e[s + 2] *= +N(1, h(2), g), e[s + 3] *= f;
			}
		});
	}
	text(e) {
		let t = (this.t - e.t) * 60;
		if (t > 21) return;
		let n = t < 4 ? N(1.2, 1, t / 4) : 1, r = t <= 10 ? 1 : t >= 16 ? 0 : 1 - (t - 10) / 6;
		if (r <= 0) return;
		let i = e.shine && Math.floor(t / 2) % 2 == 1 && t < 16;
		if (i && e.sprite === "judge_text_break_2600") {
			let t = this.img("judge_text_break_2600_shine");
			this.spr(t ? this.skin.adjust(t, 1.3, .79) : this.img(e.sprite), e.x, e.y, e.rot, n, n, r);
			return;
		}
		let a = this.img(e.sprite);
		this.spr(i && a ? this.skin.adjust(a, 1.35, .82) : a, e.x, e.y, e.rot, n, n, r);
	}
	hud() {
		let { ctx: e, o: t, t: n } = this, r = t.middle ?? (t.showCombo === !1 ? "none" : "combo");
		if (r === "none" || n < this.scene.firstClock) return;
		let i = this.B;
		if (e.setTransform(i.a, i.b, i.c, i.d, i.e + i.a * this.cx + i.c * this.cy, i.f + i.b * this.cx + i.d * this.cy), e.globalAlpha = 1, e.textBaseline = "middle", e.textAlign = "left", e.lineJoin = "round", r === "combo") {
			let e = t.live ? t.live.combo : W(this.scene, n);
			if (e <= 0) return;
			this.mono(t.comboHeader ?? "COMBO", 0, -7, 4.4, "center", 0, ni), this.mono(String(e), 0, 0, 7.4, "center", -.1, ni);
			return;
		}
		let a = t.live ? Math.max(r === "score" ? t.live.achievement : t.live.achievementDown, 0) : Math.max(r === "score" ? cr(this.scene, n) : lr(this.scene), 0), [o, s] = a.toFixed(4).split("."), c = a > 100 ? "#99853A" : a > 80 ? "#9E3D2E" : "#4061A8";
		this.mono(o, -1.8, 0, 7.4, "right", -.1, c), this.mono(".", -2.3, .6, 5, "left", -.12, c), this.mono(s, 0, .5, 5, "left", -.12, c), this.mono("%", 14.4, 1.2, 3, "left", -.12, c);
	}
	mono(e, t, n, r, i, a, o) {
		let { ctx: s, o: c } = this, l = this.k * .108, u = Math.max(r * .8 + r * a, 0) * l, d = t * l;
		i === "center" ? d -= e.length * u / 2 : i === "right" && (d -= e.length * u), s.font = `bold ${r * l}px ${c.font ?? "Inter, system-ui, sans-serif"}`, s.lineWidth = .5 * l;
		let f = n * l, p = (t, n) => {
			for (let r = 0; r < e.length; r++) {
				let i = s.measureText(e[r]).width, a = d + r * u + (u - i) / 2;
				n === "stroke" ? s.strokeText(e[r], a, f + t) : s.fillText(e[r], a, f + t);
			}
		};
		s.strokeStyle = "#000", p(.3 * l, "stroke"), s.strokeStyle = "#A6ABAE", p(0, "stroke"), s.fillStyle = o, p(0, "fill");
	}
	sensors() {
		let { ctx: e } = this;
		e.save(), this.T(0, 0), e.globalAlpha = 1, e.lineWidth = .025, e.strokeStyle = "rgba(255,255,255,0.35)", e.fillStyle = "rgba(255,255,255,0.05)";
		for (let t of o) {
			let n = t.poly;
			e.beginPath(), e.moveTo(n[0], -n[1]);
			for (let t = 2; t < n.length; t += 2) e.lineTo(n[t], -n[t + 1]);
			e.closePath(), e.fill(), e.stroke();
		}
		let t = this.B, n = this.k;
		e.setTransform(t.a, t.b, t.c, t.d, t.e + t.a * this.cx + t.c * this.cy, t.f + t.b * this.cx + t.d * this.cy), e.fillStyle = "rgba(255,255,255,0.7)", e.textAlign = "center", e.textBaseline = "middle", e.font = `600 ${.22 * n}px ${this.o.font ?? "Inter, system-ui, sans-serif"}`;
		for (let t of o) {
			let r = t.poly, i = 0, a = 0;
			for (let e = 0; e < r.length; e += 2) i += r[e], a += r[e + 1];
			let o = r.length / 2;
			e.fillText(t.label, i / o * n, -a / o * n);
		}
		e.restore();
	}
}, ti = /* @__PURE__ */ new WeakMap(), ni = "#A1435D", ri = [
	[1.578, 3.894],
	[1.389, 3.392],
	[1.1562, 2.811],
	[.911, 2.204],
	[.641, 1.597],
	[.329, .841],
	[.017, .113],
	[-.28, -.61],
	[-.577, -1.321],
	[-.864, -2.05],
	[-1.225, -2.868]
], ii = [
	[0, 0],
	[2, 1],
	[17, 1],
	[25, 0]
], ai = [
	[0, .2245],
	[.4386, .8878],
	[1, 1]
], oi = [
	[0, .0078],
	[.0946, .541],
	[.1428, .977],
	[.5019, 1],
	[.5965, .30085],
	[.666, .3098],
	[1, 0]
], si = [
	[0, 0],
	[5, .7],
	[27, 1.3]
], ci = [
	[0, 1],
	[14, .9953],
	[25, 0]
], li = [
	[0, 0],
	[28, 180],
	[43, 360]
], ui = [
	[0, 1],
	[15, .79],
	[32, 0]
], di = [[0, .4788], [16, .6]], ea = [[0, .4788], [16, .8]], ta = [
	[.552, .5],
	[-.431, -.527],
	[.473, -.468],
	[-.502, .492]
], na = [
	{
		scale: [
			[0, 0],
			[5, .69273],
			[17, 1.3]
		],
		child: .746,
		rot: 28.6,
		alpha: [
			[0, 1],
			[8, 1],
			[17, 0]
		]
	},
	{
		scale: [
			[0, 0],
			[5, 0],
			[6, .69273],
			[19, 1.8]
		],
		child: .5465,
		rot: 0,
		alpha: [
			[0, 1],
			[10, 1],
			[19, 0]
		]
	},
	{
		scale: [
			[0, 0],
			[5, 0],
			[7, .69273],
			[21, 2.5]
		],
		child: .3815,
		rot: -29.9,
		alpha: [
			[0, 1],
			[12, 1],
			[21, 0]
		]
	}
], ra = [
	[0, 0],
	[7, .7],
	[9, .7],
	[24, 0]
], ia = [
	[0, 0],
	[9, 1],
	[12, 0],
	[15, 1],
	[24, 1]
], aa = [
	[.791, .439],
	[-.018, -.925],
	[-.808, .465]
], oa = {
	perfect: [[
		1,
		.99439,
		.46698
	], [
		1,
		.90005,
		.46667
	]],
	great: [[
		1,
		.67453,
		.88292
	], [
		1,
		.67453,
		.88292
	]],
	good: [[
		.36792,
		1,
		.40541
	], [
		.36792,
		1,
		.40541
	]]
}, q = /* @__PURE__ */ new WeakMap(), sa = !1, ca = [
	"drawImage",
	"fillRect",
	"strokeRect",
	"clearRect",
	"fill",
	"stroke",
	"fillText",
	"strokeText",
	"putImageData",
	"reset",
	"drawFocusIfNeeded"
];
function la(e) {
	e && q.set(e, (q.get(e) ?? 0) + 1);
}
function ua(e) {
	return q.get(e) ?? 0;
}
function da(e = []) {
	let t = [...e];
	if (!sa) {
		sa = !0;
		let e = globalThis;
		e.CanvasRenderingContext2D && t.push(e.CanvasRenderingContext2D.prototype), e.OffscreenCanvasRenderingContext2D && t.push(e.OffscreenCanvasRenderingContext2D.prototype);
		for (let t of [e.HTMLCanvasElement, e.OffscreenCanvas]) if (t) for (let e of ["width", "height"]) {
			let n = Object.getOwnPropertyDescriptor(t.prototype, e);
			if (!n?.set || !n.get) continue;
			let { get: r, set: i } = n;
			Object.defineProperty(t.prototype, e, {
				configurable: !0,
				enumerable: n.enumerable,
				get: r,
				set(e) {
					i.call(this, e), la(this);
				}
			});
		}
	}
	for (let e of t) if (e && !e.__maiTracked) {
		Object.defineProperty(e, "__maiTracked", { value: !0 });
		for (let t of ca) {
			let n = Object.getOwnPropertyDescriptor(e, t);
			if (!n || typeof n.value != "function") continue;
			let r = n.value;
			e[t] = function(...e) {
				return la(this.canvas), r.apply(this, e);
			};
		}
	}
}
// src/gpu/color.ts
var J = /* @__PURE__ */ new Map(), Y = null;
function eo() {
	if (Y) return Y;
	let e = globalThis;
	return e.OffscreenCanvas ? Y = new e.OffscreenCanvas(1, 1).getContext("2d") : e.document && (Y = e.document.createElement("canvas").getContext("2d")), Y;
}
function to(e) {
	if (typeof e != "string") return null;
	let t = J.get(e);
	if (t !== void 0) return t;
	t = null;
	let n = eo();
	if (n) {
		n.fillStyle = "#000", n.fillStyle = e;
		let r = String(n.fillStyle), i;
		if (i = r.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i)) t = [
			parseInt(i[1], 16) / 255,
			parseInt(i[2], 16) / 255,
			parseInt(i[3], 16) / 255,
			1
		];
		else if (i = r.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)$/i)) {
			let e = i[4] === void 0 ? 1 : i[4].endsWith("%") ? parseFloat(i[4]) / 100 : parseFloat(i[4]);
			t = [
				i[1] / 255,
				i[2] / 255,
				i[3] / 255,
				e
			];
		}
	}
	return J.size > 512 && J.clear(), J.set(e, t), t;
}
// src/gpu/recorder.ts
var no = {
	fillStyle: "#000000",
	strokeStyle: "#000000",
	lineWidth: 1,
	lineCap: "butt",
	lineJoin: "miter",
	miterLimit: 10,
	lineDashOffset: 0,
	font: "10px sans-serif",
	textAlign: "start",
	textBaseline: "alphabetic",
	direction: "inherit",
	letterSpacing: "0px",
	wordSpacing: "0px",
	fontKerning: "auto",
	fontStretch: "normal",
	fontVariantCaps: "normal",
	textRendering: "auto",
	shadowBlur: 0,
	shadowColor: "rgba(0, 0, 0, 0)",
	shadowOffsetX: 0,
	shadowOffsetY: 0,
	filter: "none",
	imageSmoothingQuality: "low"
}, ro = [
	"moveTo",
	"lineTo",
	"quadraticCurveTo",
	"bezierCurveTo",
	"arcTo",
	"arc",
	"ellipse",
	"rect",
	"roundRect",
	"closePath"
], X = [
	1,
	0,
	0,
	1,
	0,
	0
];
function io(e, t) {
	return [
		e[0] * t[0] + e[2] * t[1],
		e[1] * t[0] + e[3] * t[1],
		e[0] * t[2] + e[2] * t[3],
		e[1] * t[2] + e[3] * t[3],
		e[0] * t[4] + e[2] * t[5] + e[4],
		e[1] * t[4] + e[3] * t[5] + e[5]
	];
}
function ao(e) {
	return e.every(Number.isFinite);
}
function oo(e) {
	return e ? typeof e.videoWidth == "number" && e.tagName === "VIDEO" ? [e.videoWidth, e.videoHeight] : typeof e.naturalWidth == "number" && e.naturalWidth ? [e.naturalWidth, e.naturalHeight] : typeof e.displayWidth == "number" ? [e.displayWidth, e.displayHeight] : [e.width | 0, e.height | 0] : [0, 0];
}
var Z = class {
	gpu;
	target;
	ctx2d;
	w;
	h;
	style = {};
	constructor(e, t, n, r, i = !1) {
		this.gpu = e, this.w = Math.max(1, t | 0), this.h = Math.max(1, n | 0), this.target = i ? e.screen() : e.createTarget(this.w, this.h), this.ctx2d = new so(this, r, i);
	}
	get width() {
		return this.ctx2d.isScreen ? this.target.width : this.w;
	}
	set width(e) {
		this.setSize(e, this.h);
	}
	get height() {
		return this.ctx2d.isScreen ? this.target.height : this.h;
	}
	set height(e) {
		this.setSize(this.w, e);
	}
	setSize(e, t) {
		e = Math.max(1, e | 0), t = Math.max(1, t | 0), this.ctx2d.flush(), this.w = e, this.h = t, this.ctx2d.isScreen || this.gpu.resizeTarget(this.target, e, t), this.ctx2d.resetAll();
	}
	getContext(e) {
		return e === "2d" ? this.ctx2d : null;
	}
	getBoundingClientRect() {
		return {
			x: 0,
			y: 0,
			left: 0,
			top: 0,
			width: this.w,
			height: this.h,
			right: this.w,
			bottom: this.h
		};
	}
	addEventListener() {}
	removeEventListener() {}
	destroy() {
		this.ctx2d.isScreen || this.gpu.destroyTarget(this.target);
	}
}, so = class {
	canvas;
	isScreen;
	gpu;
	hooks;
	s;
	stack = [];
	path = [];
	data = /* @__PURE__ */ new Float32Array(3584);
	count = 0;
	bTex = null;
	bBlend = "over";
	bScissor = null;
	bSmooth = !0;
	shadow = null;
	sctx = null;
	spillActive = !1;
	spillBlend = "over";
	spillVersion = 0;
	dirty = !1;
	constructor(e, t, n) {
		this.canvas = e, this.gpu = e.gpu, this.hooks = t, this.isScreen = n, this.s = this.fresh();
		for (let e of Object.keys(no)) Object.defineProperty(this, e, {
			get: () => this.s.props[e],
			set: (t) => {
				this.s.props[e] = t;
			},
			enumerable: !0
		});
	}
	fresh() {
		return {
			m: [...X],
			alpha: 1,
			op: "source-over",
			smooth: !0,
			scissor: null,
			clips: [],
			props: { ...no },
			dash: []
		};
	}
	resetAll() {
		this.count = 0, this.bTex = null, this.endSpill(!0), this.stack = [], this.path = [], this.s = this.fresh(), this.dirty = !1;
	}
	reset() {
		this.flush(), this.canvas.width = this.canvas.width;
	}
	save() {
		let e = this.s;
		this.stack.push(e), this.s = {
			...e,
			m: [...e.m],
			props: { ...e.props },
			clips: e.clips.slice(),
			dash: e.dash.slice()
		};
	}
	restore() {
		let e = this.stack.pop();
		e && (this.s = e);
	}
	get globalAlpha() {
		return this.s.alpha;
	}
	set globalAlpha(e) {
		Number.isFinite(e) && e >= 0 && e <= 1 && (this.s.alpha = e);
	}
	get globalCompositeOperation() {
		return this.s.op;
	}
	set globalCompositeOperation(e) {
		this.s.op = e;
	}
	get imageSmoothingEnabled() {
		return this.s.smooth;
	}
	set imageSmoothingEnabled(e) {
		this.s.smooth = !!e;
	}
	setLineDash(e) {
		this.s.dash = Array.isArray(e) ? e.slice() : [];
	}
	getLineDash() {
		return this.s.dash.slice();
	}
	getContextAttributes() {
		return {
			alpha: !this.isScreen,
			desynchronized: !1,
			colorSpace: "srgb",
			willReadFrequently: !1
		};
	}
	setTransform(e, t, n, r, i, a) {
		let o;
		o = typeof e == "object" && e ? [
			e.a ?? e.m11 ?? 1,
			e.b ?? e.m12 ?? 0,
			e.c ?? e.m21 ?? 0,
			e.d ?? e.m22 ?? 1,
			e.e ?? e.m41 ?? 0,
			e.f ?? e.m42 ?? 0
		] : e === void 0 ? [...X] : [
			e,
			t,
			n,
			r,
			i,
			a
		], ao(o) && (this.s.m = o);
	}
	resetTransform() {
		this.s.m = [...X];
	}
	transform(e, t, n, r, i, a) {
		let o = io(this.s.m, [
			e,
			t,
			n,
			r,
			i,
			a
		]);
		ao(o) && (this.s.m = o);
	}
	translate(e, t) {
		this.transform(1, 0, 0, 1, e, t);
	}
	scale(e, t) {
		this.transform(e, 0, 0, t, 0, 0);
	}
	rotate(e) {
		let t = Math.cos(e), n = Math.sin(e);
		this.transform(t, n, -n, t, 0, 0);
	}
	getTransform() {
		let [e, t, n, r, i, a] = this.s.m, o = globalThis.DOMMatrix;
		return o ? new o([
			e,
			t,
			n,
			r,
			i,
			a
		]) : {
			a: e,
			b: t,
			c: n,
			d: r,
			e: i,
			f: a,
			is2D: !0,
			isIdentity: e === 1 && t === 0 && n === 0 && r === 1 && i === 0 && a === 0
		};
	}
	beginPath() {
		this.path = [];
	}
	pathOp(e, t) {
		this.path.push({
			m: [...this.s.m],
			op: e,
			args: t
		});
	}
	clip(e, t) {
		let n = e && typeof e == "object" ? e : null, r = n ? t : e;
		if (!n) {
			let e = this.axisRect(this.path);
			if (e) {
				let t = this.s.scissor, n = Math.max(e.x, t ? t.x : -1e400), r = Math.max(e.y, t ? t.y : -1e400), i = Math.min(e.x + e.w, t ? t.x + t.w : 1e400), a = Math.min(e.y + e.h, t ? t.y + t.h : 1e400);
				this.s.scissor = {
					x: n,
					y: r,
					w: Math.max(0, i - n),
					h: Math.max(0, a - r)
				};
				return;
			}
		}
		this.s.clips = [...this.s.clips, {
			ops: n ? null : this.path.slice(),
			path2d: n,
			m: [...this.s.m],
			rule: r
		}];
	}
	axisRect(e) {
		let t = e.filter((e) => e.op !== "closePath");
		if (t.length !== 1 || t[0].op !== "rect") return null;
		let { m: n, args: r } = t[0];
		if (n[1] !== 0 || n[2] !== 0) return null;
		let [i, a, o, s] = r, c = n[0] * i + n[4], l = n[0] * (i + o) + n[4], u = n[3] * a + n[5], d = n[3] * (a + s) + n[5];
		return {
			x: Math.min(c, l),
			y: Math.min(u, d),
			w: Math.abs(l - c),
			h: Math.abs(d - u)
		};
	}
	isPointInPath(...e) {
		return this.withShadowPath((t) => t.isPointInPath(...e));
	}
	isPointInStroke(...e) {
		return this.withShadowPath((t) => t.isPointInStroke(...e));
	}
	measureText(e) {
		let t = this.ensureShadow();
		t.save(), this.applyProps(t);
		let n = t.measureText(e);
		return t.restore(), n;
	}
	blendFor(e) {
		return e === "source-over" ? "over" : e === "lighter" ? "add" : null;
	}
	shadowed() {
		let e = this.s.props;
		if (!e.shadowBlur && !e.shadowOffsetX && !e.shadowOffsetY) return !1;
		let t = to(e.shadowColor);
		return !t || t[3] > 0;
	}
	gpuOk() {
		return this.s.clips.length === 0 && this.s.props.filter === "none" && !this.shadowed();
	}
	drawImage(e, ...t) {
		this.dirty = !0;
		let n = this.blendFor(this.s.op);
		if (!n) return this.unsupported(`drawImage with ${this.s.op}`);
		if (!e) return;
		let r = this.hooks.layerOf(e), i = null, a, o;
		if (r) {
			if (r === this.canvas) return this.unsupported("drawImage of a layer onto itself");
			r.ctx2d.flush(), i = r.target.texture ?? null, a = r.width, o = r.height;
		} else [a, o] = oo(e);
		if (!a || !o) return;
		let s = 0, c = 0, l = a, u = o, d, f, p, m;
		if (t.length >= 8 ? [s, c, l, u, d, f, p, m] = t : t.length >= 4 ? [d, f, p, m] = t : ([d, f] = t, p = a, m = o), !l || !u || !p || !m) return;
		if (!this.gpuOk()) return r ? this.unsupported("layer drawn inside a clip/filter") : this.spill(n, (n) => n.drawImage(e, ...t));
		if (this.s.alpha <= 0) return;
		if (!i) {
			let t = e.tagName === "VIDEO", n = !t && typeof e.getContext == "function", r = t ? e.__maiFrame = (e.__maiFrame ?? 0) + 1 : n ? ua(e) : 0;
			if (!(i = this.gpu.texture(e, r, t))) return;
		}
		l < 0 && (s += l, l = -l), u < 0 && (c += u, u = -u);
		let h = this.s.alpha;
		this.quad(i, n, d, f, p, m, s / a, c / o, l / a, u / o, h, h, h, h);
	}
	fillRect(e, t, n, r) {
		this.dirty = !0;
		let i = this.blendFor(this.s.op);
		if (!i) return this.unsupported(`fillRect with ${this.s.op}`);
		let a = to(this.s.props.fillStyle);
		if (!a || !this.gpuOk()) return this.spill(i, (i) => i.fillRect(e, t, n, r));
		if (!n || !r) return;
		let o = a[3] * this.s.alpha;
		o <= 0 || this.quad(this.gpu.white(), i, e, t, n, r, 0, 0, 1, 1, a[0] * o, a[1] * o, a[2] * o, o);
	}
	clearRect(e, t, n, r) {
		if (n && r) {
			if (this.s.clips.length) return this.unsupported("clearRect inside a curved clip");
			this.quad(this.gpu.white(), "clear", e, t, n, r, 0, 0, 1, 1, 0, 0, 0, 0);
		}
	}
	strokeRect(e, t, n, r) {
		this.spillDraw((i) => i.strokeRect(e, t, n, r));
	}
	fill(...e) {
		this.spillDraw((t) => t.fill(...e), !0);
	}
	stroke(...e) {
		this.spillDraw((t) => t.stroke(...e), !0);
	}
	fillText(...e) {
		this.spillDraw((t) => t.fillText(...e));
	}
	strokeText(...e) {
		this.spillDraw((t) => t.strokeText(...e));
	}
	drawFocusIfNeeded() {}
	createLinearGradient(...e) {
		return this.ensureShadow().createLinearGradient(...e);
	}
	createRadialGradient(...e) {
		return this.ensureShadow().createRadialGradient(...e);
	}
	createConicGradient(...e) {
		return this.ensureShadow().createConicGradient(...e);
	}
	createPattern(e, t) {
		return this.hooks.layerOf(e) ? (this.unsupported("pattern from a GPU layer"), null) : this.ensureShadow().createPattern(e, t);
	}
	createImageData(...e) {
		return this.ensureShadow().createImageData(...e);
	}
	getImageData(e, t, n, r) {
		return this.unsupported("getImageData"), this.ensureShadow().createImageData(Math.max(1, n | 0), Math.max(1, r | 0));
	}
	putImageData() {
		this.unsupported("putImageData");
	}
	spillDraw(e, t = !1) {
		this.dirty = !0;
		let n = this.blendFor(this.s.op);
		if (!n) return this.unsupported(`2D drawing with ${this.s.op}`);
		this.spill(n, e, t);
	}
	unsupported(e) {
		let t = this.hooks.stats;
		t.unsupported.length < 20 && !t.unsupported.includes(e) && t.unsupported.push(e), this.hooks.onUnsupported(e);
	}
	quad(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		this.spillActive && this.endSpill();
		let m = this.canvas.target, h = this.canvas.width, g = this.canvas.height, _ = this.s.scissor, v = null;
		if (_) {
			let e = Math.max(0, Math.floor(_.x)), t = Math.max(0, Math.floor(_.y)), n = Math.min(h, Math.ceil(_.x + _.w)), r = Math.min(g, Math.ceil(_.y + _.h));
			if (n <= e || r <= t) return;
			(e > 0 || t > 0 || n < h || r < g) && (v = {
				x: e,
				y: t,
				w: n - e,
				h: r - t
			});
		}
		let y = this.s.smooth;
		if (this.count && (this.bTex !== e || this.bBlend !== t || this.bSmooth !== y || !co(this.bScissor, v)) && this.flushBatch(), this.count || (this.bTex = e, this.bBlend = t, this.bSmooth = y, this.bScissor = v), (this.count + 1) * 14 > this.data.length) {
			let e = new Float32Array(this.data.length * 2);
			e.set(this.data), this.data = e;
		}
		let b = this.s.m, x = b[0] * n + b[2] * r + b[4], S = b[1] * n + b[3] * r + b[5], C = b[0] * i, w = b[1] * i, T = b[2] * a, E = b[3] * a, D = 2 / (m.width || h), O = -2 / (m.height || g);
		e.flipY && (s = 1 - s, l = -l);
		let k = this.count * 14, A = this.data;
		A[k] = x * D - 1, A[k + 1] = S * O + 1, A[k + 2] = C * D, A[k + 3] = w * O, A[k + 4] = T * D, A[k + 5] = E * O, A[k + 6] = o, A[k + 7] = s, A[k + 8] = c, A[k + 9] = l, A[k + 10] = u, A[k + 11] = d, A[k + 12] = f, A[k + 13] = p, this.count++, this.hooks.stats.quads++;
	}
	flushBatch() {
		!this.count || !this.bTex || (this.gpu.draw(this.canvas.target, this.bTex, this.data, this.count, this.bBlend, this.bScissor, this.bSmooth), this.hooks.stats.draws++), this.count = 0;
	}
	flush() {
		this.spillActive && this.endSpill(), this.flushBatch();
	}
	ensureShadow() {
		let e = Math.max(1, this.canvas.width), t = Math.max(1, this.canvas.height);
		return this.shadow ? (this.shadow.width !== e || this.shadow.height !== t) && (this.shadow.width = e, this.shadow.height = t) : (this.shadow = this.hooks.makeCanvas(e, t), this.sctx = this.shadow.getContext("2d")), this.sctx;
	}
	applyProps(e) {
		let t = this.s.props;
		for (let n in t) try {
			e[n] = t[n];
		} catch {}
		e.setLineDash && e.setLineDash(this.s.dash), e.imageSmoothingEnabled = this.s.smooth;
	}
	replayPath(e, t) {
		e.beginPath();
		for (let n of t) e.setTransform(...n.m), ro.includes(n.op) && typeof e[n.op] == "function" && e[n.op](...n.args);
	}
	applyClips(e) {
		let t = this.s.scissor;
		t && (e.setTransform(1, 0, 0, 1, 0, 0), e.beginPath(), e.rect(t.x, t.y, t.w, t.h), e.clip());
		for (let t of this.s.clips) t.ops ? (this.replayPath(e, t.ops), e.setTransform(...t.m), t.rule ? e.clip(t.rule) : e.clip()) : (e.setTransform(...t.m), t.rule ? e.clip(t.path2d, t.rule) : e.clip(t.path2d));
	}
	withShadowPath(e) {
		let t = this.ensureShadow();
		t.save(), this.replayPath(t, this.path), t.setTransform(...this.s.m);
		let n = e(t);
		return t.restore(), n;
	}
	spill(e, t, n = !1) {
		this.flushBatch(), this.spillActive && this.spillBlend !== e && this.endSpill();
		let r = this.ensureShadow();
		this.spillActive = !0, this.spillBlend = e, r.save(), this.applyClips(r), n && this.replayPath(r, this.path), r.setTransform(...this.s.m), this.applyProps(r), r.globalAlpha = this.s.alpha, r.globalCompositeOperation = e === "add" ? "lighter" : "source-over";
		try {
			t(r);
		} finally {
			r.restore();
		}
		this.hooks.stats.spills++;
	}
	endSpill(e = !1) {
		if (!this.spillActive) return;
		this.spillActive = !1;
		let t = this.shadow;
		if (!t) return;
		if (!e) {
			this.spillVersion++;
			let e = this.gpu.texture(t, this.spillVersion, !0);
			if (this.hooks.stats.uploads++, e) {
				let t = this.s;
				this.s = {
					...t,
					m: [...X],
					scissor: null,
					smooth: !0
				}, this.quad(e, this.spillBlend, 0, 0, this.canvas.width, this.canvas.height, 0, 0, 1, 1, 1, 1, 1, 1), this.s = t, this.flushBatch();
			}
		}
		let n = this.sctx;
		n.save(), n.setTransform(1, 0, 0, 1, 0, 0), n.globalCompositeOperation = "source-over", n.clearRect(0, 0, t.width, t.height), n.restore();
	}
};
function co(e, t) {
	return e === t ? !0 : !e || !t ? !1 : e.x === t.x && e.y === t.y && e.w === t.w && e.h === t.h;
}
for (let e of ro) so.prototype[e] = function(...t) {
	this.pathOp(e, t);
};
// src/gpu/surface.ts
function Q() {
	return {
		quads: 0,
		draws: 0,
		spills: 0,
		uploads: 0,
		unsupported: []
	};
}
var lo = class {
	kind = "canvas2d";
	ctx;
	broken = null;
	stats = Q();
	constructor(e) {
		let t = e.getContext("2d", { alpha: !1 });
		if (!t) throw Error("Canvas 2D is not available");
		this.ctx = t;
	}
	createLayer(e, t) {
		let n = document.createElement("canvas");
		return n.width = e, n.height = t, n;
	}
	beginFrame() {}
	endFrame() {}
	destroy() {}
}, uo = class {
	visible;
	gpu;
	screen;
	kind;
	ctx;
	broken = null;
	stats = Q();
	off;
	constructor(e, t, n) {
		this.visible = e, this.gpu = t, this.screen = n, this.kind = t.kind === "webgpu" ? "webgpu" : "webgl2", this.off = document.createElement("canvas"), this.ctx = this.off.getContext("2d", { alpha: !1 });
	}
	createLayer(e, t) {
		let n = document.createElement("canvas");
		return n.width = e, n.height = t, n;
	}
	beginFrame() {
		(this.off.width !== this.visible.width || this.off.height !== this.visible.height) && (this.off.width = this.visible.width, this.off.height = this.visible.height), this.gpu.beginFrame();
	}
	endFrame() {
		let e = this.screen.ctx2d;
		e.setTransform(1, 0, 0, 1, 0, 0), e.drawImage(this.off, 0, 0), e.flush(), this.gpu.endFrame();
	}
	destroy() {
		this.gpu.destroy();
	}
}, $ = class {
	canvas;
	gpu;
	kind;
	ctx;
	broken = null;
	stats = Q();
	screen;
	hooks;
	layers = /* @__PURE__ */ new Set();
	constructor(e, t) {
		this.canvas = e, this.gpu = t, this.kind = t.kind === "webgpu" ? "webgpu" : "webgl2", this.hooks = {
			onUnsupported: (e) => {
				this.broken || (this.broken = e, console.warn(`[KuruMai] the GPU renderer cannot draw "${e}"; switching to Canvas 2D drawing`));
			},
			makeCanvas: (e, t) => {
				if (typeof OffscreenCanvas < "u") return new OffscreenCanvas(e, t);
				let n = document.createElement("canvas");
				return n.width = e, n.height = t, n;
			},
			layerOf: (e) => e instanceof Z ? e : null,
			stats: this.stats
		}, this.screen = new Z(t, e.width, e.height, this.hooks, !0), this.ctx = this.screen.getContext("2d");
	}
	createLayer(e, t) {
		let n = new Z(this.gpu, e, t, this.hooks);
		return this.layers.add(n), n;
	}
	beginFrame() {
		this.gpu.beginFrame();
	}
	endFrame() {
		this.screen.ctx2d.flush(), this.gpu.endFrame();
	}
	toCompat() {
		for (let e of this.layers) e.destroy();
		return this.layers.clear(), new uo(this.canvas, this.gpu, this.screen);
	}
	destroy() {
		this.gpu.destroy();
	}
};
async function es(e, t = "auto") {
	if (t === "canvas2d") return new lo(e);
	if (da(), (t === "auto" || t === "webgpu") && typeof navigator < "u" && navigator.gpu) try {
		let { WebGPUBackend: t } = await import("./webgpu-BYD389KQ.js");
		return new $(e, await t.create(e));
	} catch (e) {
		if (console.warn("[KuruMai] WebGPU unavailable, trying WebGL2", e), e?.contextCreated) throw Error("WebGPU failed to start on this canvas; reload the page or choose WebGL2");
	}
	try {
		let { WebGL2Backend: t } = await import("./webgl2-Crwt0u6N.js");
		return new $(e, new t(e));
	} catch (t) {
		return console.warn("[KuruMai] WebGL2 unavailable, using Canvas 2D", t), new lo(e);
	}
}
function ts(e) {
	return e instanceof $ ? e.toCompat() : e;
}
// src/player/player.ts
var ns = 15e3, rs = 3e4, is = {
	auto: 2,
	high: 3,
	balanced: 2,
	low: 1.25
}, as = {
	tapSpeed: 6.5,
	touchSpeed: 7,
	bgDim: .8,
	showBackground: !0,
	middleDisplay: "combo",
	showCombo: !0,
	comboHeader: "COMBO",
	showSensor: !1,
	showJudge: !0,
	showFastLate: !0,
	showEffects: !0,
	showSlideTrack: !0,
	render: {},
	answer: !0,
	noteSfx: !0,
	volumes: { ...le },
	offsetMs: 0,
	loop: !1,
	skin: "default",
	quality: "auto",
	showFps: !1,
	renderer: "auto",
	seekOnSelect: !1
}, os = class extends EventTarget {
	canvas;
	surface = null;
	surfaceJob;
	audio;
	assetsBase;
	settings;
	overlay;
	overlays = /* @__PURE__ */ new Set();
	data = l("&title=\n&first=0\n");
	chartText = "";
	diagnostics = [];
	compiled = null;
	scene = null;
	musicBuffer = null;
	background = null;
	video = null;
	loopStart = null;
	loopEnd = null;
	_playMode = "auto";
	session = null;
	results = null;
	skin = null;
	lastDraw = 0;
	diff = 0;
	raf = 0;
	dirty = !0;
	ready = !1;
	starting = !1;
	lastTimeupdate = 0;
	smoothTime = null;
	smoothLast = 0;
	lastCombo = -1;
	resizeObs = null;
	dpr = 1;
	renderScale = 1;
	perf = {
		last: 0,
		intervals: [],
		best: 1e3 / 60,
		good: 0,
		cooldown: 0,
		fps: 0,
		before: 0,
		locked: !1
	};
	destroyed = !1;
	readyPromise;
	sfxReady = null;
	videoUrl = null;
	renderErrors = 0;
	loadProgress = {
		done: 0,
		total: 0,
		key: "",
		startedAt: 0
	};
	drawError = null;
	onVisible = () => {
		if (document.visibilityState === "visible" && this.audio.isPlaying && this.audio.ctx.state !== "running") {
			let e = this.audio.now();
			this.audio.start(e, this.audio.playbackRate).catch(() => {});
		}
		this.invalidate();
	};
	loadError = null;
	constructor(e, t = {}) {
		super(), this.canvas = e, this.assetsBase = t.assetsBase ?? ue(), this.settings = {
			...as,
			...t.settings,
			volumes: {
				...le,
				...t.settings?.volumes
			}
		}, this.overlay = t.overlay, this.audio = new se(t.audioContext, this.settings.volumes), this.audio.userOffset = this.settings.offsetMs / 1e3;
		let n = t.surface ?? es;
		this.surfaceJob = Promise.resolve(n(e, this.settings.renderer ?? "auto")).then((e) => (this.surface = e, this.emit("renderer", { kind: e.kind }), this.invalidate(), e)), t.autoResize !== !1 && typeof ResizeObserver < "u" && (this.resizeObs = new ResizeObserver(() => this.fit()), this.resizeObs.observe(e)), this.fit(), this.readyPromise = this.initStage().catch((e) => this.failInit(e)), typeof document < "u" && document.addEventListener("visibilitychange", this.onVisible), this.loop();
	}
	get ctx() {
		return this.surface?.ctx ?? null;
	}
	get renderer() {
		return this.surface?.kind ?? null;
	}
	get isReady() {
		return this.ready;
	}
	retry() {
		return this.ready || this.destroyed || (this.loadError = null, rt(), this.emit("retry"), this.readyPromise = this.initStage().catch((e) => this.failInit(e))), this.readyPromise;
	}
	failInit(e) {
		this.loadError = e, this.invalidate(), this.fail(e);
	}
	async initStage() {
		if (typeof document > "u") return;
		let e = this.assetsBase, t = Date.now();
		this.loadProgress = {
			done: 0,
			total: 0,
			key: "",
			startedAt: t
		};
		let n = (e, n, r) => {
			this.loadProgress = {
				done: e,
				total: n,
				key: r,
				startedAt: t
			}, this.emit("loadprogress", { ...this.loadProgress }), this.invalidate();
		}, r = setInterval(() => this.ready || this.destroyed ? clearInterval(r) : this.invalidate(), 1e3), i = oe(e, {
			name: this.settings.skin,
			timeoutMs: ns,
			onProgress: n
		}), a = Promise.race([de(e), nt(1e4)]), o, s = new Promise((n, r) => {
			o = setTimeout(() => {
				let n = this.loadProgress;
				r(/* @__PURE__ */ Error(`Skin loading stopped at ${n.done}/${n.total || "?"} after ${Math.round((Date.now() - t) / 1e3)} s (last: ${n.key || "none"}). Assets path: ${e}`));
			}, rs);
		}), c;
		try {
			[c] = await Promise.race([Promise.all([i, a]), s]);
		} finally {
			clearTimeout(o), clearInterval(r);
		}
		if (this.destroyed) return;
		let l = [
			"tap",
			"hold",
			"star",
			"touch",
			"outline"
		].filter((e) => !c.get(e));
		if (l.length >= 3) throw rt(), Error(`Could not load the note skin (${l.join(", ")}). Check the connection or the assets path: ${this.assetsBase}`);
		await this.surfaceJob, this.destroyed || (this.skin = c, this.ready = !0, this.loadError = null, this.invalidate(), this.emit("ready"));
	}
	get sprites() {
		let e = this.skin;
		return e ? { get: (t) => e.get(t) } : null;
	}
	whenReady() {
		return this.readyPromise;
	}
	async load(e) {
		try {
			let t = e.files, n = e.maidata ?? t?.maidata;
			n !== void 0 && (this.data = typeof n == "string" ? l(n) : n);
			let r = e.audio === void 0 ? t ? t.audio ?? null : void 0 : e.audio, i = e.background === void 0 ? t ? t.background ?? null : void 0 : e.background, a = e.video === void 0 ? t ? t.video ?? null : void 0 : e.video, o = [];
			r !== void 0 && o.push(this.setAudio(r)), i !== void 0 && o.push(this.setBackground(i)), a !== void 0 && this.setVideo(a), this.pause();
			let s = e.difficulty, c = this.data.difficulties.map((e) => e.index);
			this.diff = s !== void 0 && c.includes(s) ? s : c.includes(5) ? 5 : c[c.length - 1] ?? 5, this.recompile(!0), await Promise.all(o), this.seek(this.startTime), this.emit("load");
		} catch (e) {
			throw this.fail(e), e;
		}
	}
	async setAudio(e) {
		if (e === null) this.musicBuffer = null;
		else if (e instanceof AudioBuffer) this.musicBuffer = e;
		else {
			this.emit("loadprogress", {
				done: 0,
				total: 0,
				key: "__audio__",
				startedAt: Date.now()
			});
			let t = typeof e == "string" ? await (await fetch(e)).arrayBuffer() : e instanceof Blob ? await e.arrayBuffer() : e.slice(0);
			this.musicBuffer = await this.audio.ctx.decodeAudioData(t);
		}
		this.audio.music = this.musicBuffer, this.emit("change", { what: "audio" }), this.invalidate();
	}
	async setBackground(e) {
		this.background = e === null ? null : await tt(e), this.invalidate();
	}
	setVideo(e) {
		if (this.videoUrl && URL.revokeObjectURL(this.videoUrl), this.videoUrl = null, this.video && (this.video.src = ""), this.video = null, e === null || typeof document > "u") return;
		let t = document.createElement("video");
		t.muted = !0, t.playsInline = !0, t.preload = "auto", t.crossOrigin = "anonymous", t.src = typeof e == "string" ? e : this.videoUrl = URL.createObjectURL(e), t.addEventListener("loadedmetadata", () => {
			t.width = t.videoWidth, t.height = t.videoHeight, this.syncVideo(!0), this.invalidate();
		}), t.addEventListener("seeked", () => this.invalidate()), this.video = t;
	}
	getMaidata() {
		return ne(this.data);
	}
	setMaidata(e) {
		this.data = typeof e == "string" ? l(e) : e, this.data.difficulties.some((e) => e.index === this.diff) || (this.diff = this.data.difficulties[0]?.index ?? 5), this.recompile(!1);
	}
	get difficulty() {
		return this.diff;
	}
	set difficulty(e) {
		e !== this.diff && (this.diff = e, this.recompile(!1));
	}
	get chart() {
		return this.chartText;
	}
	set chart(e) {
		this.data = t(this.data, `inote_${this.diff}`, e), this.recompile(!1);
	}
	setChartModel(e, n) {
		this.data = t(this.data, `inote_${this.diff}`, n), this.chartText = n, this.diagnostics = [], this.compiled = u(e), this.audio.first = this.data.first, this.rebuildScene(), this.emit("change", { what: "chart" });
	}
	setField(e, n) {
		this.data = t(this.data, e, n), e === "first" && (this.audio.first = this.data.first), (e === "first" || e === "clock_count") && this.rebuildScene(), this.invalidate(), this.emit("change", {
			what: "meta",
			key: e
		});
	}
	updateSettings(e) {
		let t = this.settings;
		if (this.settings = {
			...t,
			...e,
			volumes: {
				...t.volumes,
				...e.volumes
			}
		}, this.audio.setVolumes(this.settings.volumes), this.audio.userOffset = this.settings.offsetMs / 1e3, e.skin !== void 0 && e.skin !== t.skin && this.skin) {
			let e = this.settings.skin;
			oe(this.assetsBase, {
				name: e,
				timeoutMs: ns
			}).then((t) => {
				this.settings.skin !== e || this.destroyed || (this.skin = t, this.invalidate(), this.emit("change", { what: "skin" }));
			}).catch((e) => this.fail(e));
		}
		e.renderer !== void 0 && e.renderer !== t.renderer && this.switchRenderer(e.renderer), e.quality !== void 0 && e.quality !== t.quality && (this.renderScale = 1, this.perf.cooldown = 1, this.perf.locked = !1, this.perf.before = 0, this.fit()), e.tapSpeed !== void 0 || e.touchSpeed !== void 0 ? this.rebuildScene() : (e.answer !== void 0 || e.noteSfx !== void 0) && this.audio.setPlan(this.plan()), this.invalidate(), this.emit("change", { what: "settings" });
	}
	recompile(e) {
		let t = this.data.difficulties.find((e) => e.index === this.diff);
		this.chartText = t?.text ?? "";
		let { chart: n, diagnostics: r } = s(this.chartText);
		this.diagnostics = r, this.compiled = u(n), this.audio.first = this.data.first, this.rebuildScene(), e || this.emit("change", { what: "chart" });
	}
	rebuildScene() {
		if (!this.compiled) return;
		let e = Number(a(this.data.fields, "clock_count"));
		this.scene = rr(this.compiled, {
			tapSpeed: this.settings.tapSpeed,
			touchSpeed: this.settings.touchSpeed,
			clockCount: Number.isFinite(e) && e >= 0 ? e : 4
		}), this._playMode === "play" && this.initSession(), this.audio.setPlan(this.plan()), this.lastCombo = -1, this.invalidate();
	}
	plan() {
		return this.scene ? et(this.scene.sfx, {
			answer: this.settings.answer,
			notes: this._playMode !== "play" && this.settings.noteSfx
		}) : [];
	}
	get playMode() {
		return this._playMode;
	}
	set playMode(e) {
		this.setPlayMode(e);
	}
	setPlayMode(e, t) {
		(e !== this._playMode || t !== void 0) && (this._playMode = e, this.results = null, e === "play" ? this.initSession(t) : this.session = null, this.audio.setPlan(this.plan()), this.invalidate(), this.emit("change", {
			what: "playMode",
			playMode: e
		}));
	}
	resetSession(e) {
		this.results = null, this._playMode === "play" && this.initSession(e), this.invalidate(), this.emit("change", { what: "results" });
	}
	clearResults() {
		this.results && (this.results = null, this.emit("change", { what: "results" }));
	}
	initSession(e) {
		this.compiled ? (this.session = new x(this.compiled, {
			onSfx: (e) => {
				this.settings.noteSfx && this.audio.playSfx(e);
			},
			onJudge: (e, t) => {
				this.emit("judge", {
					result: e,
					stats: t,
					combo: t.combo,
					total: t.total,
					time: e.time
				});
			},
			onFinish: () => {}
		}), e !== void 0 && this.session.skipBefore(e)) : this.session = null;
	}
	pressKey(e) {
		this._playMode === "play" && this.session && (this.session.pressKey(e, this.audio.now()), this.invalidate());
	}
	releaseKey(e) {
		this._playMode === "play" && this.session && (this.session.releaseKey(e), this.invalidate());
	}
	activateSensor(e) {
		this._playMode === "play" && this.session && (this.session.activateSensor(e, this.audio.now()), this.invalidate());
	}
	setActiveSensors(e) {
		this._playMode === "play" && this.session && (this.session.setActiveSensors(e, this.audio.now()), this.invalidate());
	}
	get startTime() {
		return this.scene ? this.scene.startTime : 0;
	}
	get duration() {
		let e = this.compiled ? this.compiled.endTime + 1.5 : 0, t = this.musicBuffer ? this.musicBuffer.duration - this.data.first : 0;
		return Math.max(e, t, 1);
	}
	get currentTime() {
		return this.audio.now();
	}
	get displayTime() {
		return this.smoothTime ?? this.audio.now();
	}
	set currentTime(e) {
		this.seek(e);
	}
	get paused() {
		return !this.audio.isPlaying;
	}
	get playbackRate() {
		return this.audio.playbackRate;
	}
	set playbackRate(e) {
		e = Math.max(.1, Math.min(4, e)), this.audio.setRate(e), this.video && (this.video.playbackRate = e), this.emit("change", { what: "rate" });
	}
	async play() {
		if (!(this.audio.isPlaying || this.starting)) {
			this.starting = !0, this.emit("starting", { starting: !0 });
			try {
				this.audio.ctx.state !== "running" && this.audio.ctx.resume().catch(() => {}), this.sfxReady ||= ce(this.audio.ctx, this.assetsBase).then((e) => {
					this.audio.sfx = e;
				}).catch(() => {
					this.sfxReady = null;
				});
				let e = this.audio.now();
				e >= this.duration - .05 && (e = this.startTime), await this.audio.start(e), this.syncVideo(!0), this.emit("play"), this.loop();
			} finally {
				this.starting = !1, this.emit("starting", { starting: !1 });
			}
		}
	}
	pause() {
		this.audio.isPlaying && (this.audio.pause(), this.video?.pause(), this.invalidate(), this.emit("pause"));
	}
	toggle() {
		return this.audio.isPlaying ? (this.pause(), Promise.resolve()) : this.play();
	}
	stop() {
		this.pause(), this.seek(this.startTime);
	}
	seek(e) {
		e = Math.max(this.startTime, Math.min(this.duration, e)), this.smoothTime = null, this.audio.seek(e), this.syncVideo(!0), this.lastCombo = -1, this.invalidate(), this.emit("seek", { time: e });
	}
	seekSmooth(e) {
		e = Math.max(this.startTime, Math.min(this.duration, e)), this.smoothTime === null && (this.smoothTime = this.audio.now(), this.smoothLast = typeof performance < "u" ? performance.now() : Date.now()), this.audio.seek(e), this.syncVideo(!1), this.lastCombo = -1, this.invalidate(), this.emit("seek", { time: e });
	}
	state() {
		let e = this.audio.now();
		return {
			ready: this.ready,
			playing: this.audio.isPlaying,
			time: e,
			start: this.startTime,
			duration: this.duration,
			rate: this.audio.playbackRate,
			difficulty: this.diff,
			combo: this.scene ? W(this.scene, e) : 0,
			total: this.compiled?.totals.all ?? 0
		};
	}
	invalidate() {
		this.dirty = !0, this.loop();
	}
	fit() {
		let e = this.canvas, t = this.settings.quality ?? "auto", n = Math.max(.5, Math.min(typeof devicePixelRatio == "number" ? devicePixelRatio : 1, is[t] ?? 2) * (t === "auto" ? this.renderScale : 1)), r = Math.max(1, Math.round((e.clientWidth || e.width) * n)), i = Math.max(1, Math.round((e.clientHeight || e.height) * n));
		e.clientWidth && (e.width !== r || e.height !== i) && (e.width = r, e.height = i), this.dpr = e.clientWidth ? n : 1, this.invalidate();
	}
	get stats() {
		return {
			fps: this.perf.fps,
			renderScale: this.settings.quality === "auto" ? this.renderScale : 1,
			dpr: this.dpr,
			width: this.canvas.width,
			height: this.canvas.height,
			renderer: this.renderer,
			gpu: this.surface ? {
				...this.surface.stats,
				unsupported: this.surface.stats.unsupported.slice()
			} : null
		};
	}
	trackFrame(e) {
		let t = this.perf;
		if (t.last) {
			let n = e - t.last;
			n > 0 && n < 250 && t.intervals.push(n);
		}
		if (t.last = e, t.intervals.length < 45) return;
		let n = t.intervals.slice().sort((e, t) => e - t);
		t.intervals.length = 0;
		let r = n[n.length >> 1], i = n[Math.floor(n.length * .1)];
		if (t.best = Math.max(6.5, Math.min(t.best, i)), t.fps = Math.round(1e3 / r), this.settings.quality === "auto") {
			if (t.cooldown > 0) t.cooldown--;
			else {
				if (t.before) {
					let e = r < t.before * .9;
					if (t.before = 0, !e) {
						t.locked = !0, this.renderScale = Math.min(1, +(this.renderScale + .15).toFixed(2)), this.fit(), this.emit("quality", this.stats);
						return;
					}
				}
				r > t.best * 1.35 && this.renderScale > .5 && !t.locked ? (t.before = r, this.renderScale = Math.max(.5, +(this.renderScale - .15).toFixed(2)), t.good = 0, t.cooldown = 1, this.fit(), this.emit("quality", this.stats)) : r < t.best * 1.1 ? ++t.good >= 8 && this.renderScale < 1 && (this.renderScale = Math.min(1, +(this.renderScale + .1).toFixed(2)), t.good = 0, t.cooldown = 4, this.fit(), this.emit("quality", this.stats)) : t.good = 0;
			}
		}
	}
	drawFps(e) {
		let t = this.stats, n = Math.max(11, Math.round(12 * this.dpr));
		e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.font = `${n}px ui-monospace, monospace`, e.textBaseline = "top";
		let r = {
			webgpu: "WebGPU",
			webgl2: "WebGL2",
			canvas2d: "2D"
		}[t.renderer ?? "canvas2d"] ?? "", i = `${t.fps || "–"} fps · ${r} · ${t.width}×${t.height}${t.renderScale < 1 ? ` · ${Math.round(t.renderScale * 100)}%` : ""}`, a = e.measureText(i).width;
		e.fillStyle = "rgba(0,0,0,.55)", e.fillRect(4 * this.dpr, 4 * this.dpr, a + 12 * this.dpr, n + 8 * this.dpr), e.fillStyle = "#cfcfcf", e.fillText(i, 10 * this.dpr, 8 * this.dpr), e.restore();
	}
	useFallback() {
		let e = this.surface;
		if (!e) return;
		let t = ts(e);
		t !== e && (this.surface = t, this.emit("renderer", {
			kind: t.kind,
			fallback: e.broken
		}), this.invalidate());
	}
	switchRenderer(e) {
		let t = this.surface;
		if (t && e === "canvas2d" && t.kind !== "canvas2d") {
			let e = ts(t);
			e !== t && (this.surface = e, this.emit("renderer", { kind: e.kind }), this.invalidate());
		}
	}
	view() {
		let { width: e, height: t } = this.canvas, n = Math.min(e, t);
		return {
			x: Math.round((e - n) / 2),
			y: Math.round((t - n) / 2),
			size: n,
			unit: cs(n, this.stagePlayfieldScale())
		};
	}
	stagePlayfieldScale() {
		let e = this.settings.render.playfieldScale;
		return typeof e == "number" && e > 0 ? e : ss;
	}
	drawTo(e, t, n, r, i, a = this.currentBackground(), o = {}) {
		e.fillStyle = "#000", e.fillRect(n, r, i, i);
		let s = i * M(this.stagePlayfieldScale(), .3, 1), c = M(this.settings.bgDim, 0, 1);
		if (a && this.settings.showBackground && c < 1) {
			let o = 1 - c;
			if (t < 0 && this.scene) {
				let e = Math.min(this.scene.firstClock, -.25);
				o = t <= e ? 0 : M((t - e) / .25, 0, 1) * (1 - c);
			}
			if (o > 0 && a.width > 0 && a.height > 0) {
				let t = n + i / 2, c = r + i / 2, l = 5.32 / 10.8 * s, u = l * 2, d = Math.max(u / a.width, u / a.height), f = a.width * d, p = a.height * d;
				e.save(), e.beginPath(), e.arc(t, c, l, 0, Math.PI * 2), e.clip(), e.drawImage(a, t - f / 2, c - p / 2, f, p), e.fillStyle = `rgba(0,0,0,${1 - o})`, e.fillRect(t - l, c - l, u, u), e.restore();
			}
		}
		let l = this.scene, u = this.skin;
		if (!l || !u || i < 2) return;
		let d = this.settings;
		try {
			dr(e, l, u, t, {
				x: n + (i - s) / 2,
				y: r + (i - s) / 2,
				size: s,
				drawBackground: !1,
				middle: d.showCombo ? d.middleDisplay : "none",
				comboHeader: d.comboHeader,
				font: "\"MaiInter\", Inter, system-ui, sans-serif",
				showSensor: d.showSensor,
				showJudge: d.showJudge,
				showFastLate: d.showFastLate,
				showEffects: d.showEffects,
				showSlideTrack: d.showSlideTrack,
				live: this._playMode === "play" ? this.session?.liveState() : void 0
			});
		} catch (e) {
			this.renderErrors++ < 3 && console.error("[KuruMai] frame render failed", e), this.noteDrawError(e);
		}
	}
	currentBackground() {
		let e = this.video;
		return e && e.readyState >= 2 && e.videoWidth ? e : this.background;
	}
	loop() {
		this.raf || this.destroyed || typeof requestAnimationFrame > "u" || (this.raf = requestAnimationFrame(() => {
			this.raf = 0, this.tick();
		}));
	}
	drawLoadStatus(e, t) {
		let n = this.loadProgress, r = n.startedAt ? Math.floor((Date.now() - n.startedAt) / 1e3) : 0, i = this.loadError ? String(this.loadError?.message ?? this.loadError) : "";
		if (!i && r < 2) return;
		let a = i ? ["Could not load the playfield", ...us(i, 46)] : [`Loading skin ${n.done}${n.total ? " / " + n.total : ""} · ${r} s`, n.key ? `last: ${n.key}` : ""], o = Math.max(11, Math.round(t.size / 36));
		e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.font = `${o}px ui-monospace, monospace`, e.textAlign = "center", e.textBaseline = "middle", e.fillStyle = i ? "#f5a524" : "#8f8f8f";
		let s = t.x + t.size / 2, c = t.y + t.size * .62;
		a.filter(Boolean).forEach((t, n) => e.fillText(t, s, c + n * o * 1.5)), e.restore();
	}
	noteDrawError(e) {
		let t = String(e?.message ?? e);
		t !== this.drawError && (this.drawError = t, this.emit("drawerror", {
			error: e,
			message: t
		}));
	}
	tick() {
		try {
			this.tickInner();
		} catch (e) {
			console.error("[KuruMai] frame failed", e), this.noteDrawError(e), this.audio.isPlaying && this.loop();
		}
	}
	tickInner() {
		let e = this.audio.isPlaying, t = this.audio.now();
		e && (this.settings.loop && this.loopStart !== null && this.loopEnd !== null && this.loopEnd > this.loopStart && t >= this.loopEnd ? (this.seek(this.loopStart), t = this.loopStart) : t >= this.duration && (this._playMode === "play" && this.session && (this.session.update(t + 1), this.results = this.session.stats(), this.emit("results", this.results), this.emit("change", { what: "results" })), this.audio.pause(), this.audio.seek(this.duration), this.video?.pause(), this.emit("pause"), this.emit("ended"), t = this.duration), this._playMode === "play" && this.session && this.audio.isPlaying && this.session.update(t), this.syncVideo(!1));
		let n = performance.now(), r = t;
		if (this.smoothTime !== null) {
			let i = this.smoothLast ? Math.min(.05, Math.max(.001, (n - this.smoothLast) / 1e3)) : 1 / 60;
			this.smoothLast = n;
			let a = t - this.smoothTime;
			Math.abs(a) < 6e-4 ? (this.smoothTime = null, r = t) : (this.smoothTime += a * (1 - Math.exp(-(e ? 48 : 44) * i)), r = this.smoothTime);
		}
		let i = this.surface;
		if (i && (e || this.dirty || this.smoothTime !== null)) {
			this.dirty = !1;
			let a = i.ctx, { width: o, height: s } = this.canvas;
			i.beginFrame(), a.setTransform(1, 0, 0, 1, 0, 0), a.fillStyle = "#000", a.fillRect(0, 0, o, s);
			let c = this.view();
			e ? this.trackFrame(n) : this.perf.last = 0;
			let l = e && this.lastDraw ? Math.min(.1, (n - this.lastDraw) / 1e3 * this.audio.playbackRate) : 0;
			this.lastDraw = e ? n : 0, this.drawTo(a, r, c.x, c.y, c.size, this.currentBackground(), {
				playing: e,
				dt: l
			}), this.ready || this.drawLoadStatus(a, c), this.overlay && (a.save(), this.overlay(a, {
				...c,
				time: r,
				dpr: this.dpr
			}), a.restore());
			for (let e of this.overlays) {
				a.save();
				try {
					e(a, {
						...c,
						time: r,
						dpr: this.dpr
					});
				} catch (e) {
					console.error("[KuruMai] overlay failed", e);
				}
				a.restore();
			}
			if (this.settings.showFps && this.drawFps(a), i.endFrame(), i.broken && this.useFallback(), this.emit("frame", { time: r }), (!e || n - this.lastTimeupdate > 66) && (this.lastTimeupdate = n, this.emit("timeupdate", { time: t })), this.scene && e) {
				let e = W(this.scene, t);
				this.lastCombo >= 0 && e > this.lastCombo && this.emit("judge", {
					combo: e,
					total: this.compiled?.totals.all ?? 0,
					time: t
				}), this.lastCombo = e;
			}
		}
		(this.audio.isPlaying || this.smoothTime !== null) && this.loop();
	}
	syncVideo(e) {
		let t = this.video;
		if (!t || t.readyState < 1) return;
		let n = this.audio.now() + this.data.first, r = this.audio.isPlaying && n >= 0 && n < (t.duration || 1e400);
		if (e || Math.abs(t.currentTime - Math.max(0, n)) > .12) try {
			t.currentTime = Math.max(0, Math.min(t.duration || 0, n));
		} catch {}
		t.playbackRate = this.audio.playbackRate, r && t.paused ? t.play().catch(() => {}) : !r && !t.paused && t.pause();
	}
	emit(e, t) {
		this.dispatchEvent(new CustomEvent(e, { detail: t }));
	}
	fail(e) {
		this.emit("error", { error: e });
	}
	destroy() {
		this.destroyed = !0, this.raf && cancelAnimationFrame(this.raf), typeof document < "u" && document.removeEventListener("visibilitychange", this.onVisible), this.resizeObs?.disconnect(), this.audio.dispose(), this.setVideo(null), this.surface?.destroy();
	}
}, ss = .98, cs = (e, t) => e * t / 10.8;
function ls(e, t) {
	return new os(e, t);
}
function us(e, t) {
	let n = [], r = "";
	for (let i of e.split(/(?<=[ /])/)) for ((r + i).length > t && r && (n.push(r.trimEnd()), r = ""), r += i; r.length > t;) n.push(r.slice(0, t)), r = r.slice(t);
	return r && n.push(r.trimEnd()), n.slice(0, 8);
}
// src/ui/Help.tsx
var ds = [
	["Space / K", "kPlay"],
	["← → / J L", "kSeek5"],
	["Shift + ← →", "kSeek1"],
	[", .", "kFrame"],
	["[ ]", "kRate"],
	["0 – 9", "kPercent"],
	["Home / End", "kEnds"],
	["M", "kMute"],
	["F", "fullscreen"],
	["?", "shortcuts"]
], ec = [
	["Q W E R T Y", "kTools"],
	["1 – 8", "kRingKeys"],
	["B / X / F / `", "kFlags"],
	["← →", "kStep"],
	["Shift + ← →", "kStepMeasure"],
	["↑ ↓", "kGroups"],
	["Alt + ← →", "kMoveNotes"],
	["Alt + ↑ ↓  ·  < >", "kRotate"],
	["M / Shift + M", "kMirror"],
	["[ ]", "kDivisor"],
	["Ctrl + Z / Ctrl + Y", "kUndo"],
	["Ctrl + C / X / V / D", "kClipboard"],
	["Ctrl + A", "selectAll"],
	["Delete", "delete"],
	["P", "testPlay"],
	["Esc", "kEscape"]
], tc = [
	["tapOnce", "gToggleControls"],
	["tapTwiceSide", "kSeek5"],
	["holdPress", "gHold2x"],
	["dragSideways", "gScrub"]
], nc = [
	["pinch", "gZoom"],
	["twoFingerTap", "kUndo"],
	["dragEmpty", "gPan"],
	["dragNoteEnd", "gResize"],
	["longPress", "gRingMenu"]
];
function rc({ mode: t, onClose: r }) {
	let i = t !== "player", a = typeof matchMedia < "u" && matchMedia("(pointer: coarse)").matches, o = (t, r, i = !1) => /* @__PURE__ */ n("div", {
		class: "keys-sec",
		children: [/* @__PURE__ */ n("div", {
			class: "menu-label",
			children: e(t)
		}), r.map(([t, r]) => /* @__PURE__ */ n("div", {
			class: "keys-row",
			children: [/* @__PURE__ */ n("span", { children: e(r) }), i ? /* @__PURE__ */ n("span", {
				class: "gesture",
				children: e(t)
			}) : /* @__PURE__ */ n("kbd", { children: t })]
		}))]
	}), s = o("gestures", i ? nc : tc, !0);
	return /* @__PURE__ */ n(ee, {
		title: e("shortcuts"),
		onClose: r,
		width: 560,
		children: /* @__PURE__ */ n("div", {
			class: "keys",
			children: [
				a && s,
				i && o("editing", ec),
				o("playback", ds.filter(([, e]) => !i || e !== "kPercent" && e !== "kRate")),
				!a && s
			]
		})
	});
}
var ic = [
	{
		target: "[data-tour=\"stage\"]",
		title: "tourRingTitle",
		body: "tourRing"
	},
	{
		target: "[data-tour=\"tools\"]",
		title: "tourToolsTitle",
		body: "tourTools"
	},
	{
		target: "[data-tour=\"timeline\"], .timeline",
		title: "tourTimelineTitle",
		body: "tourTimeline"
	},
	{
		target: "[data-tour=\"transport\"] .transport",
		title: "tourTransportTitle",
		body: "tourTransport"
	},
	{
		target: "[data-tour=\"test\"]",
		title: "testPlay",
		body: "tourTest"
	},
	{
		target: "[data-tour=\"layout\"]",
		title: "tourLayoutTitle",
		body: "tourLayout"
	},
	{
		target: "[data-tour=\"side\"]",
		title: "tourSideTitle",
		body: "tourSide"
	},
	{
		target: "[data-tour=\"help\"]",
		title: "help",
		body: "tourHelp"
	}
], ac = (e) => {
	if (!e) return !1;
	let t = e.getBoundingClientRect();
	return t.width > 4 && t.height > 4;
};
function oc({ steps: t, onDone: r }) {
	let i = v(null), [a, o] = E(0), [s, c] = E(null), [l, u] = E([]);
	A(() => {
		let e = i.current?.getRootNode();
		if (!e) return;
		let n = t.filter((t) => ac(e.querySelector(t.target)));
		n.length ? u(n) : r();
	}, []);
	let d = l[a];
	A(() => {
		let e = i.current;
		if (!e || !d) return;
		let t = () => {
			let t = e.getRootNode().querySelector(d.target), n = e.parentElement.getBoundingClientRect();
			if (!ac(t)) return c(null);
			let r = t.getBoundingClientRect();
			c({
				x: r.left - n.left - 6,
				y: r.top - n.top - 6,
				w: r.width + 12,
				h: r.height + 12,
				W: n.width,
				H: n.height
			});
		};
		t();
		let n = new ResizeObserver(t);
		return n.observe(e.parentElement), () => n.disconnect();
	}, [d]), b(() => {
		let e = (e) => {
			if (e.key === "Escape") r();
			else if (e.key === "ArrowRight" || e.key === "Enter") f();
			else if (e.key === "ArrowLeft") o((e) => Math.max(0, e - 1));
			else return;
			e.preventDefault(), e.stopPropagation();
		};
		return addEventListener("keydown", e, !0), () => removeEventListener("keydown", e, !0);
	});
	let f = () => a + 1 >= l.length ? r() : o(a + 1);
	if (!l.length) return /* @__PURE__ */ n("div", { ref: i });
	let p = Math.min(320, (s?.W ?? 360) - 24), m = { width: p };
	if (s) {
		let e = Math.max(12, Math.min(s.W - p - 12, s.x + s.w / 2 - p / 2));
		m = s.y + s.h + 180 < s.H ? {
			...m,
			left: e,
			top: s.y + s.h + 10
		} : s.y > 190 ? {
			...m,
			left: e,
			bottom: s.H - s.y + 10
		} : {
			...m,
			left: (s.W - p) / 2,
			top: Math.max(12, s.H / 2 - 90)
		};
	}
	return /* @__PURE__ */ n("div", {
		class: "tour",
		ref: i,
		role: "dialog",
		"aria-modal": "true",
		"aria-label": e("tour"),
		children: [
			/* @__PURE__ */ n("div", {
				class: "tour-catch" + (s ? "" : " dim"),
				onClick: f
			}),
			s && /* @__PURE__ */ n("div", {
				class: "tour-hole",
				style: {
					left: s.x,
					top: s.y,
					width: s.w,
					height: s.h
				}
			}),
			/* @__PURE__ */ n("div", {
				class: "tour-card",
				style: m,
				children: [
					/* @__PURE__ */ n("div", {
						class: "tour-count",
						children: [
							a + 1,
							" / ",
							l.length
						]
					}),
					/* @__PURE__ */ n("b", { children: e(d.title) }),
					/* @__PURE__ */ n("p", { children: e(d.body) }),
					/* @__PURE__ */ n("div", {
						class: "row",
						children: [
							/* @__PURE__ */ n("button", {
								class: "btn sm",
								onClick: r,
								children: e("tourSkip")
							}),
							/* @__PURE__ */ n("span", { class: "grow" }),
							a > 0 && /* @__PURE__ */ n("button", {
								class: "btn sm",
								onClick: () => o(a - 1),
								children: e("tourBack")
							}),
							/* @__PURE__ */ n("button", {
								class: "btn sm fill",
								onClick: f,
								children: a + 1 >= l.length ? e("tourDone") : e("tourNext")
							})
						]
					})
				]
			}, a)
		]
	});
}
// src/ui/theme.ts
var sc = "\n:host {\n  --bg: #000;\n  --s1: #000;\n  --s2: #171717;\n  --s3: #212121;\n  --s4: #2a2a2a;\n  --border: #242424;\n  --border-strong: #363636;\n  --text: #f2f2f2;\n  --text-2: #a6a6a6;\n  --text-3: #6f6f6f;\n  --accent: #f2f2f2;\n  --accent-text: #000;\n  --link: #5b9bff;\n  --green: #10a37f;\n  --red: #f15b5b;\n  --amber: #f5b544;\n  --r: 14px;\n  --r-sm: 10px;\n  --ease: cubic-bezier(.16, 1, .3, 1);\n  --font: ui-sans-serif, -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"MaiInter\", Inter, \"Segoe UI\", \"Noto Sans TC\", \"PingFang TC\", \"Microsoft JhengHei\", \"Noto Sans JP\", sans-serif;\n  --mono: \"ShareTechMono\", ui-monospace, \"SF Mono\", Menlo, Consolas, monospace;\n  --hit: 36px;\n  display: block;\n  position: relative;\n  box-sizing: border-box;\n  background: var(--bg);\n  color: var(--text);\n  font: 400 14px/1.5 var(--font);\n  -webkit-font-smoothing: antialiased;\n  container-type: size;\n  container-name: mc;\n  overflow: hidden;\n  border-radius: var(--mc-radius, 0);\n  -webkit-tap-highlight-color: transparent;\n  user-select: none;\n  -webkit-user-select: none;\n  -webkit-touch-callout: none;\n  touch-action: manipulation;\n}\n:host([mode=\"player\"]) { aspect-ratio: 1 / 1; }\n:host(:not([mode=\"player\"])) { min-height: 520px; height: var(--mc-height, 720px); }\n:host([hidden]) { display: none; }\n@media (pointer: coarse) { :host { --hit: 44px; } }\n*, *::before, *::after { box-sizing: border-box; }\nbutton, input, select, textarea { font: inherit; color: inherit; }\nbutton { cursor: pointer; }\n:focus-visible { outline: 2px solid var(--link); outline-offset: 1px; }\n.root { position: absolute; inset: 0; display: flex; flex-direction: column; }\n::-webkit-scrollbar { width: 10px; height: 10px; }\n::-webkit-scrollbar-thumb { background: #2b2b2b; border-radius: 5px; border: 3px solid transparent; background-clip: padding-box; }\n::-webkit-scrollbar-track { background: transparent; }\n\n/* ---------- buttons ---------- */\n.btn {\n  display: inline-flex; align-items: center; justify-content: center; gap: 8px;\n  height: var(--hit); min-width: var(--hit); padding: 0 14px;\n  border: 0; border-radius: 999px; background: transparent; color: var(--text);\n  transition: background .18s var(--ease), color .18s var(--ease), opacity .18s var(--ease), transform .18s var(--ease), border-color .18s var(--ease);\n  white-space: nowrap; font-size: 14px;\n}\n@media (hover: hover) { .btn:hover { background: var(--s3); } }\n.btn:active { background: var(--s4); }\n@media (hover: none) { .btn.icon:active { color: var(--text); } }\n.btn[disabled] { opacity: .35; pointer-events: none; }\n.btn.icon { padding: 0; width: var(--hit); color: var(--text-2); }\n@media (hover: hover) { .btn.icon:hover { color: var(--text); } }\n.btn.fill { background: var(--s2); }\n@media (hover: hover) { .btn.fill:hover { background: var(--s3); } }\n.btn.primary { background: var(--accent); color: var(--accent-text); font-weight: 500; }\n@media (hover: hover) { .btn.primary:hover { background: #d9d9d9; } }\n.btn.outline { box-shadow: inset 0 0 0 1px var(--border-strong); }\n.btn.on { background: var(--s3); color: var(--text); }\n.btn.sm { height: 32px; min-width: 32px; padding: 0 12px; font-size: 13px; }\n.btn.sm.icon { width: 32px; padding: 0; }\n.btn svg { width: 20px; height: 20px; flex: none; }\n.btn.sm svg { width: 16px; height: 16px; }\n.chip {\n  height: 30px; padding: 0 12px; border-radius: 999px; border: 0;\n  background: transparent; color: var(--text-2); font-size: 13px; display: inline-flex; align-items: center; gap: 6px;\n  transition: background .18s var(--ease), color .18s var(--ease), border-color .18s var(--ease);\n}\n@media (hover: hover) { .chip:hover { color: var(--text); background: var(--s2); } }\n.chip.on { background: var(--s3); color: var(--text); }\n.rate-chip { font-family: var(--font); font-weight: 500; min-width: 46px; justify-content: center; font-variant-numeric: tabular-nums; }\n.dot { width: 7px; height: 7px; border-radius: 50%; flex: none; }\n.kbd { font-size: 11px; font-variant-numeric: tabular-nums; color: var(--text-3); padding: 0 2px; }\n.muted { color: var(--text-2); }\n.faint { color: var(--text-3); }\n.sm { font-size: 13px; }\n.mono { font-family: var(--font); font-variant-numeric: tabular-nums; letter-spacing: 0; }\n.digits { font-family: var(--mono); font-variant-numeric: tabular-nums; }\n.grow { flex: 1; min-width: 0; }\n.row { display: flex; align-items: center; gap: 8px; }\n.col { display: flex; flex-direction: column; gap: 8px; }\n.sep { width: 1px; align-self: stretch; background: var(--border); margin: 8px 4px; }\n.hsep { height: 1px; background: var(--border); margin: 6px 0; }\n\n/* ---------- popovers / menus / sheets ---------- */\n.pop {\n  position: fixed; z-index: 60; min-width: 220px; max-width: min(340px, calc(100vw - 16px));\n  max-height: calc(100vh - 24px); overflow: auto;\n  background: var(--s2); border: 1px solid var(--border); border-radius: 14px;\n  box-shadow: 0 16px 48px rgba(0,0,0,.6); padding: 6px;\n  animation: pop-in .2s var(--ease);\n}\n@keyframes pop-in { from { opacity: 0; transform: translateY(6px) scale(.97); } }\n.pop.down { transform-origin: top center; }\n.pop.up { transform-origin: bottom center; }\n.pop.down { animation-name: pop-down; }\n@keyframes pop-down { from { opacity: 0; transform: translateY(-6px) scale(.97); } }\n.pop.out { animation: pop-out .14s var(--ease) forwards; pointer-events: none; }\n@keyframes pop-out { to { opacity: 0; transform: scale(.96); } }\n@keyframes fade-out { to { opacity: 0; } }\n.pm, .ed, .studio { animation: fade .24s var(--ease); }\n.ed-side .panel, .ed-side .tab-body { animation: fade .18s var(--ease); }\n.menu-item {\n  display: flex; align-items: center; gap: 10px; width: 100%; min-height: 36px; padding: 6px 10px;\n  background: transparent; border: 0; border-radius: var(--r-sm); text-align: left; color: var(--text); font-size: 13.5px;\n  transition: background .16s var(--ease), color .16s var(--ease);\n}\n.menu-item svg { color: var(--text-2); }\n@media (hover: hover) { .menu-item:hover { background: var(--s3); } }\n.menu-item.on { background: var(--s3); }\n.menu-item.danger { color: var(--red); }\n.menu-item.danger svg { color: var(--red); }\n.menu-item .hint { margin-left: auto; color: var(--text-3); font-size: 12px; }\n.menu-label { padding: 10px 12px 6px; font-size: 13px; color: var(--text-3); }\n.scrim { position: fixed; inset: 0; z-index: 59; }\n.mark-menu { position: absolute; width: 0; height: 0; z-index: 40; }\n.mark-ring { position: absolute; left: -104px; top: -104px; overflow: visible; filter: drop-shadow(0 10px 28px rgba(0,0,0,.6)); animation: mk-in .16s var(--ease) both; }\n.mark-seg { fill: rgba(28,28,28,.94); stroke: rgba(255,255,255,.07); stroke-width: 1; cursor: pointer; outline: none; transition: fill .1s; touch-action: none; }\n.mark-seg.on { fill: rgba(245,181,68,.16); }\n.mark-seg.hot, .mark-seg:focus-visible { fill: rgba(255,255,255,.2); stroke: rgba(255,255,255,.35); }\n.mark-seg.danger.hot { fill: rgba(241,91,91,.55); }\n.mark-seg.off { cursor: default; }\n.mark-hub { fill: rgba(0,0,0,.55); stroke: rgba(255,255,255,.14); stroke-width: 1; pointer-events: none; }\n.mark-ico { position: absolute; left: -17px; top: -17px; width: 34px; height: 34px; display: grid; place-items: center; color: var(--text-2); pointer-events: none; transition: scale .12s var(--ease), color .1s; animation: mk-in .2s var(--ease) both; }\n.mark-ico svg { width: 22px; height: 22px; }\n.mark-ico svg.note-ico { width: 34px; height: 34px; }\n.mark-ico.hot { color: var(--text); scale: 1.18; }\n.mark-ico.off { opacity: .3; }\n.mark-on { position: absolute; right: -2px; top: -2px; width: 8px; height: 8px; border-radius: 50%; background: var(--amber); box-shadow: 0 0 0 2px #1c1c1c; }\n.mark-label { position: absolute; left: 0; top: -142px; transform: translateX(-50%); white-space: nowrap; padding: 5px 12px; border-radius: 999px; background: rgba(28,28,28,.96); border: 1px solid var(--border-strong); color: var(--text); font-size: 13px; pointer-events: none; animation: mk-in .16s var(--ease) both; }\n@keyframes mk-in { from { opacity: 0; scale: .9; } }\n@media (prefers-reduced-motion: reduce) { .mark-ring, .mark-ico, .mark-label { animation: none; transition: none; } }\n.sheet-scrim { position: fixed; inset: 0; z-index: 70; background: rgba(0,0,0,.62); animation: fade .22s var(--ease); }\n.sheet-scrim.out { animation: fade-out .2s var(--ease) forwards; }\n@keyframes fade { from { opacity: 0; } }\n.sheet {\n  position: fixed; z-index: 71; left: 0; right: 0; bottom: 0; max-height: 82%;\n  background: var(--s2); border-radius: 20px 20px 0 0; border-top: 1px solid var(--border);\n  display: flex; flex-direction: column; animation: sheet-in .28s var(--ease);\n  padding-bottom: env(safe-area-inset-bottom);\n  transition: transform .24s var(--ease);\n}\n@keyframes sheet-in { from { transform: translateY(40%); opacity: 0; } }\n.sheet.out { animation: sheet-out .2s var(--ease) forwards; }\n@keyframes sheet-out { to { transform: translateY(60%); opacity: 0; } }\n.sheet .grab-zone { flex: none; padding: 4px 0 6px; cursor: grab; touch-action: none; }\n.sheet .grab { width: 36px; height: 4px; border-radius: 2px; background: var(--border-strong); margin: 4px auto 0; flex: none; }\n.dialog {\n  position: fixed; z-index: 71; left: 50%; top: 50%; transform: translate(-50%, -50%);\n  width: min(540px, calc(100vw - 24px)); max-height: calc(100vh - 24px); overflow: auto;\n  background: var(--s2); border: 1px solid var(--border); border-radius: 20px; padding: 24px;\n  box-shadow: 0 24px 64px rgba(0,0,0,.7); animation: dialog-in .18s var(--ease);\n}\n@keyframes dialog-in { from { opacity: 0; transform: translate(-50%, calc(-50% + 8px)) scale(.98); } }\n.dialog.out { animation: dialog-out .14s var(--ease) forwards; }\n@keyframes dialog-out { to { opacity: 0; transform: translate(-50%, calc(-50% + 6px)) scale(.98); } }\n.dialog h2 { margin: 0 0 16px; font-size: 20px; font-weight: 500; }\n.dialog .desc { margin: -12px 0 18px; color: var(--text-2); font-size: 14px; }\n\n/* ---------- form controls ---------- */\n.field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }\n.field > span { font-size: 13px; color: var(--text-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.input {\n  height: 38px; width: 100%; padding: 0 14px; border-radius: 999px; border: 1px solid var(--border-strong);\n  background: transparent; color: var(--text); outline: none; min-width: 0; font-size: 14px;\n}\n.input::placeholder { color: var(--text-3); }\n.input:focus { border-color: #5a5a5a; }\nselect.input {\n  -webkit-appearance: none; appearance: none; cursor: pointer; padding-right: 34px;\n  background: var(--s2) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23a6a6a6' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\") no-repeat right 13px center;\n  border-color: transparent;\n}\n@media (hover: hover) { select.input:hover { background-color: var(--s3); } }\nselect.input option { background: #171717; color: var(--text); }\ninput.input[type=\"number\"] { font-variant-numeric: tabular-nums; -moz-appearance: textfield; }\ninput.input[type=\"number\"]::-webkit-inner-spin-button, input.input[type=\"number\"]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }\n.num-field { display: inline-flex; align-items: center; height: 38px; border-radius: 999px; border: 1px solid var(--border-strong); padding: 0 4px 0 14px; min-width: 0; transition: border-color .15s; }\n.num-field:focus-within { border-color: #5a5a5a; }\n.num-field input { flex: 1; min-width: 0; height: 100%; border: 0; outline: none; background: transparent; font-size: 14px; font-variant-numeric: tabular-nums; -moz-appearance: textfield; }\n.num-field input::-webkit-inner-spin-button, .num-field input::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }\n.num-field input::placeholder { color: var(--text-3); }\n.num-field .unit { color: var(--text-3); font-size: 12px; padding: 0 6px; white-space: nowrap; }\n.num-field .step { width: 28px; height: 28px; border: 0; border-radius: 50%; background: transparent; color: var(--text-2); display: grid; place-items: center; flex: none; }\n@media (hover: hover) { .num-field .step:hover { background: var(--s3); color: var(--text); } }\ntextarea.input { height: auto; padding: 10px 14px; resize: vertical; border-radius: var(--r); }\n.setting { display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 2px 12px; }\n.setting > label { flex: 1; color: var(--text); font-size: 14px; }\n.setting.col-setting { flex-direction: column; align-items: stretch; gap: 6px; padding-top: 8px; padding-bottom: 8px; }\n.setting.col-setting .seg { display: flex; width: 100%; background: var(--s2); padding: 3px; border-radius: 10px; gap: 2px; }\n.setting.col-setting .seg button { flex: 1; min-width: 0; height: 28px; padding: 0 6px; border-radius: 7px; font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.setting .val { min-width: 46px; text-align: right; color: var(--text-2); font-size: 12px; font-variant-numeric: tabular-nums; }\n.range { -webkit-appearance: none; appearance: none; width: 120px; height: 20px; background: transparent; }\n.range::-webkit-slider-runnable-track { height: 4px; border-radius: 2px; background: var(--s4); }\n.range::-moz-range-track { height: 4px; border-radius: 2px; background: var(--s4); }\n.range::-webkit-slider-thumb { -webkit-appearance: none; width: 14px; height: 14px; border-radius: 50%; background: var(--text); margin-top: -5px; }\n.range::-moz-range-thumb { width: 14px; height: 14px; border: 0; border-radius: 50%; background: var(--text); }\n.switch { position: relative; width: 36px; height: 22px; border-radius: 11px; background: var(--s4); border: 0; padding: 0; transition: background .15s; flex: none; }\n.switch::after { content: \"\"; position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%; background: #fff; transition: transform .15s var(--ease); }\n.switch.on { background: var(--green); }\n.switch.on::after { transform: translateX(14px); }\n.seg { display: inline-flex; gap: 2px; padding: 0; border-radius: 999px; background: transparent; }\n.seg button { height: 30px; padding: 0 12px; border: 0; border-radius: 999px; background: transparent; color: var(--text-2); font-size: 13px; }\n@media (hover: hover) { .seg button:hover { color: var(--text); } }\n.seg button.on { background: var(--s3); color: var(--text); }\n\n/* ---------- player ---------- */\n.pm { position: absolute; inset: 0; display: flex; flex-direction: column; background: #000; }\n.test-view, .player-view { position: relative; flex: 1 1 0; min-height: 0; min-width: 0; }\n.stage { position: relative; flex: 1 1 0; min-height: 0; background: #000; overflow: hidden; }\n.stage canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; touch-action: none; }\n.stage .loading { position: absolute; inset: 0; display: grid; place-items: center; color: var(--text-3); font-size: 13px; pointer-events: none; }\n.stage .loading { animation: fade .3s .15s both; }\n.stage .loading { gap: 10px; align-content: center; }\n.load-count { font: 12px/1.4 var(--mono, ui-monospace, monospace); color: var(--text-3); }\n.stage-problem { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 5; display: flex; gap: 8px; align-items: flex-start; padding: 8px 10px; border: 1px solid var(--s4); border-radius: 10px; background: rgba(20,20,20,.92); color: var(--text-2); font: 12px/1.45 var(--mono, ui-monospace, monospace); text-align: left; cursor: pointer; overflow-wrap: anywhere; }\n.stage-problem svg { flex: none; margin-top: 1px; color: #f5a524; }\n.stage-error { position: absolute; inset: 0; z-index: 4; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; padding: 24px; text-align: center; color: var(--text-2); font-size: 13px; animation: fade .2s; }\n.stage-error b { color: var(--text); font-weight: 500; font-size: 15px; }\n.stage-error span { max-width: 340px; line-height: 1.5; }\n.stage-error .btn { margin-top: 6px; }\n.offline-pill { position: absolute; top: 12px; left: 50%; transform: translateX(-50%); z-index: 5; padding: 4px 12px; border-radius: 999px; background: rgba(23,23,23,.9); border: 1px solid var(--border); color: var(--text-2); font-size: 12px; pointer-events: none; animation: fade .2s var(--ease); }\n.spinner { width: 22px; height: 22px; border-radius: 50%; border: 2px solid var(--s4); border-top-color: var(--text); animation: spin .75s linear infinite; }\n.mini-spin { display: inline-block; width: 15px; height: 15px; border-radius: 50%; border: 1.8px solid rgba(255,255,255,.22); border-top-color: var(--text); animation: spin .7s linear infinite; flex: none; }\n.mini-spin.dark { border-color: rgba(0,0,0,.22); border-top-color: #000; }\n.load-bar { position: absolute; top: 0; left: 0; right: 0; height: 2px; z-index: 25; overflow: hidden; background: rgba(255,255,255,.08); pointer-events: none; }\n.load-bar::after { content: \"\"; position: absolute; inset: 0; width: 38%; background: var(--text); border-radius: 2px; animation: load-slide 1.1s var(--ease) infinite; }\n@keyframes load-slide { 0% { transform: translateX(-110%); } 100% { transform: translateX(310%); } }\n@keyframes spin { to { transform: rotate(360deg); } }\n.bigplay {\n  position: absolute; left: 50%; top: 50%; width: 68px; height: 68px; margin: -34px 0 0 -34px; border-radius: 50%;\n  border: 0; background: rgba(255,255,255,.92); color: #000; display: grid; place-items: center;\n  box-shadow: 0 8px 32px rgba(0,0,0,.5); transition: opacity .2s, transform .2s var(--ease);\n  animation: bigplay-in .22s var(--ease);\n}\n@keyframes bigplay-in { from { opacity: 0; transform: scale(.85); } }\n.bigplay svg { width: 28px; height: 28px; margin-left: 3px; }\n@media (hover: hover) { .bigplay:hover { transform: scale(1.05); } }\n.overlay-bar {\n  position: absolute; z-index: 5;\n  left: calc(12px + env(safe-area-inset-left)); right: calc(12px + env(safe-area-inset-right)); bottom: calc(12px + env(safe-area-inset-bottom));\n  display: flex; flex-direction: column; gap: 0; padding: 4px 6px;\n  background: rgba(10,10,10,.82); border: 1px solid rgba(255,255,255,.07); border-radius: 18px;\n  backdrop-filter: blur(16px) saturate(1.2); -webkit-backdrop-filter: blur(16px) saturate(1.2);\n  transition: opacity .24s var(--ease), transform .24s var(--ease);\n}\n.overlay-bar.player-dock {\n  left: 0; right: 0; bottom: 0; transform: none;\n  width: 100%; border: 0; border-radius: 0; box-shadow: none;\n  backdrop-filter: none; -webkit-backdrop-filter: none;\n  background: linear-gradient(to top, rgba(0,0,0,.92) 0%, rgba(0,0,0,.62) 68%, rgba(0,0,0,0) 100%);\n  padding: 22px calc(16px + env(safe-area-inset-right)) calc(14px + env(safe-area-inset-bottom)) calc(16px + env(safe-area-inset-left));\n  gap: 8px; align-items: center;\n}\n.overlay-bar.player-dock > * { width: 100%; max-width: 640px; }\n.pm-dock-wrap { flex: none; display: flex; justify-content: center; padding: 12px 16px calc(14px + env(safe-area-inset-bottom)); background: #000; }\n.overlay-bar.pm-dock {\n  position: static; left: auto; right: auto; bottom: auto; transform: none;\n  width: min(640px, 100%);\n  padding: 8px 14px 8px; gap: 6px;\n  background: #111112; border: 1px solid var(--border); border-radius: 16px;\n  backdrop-filter: none; -webkit-backdrop-filter: none;\n}\n.overlay-bar.fs-float {\n  left: 50%; right: auto; bottom: calc(16px + env(safe-area-inset-bottom));\n  transform: translateX(-50%);\n  width: min(640px, calc(100% - 28px));\n  padding: 8px 14px 8px; gap: 6px;\n  background: rgba(17, 17, 18, .86); border: 1px solid rgba(255, 255, 255, .09); border-radius: 16px;\n  transition: opacity .18s var(--ease), transform .18s var(--ease);\n}\n.overlay-bar.fs-float.hide { opacity: 0; transform: translate(-50%, 10px); pointer-events: none; }\n.pm.fs-idle { cursor: none; }\n.overlay-bar.hide { opacity: 0; transform: translateY(10px); pointer-events: none; }\n.overlay-bar.player-dock.hide { opacity: 0; transform: translateY(12px); pointer-events: none; }\n.transport { display: flex; align-items: center; gap: 2px; min-height: 40px; }\n.transport .time { font: 12px var(--mono); font-variant-numeric: tabular-nums; color: var(--text-2); padding: 0 8px; white-space: nowrap; }\n.transport .btn.icon.main { color: var(--text); }\n\n.player-transport { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 8px; min-height: 42px; }\n.pt-left { display: flex; align-items: center; gap: 6px; min-width: 0; justify-self: start; }\n.pt-center { display: flex; align-items: center; gap: 8px; justify-self: center; }\n.pt-right { display: flex; align-items: center; gap: 2px; justify-self: end; }\n.play-center {\n  width: 38px; height: 38px; border-radius: 50%; border: 0; padding: 0;\n  background: var(--text); color: #000; display: grid; place-items: center;\n  transition: transform .18s var(--ease), background .18s var(--ease), opacity .18s var(--ease);\n}\n.play-center svg { margin-left: 2px; }\n.play-center.on svg { margin-left: 0; }\n@media (hover: hover) { .play-center:hover { transform: scale(1.06); background: #fff; } }\n.play-center:active { transform: scale(.94); }\n.play-center[disabled] { opacity: .7; pointer-events: none; }\n\n@media (max-width: 600px), (pointer: coarse) {\n  .overlay-bar { left: calc(10px + env(safe-area-inset-left)); right: calc(10px + env(safe-area-inset-right)); bottom: calc(16px + env(safe-area-inset-bottom)); padding: 6px 8px 8px; border-radius: 22px; }\n  .overlay-bar.player-dock { left: 0; right: 0; bottom: 0; width: 100%; border-radius: 0; padding: 20px 14px calc(18px + env(safe-area-inset-bottom)); }\n  .transport { min-height: 44px; }\n  .player-transport { gap: 4px; }\n  .pt-center { gap: 6px; }\n  .play-center { width: 42px; height: 42px; }\n}\n@container mc (max-width: 560px) {\n  .player-transport .diff-name { display: none; }\n}\n.dock { flex: none; border-top: 1px solid var(--border); background: var(--bg); padding: 4px 8px; }\n\n/* seek bar: ultra-minimal hairline progress with subtle density */\n.seek-row { display: flex; align-items: flex-end; gap: 10px; padding: 0; }\n.seek-t { font-size: 11px; color: var(--text-3); font-variant-numeric: tabular-nums; line-height: 14px; min-width: 34px; user-select: none; }\n.seek-t:last-child { text-align: right; }\n.seek { position: relative; height: 24px; cursor: pointer; touch-action: none; margin: 0 8px; }\n.seek.rich { flex: 1; margin: 0; height: 26px; }\n.seek canvas.density { position: absolute; left: 0; right: 0; bottom: 9px; width: 100%; height: 14px; opacity: .55; pointer-events: none; }\n.seek.rich canvas.density { bottom: 9px; height: 14px; opacity: .55; }\n.seek .track { position: absolute; left: 0; right: 0; bottom: 6px; height: 2px; border-radius: 999px; background: rgba(255,255,255,.18); transition: height .18s var(--ease), bottom .18s var(--ease); }\n.seek .hover-fill { position: absolute; left: 0; bottom: 6px; height: 2px; border-radius: 999px; background: rgba(255,255,255,.26); pointer-events: none; transition: height .18s var(--ease), bottom .18s var(--ease); }\n.seek .fill { position: absolute; left: 0; bottom: 6px; height: 2px; border-radius: 999px; background: var(--text); transition: height .18s var(--ease), bottom .18s var(--ease); }\n@media (hover: hover) {\n  .seek:hover .track, .seek:hover .fill, .seek:hover .hover-fill,\n  .seek.drag .track, .seek.drag .fill, .seek.drag .hover-fill { height: 4px; bottom: 5px; }\n}\n.seek .knob {\n  position: absolute; bottom: 7px; width: 10px; height: 10px; margin: 0 0 -5px -5px;\n  border-radius: 50%; background: var(--text);\n  transform: scale(0); transition: transform .18s var(--ease);\n}\n@media (hover: hover) { .seek:hover .knob, .seek.drag .knob { transform: scale(1); } }\n.seek.drag .knob { transform: scale(1.15); }\n.seek .loopband { position: absolute; bottom: 3px; height: 8px; background: rgba(255,255,255,.22); border-radius: 4px; }\n.seek .tip {\n  position: absolute; bottom: 28px; transform: translateX(-50%);\n  padding: 2px 7px; border-radius: 6px; background: var(--s2); border: 1px solid var(--border);\n  font: 11px var(--mono); color: var(--text); pointer-events: none; white-space: nowrap;\n}\n\n/* difficulty picker: minimal dot + clean typography */\n.diff-pill {\n  display: inline-flex; align-items: center; gap: 7px; height: 30px; padding: 0 9px;\n  border-radius: 999px; border: 1px solid transparent; background: transparent; color: var(--text);\n  font-size: 13px; white-space: nowrap; flex: none;\n  transition: background .18s var(--ease), border-color .18s var(--ease), color .18s var(--ease);\n}\n@media (hover: hover) { .diff-pill:hover { background: var(--s2); border-color: var(--border); } }\n.diff-pill.open { background: var(--s2); border-color: var(--border-strong); }\n.diff-pill .chev { color: var(--text-3); margin-left: -2px; transition: transform .18s var(--ease); }\n.diff-pill.open .chev { transform: rotate(180deg); }\n.diff-dot { width: 7px; height: 7px; border-radius: 50%; flex: none; }\n.diff-name { font-weight: 450; color: var(--text); }\n.diff-lv { font-size: 12px; color: var(--text-2); font-variant-numeric: tabular-nums; }\n.diff-badge { display: inline-flex; align-items: center; gap: 6px; height: 24px; padding: 0 8px; border-radius: 999px; border: 1px solid var(--border); background: var(--s2); color: var(--text); font-size: 12px; flex: none; }\n.diff-item { gap: 10px; }\n.diff-item-lv { font-size: 12px; color: var(--text-3); font-variant-numeric: tabular-nums; }\n.menu-sep { height: 1px; margin: 4px 8px; background: var(--border); }\n.menu-back { color: var(--text-2); }\n@container mc (max-width: 520px) { .transport .diff-name { display: none; } }\n\n.toast {\n  position: absolute; left: 50%; top: 14px; transform: translateX(-50%); z-index: 50;\n  padding: 9px 16px; border-radius: 999px; background: var(--s3); border: 1px solid var(--border);\n  font-size: 14px; box-shadow: 0 8px 28px rgba(0,0,0,.5); animation: fade .15s var(--ease); white-space: nowrap; max-width: calc(100% - 24px); overflow: hidden; text-overflow: ellipsis;\n}\n.toast.err { color: #ffb4b4; }\n.hint-toast { font-family: var(--mono); font-variant-numeric: tabular-nums; pointer-events: none; }\n\n.dropzone { position: absolute; inset: 0; z-index: 60; display: grid; place-items: center; background: rgba(0,0,0,.86); border: 1px dashed var(--border-strong); border-radius: inherit; font-size: 15px; pointer-events: none; }\n\n:host([fullscreen]) { position: fixed !important; inset: 0 !important; z-index: 2147483647; width: auto !important; height: auto !important; aspect-ratio: auto; border-radius: 0; }\n\n/* ---------- editor layout ---------- */\n.ed { position: absolute; inset: 0; display: flex; flex-direction: column; background: var(--bg); }\n.ed-top { flex: none; height: 56px; display: flex; align-items: center; gap: 4px; padding: 0 10px 0 12px; border-bottom: 1px solid var(--border); min-width: 0; }\n@container mc (max-width: 520px) {\n  .ed-top { gap: 0; padding: 0 4px; height: 48px; }\n  .ed-top .btn.icon { width: 32px; height: 32px; }\n  .ed-top .btn.icon svg { width: 17px; height: 17px; }\n  .ed-top .btn.sm { height: 32px; padding: 0 7px; }\n  .ed-top .diff-pill { padding: 0 3px 0 2px; gap: 2px; height: 30px; }\n}\n.ed-title { display: flex; flex-direction: column; min-width: 0; padding: 0 8px 0 4px; line-height: 1.25; }\n.ed-title b { font-weight: 500; font-size: 15px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.ed-title span { font-size: 12px; color: var(--text-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.ed-body { flex: 1; min-height: 0; display: flex; }\n.ed-tools { flex: none; width: 60px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 12px 0; border-right: 1px solid var(--border); overflow-y: auto; scrollbar-width: none; }\n.ed-tools .sep-h { width: 24px; height: 1px; background: var(--border); margin: 8px 0; flex: none; }\n.ed-center { flex: 1; min-width: 0; display: flex; flex-direction: column; background: #000; position: relative; }\n.ed-main { flex: 1; min-width: 0; min-height: 0; display: flex; flex-direction: column; position: relative; }\n.ed-center.vert { flex-direction: row; }\n.ed-center.vert .ed-dock { flex: none; }\n.ed-vtl { flex: none; display: flex; flex-direction: column; min-width: 0; border-left: 1px solid var(--border); background: var(--bg); animation: drawer-in .18s var(--ease); }\n.timeline.vertical { border-top: 0; min-height: 0; }\n.splitter-v { flex: none; width: 8px; margin-left: -4px; margin-right: -4px; cursor: ew-resize; position: relative; z-index: 3; touch-action: none; }\n@media (hover: hover) { .splitter-v:hover::after, .splitter-v.drag::after { content: \"\"; position: absolute; top: 0; bottom: 0; left: 3px; width: 2px; background: var(--border-strong); } }\n.ed-side { flex: none; width: 360px; display: flex; flex-direction: column; border-left: 1px solid var(--border); background: var(--bg); min-height: 0; }\n.ed-side.drawer { position: absolute; right: 0; top: 56px; bottom: 0; z-index: 20; box-shadow: -24px 0 48px rgba(0,0,0,.7); animation: drawer-in .18s var(--ease); }\n@keyframes drawer-in { from { transform: translateX(24px); opacity: 0; } }\n.tabs { flex: none; display: flex; align-items: center; gap: 2px; padding: 10px 10px 8px; overflow-x: auto; scrollbar-width: none; }\n.tab { height: 30px; padding: 0 9px; border: 0; border-radius: 999px; background: transparent; color: var(--text-2); font-size: 13px; white-space: nowrap; transition: background .16s var(--ease), color .16s var(--ease); }\n@media (hover: hover) { .tab:hover { color: var(--text); } }\n.tab.on { color: var(--text); background: var(--s3); }\n.panel { flex: 1; min-height: 0; overflow: auto; padding: 14px 18px 24px; display: flex; flex-direction: column; gap: 18px; }\n.panel > .muted:first-child { font-size: 12.5px; line-height: 1.55; color: var(--text-3); }\n.ed-dock { flex: none; display: flex; flex-direction: column; border-top: 1px solid var(--border); background: var(--bg); }\n.ed-dock .transport { padding: 2px 8px 6px; }\n.ed-dock .seek { margin-top: 4px; }\n.splitter { flex: none; height: 8px; margin-top: -4px; cursor: ns-resize; position: relative; z-index: 3; touch-action: none; }\n@media (hover: hover) { .splitter:hover::after, .splitter.drag::after { content: \"\"; position: absolute; left: 0; right: 0; top: 3px; height: 2px; background: var(--border-strong); } }\n.timeline { position: relative; flex: 1; min-height: 80px; touch-action: none; cursor: default; border-top: 1px solid var(--border); }\n.tl-zoom {\n  position: absolute; top: 8px; right: 8px; z-index: 4;\n  display: flex; flex-direction: column; gap: 2px; padding: 3px;\n  border-radius: 10px; background: rgba(16, 16, 18, .72); border: 1px solid var(--border);\n  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);\n  opacity: .55; transition: opacity .15s var(--ease);\n}\n.timeline:hover .tl-zoom, .tl-zoom:hover { opacity: 1; }\n.tl-zoom button {\n  width: 26px; height: 26px; border: 0; border-radius: 7px;\n  background: transparent; color: var(--text-2); display: grid; place-items: center; cursor: pointer;\n}\n@media (hover: hover) { .tl-zoom button:hover { background: var(--s3); color: var(--text); } }\n.timeline canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }\n.tool { width: 40px; height: 40px; border-radius: 12px; border: 0; background: transparent; color: var(--text-2); display: grid; place-items: center; position: relative; flex: none; transition: background .12s, color .12s; }\n@media (hover: hover) { .tool:hover { background: var(--s2); color: var(--text); } }\n.tool.on { background: var(--s3); color: var(--text); }\n.tool.flag.on { background: transparent; color: var(--amber); box-shadow: inset 0 0 0 1px rgba(245,181,68,.45); }\n.tool[disabled] { opacity: .35; pointer-events: none; }\n.tool svg { width: 20px; height: 20px; }\n.tool svg.note-ico { width: 30px; height: 30px; opacity: .78; transition: opacity .12s, scale .12s var(--ease); }\n.tool.on svg.note-ico, .tool.flag.on svg.note-ico { opacity: 1; }\n@media (hover: hover) { .tool:hover svg.note-ico { opacity: 1; scale: 1.06; } }\n.mobile-tools .tool svg.note-ico { width: 32px; height: 32px; }\n.tool .k { display: none; }\n.div-btn { min-width: 40px; max-width: 52px; height: 30px; padding: 0 6px; border-radius: 999px; border: 0; background: var(--s2); font: 500 12px var(--font); font-variant-numeric: tabular-nums; color: var(--text); flex: none; }\n@media (hover: hover) { .div-btn:hover { background: var(--s3); } }\n.diff-tabs { display: flex; gap: 2px; overflow-x: auto; scrollbar-width: none; padding: 0 4px; }\n.diff-tab { height: 32px; padding: 0 10px 0 5px; border-radius: 999px; border: 0; background: transparent; color: var(--text-2); font-size: 13px; display: inline-flex; align-items: center; gap: 7px; white-space: nowrap; }\n@media (hover: hover) { .diff-tab:hover { color: var(--text); } }\n.diff-tab.on { background: var(--s3); color: var(--text); }\n.diff-tab .muted { color: var(--text-3); }\n.diff-tab.on .muted { color: var(--text-2); }\n.chips-float { position: absolute; left: 50%; bottom: 14px; transform: translateX(-50%); z-index: 6; display: flex; gap: 2px; padding: 4px; border-radius: 999px; background: rgba(23,23,23,.92); border: 1px solid var(--border); max-width: calc(100% - 16px); overflow-x: auto; scrollbar-width: none; animation: fade .14s var(--ease); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }\n.chips-float .chip { flex: none; color: var(--text); font-variant-numeric: tabular-nums; }\n.chips-float .chip.on { background: var(--text); color: #000; }\n.quick { position: absolute; left: 12px; right: 12px; top: 12px; z-index: 6; display: flex; gap: 6px; }\n.quick .input { flex: 1; background: rgba(0,0,0,.8); font-variant-numeric: tabular-nums; backdrop-filter: blur(8px); }\n.code { flex: 1; min-height: 240px; width: 100%; resize: none; font: 13px/1.65 ui-monospace, \"SF Mono\", \"Cascadia Mono\", Menlo, Consolas, monospace; background: transparent; color: var(--text); border: 1px solid var(--border); border-radius: var(--r); padding: 12px 14px; outline: none; white-space: pre; overflow: auto; tab-size: 2; user-select: text; -webkit-user-select: text; }\n.code:focus { border-color: var(--border-strong); }\n.diag { display: flex; gap: 10px; align-items: flex-start; padding: 8px 10px; border-radius: var(--r-sm); font-size: 13px; color: var(--text-2); background: transparent; border: 0; text-align: left; width: 100%; }\n@media (hover: hover) { .diag:hover { background: var(--s2); color: var(--text); } }\n.diag svg { width: 14px; height: 14px; flex: none; margin-top: 3px; }\n\n/* clean open sections with real typographic hierarchy (no lazy box-around-everything) */\n.card {\n  display: flex; flex-direction: column; gap: 10px;\n  padding: 0; border: 0; background: transparent;\n}\n.card h3 { margin: 0; font-size: 11px; font-weight: 600; color: var(--text-3); letter-spacing: .06em; text-transform: uppercase; }\n.dur-row { display: flex; align-items: center; gap: 10px; }\n.dur-row-lbl { width: 46px; flex: none; font-size: 13px; color: var(--text-2); }\n.insp-hero {\n  display: flex; align-items: center; gap: 10px;\n  padding: 10px 12px; border-radius: 12px;\n  background: var(--s2); border: 1px solid var(--border);\n}\n.insp-hero-icon {\n  width: 34px; height: 34px; border-radius: 9px; flex: none;\n  background: var(--s3); display: grid; place-items: center; color: var(--text);\n}\n.insp-hero-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }\n.insp-hero-title { font-size: 14px; font-weight: 600; color: var(--text); }\n.info-hero {\n  display: flex; align-items: center; gap: 12px;\n  padding: 12px; border-radius: 12px;\n  background: var(--s2); border: 1px solid var(--border);\n}\n.info-jacket {\n  width: 58px; height: 58px; border-radius: 10px; flex: none; padding: 0; overflow: hidden;\n  border: 1px solid var(--border-strong); background: var(--s3); color: var(--text-3);\n  display: grid; place-items: center; cursor: pointer;\n}\n.info-jacket img { width: 100%; height: 100%; object-fit: cover; display: block; }\n.info-hero-meta { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }\n.info-hero-title { font-size: 14px; font-weight: 600; color: var(--text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.info-hero-tags { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 2px; }\n.kbd-list { display: flex; flex-direction: column; gap: 6px; }\n.kbd-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 12.5px; color: var(--text-2); }\n.kbd-row kbd {\n  font: 11px/1.3 var(--mono, ui-monospace, monospace);\n  padding: 2px 6px; border-radius: 5px;\n  background: var(--s2); border: 1px solid var(--border); color: var(--text);\n  white-space: nowrap;\n}\n.card .desc { margin: -6px 0 2px; font-size: 13px; color: var(--text-2); }\n.card .setting { padding: 0; min-height: 40px; }\n.kv { display: grid; grid-template-columns: auto 1fr; gap: 8px 16px; font-size: 14px; }\n.kv > :nth-child(odd) { color: var(--text-2); }\n.grid2 { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 10px; }\n.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; border: 1px solid var(--border); border-radius: var(--r); overflow: hidden; }\n.stat { padding: 12px 14px; box-shadow: 1px 1px 0 var(--border); }\n.stat b { display: block; font-size: 18px; font-weight: 500; font-variant-numeric: tabular-nums; }\n.stat span { font-size: 12px; color: var(--text-2); }\n.keys8 { display: grid; grid-template-columns: repeat(8, 1fr); gap: 4px; }\n.keys8 button { height: 34px; border-radius: 999px; border: 0; background: var(--s2); color: var(--text-2); font-size: 13px; font-weight: 500; }\n@media (hover: hover) { .keys8 button:hover { color: var(--text); background: var(--s3); } }\n.keys8 button.on { background: var(--text); color: #000; }\n.hist-item { display: flex; gap: 10px; align-items: center; width: 100%; min-height: 36px; padding: 6px 12px; border: 0; border-radius: var(--r-sm); background: transparent; text-align: left; font-size: 14px; color: var(--text); }\n@media (hover: hover) { .hist-item:hover { background: var(--s2); } }\n.hist-item.on { background: var(--s3); }\n.hist-item.future { color: var(--text-3); }\n.badge { min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px; background: var(--red); color: #fff; font: 500 11px/18px var(--font); text-align: center; }\n.mobile-tools-wrap {\n  flex: none; display: flex; flex-direction: column; border-top: 1px solid var(--border); background: var(--bg);\n  padding-bottom: env(safe-area-inset-bottom); max-height: 96px; overflow: hidden;\n  transition: transform .22s var(--ease), max-height .24s var(--ease), opacity .2s var(--ease), border-color .2s var(--ease);\n}\n.mobile-tools-wrap.hidden { max-height: 0; opacity: 0; padding-bottom: 0; border-top-color: transparent; pointer-events: none; }\n.mobile-pull { display: grid; place-items: center; padding: 10px 0 4px; cursor: grab; touch-action: none; }\n.mobile-pull i { width: 32px; height: 3px; border-radius: 2px; background: var(--border-strong); transition: background .16s var(--ease), width .16s var(--ease); }\n.mobile-pull:active i { background: var(--text-2); width: 42px; }\n.mobile-tools { flex: none; display: flex; gap: 2px; padding: 2px 8px 6px; overflow-x: auto; scrollbar-width: none; background: transparent; align-items: center; }\n.mobile-tools .tool { width: 44px; height: 44px; }\n.mobile-tools .hsep { width: 1px; height: 24px; margin: 0 6px; flex: none; }\n.sheet .ed-side { width: auto; border: 0; background: transparent; flex: 1; }\n:host([mode=\"player\"]) .stage canvas { touch-action: manipulation; }\n@media (pointer: coarse) { .splitter-v { width: 22px; margin-left: -11px; margin-right: -11px; } .splitter { height: 26px; margin-top: -13px; z-index: 6; touch-action: none; } .splitter::after { content: \"\"; position: absolute; left: 50%; top: 11px; width: 38px; height: 4px; margin-left: -19px; border-radius: 2px; background: var(--border-strong); } }\n.back-btn { position: absolute; top: 12px; left: 12px; z-index: 30; display: flex; gap: 6px; }\n\n/* ---------- studio / library: a quiet sidebar like ChatGPT's ---------- */\n.studio { position: absolute; inset: 0; display: flex; background: var(--bg); }\n.studio > main { flex: 1; min-width: 0; min-height: 0; position: relative; display: flex; flex-direction: column; }\n.skin-tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }\n.skin-tile { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 10px 6px 8px; border-radius: 12px; border: 1px solid var(--border); background: transparent; color: var(--text-2); font-size: 12px; transition: border-color .12s, background .12s; }\n@media (hover: hover) { .skin-tile:hover { background: var(--s2); } }\n.skin-tile.on { border-color: var(--text-2); background: var(--s2); color: var(--text); }\n.skin-prev { display: flex; gap: 4px; align-items: center; }\n.skin-prev img { width: 26px; height: 26px; object-fit: contain; }\n.media { display: flex; align-items: center; gap: 10px; padding: 8px; margin: 0 -8px; border-radius: 12px; border: 1px dashed transparent; transition: background .12s, border-color .12s; }\n@media (hover: hover) { .media:hover { background: var(--s2); } }\n.media.over { border-color: var(--text-3); background: var(--s2); }\n.media-thumb { width: 52px; height: 38px; flex: none; border-radius: 8px; border: 0; padding: 0; overflow: hidden; background: var(--s3); color: var(--text-3); display: grid; place-items: center; }\n.media-thumb img, .media-thumb video { width: 100%; height: 100%; object-fit: cover; display: block; }\n.media.empty .media-thumb { background: transparent; border: 1px dashed var(--border-strong); }\n.media-meta { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; text-align: left; line-height: 1.35; }\n.media-meta b { font-weight: 500; font-size: 13px; }\n.media-meta span { width: 100%; font-size: 12px; color: var(--text-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-variant-numeric: tabular-nums; }\n.lib-rail { flex: none; width: 52px; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 0; border-right: 1px solid var(--border); background: var(--bg); animation: fade .18s var(--ease); }\n.lib { flex: none; width: 260px; display: flex; flex-direction: column; background: var(--bg); border-right: 1px solid var(--border); min-height: 0; }\n.lib.drawer { position: absolute; left: 0; top: 0; bottom: 0; z-index: 35; width: min(300px, 86%); box-shadow: 24px 0 48px rgba(0,0,0,.7); animation: drawer-l .18s var(--ease); }\n@keyframes drawer-l { from { transform: translateX(-24px); opacity: 0; } }\n.lib-head { flex: none; padding: 10px 10px 0; display: flex; flex-direction: column; gap: 2px; }\n.brand { display: flex; align-items: center; gap: 10px; height: 44px; padding: 0 10px; font-size: 15px; font-weight: 500; }\n.brand .logo { width: 20px; height: 20px; border-radius: 50%; border: 2px solid var(--text); display: grid; place-items: center; flex: none; }\n.brand .logo i { width: 6px; height: 6px; border-radius: 50%; background: var(--text); }\n.nav-item { display: flex; align-items: center; gap: 12px; width: 100%; height: 38px; padding: 0 10px; border: 0; border-radius: var(--r-sm); background: transparent; color: var(--text); font-size: 14px; text-align: left; white-space: nowrap; }\n.nav-item svg { width: 18px; height: 18px; color: var(--text); flex: none; }\n@media (hover: hover) { .nav-item:hover { background: var(--s2); } }\n.nav-item.on { background: var(--s3); }\n.nav-label { padding: 18px 10px 6px; font-size: 13px; color: var(--text-3); }\n.search { position: relative; display: flex; align-items: center; margin: 6px 0 4px; }\n.search svg { position: absolute; left: 13px; width: 16px; height: 16px; color: var(--text-2); pointer-events: none; }\n.search input { flex: 1; min-width: 0; height: 38px; padding: 0 14px 0 38px; border-radius: 999px; border: 1px solid var(--border-strong); background: transparent; color: var(--text); font: inherit; font-size: 14px; outline: none; }\n.search input::placeholder { color: var(--text-3); }\n.search input:focus { border-color: var(--text-3); }\n.dur { display: inline-flex; align-items: center; height: 36px; padding: 0 6px; border-radius: 999px; border: 1px solid var(--border-strong); font-size: 13px; font-variant-numeric: tabular-nums; color: var(--text-3); }\n.dur input { width: 44px; height: 100%; border: 0; background: transparent; color: var(--text); font: inherit; text-align: center; outline: none; -moz-appearance: textfield; }\n.dur input::-webkit-inner-spin-button, .dur input::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }\n.dur:focus-within { border-color: var(--text-3); }\n.lib-list { flex: 1; overflow: auto; padding: 4px 10px 14px; scrollbar-width: thin; display: flex; flex-direction: column; gap: 4px; }\n.lib-list.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(112px, 1fr)); gap: 10px; align-content: start; padding: 4px 10px 14px; }\n.lib-actions { display: grid; grid-template-columns: 1fr 1fr auto; gap: 6px; margin-top: 6px; }\n.lib-act {\n  height: 34px; padding: 0 10px; border-radius: 10px; border: 1px solid var(--border);\n  background: var(--s2); color: var(--text); font-size: 12.5px; font-weight: 500;\n  display: inline-flex; align-items: center; justify-content: center; gap: 6px; white-space: nowrap;\n  transition: background .16s var(--ease), border-color .16s var(--ease);\n}\n@media (hover: hover) { .lib-act:hover { background: var(--s3); border-color: var(--border-strong); } }\n.lib-act.primary { background: var(--text); color: #000; border-color: transparent; }\n@media (hover: hover) { .lib-act.primary:hover { background: #dcdcdc; } }\n.lib-count { display: inline-block; margin-left: 4px; padding: 0 6px; border-radius: 999px; background: var(--s2); color: var(--text-2); font-size: 11px; font-style: normal; line-height: 18px; }\n.view-sw { display: inline-flex; gap: 2px; padding: 2px; border-radius: 8px; background: var(--s2); }\n.view-sw button { width: 24px; height: 22px; border: 0; border-radius: 6px; background: transparent; color: var(--text-3); display: grid; place-items: center; transition: background .16s var(--ease), color .16s var(--ease); }\n.view-sw button.on { background: var(--s3); color: var(--text); }\n.lib-card {\n  display: flex; flex-direction: column; border-radius: 12px; overflow: hidden;\n  background: var(--s2); border: 1px solid var(--border); cursor: pointer;\n  transition: transform .18s var(--ease), border-color .18s var(--ease), background .18s var(--ease);\n}\n@media (hover: hover) { .lib-card:hover { border-color: var(--border-strong); transform: translateY(-2px); } }\n.lib-card.on { border-color: var(--text); box-shadow: 0 0 0 1px var(--text); }\n.lib-card-art { position: relative; aspect-ratio: 1 / 1; background: var(--bg); overflow: hidden; }\n.lib-card-art img { width: 100%; height: 100%; object-fit: cover; display: block; }\n.cover-ph { width: 100%; height: 100%; display: grid; place-items: center; color: var(--text-3); background: radial-gradient(circle at 50% 45%, #222, #0b0b0b); }\n.lib-card-dots { position: absolute; left: 6px; right: 6px; bottom: 6px; display: flex; flex-wrap: wrap; gap: 4px; }\n.lib-lv-chip {\n  display: inline-flex; align-items: center; gap: 4px; padding: 2px 6px; border-radius: 6px;\n  background: rgba(0,0,0,.78); border: 1px solid rgba(255,255,255,.12);\n  color: var(--text); font-size: 10.5px; line-height: 1.2;\n}\n.lib-lv-chip i, .lib-lv-mini i { width: 6px; height: 6px; border-radius: 50%; flex: none; }\n.lib-card-act {\n  position: absolute; top: 5px; right: 5px; width: 26px; height: 26px; border-radius: 999px; border: 0;\n  background: rgba(0,0,0,.72); color: var(--text-2); display: grid; place-items: center;\n  opacity: 0; transition: opacity .16s var(--ease), color .16s var(--ease);\n}\n@media (hover: hover) { .lib-card:hover .lib-card-act, .lib-card-act.show { opacity: 1; } .lib-card-act:hover { color: var(--text); } }\n@media (pointer: coarse) { .lib-card-act { opacity: 1; } }\n.lib-card-info { display: flex; flex-direction: column; gap: 1px; padding: 8px 9px 9px; min-width: 0; }\n.lib-card-info b { font-size: 13px; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.lib-card-info span { font-size: 11px; color: var(--text-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.lib-row-badges { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 3px; }\n.lib-lv-mini { display: inline-flex; align-items: center; gap: 3px; font-size: 11px; color: var(--text-2); line-height: 1.2; }\n.lib-drop-card {\n  grid-column: 1 / -1; margin-top: 6px; padding: 14px 12px; border-radius: 12px;\n  border: 1px dashed var(--border-strong); background: transparent; color: var(--text-3);\n  display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center; font-size: 12px; line-height: 1.4;\n  transition: background .16s var(--ease), border-color .16s var(--ease), color .16s var(--ease);\n}\n@media (hover: hover) { .lib-drop-card:hover { background: var(--s2); border-color: var(--text-3); color: var(--text-2); } }\n\n/* new chart jacket preview */\n.nc-wrap { display: flex; gap: 18px; align-items: flex-start; min-width: min(440px, 84vw); }\n.nc-preview { width: 146px; flex: none; display: flex; flex-direction: column; border-radius: 14px; overflow: hidden; border: 1px solid var(--border); background: var(--bg); }\n.nc-jacket { position: relative; width: 100%; aspect-ratio: 1 / 1; padding: 0; border: 0; background: #0c0c0c; overflow: hidden; display: block; }\n.nc-jacket img { width: 100%; height: 100%; object-fit: cover; display: block; }\n.nc-jacket-ph { width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; color: var(--text-3); font-size: 12px; transition: color .16s var(--ease), background .16s var(--ease); }\n@media (hover: hover) { .nc-jacket:hover .nc-jacket-ph { color: var(--text-2); background: var(--s2); } }\n.nc-bpm { position: absolute; left: 6px; bottom: 6px; padding: 2px 6px; border-radius: 6px; background: rgba(0,0,0,.74); border: 1px solid rgba(255,255,255,.12); font-size: 10.5px; color: var(--text); }\n.nc-card-info { padding: 8px 10px 9px; display: flex; flex-direction: column; gap: 1px; }\n.nc-card-info b { font-size: 13px; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.nc-card-info span { font-size: 11px; color: var(--text-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.nc-card-sub { display: flex; justify-content: space-between; align-items: center; margin-top: 4px; padding-top: 4px; border-top: 1px solid var(--border); font-size: 11px; color: var(--text-2); }\n.nc-fields { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 10px; }\n.grid3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }\n.nc-media { display: flex; align-items: center; gap: 4px; }\n.nc-media-btn {\n  flex: 1; min-width: 0; height: 34px; padding: 0 12px; border-radius: 10px;\n  border: 1px solid var(--border); background: transparent; color: var(--text);\n  display: flex; align-items: center; gap: 8px; font-size: 13px;\n  transition: background .16s var(--ease), border-color .16s var(--ease);\n}\n@media (hover: hover) { .nc-media-btn:hover { background: var(--s3); border-color: var(--border-strong); } }\n.nc-media-name { flex: 1; min-width: 0; text-align: left; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n@media (max-width: 560px) { .nc-wrap { flex-direction: column; align-items: stretch; min-width: min(320px, 84vw); } .nc-preview { width: 140px; align-self: center; } .grid3 { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }\n.lib-item {\n  display: flex; align-items: center; gap: 11px; width: 100%; padding: 8px 10px;\n  border-radius: 12px; border: 1px solid transparent; background: transparent;\n  text-align: left; color: var(--text); position: relative; cursor: pointer;\n  transition: background .16s var(--ease), border-color .16s var(--ease);\n}\n@media (hover: hover) { .lib-item:hover { background: var(--s2); border-color: var(--border); } }\n.lib-item.on { background: var(--s2); border-color: var(--border-strong); }\n.lib-item.on::before { content: \"\"; position: absolute; left: 0; top: 10px; bottom: 10px; width: 3px; border-radius: 0 3px 3px 0; background: var(--text); }\n.lib-item img, .lib-item .cover { width: 46px; height: 46px; border-radius: 9px; object-fit: cover; background: var(--s3); border: 1px solid var(--border); flex: none; display: grid; place-items: center; color: var(--text-3); }\n.lib-item .meta { min-width: 0; flex: 1; display: flex; flex-direction: column; line-height: 1.3; }\n.lib-item .meta b { font-weight: 500; font-size: 13.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.lib-item .meta span { font-size: 11.5px; color: var(--text-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.lib-item .act { opacity: 0; color: var(--text-2); }\n@media (hover: hover) { .lib-item:hover .act, .lib-item.on .act { opacity: 1; } }\n@media (pointer: coarse) { .lib-item .act { opacity: 1; } }\n.lib-foot { flex: none; display: flex; align-items: center; gap: 8px; padding: 10px 12px 10px 20px; border-top: 1px solid var(--border); font-size: 12px; color: var(--text-3); }\n.lib-foot select { height: 30px; border: 0; background: transparent; color: var(--text-2); font-size: 13px; padding: 0 6px; border-radius: 8px; }\n@media (hover: hover) { .lib-foot select:hover { background: var(--s2); color: var(--text); } }\n.empty { padding: 24px 12px; text-align: center; color: var(--text-3); font-size: 13px; }\n.progress { height: 4px; border-radius: 2px; background: var(--s4); overflow: hidden; }\n.progress > div { height: 100%; background: var(--text); transition: width .2s; }\n\n/* ---------- video export range scrubber ---------- */\n.vdlg { gap: 12px; width: 100%; }\n.vdlg .setting { padding: 0; min-height: 36px; }\n.vrange-sec { display: flex; flex-direction: column; gap: 8px; padding: 4px 0; }\n.vrange-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 14px; }\n.chip.sm { height: 26px; padding: 0 9px; font-size: 12px; }\n.vrange { position: relative; height: 38px; border-radius: 10px; background: var(--bg); border: 1px solid var(--border); overflow: hidden; touch-action: none; }\n.vrange-dens { position: absolute; inset: 4px 6px; width: calc(100% - 12px); height: 28px; pointer-events: none; }\n.vrange-dim { position: absolute; top: 0; bottom: 0; background: rgba(0,0,0,.58); pointer-events: none; }\n.vrange-cur { position: absolute; top: 3px; bottom: 3px; width: 1px; background: rgba(255,255,255,.35); pointer-events: none; }\n.vrange-band { position: absolute; top: 0; bottom: 0; border-top: 2px solid var(--text); border-bottom: 2px solid var(--text); cursor: grab; touch-action: none; }\n.vrange-band:active { cursor: grabbing; }\n.vrange-handle {\n  position: absolute; top: 0; bottom: 0; width: 12px; margin-left: -6px; padding: 0;\n  border-radius: 3px; border: 0; background: var(--text); cursor: ew-resize; touch-action: none;\n  display: grid; place-items: center;\n}\n.vrange-handle::after { content: \"\"; width: 2px; height: 12px; border-radius: 1px; background: #000; opacity: .45; }\n.vrange-inputs { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; gap: 10px; }\n.vrange-in {\n  height: 30px; width: 100%; min-width: 0; padding: 0 8px; border-radius: 8px;\n  border: 1px solid var(--border); background: var(--bg); color: var(--text);\n  font-size: 12.5px; text-align: center; outline: none; transition: border-color .16s var(--ease);\n}\n.vrange-in:focus { border-color: var(--border-strong); }\n.vrange-meta { text-align: left; }\n\n/* ---------- osu!lazer-inspired timing panel ---------- */\n.timing-panel { gap: 12px; }\n.timing-hero { display: grid; grid-template-columns: 78px minmax(0, 1fr); gap: 10px; align-items: stretch; }\n.metro-box {\n  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;\n  padding: 8px 6px; border-radius: 12px; background: var(--s2); border: 1px solid var(--border); cursor: pointer;\n  transition: border-color .16s var(--ease), background .16s var(--ease);\n}\n@media (hover: hover) { .metro-box:hover { border-color: var(--border-strong); background: var(--s3); } }\n.metro-svg { width: 52px; height: 64px; overflow: visible; }\n.metro-arm { transform-origin: 32px 62px; transition: transform .12s var(--ease); }\n.metro-bpm { font-size: 12px; font-weight: 600; color: var(--text); line-height: 1.1; }\n.metro-tag { font-size: 10px; color: var(--text-3); letter-spacing: .04em; }\n.metro-tag.on { color: #5eead4; font-weight: 600; }\n.beat-wf-wrap { border-radius: 12px; background: var(--bg); border: 1px solid var(--border); overflow: hidden; min-height: 128px; position: relative; }\n.beat-wf { display: block; width: 100%; height: 100%; }\n\n.scrub-row {\n  display: grid; grid-template-columns: minmax(0, 1fr) 168px; align-items: center; gap: 8px;\n  padding: 8px 10px; border-radius: 12px; background: var(--s2); border: 1px solid var(--border);\n}\n.scrub-meta { display: flex; flex-direction: column; gap: 2px; min-width: 0; }\n.scrub-meta > span { font-size: 11px; color: var(--text-3); }\n.scrub-val-wrap { display: flex; align-items: baseline; gap: 4px; }\n.scrub-input {\n  width: 66px; border: 0; background: transparent; color: var(--text); font-size: 15px; font-weight: 500;\n  padding: 0; outline: none; font-variant-numeric: tabular-nums;\n}\n.scrub-unit { font-size: 11px; color: var(--text-3); }\n.step-strip {\n  display: grid; grid-template-columns: repeat(6, 1fr); height: 34px; border-radius: 8px; overflow: hidden;\n  border: 1px solid rgba(94, 234, 212, .18);\n}\n.step-btn {\n  border: 0; padding: 0; font: 600 10.5px var(--mono); color: rgba(255,255,255,.86);\n  display: grid; place-items: center; touch-action: none;\n  transition: filter .12s var(--ease), transform .08s var(--ease);\n}\n.step-btn.t0 { background: #1e2a29; }\n.step-btn.t1 { background: #263937; }\n.step-btn.t2 { background: #2f4b48; }\n@media (hover: hover) { .step-btn:hover { filter: brightness(1.22); } }\n.step-btn:active { filter: brightness(1.4); }\n\n.tap-deck { display: flex; align-items: center; justify-content: center; gap: 14px; padding: 4px 0; }\n.tap-side-btns { display: flex; flex-direction: column; gap: 6px; align-items: center; }\n.tap-pad {\n  width: 96px; height: 96px; border-radius: 50%; border: 2px solid var(--border-strong);\n  background: radial-gradient(circle at 50% 35%, var(--s3), var(--s2));\n  color: var(--text); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;\n  transition: transform .1s var(--ease), border-color .16s var(--ease);\n}\n.tap-pad b { font-size: 16px; font-weight: 600; line-height: 1.1; }\n.tap-pad span { font-size: 11px; color: var(--text-2); }\n@media (hover: hover) { .tap-pad:hover { border-color: var(--text-2); } }\n.tap-pad:active { transform: scale(.94); border-color: #5eead4; }\n.tap-pad.hit { animation: tap-ring .24s var(--ease); }\n@keyframes tap-ring { 0% { border-color: #5eead4; transform: scale(.96); } 100% { border-color: var(--border-strong); transform: scale(1); } }\n\n/* ---------- tap tempo & metronome ---------- */\n.tap-bpm { display: flex; align-items: center; gap: 4px; }\n.tap-btn { justify-content: flex-start; gap: 8px; padding: 0 12px; }\n.beat-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--text-3); flex: none; }\n.beat-dot.flash { animation: beat-flash .22s var(--ease); }\n@keyframes beat-flash { 0% { background: #fff; transform: scale(1.45); } 100% { background: var(--text-3); transform: scale(1); } }\n\n.ext-section { padding: 2px 12px 8px; font-size: 13px; color: var(--text-2); }\n\n/* ---------- guided tour ---------- */\n.tour { position: absolute; inset: 0; z-index: 70; }\n.tour-catch { position: absolute; inset: 0; }\n.tour-catch.dim { background: rgba(0,0,0,.66); animation: fade .2s; }\n.tour-hole {\n  position: absolute; border-radius: 14px; pointer-events: none;\n  box-shadow: 0 0 0 9999px rgba(0,0,0,.66); outline: 1px solid rgba(255,255,255,.3);\n  transition: left .3s var(--ease), top .3s var(--ease), width .3s var(--ease), height .3s var(--ease);\n  animation: fade .25s var(--ease);\n}\n.tour-card {\n  position: absolute; display: flex; flex-direction: column; gap: 6px; padding: 16px;\n  background: var(--s2); border: 1px solid var(--border); border-radius: 18px; box-shadow: 0 16px 48px rgba(0,0,0,.6);\n  animation: fade .22s var(--ease);\n}\n.tour-card b { font-size: 15px; font-weight: 500; }\n.tour-card p { margin: 0 0 8px; color: var(--text-2); font-size: 14px; line-height: 1.55; }\n.tour-count { font-size: 12px; font-variant-numeric: tabular-nums; color: var(--text-3); }\n\n/* ---------- shortcuts ---------- */\n.keys { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 4px 20px; margin: 0 -12px; }\n.keys-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 5px 12px; font-size: 13px; color: var(--text-2); }\n.keys kbd { font-size: 12px; font-family: var(--font); padding: 2px 7px; border-radius: 6px; background: var(--s3); border: 1px solid var(--border); color: var(--text); white-space: nowrap; }\n.keys .gesture { font-size: 12px; color: var(--text); text-align: right; }\n\n/* ---------- manual play HUD & results ---------- */\n.mode-chip {\n  display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px;\n  border-radius: 999px; border: 1px solid var(--border); background: transparent;\n  color: var(--text-2); font-size: 12px; white-space: nowrap;\n  transition: background .18s var(--ease), color .18s var(--ease), border-color .18s var(--ease);\n}\n@media (hover: hover) { .mode-chip:hover { color: var(--text); background: var(--s2); border-color: var(--border-strong); } }\n.mode-chip .mode-dot { width: 6px; height: 6px; border-radius: 50%; border: 1.5px solid var(--text-3); background: transparent; transition: background .18s var(--ease), border-color .18s var(--ease); }\n.mode-chip.on { color: var(--text); border-color: var(--border-strong); background: var(--s2); }\n.mode-chip.on .mode-dot { background: var(--text); border-color: var(--text); }\n.play-hud {\n  position: absolute; top: 12px; right: 12px; z-index: 25;\n  display: flex; align-items: center; gap: 8px; padding: 4px 6px 4px 12px;\n  border-radius: 999px; background: rgba(15,15,15,.82); border: 1px solid var(--border);\n  backdrop-filter: blur(8px);\n}\n.play-ach { font-size: 14px; font-weight: 600; color: var(--text); font-variant-numeric: tabular-nums; }\n.play-fl { display: inline-flex; gap: 6px; font-size: 11px; }\n.play-fl i, .res-fl i { font-style: normal; font-weight: 500; }\n.fast { color: #5aa8ff; }\n.late { color: #f26d6d; }\n.play-hint {\n  position: absolute; top: 14px; left: 50%; transform: translateX(-50%); z-index: 20;\n  padding: 6px 14px; border-radius: 999px; background: rgba(18,18,18,.84); border: 1px solid var(--border);\n  color: var(--text-2); font-size: 12px; white-space: nowrap; max-width: calc(100% - 24px); overflow: hidden; text-overflow: ellipsis; pointer-events: none;\n}\n@container mc (max-width: 680px) { .play-hint { top: 58px; } }\n\n.res-scrim {\n  position: absolute; inset: 0; z-index: 45; display: grid; place-items: center; padding: 16px;\n  background: rgba(0,0,0,.76); backdrop-filter: blur(10px); animation: fade .2s var(--ease);\n}\n.res-card {\n  width: min(440px, 100%); max-height: 100%; overflow: auto;\n  display: flex; flex-direction: column; gap: 16px; padding: 20px;\n  background: var(--s1); border: 1px solid var(--border-strong); border-radius: 18px;\n  box-shadow: 0 20px 60px rgba(0,0,0,.7);\n}\n.res-head { display: flex; align-items: center; gap: 10px; }\n.res-song { flex: 1; min-width: 0; display: flex; align-items: center; gap: 10px; }\n.res-song-meta { min-width: 0; display: flex; flex-direction: column; line-height: 1.3; }\n.res-song-meta b { font-size: 15px; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.res-song-meta span { font-size: 12px; color: var(--text-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.res-badge { padding: 3px 9px; border-radius: 999px; font-size: 12px; font-weight: 700; letter-spacing: .02em; }\n.res-badge.ap { background: rgba(246, 211, 101, .18); color: #f6d365; border: 1px solid rgba(246, 211, 101, .45); }\n.res-badge.fc { background: rgba(16, 163, 127, .2); color: #4ce0b3; border: 1px solid rgba(16, 163, 127, .45); }\n.res-hero { display: flex; align-items: center; gap: 18px; padding: 12px 14px; border-radius: 14px; background: var(--s2); }\n.res-rank { font-size: 36px; font-weight: 800; letter-spacing: -.03em; line-height: 1; min-width: 78px; text-align: center; }\n.res-score-col { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; }\n.res-ach { font-size: 26px; font-weight: 600; line-height: 1.1; font-variant-numeric: tabular-nums; }\n.res-ach span { font-size: 15px; color: var(--text-2); margin-left: 2px; }\n.res-sub { display: flex; flex-wrap: wrap; gap: 6px 12px; font-size: 12px; color: var(--text-2); }\n.res-sub b { color: var(--text); font-weight: 500; }\n.res-sub i { font-style: normal; }\n.res-fl { display: inline-flex; gap: 8px; }\n.res-grades { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; }\n.res-grade { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 4px; border-radius: 10px; background: var(--s2); }\n.res-dot { width: 8px; height: 8px; border-radius: 50%; }\n.res-gname { font-size: 11px; color: var(--text-2); }\n.res-grade b { font-size: 15px; font-weight: 600; font-variant-numeric: tabular-nums; }\n.res-table-wrap { border: 1px solid var(--border); border-radius: 12px; overflow: hidden; }\n.res-table { width: 100%; border-collapse: collapse; font-size: 12px; }\n.res-table th, .res-table td { padding: 6px 8px; text-align: right; border-bottom: 1px solid var(--border); }\n.res-table th:first-child, .res-table td:first-child { text-align: left; color: var(--text-2); font-weight: 500; }\n.res-table th { color: var(--text-3); font-weight: 500; background: var(--s2); }\n.res-table tr:last-child td { border-bottom: 0; }\n.res-table tr.dim { opacity: .4; }\n.res-actions { display: flex; align-items: center; gap: 8px; }\n\n/* ---------- live stage loader ---------- */\n.load-card {\n  width: min(290px, calc(100% - 36px));\n  display: flex; flex-direction: column; gap: 10px;\n  padding: 16px 18px; border-radius: 16px;\n  background: rgba(16, 16, 18, .92); border: 1px solid var(--border-strong);\n  box-shadow: 0 14px 40px rgba(0, 0, 0, .55);\n}\n.load-top { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }\n.load-brand { font-size: 13px; font-weight: 600; letter-spacing: .04em; color: var(--text); }\n.load-pct { font-size: 12px; color: var(--text-2); font-variant-numeric: tabular-nums; }\n.load-track { position: relative; height: 4px; border-radius: 999px; background: var(--s3); overflow: hidden; }\n.load-fill { height: 100%; border-radius: 999px; background: var(--text); transition: width .12s linear; }\n.load-fill.indet { width: 38%; animation: load-slide 1.1s var(--ease) infinite; }\n.load-meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 16px; }\n.load-ticker {\n  font-size: 11px; color: var(--text-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;\n  animation: tick-in .14s var(--ease);\n}\n@keyframes tick-in { from { opacity: .45; transform: translateY(3px); } to { opacity: 1; transform: none; } }\n.load-pill {\n  position: absolute; top: 14px; left: 50%; transform: translateX(-50%); z-index: 24;\n  display: inline-flex; align-items: center; gap: 8px;\n  padding: 6px 12px; border-radius: 999px;\n  background: rgba(16, 16, 18, .88); border: 1px solid var(--border-strong);\n  backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);\n  font-size: 12px; color: var(--text-2); pointer-events: none;\n  max-width: calc(100% - 32px); animation: fade .18s var(--ease);\n}\n.load-pill-txt { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n\n/* ---------- storage & offline file manager ---------- */\n.stg-wrap { display: flex; flex-direction: column; gap: 12px; }\n.stg-summary {\n  display: flex; flex-direction: column; gap: 10px;\n  padding: 14px; border-radius: 14px; background: var(--s2); border: 1px solid var(--border);\n}\n.stg-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; }\n.stg-big { font-size: 22px; font-weight: 600; color: var(--text); line-height: 1.15; }\n.stg-badges { display: flex; align-items: center; gap: 6px; flex: none; }\n.stg-pill { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 500; }\n.stg-pill.ok { background: rgba(16, 163, 127, .16); color: #5eead4; border: 1px solid rgba(94, 234, 212, .28); }\n.stg-bar { height: 7px; border-radius: 999px; background: var(--s3); overflow: hidden; display: flex; gap: 2px; }\n.stg-seg { height: 100%; border-radius: 999px; transition: width .25s var(--ease); }\n.stg-seg.charts { background: #34d399; }\n.stg-seg.cache { background: #60a5fa; }\n.stg-legend { display: flex; flex-wrap: wrap; gap: 8px 16px; font-size: 12px; color: var(--text-2); }\n.stg-legend .dot { display: inline-block; width: 7px; height: 7px; border-radius: 50%; margin-right: 5px; vertical-align: middle; }\n.stg-legend .dot.charts { background: #34d399; }\n.stg-legend .dot.cache { background: #60a5fa; }\n.stg-legend b { color: var(--text); font-weight: 500; }\n.stg-sync {\n  display: flex; align-items: center; justify-content: space-between; gap: 10px;\n  padding: 10px 14px; border-radius: 12px; background: var(--s2); border: 1px solid var(--border);\n}\n.stg-sync-info { min-width: 0; }\n.stg-dot { width: 8px; height: 8px; border-radius: 50%; flex: none; }\n.stg-dot.on { background: #34d399; box-shadow: 0 0 0 3px rgba(52, 211, 153, .16); }\n.stg-dot.off { background: #f59e0b; }\n.stg-tabs { display: flex; gap: 4px; padding: 3px; border-radius: 10px; background: var(--s2); border: 1px solid var(--border); }\n.stg-tabs button {\n  flex: 1; height: 30px; border: 0; border-radius: 7px;\n  background: transparent; color: var(--text-2); font-size: 12.5px; font-weight: 500;\n  transition: background .15s var(--ease), color .15s var(--ease);\n}\n.stg-tabs button.on { background: var(--s3); color: var(--text); }\n@media (hover: hover) { .stg-tabs button:not(.on):hover { color: var(--text); } }\n.stg-list { display: flex; flex-direction: column; gap: 6px; max-height: 270px; overflow: auto; }\n.stg-item {\n  display: flex; align-items: center; gap: 8px;\n  padding: 9px 10px; border-radius: 11px; background: var(--s2); border: 1px solid var(--border);\n}\n.stg-item-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }\n.stg-item-title { font-size: 13px; font-weight: 500; color: var(--text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.stg-chips { display: flex; flex-wrap: wrap; gap: 4px; }\n.stg-chip { font-size: 10.5px; color: var(--text-2); background: var(--s3); padding: 1px 6px; border-radius: 6px; font-variant-numeric: tabular-nums; }\n.stg-size { font-size: 12px; color: var(--text); white-space: nowrap; padding: 0 4px; }\n.stg-update-dot {\n  border: 0; border-radius: 999px; padding: 3px 9px; font-size: 11px; font-weight: 500;\n  background: rgba(52, 211, 153, .18); color: #5eead4; cursor: pointer; white-space: nowrap;\n}\n@media (hover: hover) { .stg-update-dot:hover { background: rgba(52, 211, 153, .28); } }\n\n/* ---------- custom language pill ---------- */\n.lang-btn {\n  display: inline-flex; align-items: center; gap: 4px;\n  height: 28px; padding: 0 9px; border-radius: 999px;\n  border: 1px solid var(--border); background: var(--s2); color: var(--text-2);\n  font-size: 12px; cursor: pointer; white-space: nowrap;\n  transition: background .15s var(--ease), color .15s var(--ease), border-color .15s var(--ease);\n}\n@media (hover: hover) { .lang-btn:hover { background: var(--s3); color: var(--text); border-color: var(--border-strong); } }\n\n/* ---------- frosted glass theme (.root.glass) ---------- */\n@keyframes glass-spin {\n  from { transform: rotate(0deg); }\n  to { transform: rotate(360deg); }\n}\n.root.glass {\n  background: #060608;\n  isolation: isolate;\n  --text: #f7f7fa;\n  --text-2: rgba(255, 255, 255, .78);\n  --text-3: rgba(255, 255, 255, .54);\n  --border: rgba(255, 255, 255, .13);\n  --border-strong: rgba(255, 255, 255, .22);\n  --s1: rgba(14, 14, 18, .58);\n  --s2: rgba(255, 255, 255, .08);\n  --s3: rgba(255, 255, 255, .15);\n  --s4: rgba(255, 255, 255, .24);\n}\n.root.glass::before {\n  content: \"\";\n  position: fixed;\n  left: 50%;\n  top: 50%;\n  width: 132vmax;\n  height: 132vmax;\n  margin: -66vmax 0 0 -66vmax;\n  z-index: 0;\n  pointer-events: none;\n  background-color: #09090d;\n  background-image: var(--glass-bg, radial-gradient(circle at 42% 38%, rgba(116, 126, 255, .32), rgba(20, 16, 28, .92) 65%));\n  background-size: cover;\n  background-position: center;\n  filter: blur(20px) saturate(1.3) brightness(.46);\n  will-change: transform;\n  animation: glass-spin 64s linear infinite;\n  transition: background-image .45s var(--ease);\n}\n.root.glass > .studio,\n.root.glass > .pm,\n.root.glass > .ed { z-index: 1; }\n.root.glass .studio,\n.root.glass .ed,\n.root.glass .pm,\n.root.glass .stage,\n.root.glass .pm-dock-wrap { background: transparent; }\n.root.glass .lib,\n.root.glass .lib-rail,\n.root.glass .ed-top,\n.root.glass .ed-tools,\n.root.glass .ed-side,\n.root.glass .tl,\n.root.glass .dock,\n.root.glass .overlay-bar.pm-dock,\n.root.glass .overlay-bar.fs-float,\n.root.glass .load-card {\n  background: rgba(12, 12, 16, .60);\n  border-color: rgba(255, 255, 255, .13);\n  backdrop-filter: blur(14px) saturate(1.25);\n  -webkit-backdrop-filter: blur(14px) saturate(1.25);\n}\n.root.glass .pop,\n.root.glass .dialog,\n.root.glass .sheet {\n  background: rgba(16, 16, 22, .76);\n  border-color: rgba(255, 255, 255, .16);\n  backdrop-filter: blur(26px) saturate(1.4);\n  -webkit-backdrop-filter: blur(26px) saturate(1.4);\n}\n.root.glass .lib-item.on {\n  background: rgba(255, 255, 255, .14);\n  border-color: rgba(255, 255, 255, .22);\n}\n.root.glass .lib-act.primary {\n  background: #f5f5f7;\n  color: #0b0b0d;\n  border-color: transparent;\n}\n.root.glass .btn.fill {\n  background: rgba(255, 255, 255, .92);\n  color: #0b0b0d;\n}\n.root.glass .tabs button.on {\n  background: rgba(255, 255, 255, .16);\n  color: #fff;\n}\n.root.glass .ed-top .btn:not(.fill):not(.icon),\n.root.glass .num-field,\n.root.glass .input {\n  background: rgba(255, 255, 255, .07);\n  border-color: rgba(255, 255, 255, .15);\n}\n.root.glass .num-field .step {\n  background: rgba(255, 255, 255, .09);\n  color: var(--text);\n}\n@media (hover: hover) {\n  .root.glass .num-field .step:hover { background: rgba(255, 255, 255, .18); }\n}\n\n@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }\n", cc = cn(() => import("./EditorApp-BPamGwp0.js").then((e) => ({ default: e.EditorApp }))), lc = cn(() => import("./Studio-0sod03wt.js").then((e) => ({ default: e.Studio }))), uc = [
	"ready",
	"load",
	"play",
	"pause",
	"ended",
	"seek",
	"timeupdate",
	"change",
	"judge",
	"results",
	"error"
], dc = class t extends HTMLElement {
	static observedAttributes = [
		"mode",
		"src",
		"difficulty",
		"controls",
		"controls-layout",
		"controls-style",
		"ui-style",
		"glass",
		"speed",
		"touch-speed",
		"lang",
		"readonly",
		"assets",
		"skin",
		"middle",
		"touch-area",
		"timeline",
		"difficulty-picker",
		"library",
		"play-mode",
		"playable"
	];
	player;
	store;
	shadow;
	mount;
	modeSig = c("player");
	controlsSig = c("auto");
	readonlySig = c(!1);
	filesSig = c(null);
	ctxObj;
	srcLoaded = null;
	teardown = null;
	dragDepth = 0;
	dropSig = c(!1);
	plugins = /* @__PURE__ */ new Map();
	static globalPlugins = /* @__PURE__ */ new Set();
	static instances = /* @__PURE__ */ new Set();
	static use(e) {
		t.globalPlugins.add(e);
		for (let n of t.instances) n.use(e);
		return () => {
			t.globalPlugins.delete(e);
			for (let n of t.instances) n.unuse(e);
		};
	}
	use(e) {
		return this.plugins.has(e) || this.plugins.set(e, f(e, {
			element: this,
			player: this.player,
			ext: this.store.ext,
			notify: (e, t) => this.store.notify(e, t)
		})), () => this.unuse(e);
	}
	unuse(e) {
		this.plugins.get(e)?.(), this.plugins.delete(e);
	}
	layerSig = c(null);
	timelineSig = c(al());
	diffPickerSig = c("dropdown");
	playableSig = c(!0);
	playerLibrarySig = c(!1);
	controlsLayoutSig = c("center");
	controlsStyleSig = c("docked");
	constructor() {
		super(), this.shadow = this.attachShadow({
			mode: "open",
			delegatesFocus: !1
		});
		let e = document.createElement("style");
		e.textContent = sc, this.shadow.append(e), this.mount = document.createElement("div"), this.mount.className = "root", this.shadow.append(this.mount);
		let t = document.createElement("canvas");
		t.setAttribute("aria-label", "maimai playfield"), this.player = ls(t, { assetsBase: this.getAttribute("assets") ?? void 0 }), this.store = y(this.player);
		for (let e of uc) this.player.addEventListener(e, (t) => this.dispatchEvent(new CustomEvent(e, {
			detail: t.detail,
			bubbles: !1,
			composed: !0
		})));
		this.ctxObj = {
			host: this,
			store: this.store,
			mode: this.modeSig,
			files: this.filesSig,
			openFiles: (e, t) => this.openFiles(e, t),
			toggleFullscreen: () => this.toggleFullscreen(),
			editor: { current: null },
			readonly: this.readonlySig,
			timeline: this.timelineSig,
			diffPicker: this.diffPickerSig,
			playable: this.playableSig,
			playerLibrary: this.playerLibrarySig,
			controlsLayout: this.controlsLayoutSig,
			controlsStyle: this.controlsStyleSig,
			layer: this.layerSig,
			setTimeline: (e) => {
				this.timelineSig.value = e, m("timeline", e), this.dispatchEvent(new CustomEvent("layoutchange", {
					detail: { timeline: e },
					composed: !0
				}));
			}
		}, this.addEventListener("keydown", (e) => this.onKey(e)), this.addEventListener("pointerdown", this.onPointerFocus, !0), this.addEventListener("dragenter", (e) => this.onDrag(e, 1)), this.addEventListener("dragleave", (e) => this.onDrag(e, -1)), this.addEventListener("dragover", (e) => {
			!this.hasAttribute("nodrop") && e.dataTransfer?.types.includes("Files") && e.preventDefault();
		}), this.addEventListener("drop", (e) => void this.onDrop(e)), document.addEventListener("fullscreenchange", () => this.store.fullscreen.value = document.fullscreenElement === this || this.hasAttribute("fullscreen"));
	}
	connectedCallback() {
		this.teardown && clearTimeout(this.teardown), this.teardown = null, this.hasAttribute("tabindex") || (this.tabIndex = 0), t.instances.add(this), window.addEventListener("keydown", this.onWinKey);
		for (let e of t.globalPlugins) this.use(e);
		this.applyAttrs(), T(/* @__PURE__ */ n(nl, {
			ctx: this.ctxObj,
			controls: this.controlsSig,
			drop: this.dropSig,
			mount: this.mount
		}), this.mount);
		let e = this.getAttribute("src");
		e && e !== this.srcLoaded && this.loadSrc(e);
	}
	disconnectedCallback() {
		this.teardown = setTimeout(() => {
			T(null, this.mount), this.player.pause(), window.removeEventListener("keydown", this.onWinKey), t.instances.delete(this);
		}, 0);
	}
	attributeChangedCallback(e, t, n) {
		this.isConnected && (e === "src" ? n && n !== this.srcLoaded && this.loadSrc(n) : this.applyAttrs());
	}
	applyAttrs() {
		let e = this.getAttribute("mode") ?? "player";
		this.modeSig.value = e === "editor" || e === "studio" ? e : "player";
		let t = this.getAttribute("controls");
		this.controlsSig.value = t === "always" || t === "none" ? t : "auto", this.readonlySig.value = this.hasAttribute("readonly");
		let n = this.getAttribute("timeline");
		(n === "horizontal" || n === "vertical") && (this.timelineSig.value = n), this.diffPickerSig.value = this.getAttribute("difficulty-picker") === "tabs" ? "tabs" : "dropdown";
		let r = this.getAttribute("playable");
		this.playableSig.value = r !== "off" && r !== "false";
		let i = this.getAttribute("library");
		this.playerLibrarySig.value = i === "open" || i === "closed", this.controlsLayoutSig.value = this.getAttribute("controls-layout") === "compact" ? "compact" : "center", this.controlsStyleSig.value = this.getAttribute("controls-style") === "overlay" ? "overlay" : "docked";
		let a = this.getAttribute("ui-style");
		a === "glass" || a === "solid" ? this.store.uiStyle.value = a : this.hasAttribute("glass") && (this.store.uiStyle.value = "glass");
		let o = this.getAttribute("play-mode");
		(o === "auto" || o === "play") && o !== this.player.playMode && this.player.setPlayMode(o), S(this.getAttribute("lang") ?? document.documentElement.lang);
		let s = {}, c = parseFloat(this.getAttribute("speed") ?? "");
		c > 0 && (s.tapSpeed = c);
		let l = parseFloat(this.getAttribute("touch-speed") ?? "");
		l > 0 && (s.touchSpeed = l);
		let u = this.getAttribute("skin");
		(u === "default" || u === "deluxe") && u !== this.player.settings.skin && (s.skin = u);
		let d = this.getAttribute("middle");
		if ((d === "combo" || d === "score" || d === "score-down" || d === "none") && d !== this.player.settings.middleDisplay && (s.middleDisplay = d), this.hasAttribute("touch-area")) {
			let e = this.getAttribute("touch-area") !== "off" && this.getAttribute("touch-area") !== "false";
			e !== this.player.settings.showSensor && (s.showSensor = e);
		}
		Object.keys(s).length && this.player.updateSettings(s);
		let f = parseInt(this.getAttribute("difficulty") ?? "", 10);
		f > 0 && this.player.data.difficulties.some((e) => e.index === f) && (this.player.difficulty = f);
	}
	async load(e) {
		this.store.loading.value = !0;
		try {
			let t = this.filesSig.value, n = e.files ? {
				maidata: e.files.maidata,
				audio: e.files.audio,
				background: e.files.background,
				video: e.files.video,
				extra: new Map(e.files.extra),
				folder: e.files.folder
			} : {
				maidata: typeof e.maidata == "string" ? e.maidata : t?.maidata ?? "",
				audio: e.audio instanceof Blob ? e.audio : e.audio === null ? void 0 : t?.audio,
				background: e.background instanceof Blob ? e.background : e.background === null ? void 0 : t?.background,
				video: e.video instanceof Blob ? e.video : e.video === null ? void 0 : t?.video,
				extra: t?.extra ? new Map(t.extra) : /* @__PURE__ */ new Map(),
				folder: t?.folder
			};
			this.filesSig.value = n;
			let r = e.difficulty ?? (parseInt(this.getAttribute("difficulty") ?? "", 10) || void 0);
			await this.player.load({
				...e,
				difficulty: r
			}), this.filesSig.value = {
				...n,
				maidata: this.player.getMaidata()
			}, this.hasAttribute("autoplay") && this.player.play().catch(() => {});
		} finally {
			this.store.loading.value = !1;
		}
	}
	async loadZip(e) {
		let t = typeof e == "string" ? await (await fetch(e)).arrayBuffer() : e;
		await this.openFiles(await re(t));
	}
	async loadFiles(e) {
		await this.openFiles(await ae(e));
	}
	async openFiles(t, n = {}) {
		await this.load({
			files: t,
			difficulty: n.difficulty
		}), this.store.notify(`${e("loaded")}: ${this.player.data.title || t.folder || e("untitled")}`);
	}
	async loadSrc(e) {
		this.srcLoaded = e;
		try {
			if (/\.(zip|adx)(\?|#|$)/i.test(e)) return await this.loadZip(e);
			let t = /\.txt(\?|#|$)/i.test(e) ? e.replace(/[^/]*$/, "") : e.endsWith("/") ? e : e + "/", n = /\.txt(\?|#|$)/i.test(e) ? e : t + "maidata.txt", r = await fetch(n);
			if (!r.ok) throw Error(`${r.status} ${n}`);
			let i = await r.text(), a = async (e) => {
				for (let n of e) try {
					let e = await fetch(t + n);
					if (e.ok && !/text\/html/.test(e.headers.get("content-type") ?? "")) return await e.blob();
				} catch {}
			}, [o, s, c] = await Promise.all([
				a([
					"track.mp3",
					"track.ogg",
					"track.wav",
					"track.m4a"
				]),
				a([
					"bg.jpg",
					"bg.png",
					"bg.jpeg",
					"bg.webp"
				]),
				this.hasAttribute("video") ? a([
					"pv.mp4",
					"mv.mp4",
					"bg.mp4"
				]) : Promise.resolve(void 0)
			]);
			await this.load({ files: {
				maidata: i,
				audio: o,
				background: s,
				video: c,
				extra: /* @__PURE__ */ new Map()
			} });
		} catch (e) {
			this.player.dispatchEvent(new CustomEvent("error", { detail: { error: e } }));
		}
	}
	getMaidata() {
		return this.player.getMaidata();
	}
	setMaidata(e) {
		this.player.setMaidata(e);
	}
	get chart() {
		return this.player.chart;
	}
	set chart(e) {
		this.player.chart = e;
	}
	play() {
		return this.player.play();
	}
	pause() {
		this.player.pause();
	}
	stop() {
		this.player.stop();
	}
	get paused() {
		return this.player.paused;
	}
	get currentTime() {
		return this.player.currentTime;
	}
	set currentTime(e) {
		this.player.seek(e);
	}
	get duration() {
		return this.player.duration;
	}
	get startTime() {
		return this.player.startTime;
	}
	get playbackRate() {
		return this.player.playbackRate;
	}
	set playbackRate(e) {
		this.player.playbackRate = e;
	}
	get difficulty() {
		return this.player.difficulty;
	}
	set difficulty(e) {
		this.player.difficulty = e;
	}
	get difficulties() {
		return this.player.data.difficulties.map((e) => ({
			index: e.index,
			level: e.level,
			designer: e.designer
		}));
	}
	get volume() {
		return this.player.settings.volumes.master;
	}
	set volume(e) {
		this.player.updateSettings({ volumes: {
			...this.player.settings.volumes,
			master: e
		} });
	}
	get sfxVolume() {
		return this.player.settings.volumes.sfx;
	}
	set sfxVolume(e) {
		this.player.updateSettings({ volumes: {
			...this.player.settings.volumes,
			sfx: e
		} });
	}
	get settings() {
		return this.player.settings;
	}
	set settings(e) {
		this.player.updateSettings(e);
	}
	setLoop(e, t) {
		this.player.loopStart = e, this.player.loopEnd = t, this.player.updateSettings({ loop: e !== null && t !== null });
	}
	startTour() {
		this.modeSig.value !== "player" && (this.layerSig.value = "tour");
	}
	showShortcuts() {
		this.layerSig.value = "shortcuts";
	}
	get timelineOrientation() {
		return this.timelineSig.value;
	}
	set timelineOrientation(e) {
		this.ctxObj.setTimeline(e === "vertical" ? "vertical" : "horizontal");
	}
	get mode() {
		return this.modeSig.value;
	}
	set mode(e) {
		this.setAttribute("mode", e);
	}
	get playMode() {
		return this.player.playMode;
	}
	set playMode(e) {
		this.player.setPlayMode(e);
	}
	async exportZip() {
		let e = this.filesSig.value ?? {
			maidata: "",
			extra: /* @__PURE__ */ new Map()
		}, t = await ie({
			...e,
			maidata: this.player.getMaidata()
		}, el(this.player.data.title) || e.folder || "chart");
		return new Blob([t], { type: "application/zip" });
	}
	async captureFrame(e = {}) {
		await this.player.whenReady();
		let t = e.size ?? 1080, n = document.createElement("canvas");
		n.width = n.height = t;
		let r = n.getContext("2d");
		return this.player.drawTo(r, e.time ?? this.player.currentTime, 0, 0, t), new Promise((t, r) => n.toBlob((e) => e ? t(e) : r(/* @__PURE__ */ Error("toBlob failed")), e.type ?? "image/png", e.quality));
	}
	async recordVideo(e = {}) {
		let { renderVideo: t } = await import("./video-Co5vTWT-.js");
		return t(this.player, e);
	}
	undo() {
		this.ctxObj.editor.current?.undo();
	}
	redo() {
		this.ctxObj.editor.current?.redo();
	}
	select(e) {
		this.ctxObj.editor.current?.select(e);
	}
	get editor() {
		return this.ctxObj.editor.current?.editor ?? null;
	}
	toggleFullscreen() {
		document.fullscreenElement === this || this.hasAttribute("fullscreen") ? (document.fullscreenElement === this && document.exitFullscreen(), this.removeAttribute("fullscreen"), this.store.fullscreen.value = !1) : this.requestFullscreen && document.fullscreenEnabled ? this.requestFullscreen({ navigationUI: "hide" }).catch(() => this.pseudoFullscreen()) : this.pseudoFullscreen();
	}
	pseudoFullscreen() {
		this.setAttribute("fullscreen", ""), this.store.fullscreen.value = !0;
	}
	onWinKey = (e) => {
		let n = document.activeElement;
		n !== this && (n && n !== document.body && n !== document.documentElement || t.instances.size === 1 && this.onKey(e));
	};
	onPointerFocus = (e) => {
		let t = e.composedPath?.()[0] ?? e.target;
		t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || document.activeElement !== this && this.focus({ preventScroll: !0 });
	};
	onKey(e) {
		let t = e.composedPath()[0];
		if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable) || this.layerSig.value === "tour" || d(this.store.ext, e, this.modeSig.value) || this.modeSig.value !== "player" && this.ctxObj.editor.current?.onKey(e)) return;
		let n = this.player, r = e.key, i = !0;
		e.ctrlKey || e.metaKey || e.altKey || (r === "?" ? this.layerSig.value = this.layerSig.value === "shortcuts" ? null : "shortcuts" : r === " " || r === "k" ? n.toggle() : r === "ArrowLeft" || r === "j" ? n.seek(n.currentTime - (e.shiftKey ? 1 : 5)) : r === "ArrowRight" || r === "l" ? n.seek(n.currentTime + (e.shiftKey ? 1 : 5)) : /^[0-9]$/.test(r) && this.modeSig.value === "player" ? n.seek(n.startTime + (n.duration - n.startTime) * +r / 10) : r === "," ? n.seek(n.currentTime - 1 / 60) : r === "." ? n.seek(n.currentTime + 1 / 60) : r === "Home" ? n.seek(n.startTime) : r === "End" ? n.seek(n.duration) : r === "f" ? this.toggleFullscreen() : r === "m" ? this.volume = this.volume > 0 ? 0 : 1 : r === "[" ? n.playbackRate = Math.max(.25, +(n.playbackRate - .25).toFixed(2)) : r === "]" ? n.playbackRate = Math.min(2, +(n.playbackRate + .25).toFixed(2)) : r === "Escape" && this.hasAttribute("fullscreen") ? this.toggleFullscreen() : i = !1, i && e.preventDefault());
	}
	onDrag(e, t) {
		!this.hasAttribute("nodrop") && e.dataTransfer?.types.includes("Files") && (this.dragDepth = Math.max(0, this.dragDepth + t), this.dropSig.value = this.dragDepth > 0);
	}
	async onDrop(e) {
		if (!this.hasAttribute("nodrop") && e.dataTransfer) {
			e.preventDefault(), this.dragDepth = 0, this.dropSig.value = !1;
			try {
				let t = await tl(e.dataTransfer);
				t.length && await this.loadFiles(t);
			} catch (e) {
				this.player.dispatchEvent(new CustomEvent("error", { detail: { error: e } }));
			}
		}
	}
};
function el(e) {
	return e.replace(/[\\/:*?"<>|]+/g, "_").trim().slice(0, 80);
}
async function tl(e) {
	let t = [...e.items].filter((e) => e.kind === "file").map((e) => e.webkitGetAsEntry?.()).filter(Boolean);
	if (!t.length || !t.some((e) => e.isDirectory)) return [...e.files];
	let n = [], r = async (e, t) => {
		if (e.isFile) {
			let r = await new Promise((t, n) => e.file(t, n));
			n.push(new File([r], r.name, {
				type: r.type,
				lastModified: r.lastModified
			})), Object.defineProperty(n[n.length - 1], "webkitRelativePath", { value: t + r.name });
		} else if (e.isDirectory) {
			let n = e.createReader(), i;
			do {
				i = await new Promise((e, t) => n.readEntries(e, t));
				for (let n of i) await r(n, t + e.name + "/");
			} while (i.length);
		}
	};
	for (let e of t) await r(e, "");
	return n;
}
function nl({ ctx: t, controls: i, drop: a, mount: o }) {
	let s = t.mode.value, c = t.store.fullscreen.value, l = t.store.toast.value, u = t.store.uiStyle.value === "glass", d = t.files.value?.background;
	return b(() => {
		o.classList.toggle("glass", u);
	}, [u, o]), b(() => {
		if (!u || !d) {
			o.style.removeProperty("--glass-bg");
			return;
		}
		let e = URL.createObjectURL(d);
		return o.style.setProperty("--glass-bg", `url("${e}")`), () => {
			URL.revokeObjectURL(e);
		};
	}, [
		u,
		d,
		o
	]), /* @__PURE__ */ n(p, { children: [
		c || s === "player" && !t.playerLibrary.value ? /* @__PURE__ */ n(_, {
			store: t.store,
			controls: c ? "auto" : i.value,
			controlsLayout: t.controlsLayout.value,
			controlsStyle: t.controlsStyle.value,
			onFullscreen: t.toggleFullscreen,
			playable: t.playable.value
		}) : /* @__PURE__ */ n(sn, {
			fallback: /* @__PURE__ */ n(rl, {}),
			children: s === "studio" || s === "player" && t.playerLibrary.value ? /* @__PURE__ */ n(lc, {
				ctx: t,
				playerOnly: s === "player"
			}) : /* @__PURE__ */ n(cc, { ctx: t })
		}),
		l && /* @__PURE__ */ n("div", {
			class: "toast" + (l.error ? " err" : ""),
			role: "status",
			children: l.text
		}, l.id),
		t.layer.value === "shortcuts" && /* @__PURE__ */ n(rc, {
			mode: s,
			onClose: () => t.layer.value = null
		}),
		t.layer.value === "tour" && s !== "player" && /* @__PURE__ */ n(oc, {
			steps: ic,
			onDone: () => {
				t.layer.value = null, m("tour-editor", "done");
			}
		}),
		a.value && /* @__PURE__ */ n("div", {
			class: "dropzone",
			children: /* @__PURE__ */ n("div", {
				class: "col",
				style: { alignItems: "center" },
				children: [/* @__PURE__ */ n(r, {
					name: "upload",
					size: 28
				}), e("dropHere")]
			})
		})
	] });
}
function rl() {
	let [e, t] = E(!1);
	return b(() => {
		let e = setTimeout(() => t(!0), 150);
		return () => clearTimeout(e);
	}, []), /* @__PURE__ */ n("div", {
		class: "loading",
		style: {
			position: "absolute",
			inset: 0,
			display: "grid",
			placeItems: "center"
		},
		children: e && /* @__PURE__ */ n("div", { class: "spinner" })
	});
}
function il(e = "mai-chart") {
	customElements.get(e) || customElements.define(e, class extends dc {}), e === "mai-chart" && !customElements.get("kuru-mai") && customElements.define("kuru-mai", class extends dc {});
}
function al() {
	let e = te("timeline");
	if (e === "vertical" || e === "horizontal") return e;
	try {
		return matchMedia("(pointer: fine)").matches && innerWidth >= 900 ? "vertical" : "horizontal";
	} catch {
		return "horizontal";
	}
}
// src/index.ts
il();
export { as as DEFAULT_SETTINGS, k as Editor, dc as MaiChartElement, os as Player, u as compileChart, ls as createPlayer, il as define, i as emptyMaidata, D as noteText, s as parseChart, l as parseMaidata, ae as readFileList, re as readZip, h as serializeChart, ne as serializeMaidata, t as setField, ie as writeZip };
