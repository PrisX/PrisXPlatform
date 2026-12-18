// src/render/geom.ts
var e = 4.8, t = 1.225, n = .265, r = 1 / 60;
function i(e) {
	let t = Math.abs(e);
	return Math.sign(e || 1) * 107.25 / (71.4184491 * (t + .9975) ** -.985558604);
}
function a(e) {
	let t = 3.209385682 * Math.max(Math.abs(e), .01) ** -.9549621752;
	return {
		whole: t,
		move: .8 * t,
		display: .2 * t
	};
}
function o(t, n = e) {
	let r = (5 - 2 * t) * Math.PI / 8;
	return [n * Math.cos(r), n * Math.sin(r)];
}
var s = (e) => -22.5 - 45 * (e - 1), c = {
	A: 4,
	B: 2.2,
	C: 0,
	D: 4.1,
	E: 3.1
};
function l(e) {
	let t = e[0].toUpperCase();
	if (t === "C") return [0, 0];
	let n = +e.slice(1) || 1, r = (t === "A" || t === "B" ? 5 * Math.PI / 8 : 6 * Math.PI / 8) - n * Math.PI / 4, i = c[t] ?? 0;
	return [Math.cos(r) * i, Math.sin(r) * i];
}
function u(e) {
	if (e[0].toUpperCase() === "C") return 0;
	let [t, n] = l(e);
	return Math.atan2(n, t) * 180 / Math.PI - 90;
}
var d = (e) => e[0].toUpperCase() === "C" ? "C" : e.toUpperCase(), f = (e, t, n) => e < t ? t : e > n ? n : e, p = (e, t, n) => e + (t - e) * n;
export { f as a, p as c, d, l as f, e as i, i as l, r as n, o, a as p, t as r, s, n as t, u };
