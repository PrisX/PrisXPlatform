import { d as e, f as t, i as n, n as r, o as i, s as a, u as o } from "./geom-C1thp28j.js";
// node_modules/preact/dist/preact.mjs
var s, c, l, u, d, f, p, m, h, g, _, v = Symbol.for("pv"), y = {}, b = [], x = /^m(i|n|o|s|text|space)$/, S = Array.isArray, C = b.slice, w = Object.assign;
function T(e) {
	e && e.parentNode && e.remove();
}
function ee(e, t, n) {
	var r, i, a, o = {}, s = arguments.length;
	for (a in t) a == "key" ? r = t[a] : a == "ref" && typeof e != "function" ? i = t[a] : o[a] = t[a];
	return s > 2 && (o.children = s > 3 ? C.call(arguments, 2) : n), E(e, o, r, i, null);
}
function E(e, t, n, r, i) {
	var a = {
		type: e,
		props: t,
		key: n,
		ref: r,
		__k: null,
		__: null,
		__b: 0,
		__e: null,
		__c: null,
		constructor: v,
		__v: i || ++c,
		__i: -1,
		__u: 0
	};
	return !i && s.vnode && s.vnode(a), a;
}
function D(e) {
	return e.children;
}
function O(e, t) {
	this.props = e, this.context = t, this.__g = 0;
}
function te(e, t) {
	if (t != null) {
		for (var n; t < e.__k.length; t++) if ((n = e.__k[t]) && n.__e) return n.__e;
		if (typeof e.type != "function" || e.props.__P) return null;
	}
	return e.__ && te(e.__, e.__i + 1);
}
function ne(e) {
	(8 & e.__g || (e.__g |= 8, u.push(e), f++)) && d == s.debounceRendering || ((d = s.debounceRendering) || queueMicrotask)(k);
}
function k() {
	try {
		for (var e, t, n, r, i, a, o, c = 1; u.length;) if (s.__k && s.__k(), u.length > c && u.sort(p), e = u.shift(), c = u.length, e && 8 & e.__g && (i = e.__P) && (r = (t = e.__v).__e, a = [], o = [], (n = w({ constructor: v }, t)).__v = t.__v + 1, s.vnode && s.vnode(n), ce(i, n, t, e.__n, i.namespaceURI, 32 & t.__u ? [r] : null, a, r || te(t), 32 & t.__u, o), n.__v = t.__v, n.__.__k[n.__i] = n, de(a, n, o), t.__ = t.__e = null, n.__e != r)) for (; (n = n.__) && n.__c && !n.props.__P;) n.__e = null, n.__k.some(function(e) {
			return e && (n.__e = e.__e);
		});
	} finally {
		(f = u.length) && (d || queueMicrotask)(k);
	}
}
function re(e, t, n, r, i, a, o, s, c, l, u) {
	var d, f, p, m, h, g, _, v = r.__k || b;
	for (S(t) || (t = [t]), c = ie(n, t, v, c, g = t.length), d = 0; d < g; d++) (p = n.__k[d]) != null && (f = ~p.__i && v[p.__i] || y, p.__i = d, _ = ce(e, p, f, i, a, o, s, c, l, u), m = p.__e, (f.ref != p.ref || 8 & f.__u) && (f.ref && pe(f.ref, null, p, f), p.ref && u.push(p.ref, p.__c || m, p)), h ||= m, !(4 & p.__u) || p.__v && c && c == f.__e && typeof p.type == "function" ? typeof p.type == "function" && _ !== void 0 ? c = _ : m && (c = m.nextSibling) : c = A(p, c, e, !f.__v), f.__ && (f.__ = f.__e = null), p.__u &= -21);
	return n.__e = h, c;
}
function ie(e, t, n, r, i) {
	var a, o, s, c, l, u, d, f, p, m = n.length, h = m, g = 0, _ = 0, y = e.__k = Array(i);
	for (a = 0; a < i; a++) (o = t[a]) != null && typeof o != "boolean" && typeof o != "function" ? (typeof o != "object" || o.constructor === String ? o = y[a] = E(null, o) : S(o) ? o = y[a] = E(D, { children: o }) : o.constructor === v && o.__b ? o = y[a] = E(o.type, o.props, o.key, o.ref, o.__v) : y[a] = o, c = a + g, o.__ = e, o.__b = e.__b + 1, s = null, ~(l = o.__i = M(o, n, c, h)) && (h--, (s = n[l]) && (s.__u |= 2)), s && s.__v ? (o.__u |= 16, l == c - 1 ? g-- : l == c + 1 ? g++ : l != c && (l > c ? g-- : g++, _ = 1)) : (~l || (i > m ? g-- : i < m && g++), typeof o.type != "function" && (o.__u |= 4))) : y[a] = null;
	if (_) {
		for (u = [], d = [], a = 0; a < i; a++) if ((o = y[a]) && 16 & o.__u) {
			for (g = 0, f = u.length; g < f;) u[p = g + f >> 1] < o.__i ? g = p + 1 : f = p;
			u[g] = o.__i, d[a] = g + 1;
		}
		for (g = u.length; a--;) d[a] && (d[a] == g ? g-- : y[a].__u |= 4);
	}
	if (h) for (a = 0; a < m; a++) !(s = n[a]) || 2 & s.__u || (s.__e == r && (r = te(s)), me(s, s));
	return r;
}
function A(e, t, n, r) {
	var i, a, o, s, c;
	if (typeof e.type == "function") {
		if (e.props.__P) return t;
		if (i = e.__k) for (a = 0; a < i.length; a++) (o = i[a]) && (o.__ = e, t = A(o, t, n, !1));
		return t;
	}
	for (t && !t.parentNode && (t = te(e)) && !t.parentNode && (t = null), s = e.__e, c = t; c && c.nodeType == 8;) c = c.nextSibling;
	for (s != c && (!r && n.moveBefore && s.parentNode ? n.moveBefore(s, t) : n.insertBefore(s, t || null)), t = s; (t &&= t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"););
	return t;
}
function j(e, t) {
	return t ||= [], e != null && typeof e != "boolean" && (S(e) ? e.some(function(e) {
		j(e, t);
	}) : t.push(e)), t;
}
function M(e, t, n, r) {
	var i, a = e.key, o = e.type, s = t[n], c = s && !(2 & s.__u);
	if (s === null && a == null || c && a == s.key && o == s.type) return n;
	if (r > +!!c) {
		for (i = n - 1; i >= 0; i--) if ((s = t[i]) && !(2 & s.__u) && a == s.key && o == s.type) return i;
		for (i = n + 1; i < t.length; i++) if ((s = t[i]) && !(2 & s.__u) && a == s.key && o == s.type) return i;
	}
	return -1;
}
function ae(e, t, n) {
	n ??= "", t[0] == "-" ? e.setProperty(t, n) : e[t] = n;
}
function oe(e, t, n, r, i) {
	var a, o;
	if (t == "style") {
		if (typeof n == "string") e.style.cssText = n;
		else {
			if (typeof r == "string" && (e.style.cssText = r = ""), r) for (t in r) n && t in n || ae(e.style, t);
			if (n) for (t in n) r && n[t] === r[t] || ae(e.style, t, n[t]);
		}
	} else if (t[0] == "o" && t[1] == "n") typeof n != "function" && (n = null), (e.__e ||= {})[t] = n, n && typeof r == "function" || (o = _[t] || (_[t] = se(t)), (e.__a ||= {})[t] = g, a = t != (t = t.replace(h, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), n ? e.addEventListener(t, o, a) : e.removeEventListener(t, o, a));
	else {
		if (i == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
		else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
			e[t] = n ?? "";
			return;
		} catch {}
		if (typeof n == "function") return;
		n == null || !1 === n && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && n == 1 ? "" : n);
	}
}
function se(e) {
	return function(t) {
		var n = this.__e;
		if (n) {
			if (n = n[e], t[m] == null) t[m] = g++;
			else if (t[m] < this.__a[e]) return;
			return n(s.event ? s.event(t) : t);
		}
	};
}
function ce(e, t, n, r, i, a, o, c, l, u) {
	var d, f, p, m, h, g, _, y, x, S, C, ee, E, ne, k, ie, A, j, M = t.type;
	if (t.constructor !== v) return null;
	128 & n.__u && (l = 32 & n.__u, d = n.__c.__z) && (t.__u |= l, f = a = [], d.nodeType == 8 ? c = le(d, a) : a.push(d), c = a[0] || c), (d = s.__b) && d(t);
	e: if (typeof M == "function") {
		p = o.length;
		try {
			if (y = t.props, x = (d = M.prototype) && d.render, S = (d = M.contextType) && r[d.__c], C = d ? S ? S.props.value : d.__ : r, (m = n.__c) ? (t.__c = m, 2 & m.__g && (m.__g |= 1)) : (x ? t.__c = m = new M(y, C) : (t.__c = m = new O(y, C), m.constructor = M, m.render = he), S && S.sub(m), m.state || (m.state = {}), m.__n = r, m.__g |= 8, m.__h = [], m.__k = []), x && (m.__s || (m.__s = m.state), M.getDerivedStateFromProps && (m.__s == m.state && (m.__s = w({}, m.__s)), w(m.__s, M.getDerivedStateFromProps(y, m.__s)))), h = m.props, g = m.state, m.__v = t, n.__c) {
				if (y !== h && x && !M.getDerivedStateFromProps && m.componentWillReceiveProps && m.componentWillReceiveProps(y, C), t.__v == n.__v && !(8 & m.__g) || !(4 & m.__g) && m.shouldComponentUpdate && !1 === m.shouldComponentUpdate(y, m.__s, C)) {
					t.__v != n.__v && (m.props = y, m.state = m.__s, m.__g &= -9), t.__e = n.__e, t.__k = n.__k, t.__k.some(function(e) {
						e && (e.__ = t);
					}), b.push.apply(m.__h, m.__k), m.__k = [], m.__h.length && o.push(m), c = te(n);
					break e;
				}
				m.componentWillUpdate && m.componentWillUpdate(y, m.__s, C), x && m.componentDidUpdate && m.__h.push(function() {
					m.componentDidUpdate(h, g, _);
				});
			} else x && !M.getDerivedStateFromProps && m.componentWillMount && m.componentWillMount(), x && m.componentDidMount && m.__h.push(m.componentDidMount);
			m.context = C, m.props = y, m.__P = e, m.__g &= -5, ee = s.__r, E = x ? 1 : 25;
			do
				m.__g &= -9, ee && ee(t), d = m.render(m.props, m.state = m.__s, m.context);
			while (8 & m.__g && --E);
			x && (b.push.apply(m.__h, m.__k), m.__k = []), m.state = m.__s, m.getChildContext && (r = w({}, r, m.getChildContext())), x && n.__c && m.getSnapshotBeforeUpdate && (_ = m.getSnapshotBeforeUpdate(h, g)), ne = d && d.type === D && d.key == null ? d.props.children : d, y.__P && (d = c, i = (e = y.__P).namespaceURI, l = a = null, n.props && n.props.__P != e && (n.__k.some(function(e) {
				e && me(e, e);
			}), n.__k = null), c = n.__k && te(n, 0)), c = re(e, ne, t, n, r, i, a, o, c, l, u), y.__P && (t.__e = null, c = d), t.__u &= -161, f && f.some(T), m.__h.length && o.push(m), 1 & m.__g && (m.__g &= -4);
		} catch (e) {
			if (o.length = p, t.__v = null, l || a) {
				if (e && e.then) {
					if (t.__u |= 128 | l, a) {
						for (~(A = a.indexOf(c || void 0)) || (A = a.length); (j = a[A - 1]) && j.nodeType == 8;) A--;
						for (; A < a.length; A++) if (j = a[A]) {
							if (a[A] = null, k) {
								if (j == ie) break;
							} else {
								if (j.nodeType != 8) break;
								j.data.startsWith("$s") && (ie = le(k = j));
							}
						}
					}
					if (!k) {
						for (; c && c.nodeType == 8 && c.nextSibling;) c = c.nextSibling;
						k = c;
					}
					(d = le(k = t.__c.__z || (t.__c.__z = k))) ? (t.__e = k, c = d) : t.__e = c, c &&= c.nextSibling;
				} else a && a.some(T);
			} else t.__e = n.__e;
			t.__k ||= n.__k || [], t.__k.some(function(e) {
				e && (e.__ = t);
			}), e && e.then || ue(t), (d = n.__c) && d.__v != t && ((t.__c = d).__v = t), s.__e(e, t, n);
		}
	} else c = t.__e = fe(n.__e, t, n, r, i, a, o, l, u, e);
	return (d = s.diffed) && d(t), c;
}
function le(e, t) {
	if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var n = 1; e = e.nextSibling;) {
		if (e.nodeType == 8) {
			if (e.data.startsWith("$s")) n++;
			else if (e.data.startsWith("/$s") && !--n) return e;
		}
		t && t.push(e);
	}
}
function ue(e) {
	e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(ue));
}
function de(e, t, n) {
	for (var r = 0; r < n.length;) pe(n[r++], n[r++], n[r++]);
	s.__c && s.__c(t, e), e.some(function(t) {
		try {
			e = t.__h, t.__h = [], e.some(function(e) {
				e.call(t);
			});
		} catch (e) {
			s.__e(e, t.__v);
		}
	});
}
function fe(e, t, n, r, i, a, o, c, l, u) {
	var d, f, p, m, h, g, _, v, b = n.props || y, S = t.props, w = t.type;
	if (w == "svg" ? i = "http://www.w3.org/2000/svg" : w == "math" ? i = "http://www.w3.org/1998/Math/MathML" : i ||= "http://www.w3.org/1999/xhtml", a) {
		for (d = 0; d < a.length; d++) if ((h = a[d]) && (w ? h.localName == w : h.nodeType == 3)) {
			e = h, a[d] = null;
			break;
		}
	}
	if (!e) {
		if (v = u.ownerDocument || document, !w) return v.createTextNode(S);
		e = v.createElementNS(i, w, S.is ? S : u), c &&= (s.__m && s.__m(t, a), !1), a = null;
	}
	if (w) {
		if (u = w == "template" && e.content || e, a = w == "textarea" && S.defaultValue != null ? null : a && C.call(u.childNodes), !c && a) for (b = {}, d = 0; d < e.attributes.length; d++) b[(h = e.attributes[d]).name] = h.value;
		for (d in b) h = b[d], d == "dangerouslySetInnerHTML" ? p = h : d == "children" || d in S || d == "value" && "defaultValue" in S || d == "checked" && "defaultChecked" in S || oe(e, d, null, h, i);
		for (d in S) h = S[d], d == "children" ? m = h : d == "dangerouslySetInnerHTML" ? f = h : d == "value" ? g = h : d == "checked" ? _ = h : c && typeof h != "function" || b[d] === h || oe(e, d, h, b[d], i);
		f ? (c || p && (f.__html == p.__html || f.__html == e.innerHTML) || (e.innerHTML = f.__html), t.__k = []) : (p && (e.textContent = ""), (w == "foreignObject" || i == "http://www.w3.org/1998/Math/MathML" && x.test(w)) && (i = "http://www.w3.org/1999/xhtml"), re(u, m, t, n, r, i, a, o, a ? a[0] : n.__k && te(n, 0), c, l), a && a.some(T)), c && w != "textarea" || (d = "value", w == "progress" && g == null ? e.removeAttribute(d) : g == null || g === e[d] && (w != "progress" || g) || oe(e, d, g, b[d], i), d = "checked", _ != null && _ != e[d] && oe(e, d, _, b[d], i));
	} else b === S || c && e.data == S || (e.data = S);
	return e;
}
function pe(e, t, n, r) {
	try {
		typeof e == "function" ? t ? t.__x = e(t) || 1 : (r &&= r.__c || r.__e) && (t = r.__x) && (r.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
	} catch (e) {
		s.__e(e, n);
	}
}
function me(e, t, n) {
	var r, i, a, o;
	if (s.unmount && s.unmount(e), !(r = e.ref) || r.current && r.current != e.__e || pe(r, null, t, e), r = e.__c) {
		if (r.componentWillUnmount) try {
			r.componentWillUnmount();
		} catch (e) {
			s.__e(e, t);
		}
		r.__P = r.__n = null;
	}
	if (r = e.__k) for (o = 0; o < r.length; o++) r[o] && me(r[o], t, typeof e.type != "function" || n && !e.props.__P);
	n || ((r = e.__c) && (r = r.__z) && (i = le(r, a = [])) && (r == e.__e && a.some(T), T(i), T(r)), T(e.__e)), e.__e = e.__c = e.__ = null;
}
function he(e, t, n) {
	return this.constructor(e, n);
}
function ge(e, t) {
	var n, r, i, a;
	s.__ && s.__(e, t), t.nodeType == 9 && (t = t.documentElement), r = (n = e && 32 & e.__u) ? null : t.__k, t.__k = E(D, { children: [e] }), i = [], a = [], ce(t, t.__k, r || y, y, t.namespaceURI, r ? null : t.firstChild ? C.call(t.childNodes) : null, i, r ? r.__e : t.firstChild, n, a), de(i, t.__k, a), t.__k.props.children = null;
}
s = { __e: function(e, t, n, r) {
	for (var i, a, o; t = t.__;) if ((i = t.__c) && (t = i.__v) && !(1 & i.__g)) {
		i.__g |= 4;
		try {
			if ((o = (a = i.constructor) && a.getDerivedStateFromError) && i.setState(a.getDerivedStateFromError(e)), i.componentDidCatch && (i.componentDidCatch(e, r || {}), o = 1), o && 8 & i.__g) return void (i.__g |= 2);
		} catch (t) {
			e = t;
		}
	}
	throw f = 0, e;
} }, c = 0, l = function(e) {
	return e != null && e.constructor === v;
}, O.prototype.setState = function(e, t) {
	var n = this.__s;
	n && n != this.state || (n = this.__s = w({}, this.state)), typeof e == "function" && (e = e(w({}, n), this.props)), e && (w(n, e), this.__v && (t && this.__k.push(t), ne(this)));
}, O.prototype.forceUpdate = function(e) {
	this.__v && (this.__g |= 4, e && this.__h.push(e), ne(this));
}, O.prototype.render = D, u = [], f = 0, p = function(e, t) {
	return e.__v.__b - t.__v.__b;
}, m = Symbol(), h = /(PointerCapture)$|Capture$/i, g = 0, _ = {};
// node_modules/preact/hooks/dist/hooks.mjs
var _e, N, et, tt = Object.is, nt = 0, rt = [], it = [], P = s, at = P.__r, ot = P.diffed, st = P.__c, ct = P.unmount;
function lt(e) {
	var t = _e++;
	P.__h && P.__h(N, t, nt || e), nt = 0;
	var n = N.__H || (N.__H = {
		__: [],
		__h: []
	});
	return n.__[t] || (n.__[t] = {});
}
function F(e) {
	return nt = 1, ut(on, e);
}
function ut(e, t, n) {
	var r, i = lt(2);
	return i.t = e, i.__c || (i.__ = [n ? n(t) : on(void 0, t), function(e) {
		var t = (i.__N || i.__)[0], n = i.t(t, e);
		tt(t, n) || (i.__N = [n, i.__[1]], i.__c.setState({}));
	}], i.__c = N, N.__f || (N.__f = !0, N.shouldComponentUpdate = (r = N.shouldComponentUpdate, function(e, t, n) {
		var i = this.__H;
		if (!i) return !0;
		var a = !1, o = this.props != e;
		if (i.__.some(function(e) {
			e.__N && (a = !0, tt(e.__[0], e.__N[0]) || (o = !0));
		}), r) {
			var s = r.call(this, e, t, n);
			return a ? s || o : s;
		}
		return !a || o;
	}))), i.__;
}
function dt(e, t) {
	var n = lt(3);
	!P.__s && an(n.__H, t) && (n.__P = !0, n.__ = e, n.u = t, N.__H.__h.push(n));
}
function ft(e, t) {
	var n = lt(4);
	!P.__s && an(n.__H, t) && (n.__P = !1, n.__ = e, n.u = t, N.__h.push(n));
}
function I(e) {
	return nt = 5, pt(function() {
		return { current: e };
	}, []);
}
function pt(e, t) {
	var n = lt(7);
	return an(n.__H, t) && (n.__ = e(), n.__H = t), n.__;
}
function mt() {
	for (var e = lt(11), t = N.__v; !e.__;) {
		var n = t.__c || t, r = n.__m || !t.__ && (n.__m = ["P0", 0]);
		r && (e.__ = r[0] + "-" + r[1]++), t = t.__;
	}
	return e.__;
}
function ht(e) {
	for (var t, n = [], r = function() {
		try {
			nn(t);
		} catch (r) {
			e ? P.__e(r, { __: (t = t.__P) && t.__v }) : (t.__c = function() {
				throw r;
			}, n.push(t));
		}
	}; t = it.shift();) r();
	it = n;
}
function gt() {
	var e;
	do
		for (ht(1); e = rt.shift();) {
			var t = e.__H;
			if (e.__P && t) try {
				t.__h.some(nn), t.__h.some(rn), t.__h = [];
			} catch (n) {
				t.__h = [], P.__e(n, e.__v);
			}
		}
	while (it.length);
}
P.__k = ht, P.__r = function(e) {
	at && at(e);
	var t = e.__c, n = t.__H;
	n && (N == t ? t.__h = [] : (n.__h.some(nn), n.__h.some(rn)), n.__h = [], n.__.some(function(e) {
		e.__N && (e.__ = e.__N), e.u = e.__N = void 0;
	})), N = t, _e = 0;
}, P.diffed = function(e) {
	ot && ot(e);
	var t = e.__c;
	t && t.__H && (t.__H.__h.length && tn(rt.push(t)), t.__H.__.some(function(e) {
		e.u && (e.__H = e.u);
	})), N = null;
}, P.__c = function(e, t) {
	t.some(function(e) {
		try {
			e.__h.some(nn), e.__h = e.__h.filter(function(e) {
				return !e.__ || rn(e);
			});
		} catch (t) {
			e.__h = [function() {
				throw t;
			}];
		}
	}), st && st(e, t);
}, P.unmount = function(e) {
	ct && ct(e);
	var t, n, r = e.__c;
	r && r.__H && (r.__H.__.some(function(r) {
		try {
			if (r.__P && r.__c) {
				if (n === void 0) {
					for (n = e.__; n && (!n.__c || !n.__c.__P);) n = n.__;
					n &&= n.__c;
				}
				r.__P = n, tn(it.push(r));
			} else nn(r);
		} catch (e) {
			t = e;
		}
	}), r.__H = void 0, t && P.__e(t, r.__v));
};
var _t = typeof requestAnimationFrame == "function";
function en(e) {
	var t = function() {
		clearTimeout(n), _t && cancelAnimationFrame(r), setTimeout(e);
	}, n = setTimeout(t, 35), r = _t && requestAnimationFrame(t);
}
function tn(e) {
	e != 1 && et == P.requestAnimationFrame || ((et = P.requestAnimationFrame) || en)(gt);
}
function nn(e) {
	var t = e.__c;
	typeof t == "function" && (e.__c = void 0, t());
}
function rn(e) {
	e.__c = e.__();
}
function an(e, t) {
	return !e || e.length != t.length || t.some(function(t, n) {
		return !tt(t, e[n]);
	});
}
function on(e, t) {
	return typeof t == "function" ? t(e) : t;
}
// node_modules/@preact/signals-core/dist/signals-core.module.js
var sn = Symbol.for("preact-signals");
function cn() {
	if (pn > 1) pn--;
	else {
		var e, t = !1;
		for ((function() {
			var e = _n;
			for (_n = void 0; e !== void 0;) {
				var t = e.S;
				if (t.v === e.v) for (var n = t.t; n !== void 0; n = n.x) n.i === e.i && (n.i = t.i);
				e = e.o;
			}
		})(); fn !== void 0;) {
			var n = fn;
			for (fn = void 0, mn++; n !== void 0;) {
				var r = n.u;
				if (n.u = void 0, n.f &= -3, !(8 & n.f) && nr(n)) try {
					n.c();
				} catch (n) {
					t ||= (e = n, !0);
				}
				n = r;
			}
		}
		if (mn = 0, pn--, t) throw e;
	}
}
function ln(e) {
	if (pn > 0) return e();
	gn = ++hn, pn++;
	try {
		return e();
	} finally {
		cn();
	}
}
var un, L = void 0;
function dn(e) {
	var t = L, n = un;
	un = L = void 0;
	try {
		return e();
	} finally {
		L = t, un = n;
	}
}
var fn = void 0, pn = 0, mn = 0, hn = 0, gn = 0, _n = void 0, er = 0;
function tr(e) {
	if (L !== void 0) {
		var t = e.n;
		if (t === void 0 || t.t !== L) return t = {
			i: 0,
			S: e,
			p: L.s,
			n: void 0,
			t: L,
			e: void 0,
			x: void 0,
			r: t
		}, L.s !== void 0 && (L.s.n = t), L.s = t, e.n = t, 32 & L.f && e.S(t), t;
		if (t.i === -1) return t.i = 0, t.n !== void 0 && (t.n.p = t.p, t.p !== void 0 && (t.p.n = t.n), t.p = L.s, t.n = void 0, L.s.n = t, L.s = t), t;
	}
}
function R(e, t) {
	this.v = e, this.i = 0, this.n = void 0, this.t = void 0, this.l = 0, this.W = t?.watched, this.Z = t?.unwatched, this.name = t?.name;
}
R.prototype.brand = sn, R.prototype.h = function() {
	return !0;
}, R.prototype.S = function(e) {
	var t = this, n = this.t;
	n !== e && e.e === void 0 && (e.x = n, this.t = e, n === void 0 ? dn(function() {
		var e;
		(e = t.W) == null || e.call(t);
	}) : n.e = e);
}, R.prototype.U = function(e) {
	var t = this;
	if (this.t !== void 0) {
		var n = e.e, r = e.x;
		n !== void 0 && (n.x = r, e.e = void 0), r !== void 0 && (r.e = n, e.x = void 0), e === this.t && (this.t = r, r === void 0 && dn(function() {
			var e;
			(e = t.Z) == null || e.call(t);
		}));
	}
}, R.prototype.subscribe = function(e) {
	var t = this;
	return dr(function() {
		var n = t.value;
		dn(function() {
			return e(n);
		});
	}, { name: "sub" });
}, R.prototype.valueOf = function() {
	return this.value;
}, R.prototype.toString = function() {
	return this.value + "";
}, R.prototype.toJSON = function() {
	return this.value;
}, R.prototype.peek = function() {
	var e = this;
	return dn(function() {
		return e.value;
	});
}, Object.defineProperty(R.prototype, "value", {
	get: function() {
		var e = tr(this);
		return e !== void 0 && (e.i = this.i), this.v;
	},
	set: function(e) {
		if (e !== this.v) {
			if (mn > 100) throw Error("Cycle detected");
			{
				let e = this;
				pn !== 0 && mn === 0 && e.l !== gn && (e.l = gn, _n = {
					S: e,
					v: e.v,
					i: e.i,
					o: _n
				});
			}
			this.v = e, this.i++, er++, pn++;
			try {
				for (var t = this.t; t !== void 0; t = t.x) t.t.N();
			} finally {
				cn();
			}
		}
	}
});
function z(e, t) {
	return new R(e, t);
}
function nr(e) {
	for (var t = e.s; t !== void 0; t = t.n) if (t.S.i !== t.i || !t.S.h() || t.S.i !== t.i) return !0;
	return !1;
}
function rr(e) {
	for (var t = e.s; t !== void 0; t = t.n) {
		var n = t.S.n;
		if (n !== void 0 && (t.r = n), t.S.n = t, t.i = -1, t.n === void 0) {
			e.s = t;
			break;
		}
	}
}
function ir(e) {
	for (var t = e.s, n = void 0; t !== void 0;) {
		var r = t.p;
		t.i === -1 ? (t.S.U(t), r !== void 0 && (r.n = t.n), t.n !== void 0 && (t.n.p = r)) : n = t, t.S.n = t.r, t.r !== void 0 && (t.r = void 0), t = r;
	}
	e.s = n;
}
function ar(e, t) {
	R.call(this, void 0, t), this.x = e, this.s = void 0, this.g = er - 1, this.f = 4;
}
ar.prototype = new R(), ar.prototype.h = function() {
	if (this.f &= -3, 1 & this.f) return !1;
	if ((36 & this.f) == 32 || (this.f &= -5, this.g === er)) return !0;
	if (this.g = er, this.f |= 1, this.i > 0 && !nr(this)) return this.f &= -2, !0;
	var e = L;
	try {
		rr(this), L = this;
		var t = this.x();
		(16 & this.f || this.v !== t || this.i === 0) && (this.v = t, this.f &= -17, this.i++);
	} catch (e) {
		this.v = e, this.f |= 16, this.i++;
	}
	return L = e, ir(this), this.f &= -2, !0;
}, ar.prototype.S = function(e) {
	if (this.t === void 0) {
		this.f |= 36;
		for (var t = this.s; t !== void 0; t = t.n) t.S.S(t);
	}
	R.prototype.S.call(this, e);
}, ar.prototype.U = function(e) {
	if (this.t !== void 0 && (R.prototype.U.call(this, e), this.t === void 0)) {
		this.f &= -33;
		for (var t = this.s; t !== void 0; t = t.n) t.S.U(t);
	}
}, ar.prototype.N = function() {
	if (!(2 & this.f)) {
		this.f |= 6;
		for (var e = this.t; e !== void 0; e = e.x) e.t.N();
	}
}, Object.defineProperty(ar.prototype, "value", { get: function() {
	if (1 & this.f) throw Error("Cycle detected");
	var e = tr(this);
	if (this.h(), e !== void 0 && (e.i = this.i), 16 & this.f) throw this.v;
	return this.v;
} });
function or(e, t) {
	return new ar(e, t);
}
function sr(e) {
	var t = e.j;
	if (e.j = void 0, typeof t == "function") {
		pn++;
		var n = L;
		L = void 0;
		try {
			t();
		} catch (t) {
			throw e.x = void 0, e.f &= -2, e.f |= 8, cr(e), t;
		} finally {
			L = n, cn();
		}
	}
}
function cr(e) {
	for (var t = e.s; t !== void 0; t = t.n) t.S.U(t);
	e.s = void 0, sr(e);
}
function lr(e) {
	if (L !== this) throw Error("Out-of-order effect");
	ir(this), L = e, this.f &= -2;
	try {
		8 & this.f && cr(this);
	} finally {
		cn();
	}
}
function ur(e, t) {
	this.x = e, this.j = void 0, this.s = void 0, this.u = void 0, this.f = 32, this.name = t?.name, un && un.push(this);
}
ur.prototype.c = function() {
	var e = this.S();
	try {
		if (8 & this.f || this.x === void 0) return;
		var t = this.x();
		typeof t == "function" && (this.j = t);
	} finally {
		e();
	}
}, ur.prototype.S = function() {
	if (1 & this.f) throw Error("Cycle detected");
	this.f |= 1, this.f &= -9, sr(this), rr(this), pn++;
	var e = L;
	return L = this, lr.bind(this, e);
}, ur.prototype.N = function() {
	2 & this.f || (this.f |= 2, this.u = fn, fn = this);
}, ur.prototype.d = function() {
	this.x = void 0, this.f |= 8, 1 & this.f || cr(this);
}, ur.prototype.dispose = function() {
	this.d();
};
function dr(e, t) {
	var n = new ur(e, t);
	try {
		n.c();
	} catch (e) {
		throw n.d(), e;
	}
	var r = n.d.bind(n);
	return r[Symbol.dispose] = r, r;
}
// node_modules/@preact/signals/dist/signals.module.js
var fr, pr, mr, hr = typeof window < "u" && !!window.__PREACT_SIGNALS_DEVTOOLS__, gr = [], _r = [];
dr(function() {
	fr = this.N;
})();
function ei(e, t) {
	s[e] = t.bind(null, s[e] || function() {});
}
function ti(e) {
	if (mr) {
		var t = mr;
		mr = void 0, t();
	}
	mr = e && e.S();
}
function ni(e) {
	var t = this, n = e.data, r = function(e, t) {
		return pt(function() {
			return z(e, t);
		}, []);
	}(n);
	r.name = "ReactiveDom", r.value = n;
	var i = pt(function() {
		for (var e = t, n = t.__v; n = n.__;) if (n.__c) {
			n.__c.__$f |= 4;
			break;
		}
		var i = or(function() {
			var e = r.value.value;
			return e === 0 ? 0 : !0 === e ? "" : e || "";
		}), a = or(function() {
			return !Array.isArray(i.value) && !l(i.value);
		}), o = dr(function() {
			if (this.N = ui, a.value) {
				var t = i.value;
				e.__v && e.__v.__e && e.__v.__e.nodeType === 3 && (e.__v.__e.data = t);
			}
		}), s = t.__$u.d;
		return t.__$u.d = function() {
			o(), s.call(this);
		}, [a, i];
	}, []), a = i[0], o = i[1];
	return a.value ? o.peek() : o.value;
}
ni.displayName = "ReactiveTextNode", Object.defineProperties(R.prototype, {
	constructor: {
		configurable: !0,
		value: ee(D, null).constructor
	},
	type: {
		configurable: !0,
		value: ni
	},
	props: {
		configurable: !0,
		get: function() {
			var e = this;
			return { data: { get value() {
				return e.value;
			} } };
		}
	},
	__b: {
		configurable: !0,
		value: 1
	}
}), ei("__b", function(e, t) {
	if (ti(), pr = void 0, typeof t.type == "string") {
		var n, r = t.props;
		for (var i in r) if (i !== "children") {
			var a = r[i];
			a instanceof R && (n || (t.__np = n = {}), n[i] = a, r[i] = a.peek());
		}
	}
	e(t);
}), ei("__r", function(e, t) {
	if (e(t), t.type !== D) {
		ti();
		var n, r = t.__c;
		r && (r.__$f &= -2, (n = r.__$u) === void 0 && (r.__$u = n = function(e, t) {
			var n;
			return dr(function() {
				n = this;
			}, { name: t }), n.c = e, n;
		}(function(e) {
			return function() {
				var t;
				hr && ((t = this.y) == null || t.call(this)), e.__$f |= 1, e.setState({});
			};
		}(r), typeof t.type == "function" ? t.type.displayName || t.type.name : ""))), pr = r, ti(n);
	}
}), ei("__e", function(e, t, n, r) {
	ti(), pr = void 0, e(t, n, r);
}), ei("diffed", function(e, t) {
	ti(), pr = void 0;
	var n;
	if (typeof t.type == "string" && (n = t.__e)) {
		var r = t.__np, i = t.props, a = n.U;
		if (a) for (var o in a) {
			var s = a[o];
			s === void 0 || r && o in r || (s.d(), a[o] = void 0);
		}
		if (r) for (var c in a || (a = {}, n.U = a), r) {
			var l = a[c], u = r[c];
			l === void 0 ? (l = ri(n, c, u, i), a[c] = l) : l.o(u, i);
		}
	}
	e(t);
});
function ri(e, t, n, r) {
	var i = t in e && e.ownerSVGElement === void 0, a = z(n);
	return {
		o: function(e, t) {
			a.value = e, r = t;
		},
		d: dr(function() {
			this.N = ui;
			var n = a.value.value;
			r[t] !== n && (r[t] = n, i ? e[t] = n : n != null && (!1 !== n || t[4] === "-") ? e.setAttribute(t, n) : e.removeAttribute(t));
		})
	};
}
ei("unmount", function(e, t) {
	if (typeof t.type == "string") {
		var n = t.__e;
		if (n) {
			var r = n.U;
			if (r) for (var i in n.U = void 0, r) {
				var a = r[i];
				a && a.d();
			}
		}
		var o = t.__np;
		if (o) {
			var s = t.props;
			for (var c in o) s[c] = o[c];
		}
		t.__np = void 0;
	} else {
		var l = t.__c;
		if (l) {
			l.__$f |= 8;
			var u = l.__$u;
			u && (l.__$u = void 0, u.d());
			var d = l.__$m;
			if (d) {
				l.__$m = void 0;
				for (var f; f = d.pop();) f[Symbol.dispose] && f[Symbol.dispose]();
			}
		}
	}
	e(t);
}), ei("__k", function(e) {
	return dn(e);
}), ei("__h", function(e, t, n, r) {
	r < 3 && (t.__$f |= 2), e(t, n, r);
}), O.prototype.shouldComponentUpdate = function(e, t) {
	if (this.__R) return !0;
	var n = this.__$u, r = n && n.s !== void 0;
	for (var i in t) return !0;
	if (this.__f || typeof this.u == "boolean" && !0 === this.u) {
		var a = 2 & this.__$f;
		if (!(r || a || 4 & this.__$f) || 1 & this.__$f) return !0;
	} else if (!(r || 4 & this.__$f) || 3 & this.__$f) return !0;
	for (var o in e) if (o !== "__source" && e[o] !== this.props[o]) return !0;
	for (var s in this.props) if (!(s in e)) return !0;
	return !1;
};
function ii(e, t) {
	var n = I(e);
	return n.current = e, pr.__$f |= 4, pt(function() {
		return or(function() {
			return n.current();
		}, t);
	}, []);
}
var ai = typeof requestAnimationFrame > "u" ? setTimeout : function(e) {
	var t = function() {
		clearTimeout(n), cancelAnimationFrame(r), e();
	}, n = setTimeout(t, 35), r = requestAnimationFrame(t);
}, oi = function(e) {
	queueMicrotask(function() {
		queueMicrotask(e);
	});
};
function si() {
	ln(function() {
		for (var e; e = gr.shift();) fr.call(e);
	});
}
function ci() {
	gr.push(this) === 1 && (s.requestAnimationFrame || ai)(si);
}
function li() {
	ln(function() {
		for (var e; e = _r.shift();) fr.call(e);
	});
}
function ui() {
	_r.push(this) === 1 && (s.requestAnimationFrame || oi)(li);
}
function di(e, t) {
	var n = I(e);
	n.current = e;
	var r = pr;
	dt(function() {
		return dr(function() {
			if (this.N = ci, !(r && 8 & r.__$f)) return n.current();
		}, t);
	}, []);
}
function fi(e, t, n) {
	let r = t.key.length === 1 ? t.key.toLowerCase() : t.key;
	for (let i of e.shortcuts) if ((i.key.length === 1 ? i.key.toLowerCase() : i.key) === r && !!i.ctrl === (t.ctrlKey || t.metaKey) && !!i.alt === t.altKey && (i.shift === void 0 || i.shift === t.shiftKey) && (!i.modes || i.modes.includes(n))) {
		t.preventDefault();
		try {
			i.run(t);
		} catch (e) {
			console.error("[KuruMai] shortcut failed", e);
		}
		return !0;
	}
	return !1;
}
function pi(e, t) {
	let n = [], r = (e) => {
		let t = !1, r = () => {
			t || (t = !0, e());
		};
		return n.push(r), r;
	}, { ext: i, player: a, element: o } = t, s = {
		element: o,
		player: a,
		on(e, t) {
			let n = (e) => t(e);
			return o.addEventListener(e, n), r(() => o.removeEventListener(e, n));
		},
		addButton(e) {
			return i.buttons.value = [...i.buttons.value.filter((t) => t.id !== e.id), e], r(() => i.buttons.value = i.buttons.value.filter((t) => t !== e));
		},
		addSettings(e) {
			return i.sections.value = [...i.sections.value.filter((t) => t.id !== e.id), e], r(() => i.sections.value = i.sections.value.filter((t) => t !== e));
		},
		addShortcut(e) {
			return i.shortcuts.push(e), r(() => {
				let t = i.shortcuts.indexOf(e);
				t >= 0 && i.shortcuts.splice(t, 1);
			});
		},
		addOverlay(e) {
			return a.overlays.add(e), a.invalidate(), r(() => {
				a.overlays.delete(e), a.invalidate();
			});
		},
		notify: t.notify
	};
	try {
		let t = e.setup(s);
		typeof t == "function" && n.push(t);
	} catch (t) {
		console.error(`[KuruMai] plugin "${e.name}" failed to start`, t);
	}
	return () => {
		for (let t of n.splice(0).reverse()) try {
			t();
		} catch (t) {
			console.error(`[KuruMai] plugin "${e.name}" cleanup failed`, t);
		}
	};
}
// src/core/frac.ts
function mi(e, t) {
	for (e = Math.abs(e), t = Math.abs(t); t;) [e, t] = [t, e % t];
	return e || 1;
}
var hi = (e, t) => e / mi(e, t) * t;
function B(e, t = 1) {
	if (t === 0) throw Error("zero denominator");
	if (t < 0 && (e = -e, t = -t), !Number.isInteger(e) || !Number.isInteger(t)) return aa(e / t);
	let n = mi(e, t);
	return {
		n: e / n,
		d: t / n
	};
}
var gi = {
	n: 0,
	d: 1
}, _i = (e, t) => B(e.n * t.d + t.n * e.d, e.d * t.d), ea = (e, t) => B(e.n * t.d - t.n * e.d, e.d * t.d), V = (e, t) => e.n * t.d - t.n * e.d, ta = (e, t) => e.n === t.n && e.d === t.d, na = (e) => e.n / e.d, ra = (e) => Math.floor(e.n / e.d), ia = (e) => e.d === 1 ? `${e.n}` : `${e.n}/${e.d}`;
function aa(e, t = 1 << 20) {
	if (Number.isInteger(e)) return {
		n: e,
		d: 1
	};
	let n = e < 0 ? -1 : 1;
	e = Math.abs(e);
	let [r, i, a, o] = [
		0,
		1,
		1,
		0
	], s = e;
	for (let n = 0; n < 64; n++) {
		let n = Math.floor(s), c = n * i + r, l = n * o + a;
		if (l > t) break;
		[r, i, a, o] = [
			i,
			c,
			o,
			l
		];
		let u = s - n;
		if (Math.abs(i / o - e) < 1e-12 || u < 1e-12) break;
		s = 1 / u;
	}
	return B(n * i, o);
}
function oa(e) {
	let t = e.trim(), n = /^([+-]?)(\d*)(?:\.(\d*))?$/.exec(t);
	if (n && (n[2] || n[3])) {
		let e = n[2] || "0", t = n[3] || "", r = 10 ** t.length, i = Number(e) * r + (t ? Number(t) : 0);
		if (Number.isSafeInteger(i)) return B(n[1] === "-" ? -i : i, r);
	}
	let r = Number(t);
	return Number.isFinite(r) && t !== "" ? aa(r) : null;
}
// src/core/slide/tables.json
var sa = /*#__PURE__*/ JSON.parse("[{\"name\":\"circle2\",\"slideCode\":\"1Q9K2\",\"const\":0.465,\"classicConst\":0.5293,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":false,\"isLast\":false},{\"areas\":[\"A2\"],\"on\":5,\"finish\":7,\"skippable\":true,\"isLast\":true}]},{\"name\":\"circle3\",\"slideCode\":\"1Q9K3\",\"const\":0.233,\"classicConst\":0.2726,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A2\"],\"on\":7,\"finish\":11,\"skippable\":false,\"isLast\":false},{\"areas\":[\"A3\"],\"on\":13,\"finish\":15,\"skippable\":true,\"isLast\":true}]},{\"name\":\"circle4\",\"slideCode\":\"1Q9K4\",\"const\":0.155,\"classicConst\":0.1836,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A2\"],\"on\":7,\"finish\":11,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A3\"],\"on\":14,\"finish\":19,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A4\"],\"on\":21,\"finish\":23,\"skippable\":true,\"isLast\":true}]},{\"name\":\"circle5\",\"slideCode\":\"1Q9K5\",\"const\":0.116,\"classicConst\":0.1384,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A2\"],\"on\":7,\"finish\":11,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A3\"],\"on\":14,\"finish\":19,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A4\"],\"on\":23,\"finish\":27,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A5\"],\"on\":29,\"finish\":31,\"skippable\":true,\"isLast\":true}]},{\"name\":\"circle6\",\"slideCode\":\"1Q9K6\",\"const\":0.093,\"classicConst\":0.1111,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A2\"],\"on\":7,\"finish\":11,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A3\"],\"on\":14,\"finish\":19,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A4\"],\"on\":23,\"finish\":27,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A5\"],\"on\":31,\"finish\":35,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A6\"],\"on\":37,\"finish\":39,\"skippable\":true,\"isLast\":true}]},{\"name\":\"circle7\",\"slideCode\":\"1Q9K7\",\"const\":0.078,\"classicConst\":0.0927,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A2\"],\"on\":7,\"finish\":11,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A3\"],\"on\":14,\"finish\":19,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A4\"],\"on\":23,\"finish\":27,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A5\"],\"on\":31,\"finish\":35,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A6\"],\"on\":39,\"finish\":43,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A7\"],\"on\":45,\"finish\":47,\"skippable\":true,\"isLast\":true}]},{\"name\":\"circle8\",\"slideCode\":\"1Q9K8\",\"const\":0.066,\"classicConst\":0.0796,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A2\"],\"on\":7,\"finish\":11,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A3\"],\"on\":14,\"finish\":19,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A4\"],\"on\":23,\"finish\":27,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A5\"],\"on\":31,\"finish\":35,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A6\"],\"on\":39,\"finish\":43,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A7\"],\"on\":46,\"finish\":51,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A8\"],\"on\":53,\"finish\":55,\"skippable\":true,\"isLast\":true}]},{\"name\":\"circle1\",\"slideCode\":\"1Q9K1\",\"const\":0.058,\"classicConst\":0.0697,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A2\"],\"on\":7,\"finish\":11,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A3\"],\"on\":14,\"finish\":19,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A4\"],\"on\":23,\"finish\":27,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A5\"],\"on\":31,\"finish\":35,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A6\"],\"on\":39,\"finish\":43,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A7\"],\"on\":46,\"finish\":51,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A8\"],\"on\":54,\"finish\":59,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A1\"],\"on\":61,\"finish\":63,\"skippable\":true,\"isLast\":true}]},{\"name\":\"line3\",\"slideCode\":\"1K3\",\"const\":0.182,\"classicConst\":0.2106,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A2\",\"B2\"],\"on\":6,\"finish\":9,\"skippable\":false,\"isLast\":false},{\"areas\":[\"A3\"],\"on\":10,\"finish\":13,\"skippable\":true,\"isLast\":true}]},{\"name\":\"line4\",\"slideCode\":\"1K4\",\"const\":0.19,\"classicConst\":0.2106,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":4,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B2\"],\"on\":6,\"finish\":9,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B3\"],\"on\":11,\"finish\":14,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A4\"],\"on\":15,\"finish\":18,\"skippable\":true,\"isLast\":true}]},{\"name\":\"line5\",\"slideCode\":\"1K5\",\"const\":0.152,\"classicConst\":0.191,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":4,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":5,\"finish\":7,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\"],\"on\":10,\"finish\":12,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B5\"],\"on\":13,\"finish\":16,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A5\"],\"on\":17,\"finish\":19,\"skippable\":true,\"isLast\":true}]},{\"name\":\"line6\",\"slideCode\":\"1K6\",\"const\":0.19,\"classicConst\":0.2106,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":4,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B8\"],\"on\":6,\"finish\":9,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B7\"],\"on\":11,\"finish\":14,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A6\"],\"on\":15,\"finish\":18,\"skippable\":true,\"isLast\":true}]},{\"name\":\"line7\",\"slideCode\":\"1K7\",\"const\":0.182,\"classicConst\":0.2106,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A8\",\"B8\"],\"on\":6,\"finish\":9,\"skippable\":false,\"isLast\":false},{\"areas\":[\"A7\"],\"on\":10,\"finish\":13,\"skippable\":true,\"isLast\":true}]},{\"name\":\"v1\",\"slideCode\":\"1CK1\",\"const\":0.185,\"classicConst\":0.191,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":4,\"finish\":7,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\"],\"on\":8,\"finish\":13,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":14,\"finish\":16,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A1\"],\"on\":17,\"finish\":19,\"skippable\":true,\"isLast\":true}]},{\"name\":\"v2\",\"slideCode\":\"1CK2\",\"const\":0.15,\"classicConst\":0.191,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":4,\"finish\":7,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\"],\"on\":8,\"finish\":13,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B2\"],\"on\":14,\"finish\":16,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A2\"],\"on\":17,\"finish\":19,\"skippable\":true,\"isLast\":true}]},{\"name\":\"v3\",\"slideCode\":\"1CK3\",\"const\":0.158,\"classicConst\":0.191,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":4,\"finish\":7,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\"],\"on\":8,\"finish\":13,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B3\"],\"on\":14,\"finish\":16,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A3\"],\"on\":17,\"finish\":19,\"skippable\":true,\"isLast\":true}]},{\"name\":\"v4\",\"slideCode\":\"1CK4\",\"const\":0.158,\"classicConst\":0.191,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":4,\"finish\":7,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\"],\"on\":8,\"finish\":13,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B4\"],\"on\":14,\"finish\":16,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A4\"],\"on\":17,\"finish\":19,\"skippable\":true,\"isLast\":true}]},{\"name\":\"v6\",\"slideCode\":\"1CK6\",\"const\":0.158,\"classicConst\":0.191,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":4,\"finish\":7,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\"],\"on\":8,\"finish\":13,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B6\"],\"on\":14,\"finish\":16,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A6\"],\"on\":17,\"finish\":19,\"skippable\":true,\"isLast\":true}]},{\"name\":\"v7\",\"slideCode\":\"1CK7\",\"const\":0.158,\"classicConst\":0.191,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":4,\"finish\":7,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\"],\"on\":8,\"finish\":13,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B7\"],\"on\":14,\"finish\":16,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A7\"],\"on\":17,\"finish\":19,\"skippable\":true,\"isLast\":true}]},{\"name\":\"v8\",\"slideCode\":\"1CK8\",\"const\":0.154,\"classicConst\":0.191,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":4,\"finish\":7,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\"],\"on\":8,\"finish\":13,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B8\"],\"on\":14,\"finish\":16,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A8\"],\"on\":17,\"finish\":19,\"skippable\":true,\"isLast\":true}]},{\"name\":\"ppqq1\",\"slideCode\":\"1P3K1\",\"const\":0.065,\"classicConst\":0.1051,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":5,\"finish\":7,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\"],\"on\":10,\"finish\":13,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B4\"],\"on\":15,\"finish\":17,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A3\"],\"on\":21,\"finish\":26,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A2\"],\"on\":29,\"finish\":32,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A1\"],\"on\":33,\"finish\":35,\"skippable\":true,\"isLast\":true}]},{\"name\":\"ppqq2\",\"slideCode\":\"1P3K2\",\"const\":0.086,\"classicConst\":0.1292,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":5,\"finish\":7,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\"],\"on\":9,\"finish\":13,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B4\"],\"on\":14,\"finish\":17,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A3\"],\"on\":20,\"finish\":25,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A2\"],\"on\":26,\"finish\":28,\"skippable\":true,\"isLast\":true}]},{\"name\":\"ppqq3\",\"slideCode\":\"1P3K3\",\"const\":0.157,\"classicConst\":0.1774,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":4,\"finish\":7,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\"],\"on\":9,\"finish\":13,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B4\"],\"on\":14,\"finish\":17,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A3\"],\"on\":19,\"finish\":22,\"skippable\":true,\"isLast\":true}]},{\"name\":\"ppqq4\",\"slideCode\":\"1P3P3K4\",\"const\":0.065,\"classicConst\":0.0796,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":5,\"finish\":7,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\"],\"on\":9,\"finish\":13,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B4\"],\"on\":14,\"finish\":17,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A3\"],\"on\":20,\"finish\":25,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A2\"],\"on\":28,\"finish\":33,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":34,\"finish\":37,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\"],\"on\":39,\"finish\":43,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B4\"],\"on\":44,\"finish\":46,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A4\"],\"on\":47,\"finish\":49,\"skippable\":true,\"isLast\":true}]},{\"name\":\"ppqq5\",\"slideCode\":\"1P3P3K5\",\"const\":0.065,\"classicConst\":0.0796,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":5,\"finish\":7,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\"],\"on\":9,\"finish\":13,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B4\"],\"on\":14,\"finish\":17,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A3\"],\"on\":20,\"finish\":25,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A2\"],\"on\":28,\"finish\":33,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":34,\"finish\":37,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\"],\"on\":39,\"finish\":43,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B5\"],\"on\":44,\"finish\":46,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A5\"],\"on\":47,\"finish\":49,\"skippable\":true,\"isLast\":true}]},{\"name\":\"ppqq6\",\"slideCode\":\"1P3K6\",\"const\":0.067,\"classicConst\":0.0519,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":5,\"finish\":7,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\"],\"on\":9,\"finish\":13,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B4\"],\"on\":14,\"finish\":17,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A3\"],\"on\":20,\"finish\":25,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A2\"],\"on\":28,\"finish\":33,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":34,\"finish\":37,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\",\"B8\"],\"on\":38,\"finish\":40,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B7\",\"B6\"],\"on\":42,\"finish\":44,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A6\"],\"on\":46,\"finish\":48,\"skippable\":true,\"isLast\":true}]},{\"name\":\"ppqq7\",\"slideCode\":\"1P3K7\",\"const\":0.079,\"classicConst\":0.0559,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":5,\"finish\":7,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\"],\"on\":9,\"finish\":13,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B4\"],\"on\":14,\"finish\":17,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A3\"],\"on\":20,\"finish\":25,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A2\"],\"on\":28,\"finish\":33,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":34,\"finish\":37,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B8\"],\"on\":38,\"finish\":42,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A7\"],\"on\":43,\"finish\":46,\"skippable\":true,\"isLast\":true}]},{\"name\":\"ppqq8\",\"slideCode\":\"1P3K8\",\"const\":0.0626,\"classicConst\":0.0885,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":5,\"finish\":7,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\"],\"on\":9,\"finish\":13,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B4\"],\"on\":14,\"finish\":17,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A3\"],\"on\":20,\"finish\":25,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A2\"],\"on\":28,\"finish\":33,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\",\"A1\"],\"on\":35,\"finish\":37,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A8\"],\"on\":38,\"finish\":41,\"skippable\":true,\"isLast\":true}]},{\"name\":\"L2\",\"slideCode\":\"1A7K2\",\"const\":0.1,\"classicConst\":0.1306,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B8\",\"A8\"],\"on\":6,\"finish\":10,\"skippable\":false,\"isLast\":false},{\"areas\":[\"A7\"],\"on\":12,\"finish\":19,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B8\"],\"on\":21,\"finish\":24,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":25,\"finish\":28,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A2\"],\"on\":29,\"finish\":32,\"skippable\":true,\"isLast\":true}]},{\"name\":\"L3\",\"slideCode\":\"1A7K3\",\"const\":0.104,\"classicConst\":0.1222,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B8\",\"A8\"],\"on\":6,\"finish\":10,\"skippable\":false,\"isLast\":false},{\"areas\":[\"A7\"],\"on\":12,\"finish\":18,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B7\"],\"on\":20,\"finish\":22,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\"],\"on\":25,\"finish\":27,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B3\"],\"on\":28,\"finish\":31,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A3\"],\"on\":32,\"finish\":34,\"skippable\":true,\"isLast\":true}]},{\"name\":\"L4\",\"slideCode\":\"1A7K4\",\"const\":0.098,\"classicConst\":0.1306,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B8\",\"A8\"],\"on\":6,\"finish\":10,\"skippable\":false,\"isLast\":false},{\"areas\":[\"A7\"],\"on\":12,\"finish\":19,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B6\"],\"on\":21,\"finish\":24,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B5\"],\"on\":25,\"finish\":28,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A4\"],\"on\":29,\"finish\":32,\"skippable\":true,\"isLast\":true}]},{\"name\":\"L5\",\"slideCode\":\"1A7K5\",\"const\":0.105,\"classicConst\":0.1451,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":3,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B8\",\"A8\"],\"on\":6,\"finish\":10,\"skippable\":false,\"isLast\":false},{\"areas\":[\"A7\"],\"on\":12,\"finish\":18,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B6\",\"A6\"],\"on\":21,\"finish\":24,\"skippable\":false,\"isLast\":false},{\"areas\":[\"A5\"],\"on\":27,\"finish\":28,\"skippable\":true,\"isLast\":true}]},{\"name\":\"s\",\"slideCode\":\"1B7B3K5\",\"const\":0.13,\"classicConst\":0.1296,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":4,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B8\"],\"on\":7,\"finish\":9,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B7\"],\"on\":10,\"finish\":12,\"skippable\":true,\"isLast\":false},{\"areas\":[\"C\"],\"on\":14,\"finish\":17,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B3\"],\"on\":19,\"finish\":21,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B4\"],\"on\":22,\"finish\":25,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A5\"],\"on\":27,\"finish\":30,\"skippable\":true,\"isLast\":true}]},{\"name\":\"pq1\",\"slideCode\":\"1P0K1\",\"const\":0.095,\"classicConst\":0.112,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":4,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B8\"],\"on\":5,\"finish\":8,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B7\"],\"on\":9,\"finish\":11,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B6\"],\"on\":12,\"finish\":14,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B5\"],\"on\":15,\"finish\":17,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B4\"],\"on\":19,\"finish\":21,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B3\"],\"on\":22,\"finish\":24,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B2\"],\"on\":25,\"finish\":29,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A1\"],\"on\":30,\"finish\":33,\"skippable\":true,\"isLast\":true}]},{\"name\":\"pq2\",\"slideCode\":\"1P0K2\",\"const\":0.112,\"classicConst\":0.1237,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":4,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B8\"],\"on\":5,\"finish\":8,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B7\"],\"on\":9,\"finish\":11,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B6\"],\"on\":12,\"finish\":14,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B5\"],\"on\":16,\"finish\":18,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B4\"],\"on\":19,\"finish\":21,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B3\"],\"on\":22,\"finish\":26,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A2\"],\"on\":27,\"finish\":30,\"skippable\":true,\"isLast\":true}]},{\"name\":\"pq3\",\"slideCode\":\"1P0K3\",\"const\":0.125,\"classicConst\":0.1381,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":4,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B8\"],\"on\":5,\"finish\":8,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B7\"],\"on\":9,\"finish\":11,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B6\"],\"on\":12,\"finish\":14,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B5\"],\"on\":16,\"finish\":18,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B4\"],\"on\":20,\"finish\":23,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A3\"],\"on\":25,\"finish\":27,\"skippable\":true,\"isLast\":true}]},{\"name\":\"pq4\",\"slideCode\":\"1P0K4\",\"const\":0.139,\"classicConst\":0.1562,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":4,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B8\"],\"on\":5,\"finish\":8,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B7\"],\"on\":9,\"finish\":11,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B6\"],\"on\":12,\"finish\":14,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B5\"],\"on\":16,\"finish\":20,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A4\"],\"on\":22,\"finish\":24,\"skippable\":true,\"isLast\":true}]},{\"name\":\"pq5\",\"slideCode\":\"1P0K5\",\"const\":0.16,\"classicConst\":0.18,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":4,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B8\"],\"on\":5,\"finish\":8,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B7\"],\"on\":9,\"finish\":12,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B6\"],\"on\":14,\"finish\":17,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A5\"],\"on\":19,\"finish\":21,\"skippable\":true,\"isLast\":true}]},{\"name\":\"pq6\",\"slideCode\":\"1P0K6\",\"const\":0.08,\"classicConst\":0.0873,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":4,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B8\"],\"on\":5,\"finish\":8,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B7\"],\"on\":9,\"finish\":11,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B6\"],\"on\":13,\"finish\":15,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B5\"],\"on\":16,\"finish\":18,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B4\"],\"on\":19,\"finish\":21,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B3\"],\"on\":22,\"finish\":24,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B2\"],\"on\":25,\"finish\":27,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":28,\"finish\":30,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B8\"],\"on\":31,\"finish\":33,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B7\"],\"on\":35,\"finish\":38,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A6\"],\"on\":40,\"finish\":42,\"skippable\":true,\"isLast\":true}]},{\"name\":\"pq7\",\"slideCode\":\"1P0K7\",\"const\":0.084,\"classicConst\":0.0942,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":4,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B8\"],\"on\":7,\"finish\":9,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B7\"],\"on\":10,\"finish\":12,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B6\"],\"on\":13,\"finish\":15,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B5\"],\"on\":16,\"finish\":18,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B4\"],\"on\":20,\"finish\":22,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B3\"],\"on\":23,\"finish\":25,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B2\"],\"on\":26,\"finish\":28,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":30,\"finish\":32,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B8\"],\"on\":33,\"finish\":36,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A7\"],\"on\":37,\"finish\":40,\"skippable\":true,\"isLast\":true}]},{\"name\":\"pq8\",\"slideCode\":\"1P0K8\",\"const\":0.0895,\"classicConst\":0.1024,\"judgeQueue\":[{\"areas\":[\"A1\"],\"on\":0,\"finish\":4,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B8\"],\"on\":5,\"finish\":8,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B7\"],\"on\":9,\"finish\":11,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B6\"],\"on\":12,\"finish\":14,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B5\"],\"on\":15,\"finish\":17,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B4\"],\"on\":19,\"finish\":21,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B3\"],\"on\":22,\"finish\":24,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B2\"],\"on\":25,\"finish\":27,\"skippable\":true,\"isLast\":false},{\"areas\":[\"B1\"],\"on\":28,\"finish\":32,\"skippable\":true,\"isLast\":false},{\"areas\":[\"A8\"],\"on\":33,\"finish\":36,\"skippable\":true,\"isLast\":true}]}]"), ca = (e, t) => ({
	re: e,
	im: t
}), la = (e, t) => ca(e.re + t.re, e.im + t.im), H = (e, t) => ca(e.re - t.re, e.im - t.im), ua = (e, t) => ca(e.re * t.re - e.im * t.im, e.re * t.im + e.im * t.re), da = (e, t) => ca(e.re * t, e.im * t), U = (e) => Math.hypot(e.re, e.im), fa = (e) => Math.atan2(e.im, e.re), W = (e, t) => ca(e * Math.cos(t), e * Math.sin(t)), pa = ca(0, 1), ma = ca(0, 0);
function ha(e) {
	let t = Math.floor(e), n = e - t;
	return n > .5 ? t + 1 : n < .5 || t % 2 == 0 ? t : t + 1;
}
function ga(e, t) {
	return e - t * ha(e / t);
}
var G = 4.8, _a = G * Math.cos(Math.PI * 3 / 8), eo = _a / Math.cos(Math.PI / 8), K = Math.cos(Math.PI / 8) / 2, to = 1 - K, no = Math.PI / 4, ro = (to * to + K * K - 2 * to * K * Math.cos(no)) / (2 * to - 2 * K * Math.cos(no)), io = G * K, ao = G * (K + ro), oo = no, so = Math.acos((ro * ro + K * K - (to - ro) * (to - ro)) / (2 * K * ro)), co = G * Math.PI / 32, lo = (e) => W(G, Math.PI * (5 / 8 - e / 4)), uo = (e) => W(eo, Math.PI * (5 / 8 - e / 4));
function fo(e) {
	return e === 0 ? {
		c: ma,
		r: _a
	} : e === 9 ? {
		c: ma,
		r: G
	} : {
		c: W(io, Math.PI * (.75 - e / 4)),
		r: io
	};
}
function po(e, t, n) {
	let r = H(e, t.c), i = Math.acos(t.r / U(r));
	return ga(fa(r) + (n ? i : -i), Math.PI * 2);
}
function mo(e, t) {
	let n = Math.PI * (.75 - e / 4), r = t ? n - so : n + so, i = t ? n + oo : n - oo;
	return [
		{
			c: W(G - ao, i),
			r: ao
		},
		ga(r, Math.PI * 2),
		ga(i, Math.PI * 2)
	];
}
var ho = class {
	marker = 0;
	arrowDistance = co;
}, go = class extends ho {
	a;
	b;
	isCurve = !1;
	constructor(e, t) {
		super(), this.a = e, this.b = t;
	}
	pointAt(e) {
		return la(this.a, da(H(this.b, this.a), e));
	}
	tangentAt(e) {
		let t = H(this.b, this.a);
		return da(t, 1 / U(t));
	}
	length() {
		return U(H(this.b, this.a));
	}
}, _o = class extends ho {
	circle;
	start;
	end;
	isCurve = !0;
	constructor(e, t, n) {
		super(), this.circle = e, this.start = t, this.end = n;
	}
	pointAt(e) {
		return la(this.circle.c, W(this.circle.r, this.start + e * (this.end - this.start)));
	}
	tangentAt(e) {
		let t = this.start + e * (this.end - this.start);
		return this.start < this.end ? ua(W(1, t), pa) : ua(W(-1, t), pa);
	}
	length() {
		return Math.abs(this.end - this.start) * this.circle.r;
	}
}, es = class extends ho {
	circle;
	start;
	isCcw;
	isCurve = !0;
	constructor(e, t, n) {
		super(), this.circle = e, this.start = t, this.isCcw = n;
	}
	ang(e) {
		return this.isCcw ? this.start + e * Math.PI * 2 : this.start - e * Math.PI * 2;
	}
	pointAt(e) {
		return la(this.circle.c, W(this.circle.r, this.ang(e)));
	}
	tangentAt(e) {
		return this.isCcw ? ua(W(1, this.ang(e)), pa) : ua(W(-1, this.ang(e)), pa);
	}
	length() {
		return Math.PI * this.circle.r * 2;
	}
}, ts = class {
	segs;
	acc;
	frac;
	constructor(e) {
		if (this.segs = e, !e.length) throw Error("At least one path segment is required.");
		let t = 0;
		this.acc = e.map((e) => t += e.length()), this.frac = this.acc.map((e) => e / t);
	}
	segmentAt(e) {
		let t = this.segs;
		if (e <= 0) return [t[0], 0];
		if (e >= 1) return [t[t.length - 1], 1];
		let n = this.frac.findIndex((t) => t >= e);
		return n < 0 || n >= t.length ? [t[t.length - 1], 1] : n === 0 ? [t[0], e / this.frac[0]] : [t[n], (e - this.frac[n - 1]) / (this.frac[n] - this.frac[n - 1])];
	}
	length() {
		return this.acc[this.acc.length - 1];
	}
	pointAt(e) {
		let [t, n] = this.segmentAt(e);
		return t.pointAt(n);
	}
	tangentAt(e) {
		let [t, n] = this.segmentAt(e);
		return t.tangentAt(n);
	}
	endShape() {
		let e = this.segs[this.segs.length - 1];
		return e instanceof es ? e.isCcw ? "CircleCCW" : "CircleCW" : e instanceof _o ? e.end > e.start ? "CircleCCW" : "CircleCW" : "Straight";
	}
}, ns = class {
	segs = [];
	cur;
	constructor(e) {
		this.cur = e;
	}
	setLastMarker(e) {
		return this.segs.length && (this.segs[this.segs.length - 1].marker = e), this;
	}
	lineTo(e) {
		return this.segs.push(new go(this.cur, e)), this.cur = e, this;
	}
	tangentToCircle(e, t) {
		let n = po(this.cur, e, t);
		return this.lineTo(la(W(e.r, n), e.c));
	}
	arcToAngle(e, t, n, r) {
		let i = H(this.cur, e), a = {
			c: e,
			r: U(i)
		}, o = fa(i);
		if (Math.abs(ga(t - o, 2 * Math.PI)) < .002) {
			if (r) return this;
			t = n ? o + 2 * Math.PI : o - 2 * Math.PI;
		} else n ? o > t && (o -= 2 * Math.PI) : o < t && (o += 2 * Math.PI);
		let s = new _o(a, o, t);
		return this.segs.push(s), this.cur = s.pointAt(1), this;
	}
	arcToTangentTowards(e, t, n) {
		let r = po(e, {
			c: t,
			r: U(H(this.cur, t))
		}, !n);
		return this.arcToAngle(t, r, n, !1);
	}
	fullCircle(e, t) {
		let n = H(this.cur, e);
		return this.segs.push(new es({
			c: e,
			r: U(n)
		}, fa(n), t)), this;
	}
	externTangentTransfer(e, t, n) {
		let r = U(H(this.cur, e)), i;
		return i = Math.abs(r - t.r) < 1e-4 ? fa(ua(H(t.c, e), n ? ca(0, -1) : pa)) : t.r > r ? po(e, {
			c: t.c,
			r: t.r - r
		}, n) : po(t.c, {
			c: e,
			r: r - t.r
		}, !n), this.arcToAngle(e, i, n, !1), this.lineTo(la(W(t.r, i), t.c));
	}
}, rs = [
	"A",
	"B",
	"C",
	"P",
	"Q",
	"K"
];
function is(e) {
	if (!rs.includes(e[1])) throw Error("the 2nd char should be a command");
	if (e[e.length - 2] !== "K") throw Error("should end with 'K' command");
	let t = [{
		type: 0,
		value: +e[0]
	}], n = 0;
	for (let r = 1; r < e.length; r++) {
		let i = e[r], a = rs.indexOf(i);
		if (a >= 0) (n = a) === 2 && t.push({
			type: 2,
			value: 0
		});
		else {
			if (!/[0-9]/.test(i)) throw Error(`invalid char '${i}'`);
			if (n === 2) throw Error("digit should not follow 'C'");
			t.push({
				type: n,
				value: +i
			});
		}
	}
	return t;
}
function as(e) {
	switch (e.type) {
		case 0:
		case 5: return lo(e.value);
		case 1: return uo(e.value);
		case 2: return ma;
	}
	throw Error("invalid node");
}
function os(e, t, n) {
	if (t.type === n.type && t.value === n.value) return;
	let r = as(n);
	U(H(r, as(t))) < 1e-6 || e.lineTo(r);
}
function ss(e, t, n) {
	let r = n.type === 3, i = as(t), a = fo(n.value), o = U(H(i, a.c));
	if (Math.abs(o - a.r) < .1) t.type === 0 && n.value === 9 && e.setLastMarker(2);
	else {
		if (o < a.r) throw Error("impossible node->orbit");
		e.tangentToCircle(a, r);
	}
}
function cs(e, t, n) {
	let r = t.type === 3, i = as(n), a = fo(t.value), o = H(i, a.c);
	if (Math.abs(U(o) - a.r) < .1) e.arcToAngle(a.c, fa(o), r, !1);
	else {
		if (U(o) < a.r) throw Error("impossible orbit->node");
		e.arcToTangentTowards(i, a.c, r).lineTo(i);
	}
}
function ls(e, t, n) {
	if (n.type !== t.type) throw Error("orbit type mismatch");
	let r = t.type === 3, i = fo(t.value), a = fo(n.value);
	if (n.value === t.value) e.fullCircle(i.c, r);
	else {
		if (t.value === 0 && n.value === 9 || t.value === 9 && n.value === 0) throw Error("impossible orbit->orbit");
		if (n.value === 9) {
			let [n, a, o] = mo(t.value, r);
			e.arcToAngle(i.c, a, r, !1).arcToAngle(n.c, o, r, !1).setLastMarker(1);
		} else if (t.value === 9) {
			let [t, a, o] = mo(n.value, !r);
			e.arcToAngle(i.c, o, r, !0).arcToAngle(t.c, a, r, !1);
		} else e.externTangentTransfer(i.c, a, r);
	}
}
function us(e) {
	let t = is(e), n = t[0], r = new ns(lo(n.value));
	for (let e = 1; e < t.length; e++) {
		let i = t[e], a = n.type === 3 || n.type === 4;
		if (n.type === 5) throw Error("'K' should be the last command");
		i.type === 3 || i.type === 4 ? a ? ls(r, n, i) : ss(r, n, i) : a ? cs(r, n, i) : os(r, n, i), n = i;
	}
	return new ts(r.segs);
}
var ds = (e, t) => ((e - 1 + t) % 8 + 8) % 8 + 1, fs = (e) => ((8 - (e - 1)) % 8 + 8) % 8 + 1, ps = (e) => e >= 1 && e <= 8 ? ((2 - e) % 8 + 8) % 8 + 1 : e;
function ms(e) {
	return String(e[0].value) + e.slice(1).map((e) => rs[e.type] + (e.type === 2 ? "" : e.value)).join("");
}
function hs(e, t) {
	return ms(is(e).map((e) => e.type === 0 || e.type === 1 || e.type === 5 || (e.type === 3 || e.type === 4) && e.value >= 1 && e.value <= 8 ? {
		...e,
		value: ds(e.value, t)
	} : e));
}
function gs(e) {
	return ms(is(e).map((e) => e.type === 0 || e.type === 1 || e.type === 5 ? {
		...e,
		value: fs(e.value)
	} : e.type === 3 ? {
		type: 4,
		value: ps(e.value)
	} : e.type === 4 ? {
		type: 3,
		value: ps(e.value)
	} : e));
}
var _s = (e, t) => ((t - e) % 8 + 8) % 8, ec = (e) => ((e - 1) % 8 + 8) % 8 + 1, tc = (e) => e === 7 || e === 8 || e === 1 || e === 2;
function nc(e) {
	if (e.length > 1 && rs.includes(e[1])) return ms(is(e));
	let t = +e[0], n = 0;
	for (; 1 + n < e.length && !/[0-9]/.test(e[1 + n]);) n++;
	let r = e.substr(1, n), i = 1 + n;
	if (r === "V") {
		let n = +e[i], r = +e[i + 1], a = _s(t, n), o = _s(t, r);
		if (a !== 2 && a !== 6) throw Error("V turn must be 2 keys away");
		if (!(a === 6 ? o >= 1 && o <= 4 : o >= 4)) throw Error("V end illegal");
		return `${t}A${n}K${r}`;
	}
	let a = +e[i];
	switch (r) {
		case "-": {
			let e = _s(t, a);
			if (e < 2 || e > 6) throw Error("- needs ≥1 key gap");
			return `${t}K${a}`;
		}
		case ">": return `${t}${tc(t) ? "Q" : "P"}9K${a}`;
		case "<": return `${t}${tc(t) ? "P" : "Q"}9K${a}`;
		case "^": {
			let e = _s(t, a);
			if (e === 0 || e === 4) throw Error("^ illegal");
			return `${t}${e < 4 ? "Q" : "P"}9K${a}`;
		}
		case "v":
			if (_s(t, a) === 4) throw Error("v illegal");
			return `${t}CK${a}`;
		case "p": return `${t}P0K${a}`;
		case "q": return `${t}Q0K${a}`;
		case "pp":
		case "qq": {
			let e = r === "pp", n = ec(e ? t + 2 : t - 1), i = e ? "P" : "Q", o = e ? _s(t, a) : _s(a, t);
			return o === 3 || o === 4 ? `${t}${i}${n}${i}${n}K${a}` : `${t}${i}${n}K${a}`;
		}
		case "s":
		case "z": {
			if (_s(t, a) !== 4) throw Error(`${r} end must be opposite`);
			let e = ec(t - 2), n = ec(t + 2);
			return r === "z" && ([e, n] = [n, e]), `${t}B${e}B${n}K${a}`;
		}
		case "w": throw Error("wifi is not slide code (WifiDrop prefab)");
	}
	throw Error(`unknown shape ${r}`);
}
function rc(e) {
	let t = "", n = "";
	return e.forEach((r, i) => {
		let a = nc(r);
		if (i === 0) t += a[0];
		else if (a[0] !== n) throw Error("chain discontinuity");
		n = a[a.length - 1], t += a.substring(1, a.length - 2) + (i === e.length - 1 ? "K" : "A") + n;
	}), t;
}
function ic(e) {
	let t = [], n = e.length(), r = e.segs.length, i = 0, a = 0;
	for (; i < n;) {
		let o = i / n, s = e.pointAt(o), c = e.tangentAt(o);
		e.segmentAt(o)[0].isCurve && i > 0 && (c = H(s, t[t.length - 1].p), c = da(c, 1 / U(c))), t.push({
			p: s,
			dir: c,
			len: i
		});
		let l = i + e.segs[a].arrowDistance;
		if (a < r - 1 && l >= e.acc[a]) {
			if (e.segs[a + 1].marker === 1) {
				let t = e.acc[a + 1] - i, n = ha(t / co);
				e.segs[a + 1].arrowDistance = t / n, l = i + t / n;
			}
			e.segs[a].marker === 2 && (l = e.acc[a] + e.segs[a + 1].arrowDistance), a++;
		}
		i = l;
	}
	return t.push({
		p: e.pointAt(1),
		dir: e.tangentAt(1),
		len: n
	}), t;
}
var ac = (e, t) => t.len - e.len <= co / 2, oc = (e) => (e instanceof _o || e instanceof es) && U(e.circle.c) < 1e-4 && Math.abs(e.circle.r - 4.8) < 1e-4;
function sc(e, t) {
	let n = [], r = [], i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = ic(e[a]), s = o.length - 1, c = s - 1;
		c > 0 && o[s].len - o[c].len < 1e-4 && c--;
		let l = a === e.length - 1, u = l && c > 0 && ac(o[c], o[s]), d = (e) => ({
			...e,
			len: e.len + i
		});
		a === 0 && (n.push(o[0]), r.push(o[0]));
		for (let e = 1; e <= c; e++) {
			let t = d(o[e]);
			n.push(t), u && e === c || r.push(t);
		}
		let f = d(o[s]);
		if (l) n.push(f), r.push(f);
		else if (t && oc(e[a].segs[e[a].segs.length - 1]) && oc(e[a + 1].segs[0])) {
			let e = H(f.p, n[n.length - 1].p);
			e = da(e, 1 / U(e));
			let t = {
				p: f.p,
				dir: e,
				len: f.len
			};
			n.push(t), r.push(t);
		} else r.push(f);
		i += e[a].length();
	}
	return {
		arrows: n,
		stars: r
	};
}
var q = /* @__PURE__ */ new Map(), J = (e, t, n, r = -1) => ({
	push: e,
	finish: t,
	a: n,
	b: r
});
for (let e = 0; e < 8; e++) for (let t = 0; t < 8; t++) {
	let n = t - e & 7, r, i, a = e << 5 | t;
	(n === 1 || n === 7) && q.set(a, [J(.32, .68, e), J(1, 1, t)]), (n === 2 || n === 6) && (r = n === 2 ? e + 1 & 7 : e - 1 & 7, q.set(a, [
		J(.2, .38, e),
		J(.62, .8, r, r | 8),
		J(1, 1, t)
	])), a = (e | 8) << 5 | t | 8, (n === 1 || n === 7) && q.set(a, [J(.35, .65, e | 8), J(1, 1, t | 8)]), (n === 2 || n === 6) && (r = n === 2 ? e + 1 & 7 : e - 1 & 7, q.set(a, [
		J(.22, .4, e | 8),
		J(.6, .78, r | 8, 16),
		J(1, 1, t | 8)
	])), (n === 3 || n === 5) && (r = n === 3 ? e + 1 & 7 : e - 1 & 7, i = n === 3 ? e + 2 & 7 : e - 2 & 7, q.set(a, [
		J(.15, .28, e | 8),
		J(.43, .57, r | 8, 16),
		J(.72, .85, i | 8, 16),
		J(1, 1, t | 8)
	])), a = e << 5 | t | 8;
	let o = (t | 8) << 5 | e;
	n === 0 && (q.set(a, [J(.5, .8, e), J(1, 1, t | 8)]), q.set(o, [J(.2, .5, t | 8), J(1, 1, e)])), (n === 1 || n === 7) && (q.set(a, [J(.45, .77, e), J(1, 1, t | 8)]), q.set(o, [J(.23, .55, t | 8), J(1, 1, e)])), (n === 3 || n === 5) && (r = n === 3 ? e + 1 & 7 : e - 1 & 7, i = n === 3 ? e + 2 & 7 : e - 2 & 7, q.set(a, [
		J(.2, .34, e),
		J(.54, .67, e | 8, r | 8),
		J(.8, .9, i | 8, 16),
		J(1, 1, t | 8)
	]), q.set(o, [
		J(.1, .2, t | 8),
		J(.33, .46, i | 8, 16),
		J(.66, .8, e | 8, r | 8),
		J(1, 1, e)
	])), q.set(t | 520, [J(.4, .7, 16), J(1, 1, t | 8)]), q.set((t | 8) << 5 | 16, [J(.3, .6, t | 8), J(1, 1, 16)]);
}
var cc = G / 48, lc = G * 80 / 480, uc = G * 440 / 480, dc = G * 45 / 480, fc = G * 210 / 480, pc = G * 55 / 480, mc = G * 175 / 480, hc = G * 130 / 480, gc = G * 159 / 480;
function _c(e) {
	let t = [], n = e.length(), r = ha(n / cc), i = null, a = 0;
	for (let o = 0; o < r; o++) {
		let s = o / r, c = e.pointAt(s), l = null;
		if (U(c) < pc) l = 16;
		else for (let e = 0; e < 8; e++) {
			let t = Math.PI * (3 / 8 - e / 4);
			if (U(H(c, W(uc, t))) < lc) {
				l = e;
				break;
			}
			if (U(H(c, W(fc, t))) < dc) {
				l = e | 8;
				break;
			}
		}
		if (i !== l) {
			let e = s * n;
			i === null ? a = e : (t.push([i, (e + a) / 2]), l !== null && (a = e));
		}
		i = l;
	}
	t.push([i, n]), t[0] = [t[0][0], 0];
	let o = [J(0, 0, t[0][0])];
	for (let e = 1; e < t.length; e++) {
		let n = t[e - 1][0] << 5 | t[e][0], r = t[e - 1][1], i = t[e][1] - r, a = q.get(n);
		if (!a) throw Error(`no area lookup for ${t[e - 1][0]}->${t[e][0]}`);
		let s = o[o.length - 1];
		o[o.length - 1] = J(r + i * a[0].push, r + i * a[0].finish, s.a, s.b);
		for (let e = 1; e < a.length; e++) o.push(J(r + i * a[e].push, r + i * a[e].finish, a[e].a, a[e].b));
	}
	let s = e.segs[e.segs.length - 1] instanceof go ? t[t.length - 2][0] <= 7 ? hc : gc : mc, c = o[o.length - 2], l = o[o.length - 1];
	return o[o.length - 2] = J(c.push, n - s, c.a, c.b), o[o.length - 1] = J(n, n, l.a, l.b), o;
}
var el = G * 462 / 480, tl = G * 205 / 480, nl = (e) => ({
	x: e.p.re,
	y: e.p.im,
	rotZ: 180 + fa(e.dir) * 180 / Math.PI,
	len: e.len
});
function rl(e, t) {
	if (t) {
		let t = W(el, Math.PI * (2 - e) / 4);
		return {
			x: t.re,
			y: t.im,
			rotZ: 360 - 45 * e,
			len: 0
		};
	}
	let n = W(el, Math.PI * (3 - e) / 4);
	return {
		x: n.re,
		y: n.im,
		rotZ: 405 - 45 * e,
		len: 0
	};
}
var il = (e, t, n) => !n || e === 0 || e !== t - 2;
function al(e, t) {
	let n = 1;
	for (; n < e.length - 1 && e[n].len < t;) n++;
	let r = e[n - 1].len, i = e[n].len - r, a = i > 0 ? Math.min(1, Math.max(0, (t - r) / i)) : 1;
	return 1 - (n - 1 + a) / (e.length - 1);
}
var ol = [..."12345678"].map((e) => "A" + e).concat([..."12345678"].map((e) => "B" + e), ["C"], [..."12345678"].map((e) => "D" + e), [..."12345678"].map((e) => "E" + e));
function sl(e, t, n, r) {
	let i = e.map(nl), a = i.length, o = t.map(nl), s = ac(e[a - 2], e[a - 1]), c = [], l = 1, u = 0, d = s ? a - 7 : a - 6;
	for (let t = 0; t <= n.length - 2; t++) {
		let r = u + .33 * (n[t].push - u);
		for (; e[l].len <= r;) l++;
		u = n[t].push;
		let i = Math.max(l - 1, 2);
		for (r = u + .33 * (n[t].finish - u); e[l].len <= r;) l++;
		let a = Math.min(l - 1, d);
		u = n[t].finish, c.push({
			areas: [ol[n[t].a]].concat(n[t].b === -1 ? [] : [ol[n[t].b]]),
			progressOn: i,
			progressFinish: a,
			skippable: !0,
			isLast: !1
		});
	}
	let f = n[n.length - 1];
	c.push({
		areas: [ol[f.a]].concat(f.b === -1 ? [] : [ol[f.b]]),
		progressOn: a,
		progressFinish: a,
		skippable: !0,
		isLast: !0
	}), c.length <= 3 && (c[c.length === 2 ? 0 : 1].skippable = !1);
	let p = al(t, n[n.length - 2].finish), m = f.a + 1, h, g;
	if (r === "CircleCCW") h = "CircleL", g = rl(m, !0);
	else if (r === "CircleCW") h = "CircleR", g = rl(m, !1);
	else {
		let t = m > 4;
		h = t ? "StraightL" : "StraightR", g = function(e, t) {
			let n = H(e.p, da(e.dir, tl));
			return {
				x: n.re,
				y: n.im,
				rotZ: fa(e.dir) * 180 / Math.PI + (t ? 180 : 0),
				len: 0
			};
		}(e[a - 1], t);
	}
	let _ = i.filter((e, t) => !(t === 0 || t === a - 1 || t === a - 2 && s));
	return {
		arrowPoses: i,
		starPoses: o,
		cond: s,
		areas: c,
		slideConst: p,
		okType: h,
		okPose: g,
		shownArrows: _,
		length: e[a - 1].len,
		startKey: n[0].a + 1,
		endKey: m
	};
}
var cl = sa, ll = (e, t) => e === "C" ? e : e[0] + ds(+e.slice(1), t), ul = (e) => e === "C" ? e : e[0] + (((1 - e.slice(1)) % 8 + 8) % 8 + 1);
function dl(e) {
	var t = is(e)[0].value - 1;
	let [n, r] = [hs(e, -t), t], i = cl.find((e) => e.slideCode === n), a = !1;
	if (i || (i = cl.find((e) => e.slideCode === gs(n)), a = !!i), !i) return null;
	let o = i.judgeQueue.map((e) => ({
		areas: e.areas.map((e) => {
			let t = a ? ul(e) : e;
			return r && (t = ll(t, r)), t;
		}),
		progressOn: e.on,
		progressFinish: e.finish,
		skippable: e.skippable,
		isLast: e.isLast
	}));
	return {
		entry: i,
		areas: o
	};
}
function fl(e, t = "Classic", n = 0) {
	let r = hs(rc(e), n), i = us(r), a, o, s, c = _c(i);
	if (e.length < 2 || t === "Perfect") {
		a = ic(i);
		let e = ac(a[a.length - 2], a[a.length - 1]);
		o = a.filter((t, n) => il(n, a.length, e));
	} else {
		let r = e.map((e) => us(hs(nc(e), n)));
		({arrows: a, stars: o} = sc(r, t === "Medium"));
	}
	s = i.endShape();
	let l = sl(a, o, c, s), u = dl(r);
	return {
		slideCode: r,
		length: l.length,
		conditionalLastArrow: l.cond,
		arrowPoses: l.arrowPoses,
		shownArrows: l.shownArrows,
		starPoses: l.starPoses,
		generatedAreas: l.areas,
		generatedConst: l.slideConst,
		predefinedTable: u ? u.entry.name : null,
		judgeAreas: u ? u.areas : l.areas,
		constModern: u ? u.entry.const : l.slideConst,
		constClassic: u ? u.entry.classicConst : l.slideConst,
		okType: l.okType,
		okPose: l.okPose,
		startKey: l.startKey,
		endKey: l.endKey
	};
}
// src/core/timing.ts
var pl = class {
	segs;
	hs;
	sv;
	constructor(e, t = 120) {
		let n = e.events.filter((e) => e.kind === "bpm").sort((e, t) => V(e.pos, t.pos)), r = [], i = 0, a = {
			pos: 0,
			time: 0,
			bpm: n.length ? n[0].value : t
		};
		r.push(a);
		for (let e of n) {
			let t = na(e.pos);
			i = a.time + (t - a.pos) * 240 / a.bpm, t === a.pos ? a.bpm = e.value : (a = {
				pos: t,
				time: i,
				bpm: e.value
			}, r.push(a));
		}
		this.segs = r;
		let o = (t) => e.events.filter((e) => e.kind === t).map((e) => ({
			time: this.timeAt(e.pos),
			value: e.value
		})).sort((e, t) => e.time - t.time);
		this.hs = o("hs"), this.sv = o("sv");
	}
	segAtPos(e) {
		let t = this.segs, n = 0, r = t.length - 1;
		for (; n < r;) {
			let i = n + r + 1 >> 1;
			t[i].pos <= e ? n = i : r = i - 1;
		}
		return t[n];
	}
	segAtTime(e) {
		let t = this.segs, n = 0, r = t.length - 1;
		for (; n < r;) {
			let i = n + r + 1 >> 1;
			t[i].time <= e ? n = i : r = i - 1;
		}
		return t[n];
	}
	timeAt(e) {
		let t = typeof e == "number" ? e : na(e), n = this.segAtPos(t);
		return n.time + (t - n.pos) * 240 / n.bpm;
	}
	posAt(e) {
		let t = this.segAtTime(e);
		return t.pos + (e - t.time) * t.bpm / 240;
	}
	bpmAt(e) {
		return this.segAtPos(typeof e == "number" ? e : na(e)).bpm;
	}
	bpmAtTime(e) {
		return this.segAtTime(e).bpm;
	}
	hsAt(e) {
		let t = 1;
		for (let n of this.hs) {
			if (n.time > e + 1e-9) break;
			t = n.value;
		}
		return t;
	}
};
function ml(e, t) {
	return e ? e.sec === void 0 ? e.div === void 0 || !e.div ? 0 : 240 / (e.bpm ?? t) * (e.num ?? 0) / e.div : e.sec : 0;
}
// src/core/compile.ts
function hl(e, t) {
	let n = [], r = e;
	for (let e of t.segments) if (e.shape === "code") {
		n.push(`${r}${e.code ?? ""}`);
		let t = (e.code ?? "").match(/(\d)\s*$/);
		t && (r = +t[1]);
	} else n.push(`${r}${e.shape}${e.keys.join("")}`), r = e.keys[e.keys.length - 1];
	return n;
}
var gl = /* @__PURE__ */ new Map();
function _l(e) {
	let t = e.join("|"), n = gl.get(t);
	if (!n) {
		try {
			n = fl(e, "Classic");
		} catch (e) {
			n = e instanceof Error ? e : Error(String(e));
		}
		gl.set(t, n);
	}
	if (n instanceof Error) throw n;
	return n;
}
function eu(e) {
	if (!e) return -440;
	let t = (e.wifi ? 20 : (e.geom?.shownArrows.length ?? 10) + 1) * .47 / (Math.max(e.dur, .001) * 1e3);
	return Math.max(-68.54838709677419 * t / .0034803742562305, -1080);
}
function tu(e) {
	let t = new pl(e), n = [], r = [];
	for (let i of e.groups) nu(i, t, n, r);
	n.sort((e, t) => e.time - t.time || e.groupId - t.groupId || e.index - t.index);
	let i = /* @__PURE__ */ new Map();
	for (let e of n) {
		if (e.type !== "touch") continue;
		let t = `${e.sensor}@${e.time.toFixed(4)}`, n = i.get(t) ?? [];
		n.push(e), i.set(t, n);
	}
	for (let e of i.values()) for (let t of e) t.stack = e.length;
	let a = 0, o = {
		tap: 0,
		hold: 0,
		slide: 0,
		touch: 0,
		break: 0,
		all: 0
	};
	for (let e of n) {
		let t = e.type === "hold" || e.type === "touchHold" ? e.time + e.dur : e.type === "slide" ? e.start + e.dur : e.time;
		a = Math.max(a, t), e.mine || (o.all++, e.break && o.break++, e.type === "tap" ? o.tap++ : e.type === "hold" ? o.hold++ : e.type === "slide" ? o.slide++ : o.touch++);
	}
	return e.end && (a = Math.max(a, t.timeAt(e.end))), {
		notes: n,
		timing: t,
		endTime: a,
		totals: o,
		problems: r
	};
}
function nu(e, t, n, r) {
	let i = t.timeAt(e.pos), a = t.bpmAt(na(e.pos)), o = t.hsAt(i), s = e.notes.reduce((e, t) => e + (t.kind === "slide" ? t.paths.length : 0), 0), c = e.notes.reduce((e, t) => e + (t.kind === "slide" ? t.head === "none" || t.head === "sudden" || t.headMine ? 0 : 1 : +!t.mine), 0) > 1;
	e.notes.forEach((t, l) => {
		let u = {
			groupId: e.id,
			index: l,
			time: i,
			hs: o,
			each: c,
			ex: !1,
			break: !1,
			mine: !1
		}, d = `${e.id}:${l}`;
		switch (t.kind) {
			case "tap":
				n.push({
					...u,
					id: d,
					type: "tap",
					key: t.key,
					break: t.break,
					ex: t.ex,
					mine: t.mine,
					star: t.star > 0,
					double: !1,
					rotate: t.star > 1,
					rotateSpeed: -440,
					slideHead: !1
				});
				break;
			case "hold":
				n.push({
					...u,
					id: d,
					type: "hold",
					key: t.key,
					break: t.break,
					ex: t.ex,
					mine: t.mine,
					dur: ml(t.dur, a)
				});
				break;
			case "touch":
				n.push({
					...u,
					id: d,
					type: "touch",
					sensor: t.sensor,
					firework: t.firework,
					break: t.break,
					ex: t.ex,
					mine: t.mine,
					stack: 1
				});
				break;
			case "touchHold":
				n.push({
					...u,
					id: d,
					type: "touchHold",
					sensor: t.sensor,
					firework: t.firework,
					break: t.break,
					ex: t.ex,
					mine: t.mine,
					dur: ml(t.dur, a)
				});
				break;
			case "slide": {
				let o = [];
				if (t.paths.forEach((n, c) => {
					let l = hl(t.key, n), f = n.segments.some((e) => e.shape === "w"), p = null;
					if (!f) try {
						p = _l(l);
					} catch (t) {
						r.push({
							groupId: e.id,
							message: `Slide ${l.join("")}: ${t.message}`
						});
						return;
					}
					else if (n.segments.length > 1) {
						r.push({
							groupId: e.id,
							message: "Wifi slides cannot be chained"
						});
						return;
					}
					let m = 60 / a;
					for (let e of n.segments) {
						if (e.dur?.wait !== void 0) {
							m = e.dur.wait;
							break;
						}
						if (e.dur?.bpm !== void 0) {
							m = 60 / e.dur.bpm;
							break;
						}
					}
					let h = 0;
					for (let e of n.segments) h += ml(e.dur, a);
					let g = n.segments[n.segments.length - 1], _ = g.shape === "code" ? +(g.code ?? "").slice(-1) : g.keys[g.keys.length - 1];
					o.push({
						...u,
						id: `${d}:p${c}`,
						type: "slide",
						key: t.key,
						each: s > 1,
						break: n.break,
						ex: !1,
						mine: n.mine,
						start: i + m,
						dur: h,
						head: t.head,
						segments: l,
						wifi: f,
						end: _,
						geom: p
					});
				}), t.head === "star" || t.head === "tap") {
					let e = o.filter((e) => !e.mine);
					n.push({
						...u,
						id: d,
						type: "tap",
						key: t.key,
						break: t.headBreak,
						ex: t.headEx,
						mine: t.headMine,
						star: t.head === "star" || t.headStar > 0,
						double: t.head === "star" && e.length > 1,
						rotate: t.head === "star",
						rotateSpeed: eu(o[0]),
						slideHead: !0
					});
				}
				n.push(...o);
			}
		}
	});
}
// src/core/maidata.ts
function ru(e) {
	e = e.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
	let t = [], n = e.split("\n"), r = null;
	for (let e of n) {
		let n = /^&([^=\s]+)=(.*)$/.exec(e);
		n ? (r && t.push(r), r = [n[1], n[2]]) : r && (r[1] += "\n" + e);
	}
	r && t.push(r);
	for (let e of t) e[1] = e[1].replace(/\s+$/, "");
	return au(t);
}
function iu(e, t) {
	for (let n = e.length - 1; n >= 0; n--) if (e[n][0] === t) return e[n][1];
}
function au(e) {
	let t = (t) => iu(e, t), n = [];
	for (let e = 1; e <= 7; e++) {
		let r = t(`inote_${e}`);
		r !== void 0 && r.trim() && n.push({
			index: e,
			level: t(`lv_${e}`) ?? "",
			designer: t(`des_${e}`) ?? t("des") ?? "",
			text: r.replace(/^\n+/, "")
		});
	}
	return {
		fields: e,
		title: t("title") ?? "",
		artist: t("artist") ?? "",
		first: Number(t("first") ?? 0) || 0,
		difficulties: n
	};
}
function ou(e, t, n) {
	let r = e.fields.map((e) => [e[0], e[1]]), i = r.findIndex((e) => e[0] === t);
	if (i >= 0) r[i][1] = n;
	else {
		let e = r.findIndex((e) => e[0].startsWith("inote_"));
		t.startsWith("inote_") || e < 0 ? r.push([t, n]) : r.splice(e, 0, [t, n]);
	}
	return au(r);
}
function su(e) {
	let t = [];
	for (let [n, r] of e.fields) n.startsWith("inote_") ? t.push(`&${n}=${r.startsWith("\n") ? "" : "\n"}${r}`) : t.push(`&${n}=${r}`);
	return t.join("\n") + "\n";
}
function cu(e = "Untitled") {
	return au([
		["title", e],
		["artist", ""],
		["first", "0"],
		["des", ""],
		["lv_5", ""],
		["inote_5", "(120){4}\n,,,,\nE"]
	]);
}
// src/core/simai/parse.ts
var lu = (e) => e >= "0" && e <= "9", uu = (e) => lu(e) || e >= "A" && e <= "E";
function du(e) {
	let t = [], n = [], r = [], i = [], a = gi, o = 0, s = B(1, 4), c = -1, l = "", u, d = 1, f = (e, n, r, i = "error") => t.push({
		severity: i,
		message: e,
		start: n,
		end: r
	}), p = (e) => {
		if (c < 0) return;
		let t = l.replace(/\s+/g, "");
		if (t) {
			let n = t.split("`"), i = 0;
			for (let t of n) {
				if (!t) {
					f("Empty part between ` marks", c, e, "warning");
					continue;
				}
				let n = fu(t, (t, n) => f(t, c, e, n));
				n.length && r.push({
					id: d++,
					pos: i ? _i(a, B(i, 128)) : a,
					sub: i,
					notes: n,
					src: [c, e]
				}), i++;
			}
		}
		c = -1, l = "";
	}, m = (t, n) => e.indexOf(n, t + 1);
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (r === "|" && e[t + 1] === "|") {
			let n = e.indexOf("\n", t);
			t = n < 0 ? e.length : n - 1;
		} else if (r === "(") {
			let r = m(t, ")");
			if (r < 0) {
				f("BPM \"(\" is not closed", t, e.length);
				break;
			}
			c >= 0 && l.trim() && f("Note cut by a BPM change and ignored; end it with a comma first", c, t, "warning"), c = -1, l = "";
			let i = oa(e.slice(t + 1, r));
			!i || na(i) <= 0 ? f("BPM must be a positive number", t, r + 1) : (o = na(i), n.push({
				pos: a,
				kind: "bpm",
				value: o,
				exact: i
			})), t = r;
		} else if (r === "{") {
			let n = m(t, "}");
			if (n < 0) {
				f("Divisor \"{\" is not closed", t, e.length);
				break;
			}
			c >= 0 && l.trim() && f("Note cut by a divisor change and ignored; end it with a comma first", c, t, "warning"), c = -1, l = "";
			let r = e.slice(t + 1, n).trim();
			if (r.startsWith("#")) {
				let e = Number(r.slice(1));
				!(e > 0) || !o ? f("Interval {#seconds} needs a positive number and a BPM", t, n + 1) : s = aa(e * o / 240);
			} else {
				let e = oa(r);
				!e || na(e) <= 0 ? f("Divisor must be a positive number", t, n + 1) : (s = B(e.d, e.n), e.d === 1 && i.push({
					pos: a,
					div: e.n
				}));
			}
			t = n;
		} else if (r === "<" && c < 0) {
			let r = m(t, ">");
			if (r < 0) {
				f("\"<\" is not closed", t, e.length);
				break;
			}
			let i = /^\s*(HS|SV)\s*\*\s*([-+0-9.eE]+)\s*$/.exec(e.slice(t + 1, r));
			i ? n.push({
				pos: a,
				kind: i[1] === "HS" ? "hs" : "sv",
				value: Number(i[2])
			}) : f("Expected <HS*number> or <SV*number>", t, r + 1), t = r;
		} else if (r === ",") p(t), a = _i(a, s);
		else if (c >= 0) l += r;
		else if (uu(r)) {
			if (r === "E") {
				let n = t + 1;
				for (; n < e.length && /\s/.test(e[n]);) n++;
				if (n >= e.length || !lu(e[n])) {
					u = a;
					break;
				}
			}
			c = t, l = r;
		} else /\s/.test(r) || f(`Unexpected "${r}"`, t, t + 1, "warning");
	}
	return c >= 0 && l.trim() && f("Note has no comma after it and is ignored", c, e.length, "warning"), n.some((e) => e.kind === "bpm") || f("No BPM: write (bpm) at the start, e.g. (120)", 0, 0), {
		chart: {
			events: n,
			groups: r,
			end: u,
			divs: i
		},
		diagnostics: t
	};
}
function fu(e, t) {
	let n = [];
	if (/^\d+$/.test(e)) {
		for (let r of e) {
			let e = +r;
			e >= 1 && e <= 8 ? n.push(pu(e)) : t(`Key ${r} is not 1–8`);
		}
		return n;
	}
	for (let r of e.split("/")) {
		if (!r) {
			t("Empty note between \"/\"");
			continue;
		}
		let e = hu(r, t);
		e && n.push(e);
	}
	return n;
}
var pu = (e) => ({
	kind: "tap",
	key: e,
	break: !1,
	ex: !1,
	mine: !1,
	star: 0
}), mu = /* @__PURE__ */ new Set([
	"-",
	">",
	"<",
	"^",
	"v",
	"V",
	"p",
	"q",
	"s",
	"z",
	"w"
]);
function hu(e, t) {
	let n = e[0];
	if (n >= "A" && n <= "E") {
		let r = 1, i = n;
		if (n === "C") (e[1] === "1" || e[1] === "2") && (r = 2);
		else {
			let n = +e[1];
			if (!(n >= 1 && n <= 8)) return t(`Touch "${e}" needs a sensor number 1–8`), null;
			i += n, r = 2;
		}
		let { flags: a, dur: o, bad: s } = gu(e.slice(r), "fhbxm");
		return s && t(`Unknown mark "${s}" in touch "${e}"`), a.has("h") ? {
			kind: "touchHold",
			sensor: i,
			dur: o,
			firework: a.has("f"),
			break: a.has("b"),
			ex: a.has("x"),
			mine: a.has("m")
		} : (o && t(`Touch "${e}" has a length but no "h"`), {
			kind: "touch",
			sensor: i,
			firework: a.has("f"),
			break: a.has("b"),
			ex: a.has("x"),
			mine: a.has("m")
		});
	}
	let r = +n;
	if (!(r >= 1 && r <= 8)) return t(`Note "${e}" must start with a key 1–8 or a sensor A–E`), null;
	lu(e[1] ?? "") && (t(`Extra digit in "${e}" is ignored`, "warning"), e = e[0] + e.slice(1).replace(/^\d+/, ""));
	let i = 1, a = "";
	for (; i < e.length && "bx$@?!mh".includes(e[i]);) a += e[i++];
	if (i < e.length && (mu.has(e[i]) || e[i] === "K" || e.slice(1).includes("K"))) return ed(e, r, a, i, t);
	let { flags: o, dur: s, bad: c, stars: l } = gu(e.slice(1), "bxmh$");
	return c && t(`Unknown mark "${c}" in "${e}"`), o.has("h") ? {
		kind: "hold",
		key: r,
		dur: s,
		break: o.has("b"),
		ex: o.has("x"),
		mine: o.has("m")
	} : (s && t(`"${e}" has a length but is not a hold; add "h"`), {
		kind: "tap",
		key: r,
		break: o.has("b"),
		ex: o.has("x"),
		mine: o.has("m"),
		star: Math.min(l, 2)
	});
}
function gu(e, t) {
	let n = /* @__PURE__ */ new Set(), r, i = "", a = 0;
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		if (s === "[") {
			let t = e.indexOf("]", o);
			if (t < 0) {
				i = "[";
				break;
			}
			(r = _u(e.slice(o + 1, t), !1) ?? void 0) || (i = e.slice(o, t + 1)), o = t;
		} else s === "$" && a++, t.includes(s) ? n.add(s) : i ||= s;
	}
	return {
		flags: n,
		dur: r,
		bad: i,
		stars: a
	};
}
function _u(e, t) {
	let n = (e) => {
		let t = /^\s*(\d+)\s*:\s*(\d+)\s*$/.exec(e);
		return t && +t[1] > 0 ? {
			div: +t[1],
			num: +t[2]
		} : null;
	}, r = (e) => /^\s*[-+]?\d*\.?\d+(e[-+]?\d+)?\s*$/i.test(e) ? Number(e) : NaN, i = e.split("#");
	if (i.length === 1) return n(e);
	if (i.length === 2) {
		let [e, a] = i;
		if (!e.trim()) {
			let e = r(a);
			return Number.isFinite(e) ? { sec: e } : null;
		}
		let o = r(e);
		if (!(o > 0)) return null;
		let s = n(a);
		if (s) return {
			...s,
			bpm: o
		};
		let c = r(a);
		return t && Number.isFinite(c) ? {
			sec: c,
			bpm: o
		} : null;
	}
	if (!t || i[1] !== "") return null;
	let a = r(i[0]);
	if (!Number.isFinite(a)) return null;
	if (i.length === 3) {
		let e = n(i[2]);
		if (e) return {
			...e,
			wait: a
		};
		let t = r(i[2]);
		return Number.isFinite(t) ? {
			sec: t,
			wait: a
		} : null;
	}
	if (i.length === 4) {
		let e = r(i[2]), t = n(i[3]);
		return e > 0 && t ? {
			...t,
			bpm: e,
			wait: a
		} : null;
	}
	return null;
}
function ed(e, t, n, r, i) {
	let a = {
		kind: "slide",
		key: t,
		head: "star",
		headBreak: !1,
		headEx: !1,
		headMine: !1,
		headStar: 0,
		paths: []
	};
	return e.split("*").forEach((n, r) => {
		if (!n) {
			i(`Empty slide after "*" in "${e}"`);
			return;
		}
		let o = "", s = !1, c = !1, l = r > 0, u = r === 0 ? n.slice(1) : n;
		for (let e = 0; e < u.length; e++) {
			let t = u[e];
			t === "x" ? r === 0 && (a.headEx = !0) : t === "$" ? r === 0 && a.headStar++ : t === "?" || t === "!" || t === "@" ? r === 0 && (a.head = t === "?" ? "none" : t === "!" ? "sudden" : a.head === "star" ? "tap" : a.head) : t === "b" || t === "m" ? l ? e === u.length - 1 || u[e + 1] === "[" ? t === "b" ? s = !0 : c = !0 : i(`"${t}" in "${n}" has no effect; write it right before "[" or at the end`, "warning") : t === "b" ? a.headBreak = !0 : a.headMine = !0 : (!l && (mu.has(t) || "ABCPQK".includes(t)) && (l = !0), o += t);
		}
		let d = td(o, t, i);
		d && (d.break = d.break || s, d.mine = d.mine || c, a.paths.push(d));
	}), a.paths.length ? a : null;
}
function td(e, t, n) {
	let r = {
		segments: [],
		break: !1,
		mine: !1
	}, i = 0;
	if (/[ABCPQK]/.test(e.split("[")[0])) {
		let t = e.indexOf("["), n = {
			shape: "code",
			keys: [],
			code: t < 0 ? e : e.slice(0, t)
		};
		if (t >= 0) {
			let i = e.indexOf("]", t);
			n.dur = _u(e.slice(t + 1, i < 0 ? e.length : i), !0) ?? void 0;
			for (let t of e.slice(i + 1)) t === "b" && (r.break = !0);
		}
		return r.segments.push(n), r;
	}
	for (; i < e.length;) {
		let t = e[i], a;
		if (t === "b") {
			r.break = !0, i++;
			continue;
		}
		if (t === "m") {
			r.mine = !0, i++;
			continue;
		}
		if (t === "x" || t === "$" || t === "?" || t === "!" || t === "@") {
			i++;
			continue;
		}
		if (t === "[") {
			let t = e.indexOf("]", i);
			if (t < 0) return n(`Slide length "${e.slice(i)}" is not closed`), null;
			let a = r.segments[r.segments.length - 1], o = _u(e.slice(i + 1, t), !0);
			o || n(`Cannot read slide length "${e.slice(i, t + 1)}"`), a && o && (a.dur = o), i = t + 1;
			continue;
		}
		if ((t === "p" || t === "q") && e[i + 1] === t) a = t + t, i += 2;
		else if (mu.has(t)) a = t, i++;
		else {
			n(`Unexpected "${t}" in slide "${e}"`), i++;
			continue;
		}
		let o = a === "V" ? 2 : 1, s = [];
		for (; s.length < o && i < e.length && lu(e[i]);) s.push(+e[i++]);
		if (s.length < o || s.some((e) => e < 1 || e > 8)) return n(`Slide "${a}" needs ${o === 2 ? "two keys" : "an end key"} 1–8`), null;
		r.segments.push({
			shape: a,
			keys: s
		}), s[s.length - 1];
	}
	return r.segments.length ? (r.segments.some((e) => e.dur) || n(`Slide "${e}" has no length like [8:1]`), r) : (n(`Slide "${e}" has no shape`), null);
}
// src/render/touchZones.ts
var nd = [
	{
		label: "A1",
		poly: [
			.8206,
			5.3056,
			1.6741,
			5.0928,
			2.4132,
			4.7866,
			3.1673,
			4.3336,
			2.0404,
			2.8412,
			1.5781,
			2.8487,
			.8944,
			3.1319,
			.5622,
			3.4535
		]
	},
	{
		label: "A2",
		poly: [
			4.3319,
			3.1714,
			4.7849,
			2.4173,
			5.0911,
			1.6782,
			5.3039,
			.8247,
			3.4518,
			.5663,
			3.1302,
			.8985,
			2.847,
			1.5821,
			2.8395,
			2.0445
		]
	},
	{
		label: "A3",
		poly: [
			5.3056,
			-.8206,
			5.0928,
			-1.6741,
			4.7866,
			-2.4132,
			4.3336,
			-3.1673,
			2.8412,
			-2.0404,
			2.8487,
			-1.5781,
			3.1319,
			-.8944,
			3.4535,
			-.5622
		]
	},
	{
		label: "A4",
		poly: [
			3.1714,
			-4.3319,
			2.4173,
			-4.7849,
			1.6782,
			-5.0911,
			.8247,
			-5.3039,
			.5663,
			-3.4518,
			.8985,
			-3.1302,
			1.5821,
			-2.847,
			2.0445,
			-2.8395
		]
	},
	{
		label: "A5",
		poly: [
			-.8206,
			-5.3056,
			-1.6741,
			-5.0928,
			-2.4132,
			-4.7866,
			-3.1673,
			-4.3336,
			-2.0404,
			-2.8412,
			-1.5781,
			-2.8487,
			-.8944,
			-3.1319,
			-.5622,
			-3.4535
		]
	},
	{
		label: "A6",
		poly: [
			-4.3319,
			-3.1714,
			-4.7849,
			-2.4173,
			-5.0911,
			-1.6782,
			-5.3039,
			-.8247,
			-3.4518,
			-.5663,
			-3.1302,
			-.8985,
			-2.847,
			-1.5821,
			-2.8395,
			-2.0445
		]
	},
	{
		label: "A7",
		poly: [
			-5.3056,
			.8206,
			-5.0928,
			1.6741,
			-4.7866,
			2.4132,
			-4.3336,
			3.1673,
			-2.8412,
			2.0404,
			-2.8487,
			1.5781,
			-3.1319,
			.8944,
			-3.4535,
			.5622
		]
	},
	{
		label: "A8",
		poly: [
			-3.1714,
			4.3319,
			-2.4173,
			4.7849,
			-1.6782,
			5.0911,
			-.8247,
			5.3039,
			-.5663,
			3.4518,
			-.8985,
			3.1302,
			-1.5821,
			2.847,
			-2.0445,
			2.8395
		]
	},
	{
		label: "B1",
		poly: [
			.6106,
			2.7811,
			1.5345,
			2.3984,
			1.5338,
			1.6519,
			1.2828,
			1.3987,
			.5789,
			1.398,
			.0817,
			1.8961,
			.0833,
			2.2527
		]
	},
	{
		label: "B2",
		poly: [
			2.3983,
			1.5348,
			2.781,
			.6109,
			2.2526,
			.0835,
			1.896,
			.082,
			1.3979,
			.5792,
			1.3986,
			1.283,
			1.6518,
			1.534
		]
	},
	{
		label: "B3",
		poly: [
			2.7811,
			-.6106,
			2.3984,
			-1.5345,
			1.6519,
			-1.5338,
			1.3987,
			-1.2828,
			1.398,
			-.5789,
			1.8961,
			-.0817,
			2.2527,
			-.0833
		]
	},
	{
		label: "B4",
		poly: [
			1.5348,
			-2.3983,
			.6109,
			-2.781,
			.0835,
			-2.2526,
			.082,
			-1.896,
			.5792,
			-1.3979,
			1.283,
			-1.3986,
			1.534,
			-1.6518
		]
	},
	{
		label: "B5",
		poly: [
			-.6106,
			-2.7811,
			-1.5345,
			-2.3984,
			-1.5338,
			-1.6519,
			-1.2828,
			-1.3987,
			-.5789,
			-1.398,
			-.0817,
			-1.8961,
			-.0833,
			-2.2527
		]
	},
	{
		label: "B6",
		poly: [
			-2.3983,
			-1.5348,
			-2.781,
			-.6109,
			-2.2526,
			-.0835,
			-1.896,
			-.082,
			-1.3979,
			-.5792,
			-1.3986,
			-1.283,
			-1.6518,
			-1.534
		]
	},
	{
		label: "B7",
		poly: [
			-2.7811,
			.6106,
			-2.3984,
			1.5345,
			-1.6519,
			1.5338,
			-1.3987,
			1.2828,
			-1.398,
			.5789,
			-1.8961,
			.0817,
			-2.2527,
			.0833
		]
	},
	{
		label: "B8",
		poly: [
			-1.5348,
			2.3983,
			-.6109,
			2.781,
			-.0835,
			2.2526,
			-.082,
			1.896,
			-.5792,
			1.3979,
			-1.283,
			1.3986,
			-1.534,
			1.6518
		]
	},
	{
		label: "C1",
		poly: [
			.0853,
			1.0081,
			.4253,
			1.0081,
			1.0153,
			.4181,
			1.0153,
			-.4219,
			.4253,
			-1.0119,
			.0853,
			-1.0119
		]
	},
	{
		label: "C2",
		poly: [
			-.0853,
			1.0081,
			-.4254,
			1.0081,
			-1.0154,
			.4181,
			-1.0154,
			-.4219,
			-.4254,
			-1.0119,
			-.0853,
			-1.0119
		]
	},
	{
		label: "D1",
		poly: [
			-.66,
			5.3307,
			0,
			5.3707,
			.66,
			5.3307,
			.42,
			3.6107,
			0,
			3.9807,
			-.42,
			3.6107
		]
	},
	{
		label: "D2",
		poly: [
			3.3027,
			4.2361,
			3.7977,
			3.7977,
			4.2361,
			3.3027,
			2.8501,
			2.2562,
			2.8148,
			2.8148,
			2.2562,
			2.8501
		]
	},
	{
		label: "D3",
		poly: [
			5.3307,
			.66,
			5.3707,
			-0,
			5.3307,
			-.66,
			3.6107,
			-.42,
			3.9807,
			-0,
			3.6107,
			.42
		]
	},
	{
		label: "D4",
		poly: [
			4.2361,
			-3.3027,
			3.7977,
			-3.7977,
			3.3027,
			-4.2361,
			2.2562,
			-2.8501,
			2.8148,
			-2.8148,
			2.8501,
			-2.2562
		]
	},
	{
		label: "D5",
		poly: [
			.66,
			-5.3307,
			0,
			-5.3707,
			-.66,
			-5.3307,
			-.42,
			-3.6107,
			0,
			-3.9807,
			.42,
			-3.6107
		]
	},
	{
		label: "D6",
		poly: [
			-3.3027,
			-4.2361,
			-3.7977,
			-3.7977,
			-4.2361,
			-3.3027,
			-2.8501,
			-2.2562,
			-2.8148,
			-2.8148,
			-2.2562,
			-2.8501
		]
	},
	{
		label: "D7",
		poly: [
			-5.3307,
			-.66,
			-5.3707,
			-0,
			-5.3307,
			.66,
			-3.6107,
			.42,
			-3.9807,
			-0,
			-3.6107,
			-.42
		]
	},
	{
		label: "D8",
		poly: [
			-4.2361,
			3.3027,
			-3.7977,
			3.7977,
			-3.3027,
			4.2361,
			-2.2562,
			2.8501,
			-2.8148,
			2.8148,
			-2.8501,
			2.2562
		]
	},
	{
		label: "E1",
		poly: [
			0,
			3.8071,
			.7071,
			3.1,
			0,
			2.3929,
			-.7071,
			3.1
		]
	},
	{
		label: "E2",
		poly: [
			2.692,
			2.692,
			2.692,
			1.692,
			1.692,
			1.692,
			1.692,
			2.692
		]
	},
	{
		label: "E3",
		poly: [
			3.8071,
			0,
			3.1,
			-.7071,
			2.3929,
			0,
			3.1,
			.7071
		]
	},
	{
		label: "E4",
		poly: [
			2.692,
			-2.692,
			1.692,
			-2.692,
			1.692,
			-1.692,
			2.692,
			-1.692
		]
	},
	{
		label: "E5",
		poly: [
			0,
			-3.8071,
			-.7071,
			-3.1,
			0,
			-2.3929,
			.7071,
			-3.1
		]
	},
	{
		label: "E6",
		poly: [
			-2.692,
			-2.692,
			-2.692,
			-1.692,
			-1.692,
			-1.692,
			-1.692,
			-2.692
		]
	},
	{
		label: "E7",
		poly: [
			-3.8071,
			0,
			-3.1,
			.7071,
			-2.3929,
			0,
			-3.1,
			-.7071
		]
	},
	{
		label: "E8",
		poly: [
			-2.692,
			2.692,
			-1.692,
			2.692,
			-1.692,
			1.692,
			-2.692,
			1.692
		]
	}
], rd = 21 * r, id = [
	1,
	227 / 255,
	0
], ad = [
	1,
	.7,
	.94
], od = [
	.56,
	1,
	.59
], sd = +r, cd = 2 * r, ld = 3 * r, ud = 4 * r, dd = 5 * r, fd = 6 * r, pd = 9 * r, md = 9 * r, hd = 10.5 * r, gd = 12 * r, _d = 13 * r, ef = 14 * r, tf = 15 * r, nf = 18 * r, rf = 36 * r, Y = () => ({
	cPerfect: 0,
	perfect: 0,
	great: 0,
	good: 0,
	miss: 0
});
function af(e) {
	return e >= 100.5 ? "SSS+" : e >= 100 ? "SSS" : e >= 99.5 ? "SS+" : e >= 99 ? "SS" : e >= 98 ? "S+" : e >= 97 ? "S" : e >= 94 ? "AAA" : e >= 90 ? "AA" : e >= 80 ? "A" : e >= 75 ? "BBB" : e >= 70 ? "BB" : e >= 60 ? "B" : e >= 50 ? "C" : "D";
}
function of(e, t) {
	let n = Math.abs(e);
	if (n > pd) return null;
	let r = n <= sd ? "none" : e < 0 ? "fast" : "late";
	return t || n <= sd ? {
		grade: "cPerfect",
		fastLate: "none",
		baseMult: 1,
		breakBonus: 100,
		breakScore: 2600,
		dxPoints: 3
	} : n <= cd ? {
		grade: "perfect",
		fastLate: r,
		baseMult: 1,
		breakBonus: 75,
		breakScore: 2550,
		dxPoints: 2
	} : n <= ld ? {
		grade: "perfect",
		fastLate: r,
		baseMult: 1,
		breakBonus: 50,
		breakScore: 2500,
		dxPoints: 2
	} : n <= ud ? {
		grade: "great",
		fastLate: r,
		baseMult: .8,
		breakBonus: 40,
		breakScore: 2e3,
		dxPoints: 1
	} : n <= dd ? {
		grade: "great",
		fastLate: r,
		baseMult: .8,
		breakBonus: 40,
		breakScore: 1500,
		dxPoints: 1
	} : n <= fd ? {
		grade: "great",
		fastLate: r,
		baseMult: .8,
		breakBonus: 40,
		breakScore: 1250,
		dxPoints: 1
	} : {
		grade: "good",
		fastLate: r,
		baseMult: .5,
		breakBonus: 30,
		breakScore: 1e3,
		dxPoints: 0
	};
}
function sf(e) {
	return e < -md || e > nf ? null : e <= md ? {
		grade: "cPerfect",
		fastLate: "none",
		baseMult: 1,
		breakBonus: 100,
		breakScore: 2600,
		dxPoints: 3
	} : e <= hd ? {
		grade: "perfect",
		fastLate: "late",
		baseMult: 1,
		breakBonus: 75,
		breakScore: 2550,
		dxPoints: 2
	} : e <= gd ? {
		grade: "perfect",
		fastLate: "late",
		baseMult: 1,
		breakBonus: 50,
		breakScore: 2500,
		dxPoints: 2
	} : e <= _d ? {
		grade: "great",
		fastLate: "late",
		baseMult: .8,
		breakBonus: 40,
		breakScore: 2e3,
		dxPoints: 1
	} : e <= ef ? {
		grade: "great",
		fastLate: "late",
		baseMult: .8,
		breakBonus: 40,
		breakScore: 1500,
		dxPoints: 1
	} : e <= tf ? {
		grade: "great",
		fastLate: "late",
		baseMult: .8,
		breakBonus: 40,
		breakScore: 1250,
		dxPoints: 1
	} : {
		grade: "good",
		fastLate: "late",
		baseMult: .5,
		breakBonus: 30,
		breakScore: 1e3,
		dxPoints: 0
	};
}
function cf(e, t) {
	let n = Math.min(t * 1e3 / 4 / 1e3, 22 * r), i = 14 * r + n, a = Math.abs(e), o = e < 0 ? "fast" : e > 0 ? "late" : "none";
	if (a <= i / 3) return {
		g: {
			grade: "cPerfect",
			fastLate: "none",
			baseMult: 1,
			breakBonus: 100,
			breakScore: 2600,
			dxPoints: 3
		},
		ok: "just"
	};
	if (a <= i * 2 / 3) return {
		g: {
			grade: "perfect",
			fastLate: o,
			baseMult: 1,
			breakBonus: 75,
			breakScore: 2550,
			dxPoints: 2
		},
		ok: "just"
	};
	if (a <= i) return {
		g: {
			grade: "perfect",
			fastLate: o,
			baseMult: 1,
			breakBonus: 50,
			breakScore: 2500,
			dxPoints: 2
		},
		ok: "just"
	};
	let s = e < 0 ? "fast" : "late";
	return a <= .35 ? {
		g: {
			grade: "great",
			fastLate: o,
			baseMult: .8,
			breakBonus: 40,
			breakScore: 2e3,
			dxPoints: 1
		},
		ok: s
	} : a <= .4166666666666667 ? {
		g: {
			grade: "great",
			fastLate: o,
			baseMult: .8,
			breakBonus: 40,
			breakScore: 1500,
			dxPoints: 1
		},
		ok: s
	} : a <= .48333333333333334 ? {
		g: {
			grade: "great",
			fastLate: o,
			baseMult: .8,
			breakBonus: 40,
			breakScore: 1250,
			dxPoints: 1
		},
		ok: s
	} : {
		g: {
			grade: "good",
			fastLate: o,
			baseMult: .5,
			breakBonus: 30,
			breakScore: 1e3,
			dxPoints: 0
		},
		ok: e < 0 ? "toofast" : "late"
	};
}
var lf = {
	grade: "miss",
	fastLate: "none",
	baseMult: 0,
	breakBonus: 0,
	breakScore: 0,
	dxPoints: 0
};
function uf(e) {
	return e.break ? 2500 : e.type === "tap" || e.type === "touch" ? 500 : e.type === "hold" || e.type === "touchHold" ? 1e3 : 1500;
}
var df = class {
	chart;
	cb;
	judged = /* @__PURE__ */ new Set();
	holds = /* @__PURE__ */ new Map();
	missedHolds = /* @__PURE__ */ new Set();
	slides = /* @__PURE__ */ new Map();
	slideProgress = /* @__PURE__ */ new Map();
	fx = [];
	slideOks = [];
	pressedKeys = /* @__PURE__ */ new Set();
	pressedSensors = /* @__PURE__ */ new Set();
	totalBase = 0;
	totalBreaks = 0;
	totalNotes = 0;
	earnedBase = 0;
	earnedBreakBonus = 0;
	lostBase = 0;
	lostBreakBonus = 0;
	dxScore = 0;
	combo = 0;
	maxCombo = 0;
	fast = 0;
	late = 0;
	counts = Y();
	byType = {
		tap: Y(),
		hold: Y(),
		slide: Y(),
		touch: Y(),
		break: Y()
	};
	finished = !1;
	lastTime = -1e400;
	constructor(e, t = {}) {
		this.chart = e, this.cb = t;
		for (let t of e.notes) t.mine || (this.totalNotes++, this.totalBase += uf(t), t.break && this.totalBreaks++, t.type === "slide" && this.slides.set(t.id, {
			note: t,
			areaIdx: 0,
			hiddenArrows: 0,
			started: !1,
			wifiStage: 0
		}));
	}
	reset() {
		this.judged.clear(), this.holds.clear(), this.missedHolds.clear(), this.slideProgress.clear(), this.slides.clear();
		for (let e of this.chart.notes) e.type === "slide" && !e.mine && this.slides.set(e.id, {
			note: e,
			areaIdx: 0,
			hiddenArrows: 0,
			started: !1,
			wifiStage: 0
		});
		this.fx = [], this.slideOks = [], this.earnedBase = 0, this.earnedBreakBonus = 0, this.lostBase = 0, this.lostBreakBonus = 0, this.dxScore = 0, this.combo = 0, this.maxCombo = 0, this.fast = 0, this.late = 0, this.counts = Y(), this.byType = {
			tap: Y(),
			hold: Y(),
			slide: Y(),
			touch: Y(),
			break: Y()
		}, this.finished = !1, this.lastTime = -1e400;
	}
	skipBefore(e) {
		for (let t of this.chart.notes) t.mine || (t.type === "slide" ? t.start : t.time) < e - .05 && (this.judged.add(t.id), this.slides.delete(t.id), this.totalNotes = Math.max(0, this.totalNotes - 1), this.totalBase = Math.max(0, this.totalBase - uf(t)), t.break && (this.totalBreaks = Math.max(0, this.totalBreaks - 1)));
	}
	pressKey(e, t) {
		this.pressedKeys.add(e), this.activateSensor(`A${e}`, t);
		let r = null, a = 1e400;
		for (let n of this.chart.notes) {
			if (n.mine || n.type !== "tap" && n.type !== "hold" || n.key !== e || this.judged.has(n.id) || this.holds.has(n.id)) continue;
			let i = t - n.time;
			if (i < -pd) break;
			Math.abs(i) <= pd && Math.abs(i) < Math.abs(a) && (r = n, a = i);
		}
		if (!r) return;
		let o = of(a, r.ex);
		if (o) {
			if (r.type === "tap") this.finishNote(r, o, a, t), this.spawnTapFx(r, o, t), this.playTapSfx(r, o);
			else if (r.dur <= .016666666666666666) this.finishNote(r, o, a, t), this.spawnTapFx(r, o, t), this.playTapSfx(r, o);
			else {
				this.holds.set(r.id, {
					note: r,
					headGrade: o,
					releasedTime: 0,
					lastUpdate: t,
					held: !0
				}), this.playTapSfx(r, o);
				let [e, a] = i(r.key, n);
				this.pushFx({
					type: "glow",
					t,
					end: r.time + r.dur,
					slot: `g${r.key}`,
					x: e,
					y: a,
					color: o.grade === "good" ? od : o.grade === "great" ? ad : id
				});
			}
		}
	}
	releaseKey(e) {
		this.pressedKeys.delete(e), this.pressedSensors.delete(`A${e}`);
	}
	activateSensor(n, r) {
		let i = e(n), a = this.pressedSensors.has(i);
		if (this.pressedSensors.add(i), this.advanceSlides(i, r), a) return;
		let o = null, s = 1e400;
		for (let t of this.chart.notes) {
			if (t.mine || t.type !== "touch" && t.type !== "touchHold" || e(t.sensor) !== i || this.judged.has(t.id) || this.holds.has(t.id)) continue;
			let n = r - t.time;
			n >= -md && n <= nf && Math.abs(n) < Math.abs(s) && (o = t, s = n);
		}
		if (!o) return;
		let c = sf(s);
		if (c) {
			if (o.type === "touch") this.finishNote(o, c, s, r), this.spawnTouchFx(o, c, r), this.playTouchSfx(o, c);
			else if (o.dur <= .016666666666666666) this.finishNote(o, c, s, r), this.spawnTouchFx(o, c, r), this.playTouchSfx(o, c);
			else {
				this.holds.set(o.id, {
					note: o,
					headGrade: c,
					releasedTime: 0,
					lastUpdate: r,
					held: !0
				}), this.playTouchHoldStartSfx(o, c);
				let [e, n] = t(o.sensor);
				this.pushFx({
					type: "glow",
					t: r,
					end: o.time + o.dur,
					slot: `gs${i}`,
					x: e,
					y: n,
					color: c.grade === "good" ? od : c.grade === "great" ? ad : id
				});
			}
		}
	}
	setActiveSensors(e, t) {
		let n = new Set(e);
		for (let e of this.pressedKeys) n.add(`A${e}`);
		for (let e of n) this.pressedSensors.has(e) ? this.advanceSlides(e, t) : this.activateSensor(e, t);
		for (let e of [...this.pressedSensors]) n.has(e) || this.pressedSensors.delete(e);
	}
	advanceSlides(t, n) {
		for (let [r, i] of this.slides) {
			if (this.judged.has(r)) continue;
			let a = i.note;
			if (n < a.time - pd) continue;
			if (a.wifi) {
				this.advanceWifiSlide(i, t, n);
				continue;
			}
			let o = a.geom?.judgeAreas;
			if (!o || !o.length) continue;
			let s = o[i.areaIdx], c = o[i.areaIdx + 1], l = (n) => n && n.areas.some((n) => e(n) === t), u = !1;
			if (l(s)) {
				if (i.started = !0, i.hiddenArrows = Math.max(i.hiddenArrows, s.progressOn), i.areaIdx < o.length - 1) i.hiddenArrows = Math.max(i.hiddenArrows, s.progressFinish), i.areaIdx++;
				else {
					this.completeSlide(i, n);
					continue;
				}
				u = !0;
			} else if (s.skippable && l(c)) {
				if (i.started = !0, i.hiddenArrows = Math.max(i.hiddenArrows, c.progressFinish), i.areaIdx += 2, i.areaIdx >= o.length) {
					this.completeSlide(i, n);
					continue;
				}
				u = !0;
			}
			u && (this.slideProgress.set(r, i.hiddenArrows), i.areaIdx === 1 && this.cb.onSfx?.(a.break ? "slide_break_start" : "slide"));
		}
	}
	advanceWifiSlide(e, t, n) {
		let r = e.note, i = r.end, a = (i - 2 + 8) % 8 + 1, o = i % 8 + 1, s = `A${r.key}`, c = `B${r.key}`, l = /* @__PURE__ */ new Set([
			`A${a}`,
			`A${i}`,
			`A${o}`
		]);
		e.wifiStage === 0 && (t === s || t === c) ? (e.wifiStage = 1, e.started = !0, this.slideProgress.set(r.id, 2), this.cb.onSfx?.(r.break ? "slide_break_start" : "slide")) : e.wifiStage <= 1 && (t === "C" || t.startsWith("B")) ? (e.wifiStage = 2, e.started = !0, this.slideProgress.set(r.id, 5)) : e.wifiStage >= 1 && l.has(t) && (e.wifiStage = 3, this.slideProgress.set(r.id, 11), this.completeSlide(e, n));
	}
	completeSlide(e, t) {
		let n = e.note, r = n.wifi ? .16287 : n.geom?.constModern ?? .15, i = n.start + n.dur * (1 - r), a = n.dur * r, o = t - i, { g: s, ok: c } = cf(o, a);
		this.slides.delete(n.id), this.slideProgress.set(n.id, n.wifi ? 11 : n.geom?.shownArrows.length ?? 999), this.finishNote(n, s, o, t), this.slideOks.push({
			note: n,
			t,
			grade: c
		}), n.break && (this.cb.onSfx?.("slide_break_slide"), this.cb.onSfx?.("break_slide"));
	}
	update(t) {
		t < this.lastTime - .2 && this.reset();
		let n = this.lastTime > -1e400 ? Math.max(0, t - this.lastTime) : 0;
		this.lastTime = t;
		for (let [i, a] of this.holds) {
			let o = a.note, s = o.type === "hold" ? this.pressedKeys.has(o.key) || this.pressedSensors.has(`A${o.key}`) : this.pressedSensors.has(e(o.sensor));
			a.held = s;
			let c = o.time + o.dur;
			if (!s && t > o.time + .1 && t < c - .2 && (a.releasedTime += n), a.lastUpdate = t, t >= c) {
				this.holds.delete(i);
				let e = Math.max(0, Math.min(o.dur - 27 * r, o.dur - .3)), t = e <= 0 ? 1 : Math.max(0, Math.min(1, (e - a.releasedTime) / e)), n = this.finalizeHoldGrade(a.headGrade, t);
				this.finishNote(o, n, 0, c), o.type === "hold" ? (this.spawnTapFx(o, n, c), this.playTapSfx(o, n)) : (this.spawnTouchHoldEndFx(o, n, c), this.playTouchHoldEndSfx(o, n));
			}
		}
		for (let e of this.chart.notes) if (!(e.mine || this.judged.has(e.id) || this.holds.has(e.id))) {
			if (e.type === "tap" || e.type === "hold") t > e.time + pd && (this.finishNote(e, lf, pd, t), e.type === "hold" && this.missedHolds.add(e.id), this.spawnMissText(e, t), this.cb.onSfx?.("tap_miss"));
			else if (e.type === "touch" || e.type === "touchHold") t > e.time + nf && (this.finishNote(e, lf, nf, t), e.type === "touchHold" && this.missedHolds.add(e.id), this.spawnMissText(e, t), this.cb.onSfx?.("tap_miss"));
			else if (e.type === "slide" && t > e.start + e.dur + rf) {
				let n = this.slides.get(e.id);
				this.slides.delete(e.id);
				let r = e.geom?.judgeAreas, i = n && (e.wifi && n.wifiStage >= 2 || r && n.areaIdx >= r.length - 1), a = i ? {
					grade: "good",
					fastLate: "late",
					baseMult: .5,
					breakBonus: 30,
					breakScore: 1e3,
					dxPoints: 0
				} : lf;
				this.finishNote(e, a, rf, t), this.slideOks.push({
					note: e,
					t,
					grade: i ? "late" : "miss"
				});
			}
		}
		this.fx.length > 64 && (this.fx = this.fx.filter((e) => e.end > t - .1)), this.slideOks.length > 16 && (this.slideOks = this.slideOks.filter((e) => t - e.t < .6)), !this.finished && this.totalNotes > 0 && this.judgedCount() >= this.totalNotes && (this.finished = !0, this.cb.onFinish?.(this.stats()));
	}
	finalizeHoldGrade(e, t) {
		return t >= .99 ? e : t >= .67 ? e.grade === "cPerfect" || e.grade === "perfect" ? {
			grade: "great",
			fastLate: "none",
			baseMult: .8,
			breakBonus: 40,
			breakScore: 2e3,
			dxPoints: 1
		} : e : t >= .33 ? {
			grade: "good",
			fastLate: "none",
			baseMult: .5,
			breakBonus: 30,
			breakScore: 1e3,
			dxPoints: 0
		} : lf;
	}
	finishNote(e, t, n, r) {
		this.judged.add(e.id);
		let i = uf(e);
		this.earnedBase += i * t.baseMult, this.lostBase += i * (1 - t.baseMult), e.break && (this.earnedBreakBonus += t.breakBonus, this.lostBreakBonus += 100 - t.breakBonus), this.dxScore += t.dxPoints, this.counts[t.grade]++;
		let a = e.break ? "break" : e.type === "touchHold" ? "hold" : e.type;
		this.byType[a][t.grade]++, t.grade === "miss" ? this.combo = 0 : (this.combo++, this.combo > this.maxCombo && (this.maxCombo = this.combo), t.fastLate === "fast" ? this.fast++ : t.fastLate === "late" && this.late++);
		let o = {
			noteId: e.id,
			noteType: e.type,
			isBreak: e.break,
			grade: t.grade,
			fastLate: t.fastLate,
			diff: n,
			breakScore: e.break ? t.breakScore : void 0,
			time: r
		};
		this.cb.onJudge?.(o, this.stats());
	}
	judgedCount() {
		let e = this.counts;
		return e.cPerfect + e.perfect + e.great + e.good + e.miss;
	}
	pushFx(e) {
		let t = `${e.type === "text" ? "x" : e.type}:${e.slot}`;
		for (let n = this.fx.length - 1; n >= 0; n--) {
			let r = this.fx[n];
			if (`${r.type === "text" ? "x" : r.type}:${r.slot}` === t && r.end > e.t && r.type !== "glow") {
				r.end = e.t;
				break;
			}
		}
		this.fx.push(e);
	}
	judgeTextSprite(e, t) {
		return e ? `judge_text_break_${t.breakScore}` : t.grade === "cPerfect" ? "judge_text_cPerfect" : t.grade === "perfect" ? "judge_text_perfect" : t.grade === "great" ? "judge_text_great" : t.grade === "good" ? "judge_text_good" : "judge_text_miss";
	}
	spawnTapFx(e, t, o) {
		let [s, c] = i(e.key, n), l = a(e.key), u = `k${e.key}`;
		if (t.grade !== "miss") {
			let n = e.break ? "break" : t.grade === "great" ? "great" : t.grade === "good" ? "good" : "perfect", i = n === "great" ? 26 * r : n === "good" ? 32 * r : 48 * r;
			this.pushFx({
				type: "hit",
				t: o,
				end: o + i,
				slot: u,
				x: s,
				y: c,
				rot: l,
				kind: n
			});
		}
		let [d, f] = i(e.key, 3.8);
		if (this.pushFx({
			type: "text",
			t: o,
			end: o + rd,
			slot: u,
			x: d,
			y: f,
			rot: l,
			sprite: this.judgeTextSprite(e.break, t),
			shine: e.break && t.grade === "cPerfect"
		}), t.fastLate !== "none" && t.grade !== "miss") {
			let [n, r] = i(e.key, 3.25);
			this.pushFx({
				type: "text",
				t: o,
				end: o + rd,
				slot: `fl${e.key}`,
				x: n,
				y: r,
				rot: l,
				sprite: t.fastLate,
				shine: !1
			});
		}
	}
	spawnTouchFx(n, i, a) {
		let [s, c] = t(n.sensor), l = o(n.sensor), u = `s${e(n.sensor)}`;
		if (i.grade !== "miss") {
			let e = i.grade === "great" ? "great" : i.grade === "good" ? "good" : "perfect";
			this.pushFx({
				type: "touch",
				t: a,
				end: a + 20 * r,
				slot: u,
				x: s,
				y: c,
				rot: l,
				grade: e
			}), n.firework && this.pushFx({
				type: "firework",
				t: a,
				end: a + 1.5,
				slot: "fw",
				x: s,
				y: c
			});
		}
		this.spawnSensorText(n.sensor, n.break, i, a, .66);
	}
	spawnTouchHoldEndFx(n, i, a) {
		let [s, c] = t(n.sensor), l = o(n.sensor), u = `s${e(n.sensor)}`;
		if (i.grade !== "miss") {
			let e = n.break ? "break" : i.grade === "great" ? "great" : i.grade === "good" ? "good" : "perfect";
			this.pushFx({
				type: "hit",
				t: a,
				end: a + 48 * r,
				slot: u,
				x: s,
				y: c,
				rot: l,
				kind: e
			}), n.firework && this.pushFx({
				type: "firework",
				t: a,
				end: a + 1.5,
				slot: "fw",
				x: s,
				y: c
			});
		}
		this.spawnSensorText(n.sensor, n.break, i, a, 1);
	}
	spawnSensorText(n, r, i, a, s) {
		let [c, l] = t(n), u = o(n), d = Math.hypot(c, l), f = d < 1e-6 ? 0 : c / d * (d - s), p = d < 1e-6 ? -s : l / d * (d - s);
		this.pushFx({
			type: "text",
			t: a,
			end: a + rd,
			slot: `s${e(n)}`,
			x: f,
			y: p,
			rot: u,
			sprite: this.judgeTextSprite(r, i),
			shine: r && i.grade === "cPerfect"
		});
	}
	spawnMissText(e, t) {
		if (e.type === "tap" || e.type === "hold") {
			let [n, r] = i(e.key, 3.8);
			this.pushFx({
				type: "text",
				t,
				end: t + rd,
				slot: `k${e.key}`,
				x: n,
				y: r,
				rot: a(e.key),
				sprite: e.break ? "judge_text_break_0" : "judge_text_miss",
				shine: !1
			});
		} else this.spawnSensorText(e.sensor, e.break, lf, t, .66);
	}
	playTapSfx(e, t) {
		t.grade === "miss" ? this.cb.onSfx?.("tap_miss") : e.break ? (this.cb.onSfx?.("break_tap"), (t.grade === "cPerfect" || t.grade === "perfect") && this.cb.onSfx?.("break")) : e.ex ? this.cb.onSfx?.("tap_ex") : this.cb.onSfx?.(t.grade === "good" ? "tap_good" : t.grade === "great" ? "tap_great" : "tap_perfect");
	}
	playTouchSfx(e, t) {
		if (t.grade === "miss") return this.cb.onSfx?.("tap_miss");
		e.break ? (this.cb.onSfx?.("break_tap"), (t.grade === "cPerfect" || t.grade === "perfect") && this.cb.onSfx?.("break")) : this.cb.onSfx?.("touch"), e.firework && this.cb.onSfx?.("touch_hanabi");
	}
	playTouchHoldStartSfx(e, t) {
		e.break ? (this.cb.onSfx?.("break_tap"), (t.grade === "cPerfect" || t.grade === "perfect") && this.cb.onSfx?.("break")) : this.cb.onSfx?.(t.grade === "good" ? "tap_good" : t.grade === "great" ? "tap_great" : "tap_perfect");
	}
	playTouchHoldEndSfx(e, t) {
		if (t.grade === "miss") return this.cb.onSfx?.("tap_miss");
		this.cb.onSfx?.(t.grade === "good" ? "tap_good" : t.grade === "great" ? "tap_great" : "tap_perfect"), e.firework && this.cb.onSfx?.("touch_hanabi");
	}
	stats() {
		let e = this.totalBreaks > 0 ? 101 : 100, t = this.totalBase > 0 ? this.earnedBase / this.totalBase * 100 : 0, n = this.totalBreaks > 0 ? this.earnedBreakBonus / (this.totalBreaks * 100) : 0, r = Math.max(0, Math.min(e, t + n)), i = this.totalBase > 0 ? this.lostBase / this.totalBase * 100 : 0, a = this.totalBreaks > 0 ? this.lostBreakBonus / (this.totalBreaks * 100) : 0, o = Math.max(0, e - i - a), s = this.judgedCount(), c = this.counts, l = null;
		return s > 0 && c.miss === 0 && (l = c.good === 0 && c.great === 0 ? c.perfect === 0 ? "AP+" : "AP" : c.good === 0 ? "FC+" : "FC"), {
			achievement: r,
			achievementDown: o,
			maxAchievement: e,
			dxScore: this.dxScore,
			maxDxScore: this.totalNotes * 3,
			combo: this.combo,
			maxCombo: this.maxCombo,
			fast: this.fast,
			late: this.late,
			total: this.totalNotes,
			judged: s,
			counts: { ...c },
			byType: {
				tap: { ...this.byType.tap },
				hold: { ...this.byType.hold },
				slide: { ...this.byType.slide },
				touch: { ...this.byType.touch },
				break: { ...this.byType.break }
			},
			rank: af(r),
			clearBadge: l,
			finished: this.finished
		};
	}
	liveState() {
		let e = this.stats(), t = /* @__PURE__ */ new Set();
		for (let [e, n] of this.holds) n.held && t.add(e);
		return {
			judgedNotes: this.judged,
			heldNotes: t,
			missedHolds: this.missedHolds,
			slideProgress: this.slideProgress,
			fx: this.fx,
			slideOks: this.slideOks,
			combo: e.combo,
			achievement: e.achievement,
			achievementDown: e.achievementDown,
			pressedKeys: this.pressedKeys,
			pressedSensors: this.pressedSensors
		};
	}
}, ff = {
	KeyE: 1,
	KeyD: 2,
	KeyC: 3,
	KeyX: 4,
	KeyZ: 5,
	KeyA: 6,
	KeyQ: 7,
	KeyW: 8,
	Numpad9: 1,
	Numpad6: 2,
	Numpad3: 3,
	Numpad2: 4,
	Numpad1: 5,
	Numpad4: 6,
	Numpad7: 7,
	Numpad8: 8
}, pf = {
	play: "播放",
	pause: "暫停",
	stop: "回到開頭",
	settings: "設定",
	fullscreen: "全螢幕",
	exitFullscreen: "離開全螢幕",
	difficulty: "難度",
	speed: "流速",
	touchSpeed: "Touch 流速",
	rate: "播放速度",
	volume: "音量",
	music: "音樂",
	sfx: "音效",
	answer: "節拍提示音",
	skin: "外觀",
	testPlayShort: "試玩",
	bgDim: "背景亮度",
	combo: "顯示 Combo",
	middle: "中間顯示",
	midCombo: "連擊",
	midScore: "達成率",
	midScoreDown: "扣分制",
	midNone: "關閉",
	touchArea: "顯示 Touch 區",
	renderer: "繪圖方式",
	rAuto: "自動",
	rReload: "重新整理後套用",
	quality: "畫質",
	qAuto: "自動",
	qHigh: "高",
	qBalanced: "平衡",
	qLow: "省電",
	showFps: "顯示 FPS",
	judgeText: "判定文字",
	fastLate: "FAST / LATE",
	effects: "打擊特效",
	display: "畫面",
	background: "顯示背景",
	offset: "延遲補償",
	loading: "載入中…",
	noChart: "拖放 .zip、.adx 或譜面資料夾到這裡",
	open: "開啟",
	openFiles: "開啟檔案",
	openFolder: "開啟資料夾",
	loop: "循環區段",
	dropHere: "放開以開啟譜面",
	loaded: "已載入",
	error: "發生錯誤",
	closeSidebar: "收起側欄",
	openSidebar: "展開側欄",
	media: "素材",
	mediaAudio: "音樂",
	mediaBg: "背景圖",
	mediaVideo: "背景影片",
	choose: "選擇檔案",
	dropOrChoose: "拖放至此或選擇檔案",
	editor: "編輯器",
	player: "播放器",
	library: "曲庫",
	newChart: "新譜面",
	import: "匯入",
	export: "匯出",
	save: "儲存",
	saved: "已儲存",
	exportZip: "匯出 .zip",
	exportTxt: "匯出 maidata.txt",
	recordVideo: "錄製影片",
	undo: "復原",
	redo: "重做",
	select: "選取",
	tap: "Tap",
	hold: "Hold",
	slide: "Slide",
	touch: "Touch",
	touchHold: "Touch Hold",
	break: "Break",
	ex: "EX",
	firework: "煙火",
	star: "星星",
	divisor: "拍子",
	code: "譜面文字",
	inspector: "屬性",
	timeline: "時間軸",
	problems: "問題",
	noProblems: "沒有問題",
	metadata: "歌曲資訊",
	title: "曲名",
	artist: "曲師",
	designer: "譜師",
	level: "等級",
	first: "開頭偏移 (&first)",
	bpm: "BPM",
	seekHere: "移到這裡",
	holdMenu: "按住音符或空白處，滑到選項上放開",
	toolMenu: "工具",
	placeHere: "放在這裡",
	delete: "刪除",
	duplicate: "複製",
	mirrorLR: "左右鏡像",
	mirrorUD: "上下鏡像",
	rotate: "旋轉",
	copy: "複製",
	paste: "貼上",
	cut: "剪下",
	selectAll: "全選",
	testPlay: "從這裡試玩",
	quickInput: "輸入 simai 後按 Enter 插入",
	shortcuts: "快捷鍵",
	search: "搜尋",
	empty: "還沒有譜面",
	untitled: "未命名",
	cancel: "取消",
	ok: "確定",
	close: "關閉",
	rename: "重新命名",
	confirmDelete: "確定要刪除嗎？",
	fps: "影格率",
	resolution: "解析度",
	start: "開始",
	recording: "錄製中…",
	done: "完成",
	clickToStart: "按一下開始",
	noteCount: "物量",
	notes: "音符",
	more: "更多",
	addDifficulty: "新增難度",
	duration: "長度",
	audioFile: "音樂檔",
	bgFile: "背景圖",
	videoFile: "背景影片",
	replace: "取代",
	remove: "移除",
	timing: "時間設定",
	tapBpm: "點擊測 BPM",
	metronome: "節拍器",
	autosaved: "已自動儲存",
	format: "格式",
	include: "包含",
	snap: "吸附",
	zoom: "縮放",
	view: "檢視",
	help: "說明",
	history: "歷史紀錄",
	noSelection: "沒有選取音符。點圓盤或時間軸放置音符，拖曳可框選。",
	length: "長度",
	position: "位置",
	shape: "形狀",
	key: "按鍵",
	sensor: "感應區",
	mine: "地雷",
	head: "星星頭",
	events: "變速 / BPM",
	backToEdit: "回到編輯",
	selected: "已選取",
	hs: "HS 倍率",
	end: "結尾",
	none: "無",
	tools: "工具",
	layout: "版面",
	apply: "套用",
	addEvent: "新增",
	chartEmpty: "這個難度還沒有音符",
	retry: "重試",
	loadFailed: "播放畫面載入失敗",
	loadingSkin: "載入素材",
	offline: "目前離線",
	offlineHint: "已載入的譜面和素材仍可使用，連上網路後會自動重試。",
	backOnline: "已恢復連線",
	timelineVertical: "時間軸：直向（點一下改橫向）",
	timelineHorizontal: "時間軸：橫向（點一下改直向）",
	kPlay: "播放／暫停",
	kSeek5: "倒退／快轉 5 秒",
	kSeek1: "倒退／快轉 1 秒",
	kFrame: "逐格前後移動",
	kRate: "調整播放速度",
	kPercent: "跳到 0%–90% 的位置",
	kEnds: "跳到開頭／結尾",
	kMute: "靜音",
	kTools: "切換工具：選取、Tap、Hold、Slide、Touch、Touch Hold",
	kRingKeys: "在該按鍵放音符（Slide 依序按起點和終點）",
	kFlags: "切換 Break／EX／煙火／星星",
	kStep: "往前／往後一格拍子",
	kStepMeasure: "往前／往後一小節",
	kGroups: "跳到上一個／下一個音符",
	kMoveNotes: "移動選取的音符一格",
	kRotate: "旋轉選取的音符",
	kMirror: "左右／上下鏡像",
	kDivisor: "調整拍子格線",
	kUndo: "復原／重做",
	kClipboard: "複製、剪下、貼上、原地複製",
	kEscape: "取消、清除選取、回到選取工具",
	gestures: "手勢",
	editing: "編輯",
	playback: "播放",
	tapOnce: "點一下畫面",
	tapTwiceSide: "左右兩側點兩下",
	holdPress: "播放中長按畫面",
	dragSideways: "左右拖曳畫面",
	gToggleControls: "顯示／隱藏控制列",
	gHold2x: "放開前以 2 倍速播放",
	gScrub: "拖動時間",
	pinch: "時間軸上雙指開合",
	twoFingerTap: "時間軸上雙指點一下",
	dragEmpty: "拖曳時間軸空白處",
	longPress: "按住不放，滑到選項上放開",
	gRingMenu: "快速選單（音符動作、放置、工具）",
	dragNoteEnd: "拖曳 Hold／Slide 尾端",
	gZoom: "縮放時間軸",
	gPan: "捲動時間",
	gResize: "改變長度",
	tour: "導覽",
	tourSkip: "略過",
	tourBack: "上一步",
	tourNext: "下一步",
	tourDone: "開始編輯",
	tourRingTitle: "圓盤",
	tourRing: "選好工具後點按鍵，就會在播放線的位置放音符。Slide 工具從一個按鍵拖到另一個按鍵，下方會出現形狀可以換。Touch 工具點感應區。",
	tourToolsTitle: "工具",
	tourTools: "Q 到 Y 換工具，B、X、F 切換 Break、EX、煙火。有選取音符時會直接改那些音符。",
	tourTimelineTitle: "時間軸",
	tourTimeline: "拖曳音符可以移動，拉尾端改長度，空白處拖曳可框選。Ctrl＋滾輪或雙指開合縮放，滾輪依拍子移動。",
	tourTransportTitle: "播放控制",
	tourTransport: "空白鍵播放。速度按鈕可以快速調播放速度和流速，齒輪裡有音量、中間顯示、Touch 區等設定。",
	tourTest: "從播放線前兩秒開始試玩，按 Esc 或 P 回來。",
	tourLayoutTitle: "版面",
	tourLayout: "把時間軸換成直向或橫向，會記住你的選擇。",
	tourSideTitle: "屬性與譜面文字",
	tourSide: "這裡可以改選取音符的細節、直接編輯 simai 文字、改歌曲資訊和看歷史紀錄。",
	tourHelp: "想再看一次導覽或查快捷鍵，按這裡或按 ?。",
	playModeAuto: "自動",
	playModeManual: "遊玩",
	playHintKeys: "鍵盤 W E D C X Z A Q（中心 S）或直接點／滑動圓盤",
	resultsTitle: "結算",
	retryPlay: "再玩一次",
	maxCombo: "最大連擊",
	dxScore: "DX 分數",
	critical: "Critical",
	perfect: "Perfect",
	great: "Great",
	good: "Good",
	miss: "Miss",
	switchAuto: "切回自動播放",
	seekOnSelect: "點選音符時跳至該拍",
	useCurrentTime: "設為目前位置",
	timingTab: "對拍",
	chartsCount: "首譜面",
	storageManager: "檔案與儲存空間",
	storageQuota: "瀏覽器配額",
	localStorage: "本機儲存空間",
	storagePersisted: "已鎖定永久儲存",
	enablePersist: "啟用永久儲存",
	chartFiles: "譜面與媒體",
	offlineFramework: "離線框架快取",
	onlineReady: "已連線 · 支援離線",
	offlineMode: "離線模式",
	checkUpdate: "檢查更新",
	reloadUpdate: "套用更新並重載",
	updateAvailable: "偵測到新版本，點此重載套用",
	upToDate: "目前已是最新版本",
	swUnsupported: "開發預覽模式（正式部署後自動啟用離線快取與更新）",
	maidataFile: "譜面",
	cachedFiles: "個已快取檔案",
	noCacheYet: "尚未建立離線快取",
	clearOfflineCache: "清除離線快取（保留譜面）",
	confirmClearCache: "確定要清除離線框架與素材快取嗎？（你儲存的譜面不會被刪除）",
	loadInit: "正在初始化舞台…",
	loadAudio: "正在解碼音訊…",
	loadSfx: "正在載入音效…",
	loadChart: "正在編譯譜面…",
	loadDone: "準備完成",
	glassUI: "毛玻璃介面（背景模糊）",
	slideWait: "滑星延遲",
	slideWaitDefault: "預設 (1拍)",
	slideHeadStar: "星星",
	slideHeadTap: "圓鍵 @",
	slideHeadNone: "無頭 ?",
	slideHeadSudden: "瞬現 !"
}, mf = {
	play: "Play",
	pause: "Pause",
	stop: "Back to start",
	settings: "Settings",
	fullscreen: "Full screen",
	exitFullscreen: "Exit full screen",
	difficulty: "Difficulty",
	speed: "Note speed",
	touchSpeed: "Touch speed",
	rate: "Playback speed",
	volume: "Volume",
	music: "Music",
	sfx: "Effects",
	answer: "Guide clicks",
	skin: "Note skin",
	testPlayShort: "Test",
	bgDim: "Background dim",
	combo: "Show combo",
	middle: "Centre display",
	midCombo: "Combo",
	midScore: "Score +",
	midScoreDown: "Score −",
	midNone: "Off",
	touchArea: "Show touch areas",
	renderer: "Renderer",
	rAuto: "Auto",
	rReload: "Applies after a reload",
	quality: "Quality",
	qAuto: "Auto",
	qHigh: "High",
	qBalanced: "Balanced",
	qLow: "Battery",
	showFps: "Show FPS",
	judgeText: "Judgement text",
	fastLate: "FAST / LATE",
	effects: "Hit effects",
	display: "Display",
	background: "Show background",
	offset: "Offset",
	loading: "Loading…",
	noChart: "Drop a .zip, .adx or chart folder here",
	open: "Open",
	openFiles: "Open files",
	openFolder: "Open folder",
	loop: "Loop section",
	dropHere: "Drop to open the chart",
	loaded: "Loaded",
	error: "Something went wrong",
	closeSidebar: "Close sidebar",
	openSidebar: "Open sidebar",
	media: "Media",
	mediaAudio: "Music",
	mediaBg: "Background image",
	mediaVideo: "Background video",
	choose: "Choose file",
	dropOrChoose: "Drop or choose a file",
	editor: "Editor",
	player: "Player",
	library: "Library",
	newChart: "New chart",
	import: "Import",
	export: "Export",
	save: "Save",
	saved: "Saved",
	exportZip: "Export .zip",
	exportTxt: "Export maidata.txt",
	recordVideo: "Record video",
	undo: "Undo",
	redo: "Redo",
	select: "Select",
	tap: "Tap",
	hold: "Hold",
	slide: "Slide",
	touch: "Touch",
	touchHold: "Touch hold",
	break: "Break",
	ex: "EX",
	firework: "Firework",
	star: "Star",
	divisor: "Beat",
	code: "Chart text",
	inspector: "Properties",
	timeline: "Timeline",
	problems: "Problems",
	noProblems: "No problems",
	metadata: "Song info",
	title: "Title",
	artist: "Artist",
	designer: "Charter",
	level: "Level",
	first: "Offset (&first)",
	bpm: "BPM",
	seekHere: "Go here",
	holdMenu: "Press and hold a note or an empty spot, slide to a choice and lift",
	toolMenu: "Tools",
	placeHere: "Place here",
	delete: "Delete",
	duplicate: "Duplicate",
	mirrorLR: "Mirror left/right",
	mirrorUD: "Mirror up/down",
	rotate: "Rotate",
	copy: "Copy",
	paste: "Paste",
	cut: "Cut",
	selectAll: "Select all",
	testPlay: "Test from here",
	quickInput: "Type simai, Enter inserts",
	shortcuts: "Shortcuts",
	search: "Search",
	empty: "No charts yet",
	untitled: "Untitled",
	cancel: "Cancel",
	ok: "OK",
	close: "Close",
	rename: "Rename",
	confirmDelete: "Delete this?",
	fps: "Frame rate",
	resolution: "Resolution",
	start: "Start",
	recording: "Recording…",
	done: "Done",
	clickToStart: "Click to start",
	noteCount: "Notes",
	notes: "notes",
	more: "More",
	addDifficulty: "Add difficulty",
	duration: "Length",
	audioFile: "Music file",
	bgFile: "Background image",
	videoFile: "Background video",
	replace: "Replace",
	remove: "Remove",
	timing: "Timing",
	tapBpm: "Tap BPM",
	metronome: "Metronome",
	autosaved: "Autosaved",
	format: "Format",
	include: "Include",
	snap: "Snap",
	zoom: "Zoom",
	view: "View",
	help: "Help",
	history: "History",
	noSelection: "Nothing selected. Tap the ring or the timeline to place notes, drag to box-select.",
	length: "Length",
	position: "Position",
	shape: "Shape",
	key: "Button",
	sensor: "Sensor",
	mine: "Mine",
	head: "Star head",
	events: "BPM / speed",
	backToEdit: "Back to editing",
	selected: "selected",
	hs: "HS",
	end: "End",
	none: "None",
	tools: "Tools",
	layout: "Layout",
	apply: "Apply",
	addEvent: "Add",
	chartEmpty: "No notes in this difficulty yet",
	retry: "Try again",
	loadFailed: "The playfield could not load",
	loadingSkin: "Loading skin",
	offline: "Offline",
	offlineHint: "Charts and assets already loaded still work. It tries again by itself once you are back online.",
	backOnline: "Back online",
	timelineVertical: "Timeline: vertical (tap for horizontal)",
	timelineHorizontal: "Timeline: horizontal (tap for vertical)",
	kPlay: "Play / pause",
	kSeek5: "Back / forward 5 s",
	kSeek1: "Back / forward 1 s",
	kFrame: "Step one frame",
	kRate: "Slower / faster playback",
	kPercent: "Jump to 0%–90%",
	kEnds: "Jump to start / end",
	kMute: "Mute",
	kTools: "Tools: select, tap, hold, slide, touch, touch hold",
	kRingKeys: "Place on that button (slide: start, then end)",
	kFlags: "Toggle break / EX / firework / star",
	kStep: "Previous / next beat line",
	kStepMeasure: "Previous / next measure",
	kGroups: "Previous / next note",
	kMoveNotes: "Move selected notes one step",
	kRotate: "Rotate selected notes",
	kMirror: "Mirror left-right / up-down",
	kDivisor: "Coarser / finer beat grid",
	kUndo: "Undo / redo",
	kClipboard: "Copy, cut, paste, duplicate",
	kEscape: "Cancel, clear selection, back to select",
	gestures: "Gestures",
	editing: "Editing",
	playback: "Playback",
	tapOnce: "Tap the playfield",
	tapTwiceSide: "Double-tap the left or right side",
	holdPress: "Press and hold while playing",
	dragSideways: "Drag sideways",
	gToggleControls: "Show / hide controls",
	gHold2x: "2× speed until you let go",
	gScrub: "Scrub through the song",
	pinch: "Pinch on the timeline",
	twoFingerTap: "Two-finger tap on the timeline",
	dragEmpty: "Drag an empty part of the timeline",
	longPress: "Press and hold, slide to a choice, lift",
	gRingMenu: "Quick menu (note actions, placing, tools)",
	dragNoteEnd: "Drag the end of a hold or slide",
	gZoom: "Zoom the timeline",
	gPan: "Scroll through time",
	gResize: "Change its length",
	tour: "Tour",
	tourSkip: "Skip",
	tourBack: "Back",
	tourNext: "Next",
	tourDone: "Start editing",
	tourRingTitle: "The ring",
	tourRing: "Pick a tool and tap a button to place a note at the playhead. With the slide tool, drag from one button to another and pick a shape from the chips below. With touch, tap a sensor.",
	tourToolsTitle: "Tools",
	tourTools: "Q to Y switch tools; B, X and F toggle break, EX and firework. With notes selected they change those notes.",
	tourTimelineTitle: "Timeline",
	tourTimeline: "Drag notes to move them, drag an end to change length, drag empty space to box-select. Ctrl + wheel or pinch zooms; the wheel steps by beat.",
	tourTransportTitle: "Playback",
	tourTransport: "Space plays. The speed button changes playback speed and note speed; the gear holds volume, centre display, touch areas and more.",
	tourTest: "Plays from two seconds before the playhead; Esc or P comes back.",
	tourLayoutTitle: "Layout",
	tourLayout: "Switch the timeline between vertical and horizontal; your choice is remembered.",
	tourSideTitle: "Properties and text",
	tourSide: "Edit the selected notes in detail, the simai text, song info and history here.",
	tourHelp: "Open the tour or the shortcuts again here, or press ?.",
	playModeAuto: "Auto",
	playModeManual: "Play",
	playHintKeys: "Keys W E D C X Z A Q (centre S), or tap & slide the ring",
	resultsTitle: "Results",
	retryPlay: "Retry",
	maxCombo: "Max combo",
	dxScore: "DX score",
	critical: "Critical",
	perfect: "Perfect",
	great: "Great",
	good: "Good",
	miss: "Miss",
	switchAuto: "Autoplay",
	seekOnSelect: "Seek on note click",
	useCurrentTime: "Use current time",
	timingTab: "Timing",
	chartsCount: "charts",
	storageManager: "Storage & Files",
	storageQuota: "Browser quota",
	localStorage: "Local storage",
	storagePersisted: "Persistent storage",
	enablePersist: "Enable persistence",
	chartFiles: "Charts & Media",
	offlineFramework: "Offline App Cache",
	onlineReady: "Online · Offline ready",
	offlineMode: "Offline mode",
	checkUpdate: "Check updates",
	reloadUpdate: "Reload to update",
	updateAvailable: "New version ready — reload to update",
	upToDate: "You are on the latest version",
	swUnsupported: "Dev preview mode (offline cache & sync activate in production builds)",
	maidataFile: "Chart",
	cachedFiles: "cached files",
	noCacheYet: "No offline cache yet",
	clearOfflineCache: "Clear app cache (keeps charts)",
	confirmClearCache: "Clear cached framework & skin files? Your saved charts will NOT be deleted.",
	loadInit: "Initializing stage…",
	loadAudio: "Decoding audio…",
	loadSfx: "Loading sound effects…",
	loadChart: "Compiling chart…",
	loadDone: "Ready",
	glassUI: "Frosted glass UI",
	slideWait: "Slide delay",
	slideWaitDefault: "Default (1 beat)",
	slideHeadStar: "Star",
	slideHeadTap: "Tap @",
	slideHeadNone: "No head ?",
	slideHeadSudden: "Sudden !"
}, hf = {
	"zh-TW": pf,
	en: mf,
	ja: {
		...mf,
		play: "再生",
		pause: "一時停止",
		stop: "最初に戻る",
		settings: "設定",
		fullscreen: "全画面",
		exitFullscreen: "全画面を終了",
		difficulty: "難易度",
		speed: "ノーツ速度",
		touchSpeed: "タッチ速度",
		rate: "再生速度",
		volume: "音量",
		music: "音楽",
		sfx: "効果音",
		answer: "ガイド音",
		skin: "スキン",
		testPlayShort: "テスト",
		bgDim: "背景の暗さ",
		combo: "コンボ表示",
		middle: "中央表示",
		midCombo: "コンボ",
		midScore: "達成率",
		midScoreDown: "減算",
		midNone: "なし",
		touchArea: "タッチエリアを表示",
		renderer: "描画方式",
		rAuto: "自動",
		rReload: "再読み込み後に適用",
		quality: "画質",
		qAuto: "自動",
		qHigh: "高",
		qBalanced: "標準",
		qLow: "省電力",
		showFps: "FPS を表示",
		judgeText: "判定文字",
		fastLate: "FAST / LATE",
		effects: "ヒットエフェクト",
		display: "表示",
		background: "背景を表示",
		offset: "オフセット",
		loading: "読み込み中…",
		noChart: ".zip・.adx・譜面フォルダをここにドロップ",
		open: "開く",
		closeSidebar: "サイドバーを閉じる",
		openSidebar: "サイドバーを開く",
		media: "素材",
		mediaAudio: "音楽",
		mediaBg: "背景画像",
		mediaVideo: "背景動画",
		choose: "ファイルを選択",
		dropOrChoose: "ドロップまたは選択",
		editor: "エディタ",
		player: "プレイヤー",
		library: "ライブラリ",
		newChart: "新規譜面",
		import: "インポート",
		export: "エクスポート",
		save: "保存",
		undo: "元に戻す",
		redo: "やり直す",
		select: "選択",
		divisor: "拍",
		code: "譜面テキスト",
		inspector: "プロパティ",
		timeline: "タイムライン",
		problems: "問題",
		title: "曲名",
		artist: "アーティスト",
		designer: "譜面作者",
		level: "レベル",
		delete: "削除",
		seekHere: "ここへ移動",
		holdMenu: "ノーツか空いた所を長押しし、項目へスライドして離す",
		toolMenu: "ツール",
		placeHere: "ここに置く",
		testPlay: "ここからテスト",
		recordVideo: "動画を書き出し",
		search: "検索",
		history: "履歴",
		noSelection: "選択なし。リングかタイムラインをタップして配置、ドラッグで範囲選択。",
		length: "長さ",
		position: "位置",
		shape: "形",
		key: "ボタン",
		sensor: "センサー",
		mine: "地雷",
		head: "星ヘッド",
		events: "BPM / 速度",
		backToEdit: "編集に戻る",
		selected: "選択中",
		hs: "HS",
		end: "終端",
		none: "なし",
		tools: "ツール",
		layout: "レイアウト",
		apply: "適用",
		addEvent: "追加",
		chartEmpty: "この難易度にはまだノーツがありません",
		retry: "再試行",
		loadFailed: "プレイ画面を読み込めませんでした",
		loadingSkin: "スキン読み込み中",
		offline: "オフライン",
		offlineHint: "読み込み済みの譜面と素材は使えます。オンラインに戻ると自動で再試行します。",
		backOnline: "オンラインに戻りました",
		timelineVertical: "タイムライン：縦（タップで横）",
		timelineHorizontal: "タイムライン：横（タップで縦）",
		kPlay: "再生／一時停止",
		kSeek5: "5 秒戻る／進む",
		kSeek1: "1 秒戻る／進む",
		kFrame: "1 フレーム移動",
		kRate: "再生速度を変更",
		kPercent: "0%〜90% の位置へ",
		kEnds: "最初／最後へ",
		kMute: "ミュート",
		kTools: "ツール：選択・Tap・Hold・Slide・Touch・Touch Hold",
		kRingKeys: "そのボタンに配置（Slide は始点→終点）",
		kFlags: "Break・EX・花火・星を切替",
		kStep: "前／次の拍",
		kStepMeasure: "前／次の小節",
		kGroups: "前／次のノーツ",
		kMoveNotes: "選択ノーツを 1 拍移動",
		kRotate: "選択ノーツを回転",
		kMirror: "左右／上下ミラー",
		kDivisor: "拍グリッドを変更",
		kUndo: "元に戻す／やり直す",
		kClipboard: "コピー・切り取り・貼り付け・複製",
		kEscape: "取消・選択解除・選択ツールへ",
		gestures: "ジェスチャー",
		editing: "編集",
		playback: "再生",
		tapOnce: "画面をタップ",
		tapTwiceSide: "左右をダブルタップ",
		holdPress: "再生中に長押し",
		dragSideways: "左右にドラッグ",
		gToggleControls: "操作バーの表示切替",
		gHold2x: "離すまで 2 倍速",
		gScrub: "時間を移動",
		pinch: "タイムラインでピンチ",
		twoFingerTap: "タイムラインを 2 本指でタップ",
		dragEmpty: "タイムラインの空白をドラッグ",
		longPress: "長押しして項目へスライドし離す",
		gRingMenu: "クイックメニュー（ノーツ操作・配置・ツール）",
		dragNoteEnd: "Hold／Slide の終端をドラッグ",
		gZoom: "タイムラインを拡大縮小",
		gPan: "時間をスクロール",
		gResize: "長さを変更",
		tour: "ガイド",
		tourSkip: "スキップ",
		tourBack: "戻る",
		tourNext: "次へ",
		tourDone: "編集を始める",
		tourRingTitle: "リング",
		tourRing: "ツールを選んでボタンをタップすると再生位置に配置。Slide はボタン間をドラッグし、下の候補から形を選択。Touch はセンサーをタップ。",
		tourToolsTitle: "ツール",
		tourTools: "Q〜Y でツール切替、B・X・F で Break・EX・花火。選択中のノーツにも反映。",
		tourTimelineTitle: "タイムライン",
		tourTimeline: "ノーツはドラッグで移動、終端で長さ変更、空白ドラッグで範囲選択。Ctrl＋ホイールかピンチで拡大、ホイールで拍移動。",
		tourTransportTitle: "再生",
		tourTransport: "Space で再生。速度ボタンで再生速度とノーツ速度、歯車で音量・中央表示・タッチエリアなど。",
		tourTest: "再生位置の 2 秒前からテスト。Esc か P で戻る。",
		tourLayoutTitle: "レイアウト",
		tourLayout: "タイムラインを縦／横に切替。選択は保存されます。",
		tourSideTitle: "プロパティとテキスト",
		tourSide: "選択ノーツの詳細、simai テキスト、曲情報、履歴を編集。",
		tourHelp: "ガイドやショートカットはここか ? キーで。",
		playModeAuto: "オート",
		playModeManual: "プレイ",
		playHintKeys: "キー W E D C X Z A Q（中央 S）、またはリングをタップ／スライド",
		resultsTitle: "リザルト",
		retryPlay: "リトライ",
		maxCombo: "最大コンボ",
		dxScore: "DX スコア",
		critical: "Critical",
		perfect: "Perfect",
		great: "Great",
		good: "Good",
		miss: "Miss",
		switchAuto: "オートに戻す",
		seekOnSelect: "ノーツ選択時にそこへ移動",
		useCurrentTime: "現在位置をオフセットに",
		timingTab: "タイミング",
		chartsCount: "譜面",
		storageManager: "ファイルとストレージ",
		storageQuota: "ブラウザ上限",
		localStorage: "ローカル保存",
		storagePersisted: "永続保存オン",
		enablePersist: "永続保存を有効化",
		chartFiles: "譜面・メディア",
		offlineFramework: "オフラインキャッシュ",
		onlineReady: "オンライン · オフライン対応",
		offlineMode: "オフラインモード",
		checkUpdate: "更新を確認",
		reloadUpdate: "再読み込みして更新",
		updateAvailable: "新しいバージョンがあります",
		upToDate: "最新バージョンです",
		swUnsupported: "開発モード（本番ビルドでオフライン同期が有効になります）",
		maidataFile: "譜面",
		cachedFiles: "件のキャッシュ",
		noCacheYet: "オフラインキャッシュはまだありません",
		clearOfflineCache: "キャッシュを削除（譜面は保持）",
		confirmClearCache: "フレームワークと素材のキャッシュを削除しますか？（保存済みの譜面は消えません）",
		loadInit: "ステージを初期化中…",
		loadAudio: "音声をデコード中…",
		loadSfx: "効果音を読み込み中…",
		loadChart: "譜面をコンパイル中…",
		loadDone: "準備完了",
		glassUI: "すりガラス UI（背景ぼかし）",
		slideWait: "スライド待機",
		slideWaitDefault: "標準 (1拍)",
		slideHeadStar: "星",
		slideHeadTap: "タップ @",
		slideHeadNone: "なし ?",
		slideHeadSudden: "即出 !"
	}
}, gf = z(function() {
	let e = typeof navigator < "u" ? navigator.language : "en";
	return /^zh/i.test(e) ? "zh-TW" : /^ja/i.test(e) ? "ja" : "en";
}());
function _f(e) {
	e && (/^zh/i.test(e) ? gf.value = "zh-TW" : /^ja/i.test(e) ? gf.value = "ja" : /^en/i.test(e) && (gf.value = "en"));
}
var X = (e) => hf[gf.value][e] ?? mf[e], ep = Symbol.for("pv"), tp = 0;
function Z(e, t, n, r, i, a) {
	t ||= {};
	var o, c, l = t;
	if ("ref" in l && typeof e != "function") for (c in l = {}, t) c == "ref" ? o = t[c] : l[c] = t[c];
	var u = {
		type: e,
		props: l,
		key: n,
		ref: o,
		__k: null,
		__: null,
		__b: 0,
		__e: null,
		__c: null,
		constructor: ep,
		__v: --tp,
		__i: -1,
		__u: 0
	};
	return (i || a) && (u.__source = i, u.__self = a), s.vnode && s.vnode(u), u;
}
// src/ui/icons.tsx
var np = {
	play: "M7 5.5v13l11-6.5z",
	testplay: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM10.2 8.8v6.4l5.3-3.2z",
	pause: "M8 5v14M16 5v14",
	stop: "M6.5 6.5h11v11h-11z",
	back: "M11 7l-5 5 5 5M18 7l-5 5 5 5",
	fwd: "M13 7l5 5-5 5M6 7l5 5-5 5",
	prev: "M7 6v12M18 6l-8 6 8 6z",
	gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z",
	full: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
	unfull: "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5",
	down: "M6 9l6 6 6-6",
	up: "M6 15l6-6 6 6",
	right: "M9 6l6 6-6 6",
	left: "M15 6l-6 6 6 6",
	check: "M5 12.5l4.5 4.5L19 7.5",
	x: "M6 6l12 12M18 6L6 18",
	plus: "M12 5v14M5 12h14",
	minus: "M5 12h14",
	vol: "M4 9.5h3.5L12 6v12l-4.5-3.5H4zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11",
	mute: "M4 9.5h3.5L12 6v12l-4.5-3.5H4zM16 10l4 4M20 10l-4 4",
	upload: "M12 16V4M7 9l5-5 5 5M5 20h14",
	download: "M12 4v12M7 11l5 5 5-5M5 20h14",
	folder: "M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z",
	file: "M7 3.5h7l4 4v13H7zM14 3.5v4h4",
	trash: "M5 7h14M10 11v6M14 11v6M6.5 7l1 13h9l1-13M9.5 7V4.5h5V7",
	undo: "M9 14L4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11",
	redo: "M15 14l5-5-5-5M20 9H9.5a5.5 5.5 0 0 0 0 11H13",
	copy: "M8.5 8.5h11v11h-11zM15.5 8.5v-4h-11v11h4",
	paste: "M9 4.5h6v3H9zM15 5.5h3v15H6v-15h3",
	cut: "M6.5 8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM6.5 20.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM8.5 7.5L19 17M8.5 16.5L19 7",
	record: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z",
	film: "M4 5h16v14H4zM8 5v14M16 5v14M4 9.5h4M4 14.5h4M16 9.5h4M16 14.5h4",
	code: "M9 7l-5 5 5 5M15 7l5 5-5 5",
	list: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
	search: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM20 20l-4.8-4.8",
	menu: "M4 7h16M4 12h16M4 17h16",
	sidebar: "M4 5h16v14H4zM9.5 5v14",
	music: "M9 18V6l11-2v12M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
	sliders: "M4 7h9M17 7h3M4 17h3M11 17h9M13 5v4M7 15v4",
	edit: "M15 5l4 4L8.5 19.5H4.5v-4zM13 7l4 4",
	cursor: "M6 4l12 7.5-5.5 1.5L10 19z",
	tap: "M12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z",
	hold: "M8 7.5l4-3.5 4 3.5v9l-4 3.5-4-3.5z",
	slide: "M4.5 18c4-1 7.5-4.5 9-9M12 5h5.5v5.5M4.5 18h.01",
	star: "M12 4l2.3 5 5.2.6-3.9 3.5 1.1 5.2L12 15.7l-4.7 2.6 1.1-5.2-3.9-3.5 5.2-.6z",
	touch: "M12 8v8M8 12h8M6.5 6.5l2 2M17.5 6.5l-2 2M6.5 17.5l2-2M17.5 17.5l-2-2",
	touchhold: "M12 4a8 8 0 1 1-8 8M12 4v4M4 12h4",
	bpm: "M8.5 20l3.5-16 3.5 16M6 20h12M12 13l4.5-3.5",
	magnet: "M6 4v8a6 6 0 0 0 12 0V4M6 8h4M14 8h4",
	mirror: "M12 3v18M8 7l-4 5 4 5zM16 7l4 5-4 5z",
	rotate: "M19.5 12A7.5 7.5 0 1 1 17 6.4M19.5 4v4h-4",
	break: "M13 3L5.5 13.5H11L10 21l7.5-10.5H12z",
	ex: "M12 3.5l7.5 4.3v8.4L12 20.5l-7.5-4.3V7.8z",
	firework: "M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8",
	info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01",
	warn: "M12 4l9 16H3zM12 10v4M12 17h.01",
	keyboard: "M3.5 7h17v10h-17zM7 10.5h.01M10.5 10.5h.01M14 10.5h.01M17.5 10.5h.01M8 14h8",
	more: "M6 12h.01M12 12h.01M18 12h.01",
	loop: "M17 4l3 3-3 3M20 7H8a4 4 0 0 0-4 4M7 20l-3-3 3-3M4 17h12a4 4 0 0 0 4-4",
	eye: "M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
	metronome: "M9 3.5h6l3.5 17h-13zM12 15l5-8M8 15h8",
	waveform: "M3 12h2M7 8v8M11 5v14M15 9v6M19 7v10M21 12h0",
	library: "M5 4v16M9.5 4v16M14 4.5l4.5 15",
	home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
	share: "M12 15V4M7.5 8.5L12 4l4.5 4.5M5 13v6.5h14V13",
	image: "M4 5h16v14H4zM4 16l5-5 4 4 2.5-2.5L20 17M15.5 9.5h.01",
	grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
	zoomin: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM20 20l-4.8-4.8M10.5 8v5M8 10.5h5",
	zoomout: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM20 20l-4.8-4.8M8 10.5h5",
	layoutH: "M4 5h16v14H4zM4 14h16M7 16.5h4",
	layoutV: "M4 5h16v14H4zM15 5v14M17.5 8v4",
	help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6M12 17h.01",
	storage: "M22 12H2M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11zM6 16h.01M10 16h.01"
}, rp = /* @__PURE__ */ new Set([
	"play",
	"record",
	"stop"
]), ip = z(null), ap = {
	tap: () => [{
		href: "TapSkins/tap.png",
		x: 8,
		y: 8,
		w: 84,
		h: 84
	}],
	each: () => [{
		href: "TapSkins/tap_each.png",
		x: 8,
		y: 8,
		w: 84,
		h: 84
	}],
	break: () => [{
		href: "TapSkins/tap_break.png",
		x: 8,
		y: 8,
		w: 84,
		h: 84
	}],
	ex: () => [{
		href: "TapSkins/tap.png",
		x: 12,
		y: 12,
		w: 76,
		h: 76
	}, {
		href: "TapSkins/tap_ex.png",
		x: 2,
		y: 2,
		w: 96,
		h: 96
	}],
	star: () => [{
		href: "StarSkins/star.png",
		x: 4,
		y: 3,
		w: 92,
		h: 98
	}],
	hold: () => [{
		href: "HoldSkins/hold.png",
		x: 22,
		y: 0,
		w: 56,
		h: 100
	}],
	slide: () => [
		{
			href: "SlideSkins/slide.png",
			x: 58,
			y: 34,
			w: 24,
			h: 32,
			r: 180,
			o: .55
		},
		{
			href: "SlideSkins/slide.png",
			x: 72,
			y: 34,
			w: 24,
			h: 32,
			r: 180
		},
		{
			href: "StarSkins/star.png",
			x: 0,
			y: 24,
			w: 50,
			h: 53
		}
	],
	touch: () => op(() => "TouchSkins/touch.png", 0),
	touchhold: () => op((e) => `TouchHoldSkins/touchhold_${e}.png`, 45, 1, 21),
	firework: () => [{
		href: "effects/ColorBall.png",
		x: 6,
		y: 6,
		w: 88,
		h: 88,
		o: .85
	}, ...op(() => "TouchSkins/touch.png", 0, .72)]
};
ap.touchHold = ap.touchhold;
function op(e, t, n = 1, r = 27) {
	let i = [], a = 46 * n, o = 34 * n, s = r * n;
	for (let n = 0; n < 4; n++) {
		let r = (t + 90 + n * 90) * Math.PI / 180, c = 50 + Math.cos(r) * s, l = 50 + Math.sin(r) * s;
		i.push({
			href: e(n),
			x: c - a / 2,
			y: l - o / 2,
			w: a,
			h: o,
			r: t + n * 90
		});
	}
	return i.push({
		href: "TouchSkins/touch_point.png",
		x: 50 - 7 * n,
		y: 50 - 7 * n,
		w: 14 * n,
		h: 14 * n
	}), i;
}
function sp({ name: e, size: t, ...n }) {
	let r = ip.value, i = ap[e];
	if (!r || !i) return null;
	let a = r.endsWith("/") ? r : r + "/";
	return /* @__PURE__ */ Z("svg", {
		class: "note-ico",
		viewBox: "0 0 100 100",
		width: t,
		height: t,
		"aria-hidden": "true",
		...n,
		children: i().map((e, t) => /* @__PURE__ */ Z("image", {
			href: (/^(Tap|Star|Hold|Slide)Skins\//.test(e.href) ? a : a.replace(/skin-deluxe\/$/, "skin/")) + e.href,
			x: e.x,
			y: e.y,
			width: e.w,
			height: e.h,
			opacity: e.o,
			preserveAspectRatio: "xMidYMid meet",
			transform: e.r ? `rotate(${e.r} ${e.x + e.w / 2} ${e.y + e.h / 2})` : void 0
		}, t))
	});
}
function Q({ name: e, size: t, ...n }) {
	if (ip.value && e in ap) return /* @__PURE__ */ Z(sp, {
		name: e,
		size: t,
		...n
	});
	let r = np[e] ?? (/^[Mm][\d\s.,-]/.test(e) ? e : np.info), i = rp.has(e);
	return /* @__PURE__ */ Z("svg", {
		viewBox: "0 0 24 24",
		width: t,
		height: t,
		fill: i ? "currentColor" : "none",
		stroke: "currentColor",
		"stroke-width": i ? 1 : 1.5,
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		"aria-hidden": "true",
		...n,
		children: /* @__PURE__ */ Z("path", { d: r })
	});
}
// src/ui/components.tsx
var cp = () => typeof matchMedia < "u" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function lp(e, t = 140) {
	let [n, r] = F(!1), i = I(!1);
	return [n, () => {
		if (!i.current) {
			if (i.current = !0, cp()) return e();
			r(!0), setTimeout(e, t);
		}
	}];
}
function up(e) {
	let t = I(null), [n, r] = F(null), [i, a] = lp(e.onClose, 110);
	return ft(() => {
		let n = t.current, i = e.anchor;
		if (!n || !i) return;
		let a = n.closest(".root")?.getBoundingClientRect() ?? {
			left: 0,
			top: 0,
			right: innerWidth,
			bottom: innerHeight,
			width: innerWidth,
			height: innerHeight
		}, o = i.getBoundingClientRect(), s = Math.max(160, Math.min(520, a.height - 24));
		n.style.maxHeight = s + "px";
		let c = n.offsetWidth, l = Math.min(n.offsetHeight, s), u = e.align === "end" ? o.right - c : e.align === "center" ? o.left + o.width / 2 - c / 2 : o.left;
		u = Math.max(a.left + 8, Math.min(a.left + a.width - c - 8, u));
		let d = o.top - l - 8, f = o.bottom + 8, p = e.placement === "bottom" ? f + l > a.top + a.height - 8 && d >= a.top + 8 ? d : f : d < a.top + 8 ? f : d;
		p = Math.max(a.top + 8, Math.min(a.top + a.height - l - 8, p)), r({
			left: u,
			top: p,
			up: p < o.top
		});
	}, [e.anchor]), dt(() => {
		let e = (e) => e.key === "Escape" && (e.stopPropagation(), a());
		return addEventListener("keydown", e, !0), () => removeEventListener("keydown", e, !0);
	}, []), /* @__PURE__ */ Z(D, { children: [/* @__PURE__ */ Z("div", {
		class: "scrim",
		onPointerDown: (e) => (e.stopPropagation(), a())
	}), /* @__PURE__ */ Z("div", {
		ref: t,
		class: "pop " + (n?.up ? "up " : "down ") + (i ? "out " : "") + (e.class ?? ""),
		style: {
			left: n?.left ?? -9999,
			top: n?.top ?? -9999,
			width: e.width
		},
		onPointerDown: (e) => e.stopPropagation(),
		children: e.children
	})] });
}
function dp({ on: e, onChange: t, label: n }) {
	return /* @__PURE__ */ Z("button", {
		class: "switch" + (e ? " on" : ""),
		role: "switch",
		"aria-checked": e,
		"aria-label": n,
		onClick: () => t(!e)
	});
}
function fp(e) {
	return /* @__PURE__ */ Z("div", {
		class: "setting",
		children: [
			/* @__PURE__ */ Z("label", { children: e.label }),
			/* @__PURE__ */ Z("input", {
				class: "range",
				type: "range",
				min: e.min,
				max: e.max,
				step: e.step,
				value: e.value,
				"aria-label": e.label,
				onInput: (t) => e.onInput(+t.currentTarget.value)
			}),
			/* @__PURE__ */ Z("span", {
				class: "val",
				children: e.format ? e.format(e.value) : e.value
			})
		]
	});
}
function $({ label: e, on: t, onChange: n }) {
	return /* @__PURE__ */ Z("div", {
		class: "setting",
		children: [/* @__PURE__ */ Z("label", { children: e }), /* @__PURE__ */ Z(dp, {
			on: t,
			onChange: n,
			label: e
		})]
	});
}
function pp(e) {
	return /* @__PURE__ */ Z("button", {
		ref: e.btnRef,
		"data-tour": e.tour,
		class: "btn icon" + (e.small ? " sm" : "") + (e.on ? " on" : "") + (e.cls ? " " + e.cls : ""),
		title: e.kbd ? `${e.label} (${e.kbd})` : e.label,
		"aria-label": e.label,
		"aria-pressed": e.on === void 0 ? void 0 : e.on,
		disabled: e.disabled,
		onClick: e.onClick,
		children: /* @__PURE__ */ Z(Q, { name: e.icon })
	});
}
function mp({ onClose: e, children: t, title: n }) {
	let [r, i] = lp(e, 180), a = I(null), o = I(null), s = (e) => {
		e.currentTarget.setPointerCapture(e.pointerId), a.current = {
			y0: e.clientY,
			dy: 0
		};
	}, c = (e) => {
		let t = a.current;
		t && o.current && (t.dy = Math.max(0, e.clientY - t.y0), o.current.style.transform = `translateY(${t.dy}px)`, o.current.style.transition = "none");
	}, l = () => {
		let e = a.current;
		a.current = null, o.current && e && (o.current.style.transition = "", o.current.style.transform = "", e.dy > 80 && i());
	};
	return /* @__PURE__ */ Z(D, { children: [/* @__PURE__ */ Z("div", {
		class: "sheet-scrim" + (r ? " out" : ""),
		onClick: i
	}), /* @__PURE__ */ Z("div", {
		class: "sheet" + (r ? " out" : ""),
		role: "dialog",
		"aria-label": n,
		ref: o,
		children: [
			/* @__PURE__ */ Z("div", {
				class: "grab-zone",
				onPointerDown: s,
				onPointerMove: c,
				onPointerUp: l,
				onPointerCancel: l,
				children: /* @__PURE__ */ Z("div", { class: "grab" })
			}),
			n && /* @__PURE__ */ Z("div", {
				class: "row",
				style: { padding: "0 12px 6px" },
				children: [/* @__PURE__ */ Z("strong", {
					class: "grow",
					children: n
				}), /* @__PURE__ */ Z(pp, {
					icon: "x",
					label: "Close",
					small: !0,
					onClick: i
				})]
			}),
			/* @__PURE__ */ Z("div", {
				style: {
					overflow: "auto",
					padding: "0 8px 12px"
				},
				children: t
			})
		]
	})] });
}
function hp({ onClose: e, children: t, title: n, width: r }) {
	let [i, a] = lp(e, 140);
	return dt(() => {
		let e = (e) => e.key === "Escape" && (e.stopPropagation(), a());
		return addEventListener("keydown", e, !0), () => removeEventListener("keydown", e, !0);
	}, []), /* @__PURE__ */ Z(D, { children: [/* @__PURE__ */ Z("div", {
		class: "sheet-scrim" + (i ? " out" : ""),
		onClick: a
	}), /* @__PURE__ */ Z("div", {
		class: "dialog" + (i ? " out" : ""),
		role: "dialog",
		"aria-modal": "true",
		"aria-label": n,
		style: r ? { width: `min(${r}px, calc(100% - 32px))` } : void 0,
		children: [/* @__PURE__ */ Z("div", {
			class: "row",
			style: { marginBottom: 8 },
			children: [/* @__PURE__ */ Z("h2", {
				class: "grow",
				style: { margin: 0 },
				children: n
			}), /* @__PURE__ */ Z(pp, {
				icon: "x",
				label: "Close",
				small: !0,
				onClick: a
			})]
		}), t]
	})] });
}
// src/ui/prefs.ts
function gp(e) {
	try {
		return localStorage.getItem("maicanvas:" + e);
	} catch {
		return null;
	}
}
function _p(e, t) {
	try {
		localStorage.setItem("maicanvas:" + e, t);
	} catch {}
}
// src/core/model.ts
var em = [
	"",
	"Easy",
	"Basic",
	"Advanced",
	"Expert",
	"Master",
	"Re:Master",
	"Original"
], tm = [
	"",
	"#6fe163",
	"#69c36d",
	"#f8df3a",
	"#ff828e",
	"#c27ff4",
	"#e5ddea",
	"#ff6ffd"
];
// src/play/hitTest.ts
function nm(e, t, n) {
	let r = !1, i = n.length / 2;
	for (let a = 0, o = i - 1; a < i; o = a++) {
		let i = n[a * 2], s = n[a * 2 + 1], c = n[o * 2], l = n[o * 2 + 1];
		s > t != l > t && e < (c - i) * (t - s) / (l - s + 1e-12) + i && (r = !r);
	}
	return r;
}
function rm(e, t, n, r) {
	let i = e.getBoundingClientRect();
	if (!i.width || !i.height || !t.unit) return [0, 0];
	let a = (n - i.left) / i.width * e.width, o = (r - i.top) / i.height * e.height, s = t.x + t.size / 2, c = t.y + t.size / 2;
	return [(a - s) / t.unit, (c - o) / t.unit];
}
function im(t, n) {
	for (let r of nd) if (nm(t, n, r.poly)) return e(r.label);
	let r = Math.hypot(t, n);
	if (r < 1.15) return "C";
	if (r <= 5.8) {
		let e = am(t, n);
		return r >= 2.8 ? `A${e}` : `B${e}`;
	}
	return null;
}
function am(e, t) {
	let r = 1, a = 1e400;
	for (let o = 1; o <= 8; o++) {
		let [s, c] = i(o, n), l = (e - s) ** 2 + (t - c) ** 2;
		l < a && (a = l, r = o);
	}
	return r;
}
// src/ui/ResultsOverlay.tsx
var om = {
	"SSS+": "#f6d365",
	SSS: "#f6d365",
	"SS+": "#f0b86e",
	SS: "#f0b86e",
	"S+": "#e8a87c",
	S: "#e8a87c",
	AAA: "#7cb5f9",
	AA: "#7cb5f9",
	A: "#7cb5f9"
}, sm = [
	{
		key: "cPerfect",
		label: "critical",
		color: "#f5b82e"
	},
	{
		key: "perfect",
		label: "perfect",
		color: "#f08a24"
	},
	{
		key: "great",
		label: "great",
		color: "#e0589c"
	},
	{
		key: "good",
		label: "good",
		color: "#64c85a"
	},
	{
		key: "miss",
		label: "miss",
		color: "#7a7a7a"
	}
], cm = [
	{
		key: "tap",
		label: "Tap"
	},
	{
		key: "hold",
		label: "Hold"
	},
	{
		key: "slide",
		label: "Slide"
	},
	{
		key: "touch",
		label: "Touch"
	},
	{
		key: "break",
		label: "Break"
	}
];
function lm({ store: e, stats: t, onRetry: n, onAuto: r, onClose: i }) {
	let a = e.player, o = e.difficulty.value, s = a.data.difficulties.find((e) => e.index === o), c = om[t.rank] ?? "var(--text-2)";
	return /* @__PURE__ */ Z("div", {
		class: "res-scrim",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": X("resultsTitle"),
		onPointerDown: (e) => e.stopPropagation(),
		children: /* @__PURE__ */ Z("div", {
			class: "res-card",
			children: [
				/* @__PURE__ */ Z("div", {
					class: "res-head",
					children: [
						/* @__PURE__ */ Z("div", {
							class: "res-song",
							children: [/* @__PURE__ */ Z(_m, {
								index: o,
								level: s?.level
							}), /* @__PURE__ */ Z("div", {
								class: "res-song-meta",
								children: [/* @__PURE__ */ Z("b", { children: a.data.title || X("untitled") }), /* @__PURE__ */ Z("span", { children: [a.data.artist, em[o]].filter(Boolean).join(" · ") })]
							})]
						}),
						t.clearBadge && /* @__PURE__ */ Z("span", {
							class: "res-badge " + (t.clearBadge.startsWith("AP") ? "ap" : "fc"),
							children: t.clearBadge
						}),
						/* @__PURE__ */ Z("button", {
							class: "btn icon sm",
							"aria-label": X("close"),
							onClick: i,
							children: /* @__PURE__ */ Z(Q, {
								name: "x",
								size: 16
							})
						})
					]
				}),
				/* @__PURE__ */ Z("div", {
					class: "res-hero",
					children: [/* @__PURE__ */ Z("div", {
						class: "res-rank",
						style: { color: c },
						children: t.rank
					}), /* @__PURE__ */ Z("div", {
						class: "res-score-col",
						children: [/* @__PURE__ */ Z("div", {
							class: "res-ach mono",
							children: [t.achievement.toFixed(4), /* @__PURE__ */ Z("span", { children: "%" })]
						}), /* @__PURE__ */ Z("div", {
							class: "res-sub",
							children: [
								/* @__PURE__ */ Z("span", { children: [
									X("maxCombo"),
									" ",
									/* @__PURE__ */ Z("b", {
										class: "mono",
										children: t.maxCombo
									}),
									/* @__PURE__ */ Z("i", {
										class: "muted",
										children: ["/", t.total]
									})
								] }),
								/* @__PURE__ */ Z("span", { children: [
									X("dxScore"),
									" ",
									/* @__PURE__ */ Z("b", {
										class: "mono",
										children: t.dxScore
									}),
									/* @__PURE__ */ Z("i", {
										class: "muted",
										children: ["/", t.maxDxScore]
									})
								] }),
								/* @__PURE__ */ Z("span", {
									class: "res-fl",
									children: [/* @__PURE__ */ Z("i", {
										class: "fast",
										children: ["F ", t.fast]
									}), /* @__PURE__ */ Z("i", {
										class: "late",
										children: ["L ", t.late]
									})]
								})
							]
						})]
					})]
				}),
				/* @__PURE__ */ Z("div", {
					class: "res-grades",
					children: sm.map((e) => /* @__PURE__ */ Z("div", {
						class: "res-grade",
						children: [
							/* @__PURE__ */ Z("span", {
								class: "res-dot",
								style: { background: e.color }
							}),
							/* @__PURE__ */ Z("span", {
								class: "res-gname",
								children: X(e.label)
							}),
							/* @__PURE__ */ Z("b", {
								class: "mono",
								children: t.counts[e.key]
							})
						]
					}, e.key))
				}),
				/* @__PURE__ */ Z("div", {
					class: "res-table-wrap",
					children: /* @__PURE__ */ Z("table", {
						class: "res-table",
						children: [/* @__PURE__ */ Z("thead", { children: /* @__PURE__ */ Z("tr", { children: [
							/* @__PURE__ */ Z("th", {}),
							/* @__PURE__ */ Z("th", { children: "CP" }),
							/* @__PURE__ */ Z("th", { children: "P" }),
							/* @__PURE__ */ Z("th", { children: "Gr" }),
							/* @__PURE__ */ Z("th", { children: "Gd" }),
							/* @__PURE__ */ Z("th", { children: "M" })
						] }) }), /* @__PURE__ */ Z("tbody", { children: cm.map((e) => {
							let n = t.byType[e.key];
							return /* @__PURE__ */ Z("tr", {
								class: n.cPerfect + n.perfect + n.great + n.good + n.miss === 0 ? "dim" : "",
								children: [
									/* @__PURE__ */ Z("td", { children: e.label }),
									/* @__PURE__ */ Z("td", {
										class: "mono",
										children: n.cPerfect
									}),
									/* @__PURE__ */ Z("td", {
										class: "mono",
										children: n.perfect
									}),
									/* @__PURE__ */ Z("td", {
										class: "mono",
										children: n.great
									}),
									/* @__PURE__ */ Z("td", {
										class: "mono",
										children: n.good
									}),
									/* @__PURE__ */ Z("td", {
										class: "mono",
										children: n.miss
									})
								]
							}, e.key);
						}) })]
					})
				}),
				/* @__PURE__ */ Z("div", {
					class: "res-actions",
					children: [
						/* @__PURE__ */ Z("button", {
							class: "btn",
							onClick: r,
							children: X("switchAuto")
						}),
						/* @__PURE__ */ Z("span", { class: "grow" }),
						/* @__PURE__ */ Z("button", {
							class: "btn primary",
							onClick: n,
							children: [
								/* @__PURE__ */ Z(Q, {
									name: "rotate",
									size: 16
								}),
								" ",
								X("retryPlay")
							]
						})
					]
				})
			]
		})
	});
}
// src/ui/store.ts
function um(e) {
	let t = {
		player: e,
		ready: z(!1),
		playing: z(!1),
		starting: z(!1),
		time: z(e.currentTime),
		start: z(e.startTime),
		duration: z(e.duration),
		rate: z(e.playbackRate),
		difficulty: z(e.difficulty),
		settings: z(e.settings),
		version: z(0),
		loading: z(!1),
		toast: z(null),
		fullscreen: z(!1),
		failed: z(null),
		ext: {
			buttons: z([]),
			sections: z([]),
			shortcuts: []
		},
		online: z(typeof navigator > "u" || navigator.onLine !== !1),
		progress: z({
			done: 0,
			total: 0,
			key: "",
			startedAt: 0
		}),
		problem: z(null),
		playMode: z(e.playMode),
		results: z(e.results),
		liveStats: z(null),
		uiStyle: z(gp("ui-style") === "glass" ? "glass" : "solid"),
		setUiStyle(e) {
			t.uiStyle.value = e, _p("ui-style", e);
		}
	}, n, r = () => ln(() => {
		t.playing.value = !e.paused, t.start.value = e.startTime, t.duration.value = e.duration, t.rate.value = e.playbackRate, t.difficulty.value = e.difficulty, t.settings.value = e.settings, t.playMode.value = e.playMode, t.results.value = e.results, t.liveStats.value = e.playMode === "play" && e.session ? e.session.stats() : null;
	});
	e.addEventListener("ready", () => ln(() => (t.ready.value = !0, t.failed.value = null))), e.addEventListener("starting", (e) => t.starting.value = !!e.detail?.starting), e.addEventListener("retry", () => t.failed.value = null), e.addEventListener("loadprogress", (e) => t.progress.value = e.detail), e.addEventListener("drawerror", (e) => t.problem.value = String(e.detail?.message ?? "Draw error")), typeof window < "u" && (window.addEventListener("error", (e) => {
		!t.ready.value && e.message && (t.problem.value = e.message);
	}), window.addEventListener("unhandledrejection", (e) => {
		t.ready.value || (t.problem.value = String(e.reason?.message ?? e.reason));
	})), e.addEventListener("frame", (e) => t.time.value = e.detail.time), e.addEventListener("seek", (e) => t.time.value = e.detail.time), e.addEventListener("judge", (e) => {
		let n = e.detail?.stats;
		n && (t.liveStats.value = n);
	}), e.addEventListener("results", (e) => {
		t.results.value = e.detail;
	});
	for (let t of [
		"play",
		"pause",
		"ended",
		"load"
	]) e.addEventListener(t, r);
	e.addEventListener("change", () => {
		r(), t.version.value++;
	}), e.addEventListener("load", () => t.version.value++), e.addEventListener("error", (n) => {
		let r = n.detail?.error, a = String(r?.message ?? r ?? "Error");
		e.isReady ? i(a, !0) : t.failed.value = a;
	}), typeof window < "u" && (window.addEventListener("online", () => {
		t.online.value = !0, t.failed.value && e.retry();
	}), window.addEventListener("offline", () => t.online.value = !1));
	function i(e, r = !1) {
		clearTimeout(n), t.toast.value = {
			text: e,
			error: r,
			id: Date.now()
		}, n = setTimeout(() => t.toast.value = null, r ? 5e3 : 2200);
	}
	let a = () => {
		ip.value = (e.assetsBase.endsWith("/") ? e.assetsBase : e.assetsBase + "/") + (e.settings.skin === "deluxe" ? "skin-deluxe/" : "skin/");
	};
	return a(), e.addEventListener("change", a), r(), {
		...t,
		notify: i,
		sync: r
	};
}
function dm(e, t = !1) {
	let n = e < 0, r = Math.abs(e), i = Math.floor(r / 60), a = r - i * 60, o = t ? a.toFixed(2).padStart(5, "0") : String(Math.floor(a)).padStart(2, "0");
	return `${n ? "-" : ""}${i}:${o}`;
}
// src/ui/PlayerUI.tsx
function fm({ store: e, children: t, onCanvasPointer: n, onMove: r, tour: i }) {
	let a = I(null);
	return ft(() => {
		let t = e.player.canvas;
		a.current.prepend(t), e.player.fit();
	}, []), dt(() => {
		if (!n) return;
		let t = e.player.canvas;
		return t.addEventListener("pointerdown", n), () => t.removeEventListener("pointerdown", n);
	}, [n]), /* @__PURE__ */ Z("div", {
		class: "stage",
		ref: a,
		onPointerMove: r,
		"data-tour": i,
		children: [
			e.loading.value && e.ready.value && /* @__PURE__ */ Z(D, { children: [/* @__PURE__ */ Z("div", {
				class: "load-bar",
				role: "progressbar",
				"aria-label": X("loading")
			}), /* @__PURE__ */ Z("div", {
				class: "load-pill",
				children: [/* @__PURE__ */ Z("span", { class: "mini-spin" }), /* @__PURE__ */ Z("span", {
					class: "load-pill-txt",
					children: pm(e.progress.value)
				})]
			})] }),
			!e.ready.value && !e.failed.value && /* @__PURE__ */ Z(mm, { store: e }),
			e.problem.value && !e.failed.value && /* @__PURE__ */ Z("button", {
				class: "stage-problem",
				onClick: () => e.problem.value = null,
				children: [/* @__PURE__ */ Z(Q, {
					name: "warn",
					size: 14
				}), /* @__PURE__ */ Z("span", { children: e.problem.value })]
			}),
			e.failed.value && /* @__PURE__ */ Z("div", {
				class: "stage-error",
				role: "alert",
				children: [
					/* @__PURE__ */ Z(Q, {
						name: "warn",
						size: 22
					}),
					/* @__PURE__ */ Z("b", { children: X("loadFailed") }),
					/* @__PURE__ */ Z("span", { children: e.online.value ? e.failed.value : X("offlineHint") }),
					/* @__PURE__ */ Z("button", {
						class: "btn sm fill",
						onClick: () => void e.player.retry(),
						children: X("retry")
					})
				]
			}),
			!e.online.value && e.ready.value && /* @__PURE__ */ Z("div", {
				class: "offline-pill",
				children: X("offline")
			}),
			t
		]
	});
}
function pm(e) {
	return e.key === "__audio__" ? X("loadAudio") : e.key === "__sfx__" ? X("loadSfx") : e.key === "__chart__" ? X("loadChart") : e.key ? `${X("loadingSkin")} · ${e.key}` : e.total > 0 ? `${X("loadingSkin")} (${e.done} / ${e.total})` : X("loadInit");
}
function mm({ store: e }) {
	let t = e.progress.value, n = t.total > 0 ? Math.min(100, Math.round(t.done / t.total * 100)) : 0, r = pm(t);
	return /* @__PURE__ */ Z("div", {
		class: "loading",
		children: /* @__PURE__ */ Z("div", {
			class: "load-card",
			children: [
				/* @__PURE__ */ Z("div", {
					class: "load-top",
					children: [/* @__PURE__ */ Z("span", {
						class: "load-brand",
						children: "KuruMai"
					}), /* @__PURE__ */ Z("span", {
						class: "load-pct mono",
						children: t.total > 0 ? `${n}%` : "…"
					})]
				}),
				/* @__PURE__ */ Z("div", {
					class: "load-track",
					role: "progressbar",
					"aria-valuenow": n,
					"aria-valuemin": 0,
					"aria-valuemax": 100,
					children: /* @__PURE__ */ Z("div", {
						class: "load-fill" + (t.total > 0 ? "" : " indet"),
						style: t.total > 0 ? { width: `${n}%` } : void 0
					})
				}),
				/* @__PURE__ */ Z("div", {
					class: "load-meta",
					children: [/* @__PURE__ */ Z("span", {
						class: "load-ticker mono",
						children: r
					}, r), t.total > 0 && /* @__PURE__ */ Z("span", {
						class: "load-count mono",
						children: [
							t.done,
							" / ",
							t.total
						]
					})]
				})
			]
		})
	});
}
function hm({ store: e, showTimes: t = !1 }) {
	let n = e.player, r = I(null), i = I(null), a = I(null), o = I(null), s = I({
		bins: /* @__PURE__ */ new Float32Array(),
		max: 1
	}), [c, l] = F(!1), [u, d] = F(null), f = (e) => {
		let t = o.current, { bins: n, max: r } = s.current;
		if (!t || !n.length) return;
		let i = t.getContext("2d");
		if (!i) return;
		let a = Math.min(devicePixelRatio || 1, 2);
		i.clearRect(0, 0, t.width, t.height);
		let c = t.width / n.length, l = Math.max(1, a), u = e * n.length;
		for (let e = 0; e < n.length; e++) {
			let o = n[e];
			if (!o) continue;
			let s = Math.max(a, Math.round(o / r * (t.height - a)));
			i.fillStyle = e < u ? "rgba(255, 255, 255, 0.42)" : "rgba(255, 255, 255, 0.14)";
			let d = e * c, f = Math.max(a, c - l);
			i.fillRect(d, t.height - s, f, s);
		}
	};
	di(() => {
		e.version.value;
		let t = o.current, r = e.start.value, i = e.duration.value;
		if (!t || !n.compiled) return;
		let a = Math.max(60, Math.round(t.clientWidth || 360)), c = Math.min(devicePixelRatio || 1, 2);
		t.width = a * c, t.height = 20 * c;
		let l = Math.max(24, Math.min(140, Math.round(a / 4.5))), u = new Float32Array(l);
		for (let e of n.compiled.notes) {
			let t = Math.floor((e.time - r) / (i - r || 1) * l);
			t >= 0 && t < l && u[t]++;
		}
		let d = 1;
		for (let e of u) d = Math.max(d, e);
		s.current = {
			bins: u,
			max: d
		};
		let p = Math.max(0, Math.min(1, (e.time.value - r) / (i - r || 1)));
		f(p);
	}), di(() => {
		let t = e.time.value, n = e.start.value, o = e.duration.value;
		e.playMode.value;
		let s = Math.max(0, Math.min(1, (t - n) / (o - n || 1)));
		i.current && (i.current.style.width = s * 100 + "%"), a.current && (a.current.style.left = s * 100 + "%"), r.current?.setAttribute("aria-valuenow", t.toFixed(2)), f(s);
	});
	let p = (t) => {
		let n = r.current.getBoundingClientRect(), i = Math.max(0, Math.min(1, (t - n.left) / n.width));
		return {
			f: i,
			t: e.start.value + i * (e.duration.value - e.start.value)
		};
	}, m = (e) => {
		if (e.button !== 0) return;
		e.preventDefault(), e.stopPropagation();
		let t = r.current;
		t.setPointerCapture(e.pointerId);
		let i = !n.paused;
		i && n.pause(), l(!0);
		let a = p(e.clientX);
		n.seek(a.t);
		let o = (e) => {
			let r = p(e.clientX);
			n.seek(r.t);
			let i = t.getBoundingClientRect();
			d({
				x: Math.max(20, Math.min(i.width - 20, e.clientX - i.left)),
				pct: r.f * 100,
				t: r.t
			});
		}, s = () => {
			t.removeEventListener("pointermove", o), t.removeEventListener("pointerup", s), t.removeEventListener("pointercancel", s), l(!1), d(null), i && n.play();
		};
		t.addEventListener("pointermove", o), t.addEventListener("pointerup", s), t.addEventListener("pointercancel", s);
	}, h = n.settings.loop && n.loopStart !== null && n.loopEnd !== null, g = e.start.value, _ = e.duration.value, v = ii(() => dm(e.time.value, !1)), y = ii(() => dm(e.duration.value, !1)), b = /* @__PURE__ */ Z("div", {
		ref: r,
		class: "seek" + (t ? " rich" : "") + (c ? " drag" : ""),
		role: "slider",
		"aria-label": "Seek",
		"aria-valuemin": g,
		"aria-valuemax": _,
		tabIndex: 0,
		onPointerDown: m,
		onPointerMove: (e) => {
			if (c || e.pointerType !== "mouse") return;
			let t = r.current.getBoundingClientRect(), n = p(e.clientX);
			d({
				x: Math.max(20, Math.min(t.width - 20, e.clientX - t.left)),
				pct: n.f * 100,
				t: n.t
			});
		},
		onPointerLeave: () => !c && d(null),
		children: [
			/* @__PURE__ */ Z("canvas", {
				class: "density",
				ref: o
			}),
			/* @__PURE__ */ Z("div", { class: "track" }),
			h && /* @__PURE__ */ Z("div", {
				class: "loopband",
				style: {
					left: (n.loopStart - g) / (_ - g) * 100 + "%",
					width: (n.loopEnd - n.loopStart) / (_ - g) * 100 + "%"
				}
			}),
			u && !c && /* @__PURE__ */ Z("div", {
				class: "hover-fill",
				style: { width: u.pct + "%" }
			}),
			/* @__PURE__ */ Z("div", {
				class: "fill",
				ref: i
			}),
			/* @__PURE__ */ Z("div", {
				class: "knob",
				ref: a
			}),
			u && /* @__PURE__ */ Z("div", {
				class: "tip",
				style: { left: u.x },
				children: dm(u.t, !0)
			})
		]
	});
	return t ? /* @__PURE__ */ Z("div", {
		class: "seek-row",
		children: [
			/* @__PURE__ */ Z("span", {
				class: "seek-t mono",
				children: v
			}),
			b,
			/* @__PURE__ */ Z("span", {
				class: "seek-t mono",
				children: y
			})
		]
	}) : b;
}
function gm({ store: e, ms: t = !0 }) {
	return /* @__PURE__ */ Z("span", {
		class: "time",
		children: ii(() => `${dm(e.time.value, t)} / ${dm(e.duration.value, t)}`)
	});
}
function _m({ index: e, level: t }) {
	return /* @__PURE__ */ Z("span", {
		class: "diff-badge",
		title: em[e],
		children: [/* @__PURE__ */ Z("i", {
			class: "diff-dot",
			style: { background: tm[e] }
		}), t && /* @__PURE__ */ Z("span", {
			class: "diff-lv mono",
			children: t
		})]
	});
}
function eh({ store: e, compact: t, variant: n = "dropdown", onAdd: r }) {
	let [i, a] = F(null), [o, s] = F(!1), c = e.player;
	e.version.value;
	let l = e.difficulty.value, u = c.data.difficulties, d = u.find((e) => e.index === l), f = r ? [
		1,
		2,
		3,
		4,
		5,
		6,
		7
	].filter((e) => !u.some((t) => t.index === e)) : [];
	if (!u.length && !f.length) return null;
	let p = (e) => {
		c.difficulty = e, a(null);
	}, m = i && /* @__PURE__ */ Z(up, {
		anchor: i,
		onClose: () => (a(null), s(!1)),
		align: "start",
		children: o ? /* @__PURE__ */ Z(D, { children: [/* @__PURE__ */ Z("button", {
			class: "menu-item menu-back",
			onClick: () => s(!1),
			children: [
				/* @__PURE__ */ Z(Q, {
					name: "left",
					size: 15
				}),
				" ",
				X("addDifficulty")
			]
		}), f.map((e) => /* @__PURE__ */ Z("button", {
			class: "menu-item diff-item",
			onClick: () => (r?.(e), s(!1), a(null)),
			children: [/* @__PURE__ */ Z("i", {
				class: "diff-dot",
				style: { background: tm[e] }
			}), /* @__PURE__ */ Z("span", {
				class: "grow",
				children: em[e]
			})]
		}, e))] }) : /* @__PURE__ */ Z(D, { children: [
			/* @__PURE__ */ Z("div", {
				class: "menu-label",
				children: X("difficulty")
			}),
			u.map((e) => /* @__PURE__ */ Z("button", {
				class: "menu-item diff-item" + (e.index === l ? " on" : ""),
				onClick: () => p(e.index),
				children: [
					/* @__PURE__ */ Z("i", {
						class: "diff-dot",
						style: { background: tm[e.index] }
					}),
					/* @__PURE__ */ Z("span", {
						class: "grow",
						children: em[e.index]
					}),
					e.level && /* @__PURE__ */ Z("span", {
						class: "diff-item-lv mono",
						children: e.level
					}),
					e.index === l && /* @__PURE__ */ Z(Q, {
						name: "check",
						size: 14
					})
				]
			}, e.index)),
			f.length > 0 && /* @__PURE__ */ Z(D, { children: [/* @__PURE__ */ Z("div", { class: "menu-sep" }), /* @__PURE__ */ Z("button", {
				class: "menu-item",
				onClick: () => s(!0),
				children: [
					/* @__PURE__ */ Z(Q, {
						name: "plus",
						size: 15
					}),
					" ",
					/* @__PURE__ */ Z("span", {
						class: "grow",
						children: X("addDifficulty")
					}),
					" ",
					/* @__PURE__ */ Z(Q, {
						name: "right",
						size: 14
					})
				]
			})] })
		] })
	});
	return n === "tabs" ? /* @__PURE__ */ Z("div", {
		class: "diff-tabs",
		role: "tablist",
		"aria-label": X("difficulty"),
		children: [
			u.map((e) => /* @__PURE__ */ Z("button", {
				role: "tab",
				"aria-selected": e.index === l,
				class: "diff-tab" + (e.index === l ? " on" : ""),
				onClick: () => c.difficulty = e.index,
				title: em[e.index],
				children: [
					/* @__PURE__ */ Z("i", {
						class: "diff-dot",
						style: { background: tm[e.index] }
					}),
					(!t || e.index === l) && /* @__PURE__ */ Z("span", { children: em[e.index] }),
					e.level && /* @__PURE__ */ Z("span", {
						class: "diff-lv mono",
						children: e.level
					})
				]
			}, e.index)),
			f.length > 0 && /* @__PURE__ */ Z("button", {
				class: "diff-tab",
				"aria-label": X("addDifficulty"),
				onClick: (e) => (s(!0), a(e.currentTarget)),
				children: /* @__PURE__ */ Z(Q, {
					name: "plus",
					size: 14
				})
			}),
			m
		]
	}) : /* @__PURE__ */ Z(D, { children: [/* @__PURE__ */ Z("button", {
		class: "diff-pill" + (i ? " open" : ""),
		title: X("difficulty"),
		"aria-haspopup": "menu",
		"aria-expanded": !!i,
		onClick: (e) => a(e.currentTarget),
		children: [d ? /* @__PURE__ */ Z(D, { children: [
			/* @__PURE__ */ Z("i", {
				class: "diff-dot",
				style: { background: tm[l] }
			}),
			!t && /* @__PURE__ */ Z("span", {
				class: "diff-name",
				children: em[l]
			}),
			d.level && /* @__PURE__ */ Z("span", {
				class: "diff-lv mono",
				children: d.level
			})
		] }) : /* @__PURE__ */ Z(Q, {
			name: "plus",
			size: 14
		}), /* @__PURE__ */ Z(Q, {
			name: "down",
			size: 13,
			class: "chev"
		})]
	}), m] });
}
var th = [
	.25,
	.5,
	.75,
	1,
	1.25,
	1.5,
	2
], nh = [
	["combo", "midCombo"],
	["score", "midScore"],
	["score-down", "midScoreDown"],
	["none", "midNone"]
];
function rh({ store: e, showPlayMode: t = !1 }) {
	let n = e.player, r = e.settings.value, i = e.rate.value, a = e.playMode.value, o = (e) => n.updateSettings(e), s = (e) => Math.round(e * 100) + "%";
	return /* @__PURE__ */ Z("div", {
		class: "col",
		style: { gap: 0 },
		children: [
			t && /* @__PURE__ */ Z(D, { children: [
				/* @__PURE__ */ Z("div", {
					class: "setting col-setting",
					children: [/* @__PURE__ */ Z("label", { children: X("playback") }), /* @__PURE__ */ Z("div", {
						class: "seg",
						children: [/* @__PURE__ */ Z("button", {
							class: a === "auto" ? "on" : "",
							onClick: () => n.setPlayMode("auto"),
							children: X("playModeAuto")
						}), /* @__PURE__ */ Z("button", {
							class: a === "play" ? "on" : "",
							onClick: () => n.setPlayMode("play"),
							children: X("playModeManual")
						})]
					})]
				}),
				/* @__PURE__ */ Z("div", {
					class: "setting col-setting",
					children: [/* @__PURE__ */ Z("label", { children: X("rate") }), /* @__PURE__ */ Z("div", {
						class: "seg",
						children: [
							.5,
							.75,
							1,
							1.25,
							1.5
						].map((e) => /* @__PURE__ */ Z("button", {
							class: i === e ? "on" : "",
							onClick: () => n.playbackRate = e,
							children: [e, "×"]
						}, e))
					})]
				}),
				/* @__PURE__ */ Z(fp, {
					label: X("speed"),
					value: r.tapSpeed,
					min: 1,
					max: 10,
					step: .25,
					onInput: (e) => o({ tapSpeed: e }),
					format: (e) => e.toFixed(2)
				}),
				/* @__PURE__ */ Z(fp, {
					label: X("touchSpeed"),
					value: r.touchSpeed,
					min: 1,
					max: 10,
					step: .25,
					onInput: (e) => o({ touchSpeed: e }),
					format: (e) => e.toFixed(2)
				}),
				/* @__PURE__ */ Z("div", { class: "hsep" })
			] }),
			/* @__PURE__ */ Z("div", {
				class: "menu-label",
				children: X("volume")
			}),
			/* @__PURE__ */ Z(fp, {
				label: X("volume"),
				value: r.volumes.master,
				min: 0,
				max: 1,
				step: .01,
				onInput: (e) => o({ volumes: {
					...r.volumes,
					master: e
				} }),
				format: s
			}),
			/* @__PURE__ */ Z(fp, {
				label: X("music"),
				value: r.volumes.music,
				min: 0,
				max: 2,
				step: .01,
				onInput: (e) => o({ volumes: {
					...r.volumes,
					music: e
				} }),
				format: s
			}),
			/* @__PURE__ */ Z(fp, {
				label: X("sfx"),
				value: r.volumes.sfx,
				min: 0,
				max: 2,
				step: .01,
				onInput: (e) => o({ volumes: {
					...r.volumes,
					sfx: e
				} }),
				format: s
			}),
			/* @__PURE__ */ Z($, {
				label: X("answer"),
				on: r.answer,
				onChange: (e) => o({ answer: e })
			}),
			/* @__PURE__ */ Z("div", { class: "hsep" }),
			/* @__PURE__ */ Z("div", {
				class: "setting col-setting",
				children: [/* @__PURE__ */ Z("label", { children: X("skin") }), /* @__PURE__ */ Z("div", {
					class: "skin-tiles",
					role: "radiogroup",
					"aria-label": X("skin"),
					children: ["default", "deluxe"].map((t) => {
						let n = (e.player.assetsBase.endsWith("/") ? e.player.assetsBase : e.player.assetsBase + "/") + (t === "deluxe" ? "skin-deluxe/" : "skin/");
						return /* @__PURE__ */ Z("button", {
							role: "radio",
							"aria-checked": r.skin === t,
							class: "skin-tile" + (r.skin === t ? " on" : ""),
							onClick: () => o({ skin: t }),
							children: [/* @__PURE__ */ Z("span", {
								class: "skin-prev",
								children: [
									/* @__PURE__ */ Z("img", {
										src: n + "TapSkins/tap.png",
										alt: ""
									}),
									/* @__PURE__ */ Z("img", {
										src: n + "TapSkins/tap_each.png",
										alt: ""
									}),
									/* @__PURE__ */ Z("img", {
										src: n + "StarSkins/star.png",
										alt: ""
									})
								]
							}), /* @__PURE__ */ Z("span", { children: t === "default" ? "DX" : "Classic" })]
						}, t);
					})
				})]
			}),
			/* @__PURE__ */ Z("div", {
				class: "setting col-setting",
				children: [/* @__PURE__ */ Z("label", { children: X("renderer") }), /* @__PURE__ */ Z("div", {
					class: "seg",
					children: [
						"auto",
						"webgpu",
						"webgl2",
						"canvas2d"
					].map((e) => /* @__PURE__ */ Z("button", {
						class: (r.renderer ?? "auto") === e ? "on" : "",
						onClick: () => o({ renderer: e }),
						title: X("rReload"),
						children: e === "auto" ? X("rAuto") : e === "webgpu" ? "WebGPU" : e === "webgl2" ? "WebGL2" : "2D"
					}, e))
				})]
			}),
			/* @__PURE__ */ Z(fp, {
				label: X("bgDim"),
				value: 1 - r.bgDim,
				min: 0,
				max: 1,
				step: .01,
				onInput: (e) => o({ bgDim: 1 - e }),
				format: s
			}),
			/* @__PURE__ */ Z($, {
				label: X("background"),
				on: r.showBackground,
				onChange: (e) => o({ showBackground: e })
			}),
			/* @__PURE__ */ Z("div", { class: "hsep" }),
			/* @__PURE__ */ Z("div", {
				class: "menu-label",
				children: X("display")
			}),
			/* @__PURE__ */ Z("div", {
				class: "setting col-setting",
				children: [/* @__PURE__ */ Z("label", { children: X("middle") }), /* @__PURE__ */ Z("div", {
					class: "seg",
					children: nh.map(([e, t]) => /* @__PURE__ */ Z("button", {
						class: (r.showCombo ? r.middleDisplay : "none") === e ? "on" : "",
						onClick: () => o({
							middleDisplay: e,
							showCombo: !0
						}),
						children: X(t)
					}, e))
				})]
			}),
			/* @__PURE__ */ Z($, {
				label: X("touchArea"),
				on: r.showSensor,
				onChange: (e) => o({ showSensor: e })
			}),
			/* @__PURE__ */ Z($, {
				label: X("judgeText"),
				on: r.showJudge,
				onChange: (e) => o({ showJudge: e })
			}),
			/* @__PURE__ */ Z($, {
				label: X("fastLate"),
				on: r.showFastLate,
				onChange: (e) => o({ showFastLate: e })
			}),
			/* @__PURE__ */ Z($, {
				label: X("effects"),
				on: r.showEffects,
				onChange: (e) => o({ showEffects: e })
			}),
			/* @__PURE__ */ Z("div", {
				class: "setting col-setting",
				children: [/* @__PURE__ */ Z("label", { children: X("quality") }), /* @__PURE__ */ Z("div", {
					class: "seg",
					children: ih.map(([e, t]) => /* @__PURE__ */ Z("button", {
						class: (r.quality ?? "auto") === e ? "on" : "",
						onClick: () => o({ quality: e }),
						children: X(t)
					}, e))
				})]
			}),
			/* @__PURE__ */ Z($, {
				label: X("showFps"),
				on: !!r.showFps,
				onChange: (e) => o({ showFps: e })
			}),
			/* @__PURE__ */ Z($, {
				label: X("glassUI"),
				on: e.uiStyle.value === "glass",
				onChange: (t) => e.setUiStyle(t ? "glass" : "solid")
			}),
			/* @__PURE__ */ Z($, {
				label: X("seekOnSelect"),
				on: !!r.seekOnSelect,
				onChange: (e) => o({ seekOnSelect: e })
			}),
			/* @__PURE__ */ Z(fp, {
				label: X("offset"),
				value: r.offsetMs,
				min: -300,
				max: 300,
				step: 5,
				onInput: (e) => o({ offsetMs: e }),
				format: (e) => `${e}ms`
			}),
			e.ext.sections.value.map((e) => /* @__PURE__ */ Z("div", { children: [
				/* @__PURE__ */ Z("div", { class: "hsep" }),
				/* @__PURE__ */ Z("div", {
					class: "menu-label",
					children: e.title
				}),
				/* @__PURE__ */ Z(sh, { render: e.render })
			] }, e.id))
		]
	});
}
var ih = [
	["auto", "qAuto"],
	["high", "qHigh"],
	["balanced", "qBalanced"],
	["low", "qLow"]
];
function ah({ store: e, small: t, showPlayMode: n }) {
	let [r, i] = F(null);
	return /* @__PURE__ */ Z(D, { children: [/* @__PURE__ */ Z(pp, {
		icon: "gear",
		label: X("settings"),
		small: t,
		onClick: (e) => i(e.currentTarget)
	}), r && /* @__PURE__ */ Z(up, {
		anchor: r,
		onClose: () => i(null),
		align: "end",
		width: 320,
		children: /* @__PURE__ */ Z(rh, {
			store: e,
			showPlayMode: n
		})
	})] });
}
function oh({ store: e, where: t }) {
	return /* @__PURE__ */ Z(D, { children: e.ext.buttons.value.filter((e) => (e.where ?? "transport") === t).map((e) => /* @__PURE__ */ Z(pp, {
		icon: e.icon ?? "more",
		label: e.label,
		onClick: (t) => e.onClick(t)
	}, e.id)) });
}
function sh({ render: e }) {
	let t = I(null);
	return dt(() => {
		let n;
		try {
			n = e(t.current);
		} catch (e) {
			console.error("[KuruMai] plugin settings failed", e);
		}
		return () => typeof n == "function" && n();
	}, [e]), /* @__PURE__ */ Z("div", {
		class: "ext-section",
		ref: t
	});
}
function ch({ store: e, rate: t }) {
	let [n, r] = F(null), i = e.player, a = e.settings.value;
	return /* @__PURE__ */ Z(D, { children: [/* @__PURE__ */ Z("button", {
		class: "chip rate-chip" + (t === 1 ? "" : " on"),
		title: `${X("rate")} ([ ])`,
		"aria-label": X("rate"),
		"aria-haspopup": "dialog",
		onClick: (e) => r(e.currentTarget),
		children: [t, "×"]
	}), n && /* @__PURE__ */ Z(up, {
		anchor: n,
		onClose: () => r(null),
		align: "end",
		width: 300,
		children: [
			/* @__PURE__ */ Z("div", {
				class: "menu-label",
				children: X("rate")
			}),
			/* @__PURE__ */ Z("div", {
				style: { padding: "2px 8px 6px" },
				children: /* @__PURE__ */ Z("div", {
					class: "seg",
					children: th.map((e) => /* @__PURE__ */ Z("button", {
						class: t === e ? "on" : "",
						onClick: () => i.playbackRate = e,
						children: [e, "×"]
					}, e))
				})
			}),
			/* @__PURE__ */ Z(fp, {
				label: X("speed"),
				value: a.tapSpeed,
				min: 1,
				max: 10,
				step: .25,
				onInput: (e) => i.updateSettings({ tapSpeed: e }),
				format: (e) => e.toFixed(2)
			}),
			/* @__PURE__ */ Z(fp, {
				label: X("touchSpeed"),
				value: a.touchSpeed,
				min: 1,
				max: 10,
				step: .25,
				onInput: (e) => i.updateSettings({ touchSpeed: e }),
				format: (e) => e.toFixed(2)
			})
		]
	})] });
}
function lh({ store: e, small: t }) {
	let n = e.playing.value;
	return e.starting.value ? /* @__PURE__ */ Z("button", {
		class: "btn icon main" + (t ? " sm" : ""),
		"aria-label": X("loading"),
		disabled: !0,
		children: /* @__PURE__ */ Z("span", { class: "mini-spin" })
	}) : /* @__PURE__ */ Z(pp, {
		icon: n ? "pause" : "play",
		label: X(n ? "pause" : "play"),
		kbd: "Space",
		small: t,
		cls: "main",
		onClick: () => void e.player.toggle()
	});
}
function uh({ store: e, onSwitch: t }) {
	let n = e.playMode.value;
	return /* @__PURE__ */ Z("button", {
		class: "mode-chip" + (n === "play" ? " on" : ""),
		title: X(n === "play" ? "playModeManual" : "playModeAuto"),
		"aria-pressed": n === "play",
		onClick: () => {
			let r = n === "play" ? "auto" : "play";
			t ? t(r) : e.player.setPlayMode(r);
		},
		children: [/* @__PURE__ */ Z("i", { class: "mode-dot" }), /* @__PURE__ */ Z("span", { children: X(n === "play" ? "playModeManual" : "playModeAuto") })]
	});
}
function dh({ store: e, onFullscreen: t, extra: n, difficulty: r = !0, playToggle: i = !1, onPlayMode: a }) {
	let o = e.rate.value;
	return /* @__PURE__ */ Z("div", {
		class: "transport",
		children: [
			/* @__PURE__ */ Z(lh, { store: e }),
			/* @__PURE__ */ Z(gm, { store: e }),
			/* @__PURE__ */ Z("div", { class: "grow" }),
			i && /* @__PURE__ */ Z(uh, {
				store: e,
				onSwitch: a
			}),
			/* @__PURE__ */ Z(ch, {
				store: e,
				rate: o
			}),
			/* @__PURE__ */ Z(oh, {
				store: e,
				where: "transport"
			}),
			n,
			r && /* @__PURE__ */ Z(eh, { store: e }),
			/* @__PURE__ */ Z(ah, { store: e }),
			t && /* @__PURE__ */ Z(pp, {
				icon: e.fullscreen.value ? "unfull" : "full",
				label: e.fullscreen.value ? X("exitFullscreen") : X("fullscreen"),
				kbd: "F",
				onClick: t
			})
		]
	});
}
function fh({ store: e, onFullscreen: t, playToggle: n = !0 }) {
	let r = e.player, i = e.playing.value, a = e.starting.value;
	return /* @__PURE__ */ Z("div", {
		class: "transport player-transport",
		children: [
			/* @__PURE__ */ Z("div", {
				class: "pt-left",
				children: /* @__PURE__ */ Z(eh, { store: e })
			}),
			/* @__PURE__ */ Z("div", {
				class: "pt-center",
				children: /* @__PURE__ */ Z("button", {
					class: "play-center" + (i ? " on" : ""),
					"aria-label": X(a ? "loading" : i ? "pause" : "play"),
					title: `${X(i ? "pause" : "play")} (Space)`,
					disabled: a,
					onClick: () => void r.toggle(),
					children: a ? /* @__PURE__ */ Z("span", { class: "mini-spin dark" }) : /* @__PURE__ */ Z(Q, {
						name: i ? "pause" : "play",
						size: 18
					})
				})
			}),
			/* @__PURE__ */ Z("div", {
				class: "pt-right",
				children: [
					/* @__PURE__ */ Z(oh, {
						store: e,
						where: "transport"
					}),
					/* @__PURE__ */ Z(ah, {
						store: e,
						small: !0,
						showPlayMode: n
					}),
					t && /* @__PURE__ */ Z(pp, {
						icon: e.fullscreen.value ? "unfull" : "full",
						label: e.fullscreen.value ? X("exitFullscreen") : X("fullscreen"),
						kbd: "F",
						small: !0,
						onClick: t
					})
				]
			})
		]
	});
}
function ph({ store: e, controls: t, controlsLayout: n = "center", controlsStyle: r = "docked", onFullscreen: i, playable: a = !0, retryFrom: o, onPlayMode: s }) {
	let [c, l] = F(!0), [u, d] = F(null), [f, p] = F(null), m = I(void 0), h = I({
		t: 0,
		x: 0
	}), g = I(/* @__PURE__ */ new Map()), _ = e.playing.value, v = e.fullscreen.value, y = I(v);
	y.current = v;
	let b = I({
		x: -1,
		y: -1
	}), x = I(0), S = e.playMode.value === "play", C = e.results.value, w = e.liveStats.value, T = e.player, ee = () => {
		clearTimeout(m.current), x.current = performance.now() + 500, T.paused || l(!1);
	}, E = (e) => {
		if (e && e.type === "pointermove") {
			if (performance.now() < x.current) {
				b.current = {
					x: e.clientX,
					y: e.clientY
				};
				return;
			}
			if (Math.abs(e.clientX - b.current.x) < 2 && Math.abs(e.clientY - b.current.y) < 2) return;
			b.current = {
				x: e.clientX,
				y: e.clientY
			};
		}
		l(!0), clearTimeout(m.current), m.current = setTimeout(() => {
			T.paused || l(!1);
		}, y.current ? 900 : 1800);
	};
	dt(() => (_ ? E() : (clearTimeout(m.current), l(!0)), () => clearTimeout(m.current)), [_, v]), dt(() => {
		if (!S) return;
		let e = /* @__PURE__ */ new Set(), t = (t) => {
			let n = t.composedPath?.()[0] ?? t.target;
			if (n && (n.tagName === "INPUT" || n.tagName === "TEXTAREA" || n.isContentEditable) || t.ctrlKey || t.metaKey || t.altKey || t.repeat) return;
			let r = ff[t.code];
			r ? (t.preventDefault(), t.stopPropagation(), e.add(t.code), T.pressKey(r)) : t.code === "KeyS" && (t.preventDefault(), t.stopPropagation(), e.add(t.code), T.activateSensor("C"));
		}, n = (t) => {
			if (!e.has(t.code)) return;
			e.delete(t.code);
			let n = ff[t.code];
			if (n) T.releaseKey(n);
			else if (t.code === "KeyS") {
				let e = /* @__PURE__ */ new Set();
				for (let t of g.current.values()) t.sensor && e.add(t.sensor);
				T.setActiveSensors(e);
			}
		};
		return addEventListener("keydown", t, !0), addEventListener("keyup", n, !0), () => {
			removeEventListener("keydown", t, !0), removeEventListener("keyup", n, !0);
			for (let t of e) {
				let e = ff[t];
				e && T.releaseKey(e);
			}
			e.clear();
		};
	}, [S, T]);
	let O = () => {
		let e = /* @__PURE__ */ new Set();
		for (let t of g.current.values()) t.sensor && e.add(t.sensor);
		T.setActiveSensors(e);
	}, te = (e) => {
		if (e.button !== 0 && e.pointerType === "mouse") return;
		e.preventDefault();
		let t = T.canvas, [n, r] = rm(t, T.view(), e.clientX, e.clientY), i = function(e, t) {
			let n = Math.hypot(e, t);
			return n < 2.2 || n > 6.4 ? null : am(e, t);
		}(n, r), a = im(n, r);
		g.current.set(e.pointerId, {
			btn: i,
			sensor: a
		}), i && T.pressKey(i), O();
		try {
			t.setPointerCapture(e.pointerId);
		} catch {}
		let o = (n) => {
			if (n.pointerId !== e.pointerId) return;
			let [r, i] = rm(t, T.view(), n.clientX, n.clientY), a = im(r, i), o = g.current.get(e.pointerId);
			o && o.sensor !== a && (o.sensor = a, O());
		}, s = (n) => {
			if (n.pointerId !== e.pointerId) return;
			t.removeEventListener("pointermove", o), t.removeEventListener("pointerup", s), t.removeEventListener("pointercancel", s);
			let r = g.current.get(e.pointerId);
			g.current.delete(e.pointerId), r?.btn && T.releaseKey(r.btn), O();
		};
		t.addEventListener("pointermove", o), t.addEventListener("pointerup", s), t.addEventListener("pointercancel", s);
	}, ne = (e) => {
		if (S && _) {
			te(e);
			return;
		}
		if (e.button !== 0) return;
		let t = T.canvas, n = t.getBoundingClientRect();
		if (e.pointerType === "mouse") {
			T.toggle(), E();
			return;
		}
		let r = e.clientX, i = e.clientY, a = T.currentTime, o = !T.paused, s = T.playbackRate, u = "tap", f = setTimeout(() => {
			u !== "tap" || T.paused || (u = "hold", T.playbackRate = Math.min(2, s * 2), p(`${T.playbackRate}×`));
		}, 450), m = (t) => {
			if (t.pointerId !== e.pointerId) return;
			let s = t.clientX - r;
			if (u === "tap" && Math.abs(s) > 14 && Math.abs(s) > Math.abs(t.clientY - i) && (u = "scrub", clearTimeout(f), o && T.pause()), u === "scrub") {
				let e = Math.min(30, Math.max(5, T.duration - T.startTime)), t = Math.max(T.startTime, Math.min(T.duration, a + s / n.width * e));
				T.seek(t), p(`${dm(t)} (${s >= 0 ? "+" : "−"}${Math.abs(t - a).toFixed(1)}s)`);
			}
		}, g = (i) => {
			if (i.pointerId !== e.pointerId) return;
			if (clearTimeout(f), t.removeEventListener("pointermove", m), t.removeEventListener("pointerup", g), t.removeEventListener("pointercancel", g), u === "hold") {
				T.playbackRate = s, p(null);
				return;
			}
			if (u === "scrub") {
				p(null), o && T.play(), E();
				return;
			}
			let a = (r - n.left) / n.width, v = performance.now(), y = v - h.current.t < 300 && Math.abs(a - h.current.x) < .15;
			if (h.current = {
				t: v,
				x: a
			}, y && (a < .35 || a > .65)) {
				let e = a < .5 ? "l" : "r";
				T.seek(T.currentTime + (e === "l" ? -5 : 5)), d({
					side: e,
					id: v
				});
			} else c && _ ? l(!1) : E();
		};
		t.addEventListener("pointermove", m), t.addEventListener("pointerup", g), t.addEventListener("pointercancel", g);
	}, k = () => {
		let e = o === void 0 ? T.startTime : Math.max(T.startTime, o - 2);
		T.resetSession(o), T.seek(e), T.play();
	}, re = !v && t === "always" || (t === "auto" || v) && (c || !_), ie = !v && r === "docked" && t !== "none" && !C, A = v && r === "docked", j = /* @__PURE__ */ Z(D, { children: [/* @__PURE__ */ Z(hm, {
		store: e,
		showTimes: n === "center"
	}), n === "center" ? /* @__PURE__ */ Z(fh, {
		store: e,
		onFullscreen: i,
		playToggle: a
	}) : /* @__PURE__ */ Z(dh, {
		store: e,
		onFullscreen: i,
		playToggle: a,
		onPlayMode: s
	})] });
	return /* @__PURE__ */ Z("div", {
		class: "pm" + (ie ? " docked" : "") + (v && !re && _ ? " fs-idle" : ""),
		onPointerLeave: ee,
		children: [/* @__PURE__ */ Z(fm, {
			store: e,
			onCanvasPointer: ne,
			onMove: E,
			children: [
				S && !C && /* @__PURE__ */ Z("div", {
					class: "play-hud",
					onPointerDown: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ Z("span", {
							class: "play-ach mono",
							children: [(w?.achievement ?? 0).toFixed(4), "%"]
						}),
						w && (w.fast > 0 || w.late > 0) && /* @__PURE__ */ Z("span", {
							class: "play-fl mono",
							children: [/* @__PURE__ */ Z("i", {
								class: "fast",
								children: ["F ", w.fast]
							}), /* @__PURE__ */ Z("i", {
								class: "late",
								children: ["L ", w.late]
							})]
						}),
						/* @__PURE__ */ Z("button", {
							class: "btn icon sm",
							title: X("retryPlay"),
							"aria-label": X("retryPlay"),
							onClick: k,
							children: /* @__PURE__ */ Z(Q, {
								name: "rotate",
								size: 14
							})
						})
					]
				}),
				S && !_ && !C && e.ready.value && /* @__PURE__ */ Z("div", {
					class: "play-hint",
					children: X("playHintKeys")
				}),
				t !== "none" && !_ && !C && e.ready.value && /* @__PURE__ */ Z("button", {
					class: "bigplay",
					"aria-label": X("play"),
					onClick: () => void T.play(),
					children: /* @__PURE__ */ Z(Q, { name: "play" })
				}),
				u && /* @__PURE__ */ Z("div", {
					class: "toast",
					style: {
						top: "50%",
						left: u.side === "l" ? "20%" : "80%",
						transform: "translate(-50%,-50%)"
					},
					onAnimationEnd: () => setTimeout(() => d(null), 400),
					children: u.side === "l" ? "−5s" : "+5s"
				}, u.id),
				f && /* @__PURE__ */ Z("div", {
					class: "toast hint-toast",
					style: {
						top: "14%",
						left: "50%",
						transform: "translateX(-50%)",
						bottom: "auto"
					},
					children: f
				}),
				!ie && t !== "none" && !C && /* @__PURE__ */ Z("div", {
					class: "overlay-bar" + (A ? " fs-float" : n === "center" ? " player-dock" : "") + (re ? "" : " hide"),
					onPointerMove: E,
					onPointerLeave: ee,
					onPointerDown: (e) => {
						e.stopPropagation(), E();
					},
					children: j
				}),
				C && /* @__PURE__ */ Z(lm, {
					store: e,
					stats: C,
					onRetry: k,
					onAuto: () => T.setPlayMode("auto"),
					onClose: () => T.clearResults()
				})
			]
		}), ie && /* @__PURE__ */ Z("div", {
			class: "pm-dock-wrap",
			onPointerDown: (e) => e.stopPropagation(),
			children: /* @__PURE__ */ Z("div", {
				class: "overlay-bar pm-dock",
				children: j
			})
		})]
	});
}
// src/core/simai/serialize.ts
var mh = (e) => String(+e.toFixed(6));
function hh(e) {
	let t = e.div === void 0 ? mh(e.sec ?? 0) : `${e.div}:${e.num ?? 0}`;
	return e.wait === void 0 ? e.bpm === void 0 ? e.div === void 0 ? `#${t}` : t : `${mh(e.bpm)}#${t}` : e.bpm !== void 0 && e.div !== void 0 ? `${mh(e.wait)}##${mh(e.bpm)}#${t}` : `${mh(e.wait)}##${t}`;
}
function gh(e) {
	let t = "";
	for (let n of e.segments) n.shape === "code" ? t += n.code ?? "" : t += n.shape + n.keys.join(""), n.dur && (t += `[${hh(n.dur)}]`);
	return e.mine && (t += "m"), e.break && (t += "b"), t;
}
function _h(e) {
	switch (e.kind) {
		case "tap": return `${e.key}${e.break ? "b" : ""}${e.ex ? "x" : ""}${e.mine ? "m" : ""}${"$".repeat(e.star)}`;
		case "hold": return `${e.key}${e.break ? "b" : ""}${e.ex ? "x" : ""}${e.mine ? "m" : ""}h${e.dur ? `[${hh(e.dur)}]` : ""}`;
		case "touch": return `${e.sensor}${e.firework ? "f" : ""}${e.break ? "b" : ""}${e.ex ? "x" : ""}${e.mine ? "m" : ""}`;
		case "touchHold": return `${e.sensor}${e.break ? "b" : ""}${e.ex ? "x" : ""}${e.mine ? "m" : ""}h${e.dur ? `[${hh(e.dur)}]` : ""}${e.firework ? "f" : ""}`;
		case "slide": return `${e.key}${e.headBreak ? "b" : ""}${e.headEx ? "x" : ""}${e.headMine ? "m" : ""}${"$".repeat(e.headStar)}` + (e.head === "tap" ? "@" : e.head === "none" ? "?" : e.head === "sudden" ? "!" : "") + e.paths.map(gh).join("*");
	}
}
function eg(e) {
	return e.notes.map(_h).join("/");
}
var tg = (e) => e.sub ? ea(e.pos, B(e.sub, 128)) : e.pos;
function ng(e) {
	let t = /* @__PURE__ */ new Map(), n = (e) => {
		let n = `${e.n}/${e.d}`, r = t.get(n);
		return r || t.set(n, r = {
			pos: e,
			events: [],
			groups: []
		}), r;
	};
	for (let t of e.events) n(t.pos).events.push(t);
	for (let t of e.groups) n(tg(t)).groups.push(t);
	let r = [...t.values()].sort((e, t) => V(e.pos, t.pos)), i = r.length ? r[r.length - 1].pos : B(0);
	e.end && V(e.end, i) > 0 && (i = e.end);
	let a = ra(i), o = [], s = 0, c = 0;
	for (let t = 0; t <= a; t++) {
		let n = [];
		for (; c < r.length && ra(r[c].pos) === t;) n.push(r[c++]);
		let i = 1;
		for (let e of n) i = hi(i, ea(e.pos, B(t)).d);
		e.end && ra(e.end) === t && (i = hi(i, ea(e.end, B(t)).d)), i < 4 && 4 % i == 0 && (i = 4);
		let a = "";
		i !== s && (a += `{${i}}`), s = i;
		let l = e.end ? ra(e.end) === t : !1, u = 0;
		for (let r = 0; r < i; r++) {
			let o = B(t * i + r, i);
			if (l && e.end && V(o, e.end) === 0) break;
			let s = u < n.length && V(n[u].pos, o) === 0 ? n[u++] : null;
			if (s) {
				for (let e of s.events) e.kind === "bpm" && (a = rg(a, e, r === 0));
				for (let e of s.events) e.kind !== "bpm" && (a += `<${e.kind.toUpperCase()}*${mh(e.value)}>`);
				let e = s.groups.slice().sort((e, t) => e.sub - t.sub);
				a += e.map(eg).join("`");
			}
			a += ",";
		}
		o.push(a);
	}
	return o.push("E"), o.join("\n");
}
function rg(e, t, n) {
	var r;
	let i = `(${t.exact ? (r = t.exact, mh(r.n / r.d)) : mh(t.value)})`;
	return n && e.startsWith("{") && !e.includes(",") ? i + e : e + i;
}
// src/editor/editor.ts
var ig = (e, t) => `${e}:${t}`;
function ag(e) {
	let [t, n] = e.split(":");
	return [+t, +n];
}
var og = (e) => structuredClone(e), sg = class extends EventTarget {
	host;
	chart;
	text;
	diagnostics = [];
	history = [];
	hi = -1;
	selection = /* @__PURE__ */ new Set();
	divisor = 16;
	tool = "select";
	flags = {
		break: !1,
		ex: !1,
		firework: !1,
		star: !1
	};
	holdLen = {
		div: 4,
		num: 1
	};
	slideLen = {
		div: 4,
		num: 1
	};
	clipboard = [];
	nextGroupId = 1;
	constructor(e, t) {
		super(), this.host = e;
		let n = du(t);
		this.chart = n.chart, this.diagnostics = n.diagnostics, this.text = t, this.reindex(), this.history.push({
			label: "Open",
			text: t
		}), this.hi = 0;
	}
	get canUndo() {
		return this.hi > 0;
	}
	get canRedo() {
		return this.hi < this.history.length - 1;
	}
	get historyIndex() {
		return this.hi;
	}
	undo() {
		this.canUndo && (this.hi--, this.restore(this.history[this.hi].text));
	}
	redo() {
		this.canRedo && (this.hi++, this.restore(this.history[this.hi].text));
	}
	goto(e) {
		e < 0 || e >= this.history.length || e === this.hi || (this.hi = e, this.restore(this.history[e].text));
	}
	restore(e) {
		let t = du(e);
		this.chart = t.chart, this.diagnostics = t.diagnostics, this.text = e, this.reindex(), this.selection.clear(), this.host.apply(this.chart, e), this.emit("change"), this.emit("select");
	}
	setText(e, t = "Edit text") {
		if (e === this.text) return;
		let n = du(e);
		this.chart = n.chart, this.diagnostics = n.diagnostics, this.text = e, this.reindex(), this.selection.clear(), this.pushHistory(t, e), this.host.apply(this.chart, e), this.emit("change"), this.emit("select");
	}
	commit(e, t) {
		let n = og(this.chart);
		if (t(this.chart) === !1) return this.chart = n, !1;
		this.normalize();
		let r = ng(this.chart);
		return r !== this.text && (this.text = r, this.diagnostics = [], this.pushHistory(e, r), this.host.apply(this.chart, r), this.emit("change"), !0);
	}
	pushHistory(e, t) {
		this.history.splice(this.hi + 1), this.history.push({
			label: e,
			text: t
		}), this.history.length > 300 && this.history.shift(), this.hi = this.history.length - 1;
	}
	reindex() {
		this.nextGroupId = 1;
		for (let e of this.chart.groups) this.nextGroupId = Math.max(this.nextGroupId, e.id + 1);
	}
	normalize() {
		let e = this.chart, t = /* @__PURE__ */ new Map();
		for (let n of e.groups) {
			let e = [];
			n.notes.forEach((r, i) => {
				r && (t.set(ig(n.id, i), ig(n.id, e.length)), e.push(r));
			}), n.notes = e;
		}
		e.groups = e.groups.filter((e) => e.notes.length).sort((e, t) => V(e.pos, t.pos) || e.sub - t.sub);
		let n = e.groups.length ? e.groups[e.groups.length - 1].pos : null;
		e.end && n && V(n, e.end) >= 0 && (e.end = void 0), e.end && e.events.some((t) => V(t.pos, e.end) >= 0) && (e.end = void 0);
		let r = /* @__PURE__ */ new Set();
		for (let e of this.selection) {
			let n = t.get(e);
			n && r.add(n);
		}
		this.selection = r;
		for (let t of e.groups) delete t.src;
	}
	group(e) {
		return this.chart.groups.find((t) => t.id === e);
	}
	note(e) {
		let [t, n] = ag(e);
		return this.group(t)?.notes[n];
	}
	posOf(e) {
		return this.group(ag(e)[0])?.pos;
	}
	selectedNotes() {
		let e = [];
		for (let t of this.selection) {
			let [n, r] = ag(t), i = this.group(n), a = i?.notes[r];
			i && a && e.push({
				id: t,
				note: a,
				pos: i.pos
			});
		}
		return e;
	}
	snap(e, t = this.divisor) {
		let n = this.host.timing(), r = n ? n.posAt(e) : e / 2;
		return B(Math.max(0, Math.round(r * t)), t);
	}
	timeOf(e) {
		let t = this.host.timing();
		return t ? t.timeAt(e) : na(e) * 2;
	}
	select(e, t = "set") {
		if (t === "set") this.selection = new Set(e);
		else for (let n of e) t === "add" ? this.selection.add(n) : t === "remove" || this.selection.has(n) ? this.selection.delete(n) : this.selection.add(n);
		this.emit("select");
	}
	selectAll() {
		this.select(this.chart.groups.flatMap((e) => e.notes.map((t, n) => ig(e.id, n))));
	}
	clearSelection() {
		this.selection.size && this.select([]);
	}
	addNotes(e, t, n = "Add note") {
		let r = [];
		return this.commit(n, (n) => {
			let i = n.groups.find((t) => t.sub === 0 && ta(t.pos, e));
			i || (i = {
				id: this.nextGroupId++,
				pos: e,
				sub: 0,
				notes: []
			}, n.groups.push(i));
			for (let e of t) i.notes.some((t) => ug(t, e)) || (i.notes.push(e), r.push(ig(i.id, i.notes.length - 1)));
			if (!r.length) return !1;
		}), r.length && this.select(r), r;
	}
	findAt(e, t) {
		let n = this.chart.groups.find((t) => ta(t.pos, e));
		if (!n) return null;
		let r = n.notes.findIndex((e) => ug(e, t));
		return r >= 0 ? ig(n.id, r) : null;
	}
	remove(e = this.selection, t = "Delete") {
		let n = [...e];
		n.length && (this.commit(t, (e) => {
			for (let t of n) {
				let [n, r] = ag(t), i = e.groups.find((e) => e.id === n);
				i && i.notes[r] && (i.notes[r] = void 0);
			}
		}), this.selection.clear(), this.emit("select"));
	}
	update(e, t, n = "Edit note") {
		let r = [...e];
		this.commit(n, (e) => {
			for (let n of r) {
				let [r, i] = ag(n), a = e.groups.find((e) => e.id === r);
				if (!a?.notes[i]) continue;
				let o = t(a.notes[i]);
				o && (a.notes[i] = o);
			}
		});
	}
	move(e, t, n, r = "Move") {
		let i = [...e];
		if (!i.length) return;
		let a = [], o = !0;
		this.commit(r, (e) => {
			for (let r of i) {
				let [i, s] = ag(r), c = e.groups.find((e) => e.id === i), l = c?.notes[s];
				if (!c || !l) continue;
				let u = _i(c.pos, t);
				u.n < 0 && (o = !1), a.push({
					pos: u,
					note: n ? n(l) : l
				}), c.notes[s] = void 0;
			}
			if (!o) return !1;
			for (let t of a) {
				let n = e.groups.find((e) => e.sub === 0 && ta(e.pos, t.pos) && e.notes.some(Boolean));
				n || (n = {
					id: this.nextGroupId++,
					pos: t.pos,
					sub: 0,
					notes: []
				}, e.groups.push(n)), n.notes.push(t.note);
			}
		});
		let s = [];
		for (let e of a) {
			let t = this.chart.groups.find((t) => ta(t.pos, e.pos));
			if (!t) continue;
			let n = t.notes.indexOf(e.note);
			n >= 0 && s.push(ig(t.id, n));
		}
		this.select(s);
	}
	mirror(e, t = this.selection) {
		this.update(t, (t) => n_(t, e === "lr" ? pg : mg, !0), e === "lr" ? "Mirror L↔R" : "Mirror U↕D");
	}
	rotate(e, t = this.selection) {
		this.update(t, (t) => n_(t, (t, n) => hg(t, e, n), !1), "Rotate");
	}
	copy(e = this.selection) {
		let t = [...e].map((e) => ({
			pos: this.posOf(e),
			note: this.note(e)
		})).filter((e) => e.pos && e.note);
		if (!t.length) return 0;
		let n = t.reduce((e, t) => V(t.pos, e) < 0 ? t.pos : e, t[0].pos);
		return this.clipboard = t.map((e) => ({
			rel: ea(e.pos, n),
			note: og(e.note)
		})), t.length;
	}
	cut() {
		this.copy() && this.remove(this.selection, "Cut");
	}
	paste(e) {
		if (!this.clipboard.length) return;
		let t = [];
		this.commit("Paste", (n) => {
			for (let r of this.clipboard) {
				let i = _i(e, r.rel), a = n.groups.find((e) => e.sub === 0 && ta(e.pos, i));
				a || (a = {
					id: this.nextGroupId++,
					pos: i,
					sub: 0,
					notes: []
				}, n.groups.push(a));
				let o = og(r.note);
				a.notes.some((e) => ug(e, o)) || (a.notes.push(o), t.push({
					pos: i,
					note: o
				}));
			}
			if (!t.length) return !1;
		});
		let n = [];
		for (let e of t) {
			let t = this.chart.groups.find((t) => ta(t.pos, e.pos)), r = t ? t.notes.indexOf(e.note) : -1;
			t && r >= 0 && n.push(ig(t.id, r));
		}
		this.select(n);
	}
	toggleFlag(e, t = this.selection) {
		let n = [...t].map((e) => this.note(e)).filter(Boolean);
		if (!n.length) return;
		let r = !n.every((t) => dg(t, e));
		this.update(t, (t) => fg(og(t), e, r), `${r ? "Set" : "Clear"} ${e}`);
	}
	setEvent(e, t, n) {
		this.commit(n === null ? `Remove ${t.toUpperCase()}` : `${t.toUpperCase()} ${n}`, (r) => {
			r.events = r.events.filter((n) => !(n.kind === t && ta(n.pos, e))), n !== null && r.events.push({
				pos: e,
				kind: t,
				value: n
			}), r.events.sort((e, t) => V(e.pos, t.pos));
		});
	}
	setEnd(e) {
		this.commit("Set end", (t) => {
			t.end = e;
		});
	}
	emit(e) {
		this.dispatchEvent(new Event(e));
	}
};
function cg(e) {
	return e.kind === "tap" || e.kind === "hold" || e.kind === "slide" ? e.key : null;
}
function lg(e) {
	return e.kind === "touch" || e.kind === "touchHold" ? e.sensor : null;
}
function ug(e, t) {
	let n = cg(e), r = cg(t);
	if (n !== null && r !== null) return e.kind === "slide" || t.kind === "slide" ? e.kind === t.kind && n === r && JSON.stringify(e) === JSON.stringify(t) : n === r;
	let i = lg(e), a = lg(t);
	return i !== null && i === a && e.kind === t.kind;
}
function dg(e, t) {
	switch (t) {
		case "firework": return e.kind === "touch" || e.kind === "touchHold" ? e.firework : !1;
		case "star": return e.kind === "tap" && e.star > 0;
		case "break": return e.kind === "slide" ? e.headBreak : e.break;
		case "ex": return e.kind === "slide" ? e.headEx : e.ex;
		case "mine": return e.kind === "slide" ? e.headMine : e.mine;
	}
}
function fg(e, t, n) {
	switch (t) {
		case "firework":
			(e.kind === "touch" || e.kind === "touchHold") && (e.firework = n);
			break;
		case "star":
			e.kind === "tap" && (e.star = n ? Math.max(1, e.star) : 0);
			break;
		case "break":
			e.kind === "slide" ? e.headBreak = n : e.break = n;
			break;
		case "ex":
			e.kind === "slide" ? e.headEx = n : e.ex = n;
			break;
		case "mine": e.kind === "slide" ? e.headMine = n : e.mine = n;
	}
	return e;
}
var pg = (e, t) => t === "D" || t === "E" ? (10 - e) % 8 || 8 : 9 - e, mg = (e, t) => t === "D" || t === "E" ? (14 - e) % 8 || 8 : (12 - e) % 8 + 1, hg = (e, t, n) => ((e - 1 + t) % 8 + 8) % 8 + 1, gg = (e, t) => (e <= 2 || e >= 7) == (t === ">"), _g = (e, t) => (e <= 2 || e >= 7) === t ? ">" : "<", e_ = {
	p: "q",
	q: "p",
	pp: "qq",
	qq: "pp",
	s: "z",
	z: "s"
};
function t_(e, t) {
	if (e === "C" || e === "C1" || e === "C2") return e;
	let n = e[0];
	return n + t(+e.slice(1), n);
}
function n_(e, t, n) {
	let r = og(e);
	switch (r.kind) {
		case "tap":
		case "hold": return r.key = t(r.key, "key"), r;
		case "touch":
		case "touchHold": return r.sensor = t_(r.sensor, t), r;
		case "slide": {
			let e = r.key;
			return r.key = t(r.key, "key"), r.paths = r.paths.map((i) => r_(i, e, r.key, t, n)), r;
		}
	}
}
function r_(e, t, n, r, i) {
	let a = t, o = n;
	return {
		...e,
		segments: e.segments.map((e) => {
			if (e.shape === "code") return e;
			let t = e.shape;
			if (t === ">" || t === "<") {
				let e = gg(a, t) !== i;
				t = _g(o, e);
			} else i && e_[t] && (t = e_[t]);
			let n = e.keys.map((e) => r(e, "key"));
			return a = e.keys[e.keys.length - 1], o = n[n.length - 1], {
				...e,
				shape: t,
				keys: n
			};
		})
	};
}
function i_(e) {
	return {
		div: e.d,
		num: e.n
	};
}
var a_ = {
	tap: (e, t) => ({
		kind: "tap",
		key: e,
		break: t.break,
		ex: t.ex,
		mine: !1,
		star: +!!t.star
	}),
	hold: (e, t, n) => ({
		kind: "hold",
		key: e,
		dur: { ...n },
		break: t.break,
		ex: t.ex,
		mine: !1
	}),
	touch: (e, t) => ({
		kind: "touch",
		sensor: e,
		firework: t.firework,
		break: t.break,
		ex: t.ex,
		mine: !1
	}),
	touchHold: (e, t, n) => ({
		kind: "touchHold",
		sensor: e,
		dur: { ...n },
		firework: t.firework,
		break: t.break,
		ex: t.ex,
		mine: !1
	}),
	slide: (e, t, n, r, i) => ({
		kind: "slide",
		key: e,
		head: "star",
		headBreak: r.break,
		headEx: r.ex,
		headMine: !1,
		headStar: 0,
		paths: [{
			segments: [{
				shape: t,
				keys: n,
				dur: { ...i }
			}],
			break: !1,
			mine: !1
		}]
	})
};
export { pt as $, X as A, ou as B, up as C, Z as D, Q as E, fu as F, B as G, _l as H, cu as I, na as J, ia as K, iu as L, nd as M, du as N, gf as O, hu as P, z as Q, ru as R, pp as S, $ as T, _i as U, tu as V, V as W, fi as X, pi as Y, di as Z, tm as _, ig as a, D as at, _p as b, ng as c, s as ct, ph as d, I as et, hm as f, dm as g, um as h, a_ as i, dt as it, df as j, _f as k, eh as l, j as lt, dh as m, i_ as n, mt as nt, hg as o, ge as ot, fm as p, ea as q, dg as r, F as rt, _h as s, ee as st, sg as t, ft as tt, oh as u, O as ut, em as v, mp as w, hp as x, gp as y, su as z };
