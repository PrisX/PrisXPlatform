// src/audio/plan.ts
function e(e) {
	return e.startsWith("tap_ex") ? "ex" : e.startsWith("touch_hanabi") ? "hanabi" : e.startsWith("answer") ? "answer" : e.startsWith("break") ? "break" : e.startsWith("slide") ? "slide" : e.startsWith("tap") ? "tap" : "touch";
}
var t = {
	answer: 1.25,
	tap: .5,
	ex: .5,
	break: .5,
	slide: .5,
	touch: .5,
	hanabi: .75
}, n = .8;
function r(t, n = {
	answer: !0,
	notes: !0
}) {
	let r = [], i = /* @__PURE__ */ new Map(), a = [];
	for (let o of t) {
		if (e(o.name) === "answer" ? !n.answer : !n.notes) continue;
		if (o.stop !== void 0) {
			a.push([o.t, o.stop]);
			continue;
		}
		let t = i.get(o.name);
		t !== void 0 && o.t - t < .016666665666666667 || (i.set(o.name, o.t), r.push({
			t: o.t,
			name: o.name
		}));
	}
	a.sort((e, t) => e[0] - t[0]);
	let o = null;
	for (let e of a) o && e[0] <= o[1] + .016666666666666666 ? o[1] = Math.max(o[1], e[1]) : (o && r.push({
		t: o[0],
		name: "touch_Hold_riser",
		stop: o[1]
	}), o = [e[0], e[1]]);
	return o && r.push({
		t: o[0],
		name: "touch_Hold_riser",
		stop: o[1]
	}), r.sort((e, t) => e.t - t.t), r;
}
function i(e, t) {
	let n = 0, r = e.length;
	for (; n < r;) {
		let i = n + r >> 1;
		e[i].t < t ? n = i + 1 : r = i;
	}
	return n;
}
var a = [
	"answer",
	"answer_clock",
	"answer_mine",
	"break",
	"break_slide",
	"break_tap",
	"slide",
	"slide_break_slide",
	"slide_break_start",
	"tap_ex",
	"tap_good",
	"tap_great",
	"tap_miss",
	"tap_perfect",
	"touch",
	"touch_Hold_riser",
	"touch_hanabi"
], o = {
	master: 1,
	music: 1,
	sfx: 1,
	answer: 1
}, s = .3;
function c(e, n = o) {
	let r = e.createGain();
	r.connect(e.destination);
	let i = e.createGain();
	i.connect(r);
	let a = e.createGain();
	a.connect(r);
	let s = e.createGain();
	s.connect(r);
	let c = {};
	for (let n of Object.keys(t)) {
		let r = e.createGain();
		r.gain.value = t[n], r.connect(n === "answer" ? s : a), c[n] = r;
	}
	let u = {
		ctx: e,
		music: i,
		groups: c,
		answer: s,
		sfx: a,
		master: r
	};
	return l(u, n), u;
}
function l(e, t) {
	let r = (e, t) => Math.max(0, Math.min(t, e));
	e.master.gain.value = n * r(t.master, 1), e.music.gain.value = +r(t.music, 2), e.sfx.gain.value = r(t.sfx, 2), e.answer.gain.value = r(t.answer, 2);
}
function u(e, t, n, r, a, o, s, c, l, u) {
	let f = r;
	if (u) {
		let r = i(n, a - 8);
		for (let i = r; i < n.length && n[i].t < a; i++) {
			let r = n[i], o = t.get(r.name);
			if (!o) continue;
			let u = a - r.t, f = r.stop ?? r.t + o.duration;
			u < .03 || f <= a || u >= o.duration || l(d(e, o, r.name, s(a), u, c, r.stop === void 0 ? void 0 : s(r.stop)));
		}
	}
	for (; f < n.length && n[f].t < o; f++) {
		let r = n[f];
		if (r.t < a) continue;
		let i = t.get(r.name);
		i && l(d(e, i, r.name, s(r.t), 0, c, r.stop === void 0 ? void 0 : s(r.stop)));
	}
	return f;
}
function d(t, n, r, i, a, o, s) {
	let c = t.ctx.createBufferSource();
	return c.buffer = n, c.connect(t.groups[e(r)]), c.start(Math.max(i, 0), a), s !== void 0 && c.stop(Math.max(s, i)), c;
}
function f(e, t, n, r, i, a) {
	let o = e.ctx.createBufferSource();
	o.buffer = t, o.playbackRate.value = a, o.connect(e.music);
	let s = r + n;
	return s >= 0 ? o.start(i, s) : o.start(i + -s / a, 0), o;
}
async function p(e, t, n = fetch) {
	let r = t.endsWith("/") ? t : t + "/", i = /* @__PURE__ */ new Map();
	return await Promise.all(a.map(async (t) => {
		try {
			let a = await n(r + t + ".wav");
			if (!a.ok) return;
			i.set(t, await e.decodeAudioData(await a.arrayBuffer()));
		} catch {}
	})), i;
}
var m = class {
	ctx;
	mix;
	sfx = /* @__PURE__ */ new Map();
	music = null;
	first = 0;
	plan = [];
	userOffset = 0;
	playing = !1;
	rate = 1;
	startCtx = 0;
	startChart = 0;
	scheduledTo = 0;
	planIndex = 0;
	musicSrc = null;
	sources = /* @__PURE__ */ new Set();
	track = (e) => {
		this.sources.add(e), e.onended = () => this.sources.delete(e);
	};
	timer = null;
	constructor(e, t = o) {
		this.ctx = e ?? new AudioContext({ latencyHint: "interactive" }), this.mix = c(this.ctx, t);
	}
	get isPlaying() {
		return this.playing;
	}
	get playbackRate() {
		return this.rate;
	}
	setVolumes(e) {
		l(this.mix, e);
	}
	playSfx(t) {
		let n = this.sfx.get(t);
		if (!n) return;
		this.ctx.state !== "running" && this.ctx.resume().catch(() => {});
		let r = this.ctx.createBufferSource();
		r.buffer = n, r.connect(this.mix.groups[e(t)]), this.track(r);
		try {
			r.start();
		} catch {}
	}
	now() {
		return this.playing ? this.startChart + Math.max(0, this.heardCtxTime() - this.startCtx) * this.rate - this.userOffset : this.startChart;
	}
	heardCtxTime() {
		let e = typeof performance < "u" ? performance.now() : Date.now(), t, n = typeof this.ctx.getOutputTimestamp == "function" ? this.ctx.getOutputTimestamp() : null;
		t = n && n.contextTime && n.performanceTime && e - n.performanceTime < 500 ? n.contextTime + (e - n.performanceTime) / 1e3 : this.ctx.currentTime - (this.ctx.outputLatency || 0) - (this.ctx.baseLatency || 0);
		let r = this.clock;
		if (r.perf === 0) return r.perf = e, r.value = t, t;
		let i = r.value + (e - r.perf) / 1e3, a = t - i, o = Math.abs(a) > .05 ? t : i + a * .08;
		return o < r.value && Math.abs(a) <= .05 && (o = r.value), r.perf = e, r.value = o, o;
	}
	clock = {
		perf: 0,
		value: 0
	};
	async start(e, t = this.rate, n = !1) {
		this.halt(), this.ctx.state !== "running" && await Promise.race([this.ctx.resume().catch(() => {}), new Promise((e) => setTimeout(e, 350))]), this.rate = t, this.startChart = e, this.startCtx = this.ctx.currentTime + (n ? .008 : .015), this.clock = {
			perf: 0,
			value: 0
		}, this.playing = !0, this.music && (this.musicSrc = f(this.mix, this.music, this.first, e, this.startCtx, t)), this.planIndex = i(this.plan, e), this.scheduledTo = e, this.pump(!0), this.timer = setInterval(() => this.pump(!1), 50);
	}
	pause() {
		let e = this.now();
		return this.halt(), this.startChart = e, e;
	}
	seek(e) {
		if (!this.playing) {
			this.startChart = e;
			return;
		}
		if (this.ctx.state !== "running") {
			this.start(e, this.rate, !0);
			return;
		}
		let t = this.ctx.currentTime + .002, n = this.musicSrc;
		this.musicSrc = null;
		for (let e of this.sources) h(e);
		if (this.sources.clear(), n) try {
			n.stop(t);
		} catch {
			h(n);
		}
		this.startChart = e, this.startCtx = t, this.clock = {
			perf: performance.now(),
			value: t
		}, this.music && (this.musicSrc = f(this.mix, this.music, this.first, e, t, this.rate)), this.planIndex = i(this.plan, e), this.scheduledTo = e, this.pump(!1);
	}
	setRate(e) {
		this.playing ? this.start(this.now(), e) : this.rate = e;
	}
	setPlan(e) {
		if (this.plan = e, this.playing) {
			for (let e of this.sources) h(e);
			this.sources.clear();
			let e = this.now();
			this.planIndex = i(this.plan, e), this.scheduledTo = e, this.pump(!1);
		}
	}
	when = (e) => this.startCtx + (e - this.startChart) / this.rate;
	pump(e) {
		if (!this.playing) return;
		let t = this.startChart + (this.ctx.currentTime + s - this.startCtx) * this.rate;
		t <= this.scheduledTo || (this.planIndex = u(this.mix, this.sfx, this.plan, this.planIndex, this.scheduledTo, t, this.when, this.rate, this.track, e), this.scheduledTo = t);
	}
	halt() {
		this.timer && clearInterval(this.timer), this.timer = null;
		for (let e of this.sources) h(e);
		this.sources.clear(), this.musicSrc && h(this.musicSrc), this.musicSrc = null, this.playing = !1;
	}
	dispose() {
		this.halt(), this.ctx.close();
	}
};
function h(e) {
	try {
		e.stop();
	} catch {}
	try {
		e.disconnect();
	} catch {}
}
// src/render/skinFiles.ts
var g = /* @__PURE__ */ "HoldSkins/hold.png,HoldSkins/hold_break.png,HoldSkins/hold_break_on.png,HoldSkins/hold_each.png,HoldSkins/hold_each_on.png,HoldSkins/hold_ex.png,HoldSkins/hold_off.png,HoldSkins/hold_on.png,JudgeTextSkins/fast.png,JudgeTextSkins/judge_text_break_0.png,JudgeTextSkins/judge_text_break_1000.png,JudgeTextSkins/judge_text_break_1250.png,JudgeTextSkins/judge_text_break_1500.png,JudgeTextSkins/judge_text_break_2000.png,JudgeTextSkins/judge_text_break_2500.png,JudgeTextSkins/judge_text_break_2550.png,JudgeTextSkins/judge_text_break_2600.png,JudgeTextSkins/judge_text_break_2600_shine.png,JudgeTextSkins/judge_text_cPerfect.png,JudgeTextSkins/judge_text_cPerfect_break.png,JudgeTextSkins/judge_text_good.png,JudgeTextSkins/judge_text_great.png,JudgeTextSkins/judge_text_miss.png,JudgeTextSkins/judge_text_normal.png,JudgeTextSkins/judge_text_perfect.png,JudgeTextSkins/judge_text_perfect_break.png,JudgeTextSkins/late.png,NoteGuideSkins/Break.png,NoteGuideSkins/Each.png,NoteGuideSkins/EachLine1.png,NoteGuideSkins/EachLine2.png,NoteGuideSkins/EachLine3.png,NoteGuideSkins/EachLine4.png,NoteGuideSkins/Hold_Break_End.png,NoteGuideSkins/Hold_Each_End.png,NoteGuideSkins/Hold_End.png,NoteGuideSkins/Normal.png,NoteGuideSkins/Slide.png,SlideOKSkins/just_curv_l.png,SlideOKSkins/just_curv_l_fast_gd.png,SlideOKSkins/just_curv_l_fast_gr.png,SlideOKSkins/just_curv_l_late_gd.png,SlideOKSkins/just_curv_l_late_gr.png,SlideOKSkins/just_curv_l_p.png,SlideOKSkins/just_curv_r.png,SlideOKSkins/just_curv_r_fast_gd.png,SlideOKSkins/just_curv_r_fast_gr.png,SlideOKSkins/just_curv_r_late_gd.png,SlideOKSkins/just_curv_r_late_gr.png,SlideOKSkins/just_curv_r_p.png,SlideOKSkins/just_str_l.png,SlideOKSkins/just_str_l_fast_gd.png,SlideOKSkins/just_str_l_fast_gr.png,SlideOKSkins/just_str_l_late_gd.png,SlideOKSkins/just_str_l_late_gr.png,SlideOKSkins/just_str_l_p.png,SlideOKSkins/just_str_r.png,SlideOKSkins/just_str_r_fast_gd.png,SlideOKSkins/just_str_r_fast_gr.png,SlideOKSkins/just_str_r_late_gd.png,SlideOKSkins/just_str_r_late_gr.png,SlideOKSkins/just_str_r_p.png,SlideOKSkins/just_wifi_d.png,SlideOKSkins/just_wifi_d_fast_gd.png,SlideOKSkins/just_wifi_d_fast_gr.png,SlideOKSkins/just_wifi_d_late_gd.png,SlideOKSkins/just_wifi_d_late_gr.png,SlideOKSkins/just_wifi_d_p.png,SlideOKSkins/just_wifi_u.png,SlideOKSkins/just_wifi_u_fast_gd.png,SlideOKSkins/just_wifi_u_fast_gr.png,SlideOKSkins/just_wifi_u_late_gd.png,SlideOKSkins/just_wifi_u_late_gr.png,SlideOKSkins/just_wifi_u_p.png,SlideOKSkins/miss_curv_l.png,SlideOKSkins/miss_curv_r.png,SlideOKSkins/miss_str_l.png,SlideOKSkins/miss_str_r.png,SlideOKSkins/miss_wifi_d.png,SlideOKSkins/miss_wifi_u.png,SlideOKSkins/toofast_curv_l.png,SlideOKSkins/toofast_curv_r.png,SlideOKSkins/toofast_str_l.png,SlideOKSkins/toofast_str_r.png,SlideOKSkins/toofast_wifi_d.png,SlideOKSkins/toofast_wifi_u.png,SlideSkins/slide.png,SlideSkins/slide_break.png,SlideSkins/slide_each.png,StarSkins/star.png,StarSkins/star_break.png,StarSkins/star_break_double.png,StarSkins/star_double.png,StarSkins/star_each.png,StarSkins/star_each_double.png,StarSkins/star_ex.png,StarSkins/star_ex_double.png,SubBackgourd.png,TapSkins/tap.png,TapSkins/tap_break.png,TapSkins/tap_each.png,TapSkins/tap_ex.png,TouchHoldSkins/touchhold_0.png,TouchHoldSkins/touchhold_1.png,TouchHoldSkins/touchhold_2.png,TouchHoldSkins/touchhold_3.png,TouchHoldSkins/touchhold_border.png,TouchHoldSkins/touchhold_break_0.png,TouchHoldSkins/touchhold_break_1.png,TouchHoldSkins/touchhold_break_2.png,TouchHoldSkins/touchhold_break_3.png,TouchHoldSkins/touchhold_break_border.png,TouchHoldSkins/touchhold_off.png,TouchSkins/touch.png,TouchSkins/touch_border_2.png,TouchSkins/touch_border_2_each.png,TouchSkins/touch_border_3.png,TouchSkins/touch_border_3_each.png,TouchSkins/touch_break.png,TouchSkins/touch_break_border_2.png,TouchSkins/touch_break_border_3.png,TouchSkins/touch_break_point.png,TouchSkins/touch_each.png,TouchSkins/touch_just.png,TouchSkins/touch_point.png,TouchSkins/touch_point_each.png,WifiSkins/wifi_0.png,WifiSkins/wifi_1.png,WifiSkins/wifi_10.png,WifiSkins/wifi_2.png,WifiSkins/wifi_3.png,WifiSkins/wifi_4.png,WifiSkins/wifi_5.png,WifiSkins/wifi_6.png,WifiSkins/wifi_7.png,WifiSkins/wifi_8.png,WifiSkins/wifi_9.png,WifiSkins/wifi_break_0.png,WifiSkins/wifi_break_1.png,WifiSkins/wifi_break_10.png,WifiSkins/wifi_break_2.png,WifiSkins/wifi_break_3.png,WifiSkins/wifi_break_4.png,WifiSkins/wifi_break_5.png,WifiSkins/wifi_break_6.png,WifiSkins/wifi_break_7.png,WifiSkins/wifi_break_8.png,WifiSkins/wifi_break_9.png,WifiSkins/wifi_each_0.png,WifiSkins/wifi_each_1.png,WifiSkins/wifi_each_10.png,WifiSkins/wifi_each_2.png,WifiSkins/wifi_each_3.png,WifiSkins/wifi_each_4.png,WifiSkins/wifi_each_5.png,WifiSkins/wifi_each_6.png,WifiSkins/wifi_each_7.png,WifiSkins/wifi_each_8.png,WifiSkins/wifi_each_9.png,effects/CircleMiss.png,effects/ColorBall.png,effects/Firework_new.png,effects/Hex.png,effects/Hex_Green.png,effects/Hex_Pink.png,effects/Star.png,effects/StarWhite.png,effects/Star_Green.png,effects/Star_Pink.png,effects/TouchEff.png,effects/TouchEffparts_01.png,effects/TouchEffparts_02.png,outline.png".split(","), _ = {
	createCanvas(e, t) {
		if (typeof OffscreenCanvas < "u") return new OffscreenCanvas(e, t);
		let n = document.createElement("canvas");
		return n.width = e, n.height = t, n;
	},
	loadImage(e) {
		return new Promise((t, n) => {
			let r = new Image();
			r.decoding = "async", r.onload = () => t(r), r.onerror = () => n(/* @__PURE__ */ Error(`Cannot load ${e}`)), r.src = e;
		});
	}
}, v = (e, t) => Math.round(e / t) * t, y = class e {
	platform;
	images;
	variants = /* @__PURE__ */ new Map();
	constructor(e, t) {
		this.platform = e, this.images = t;
	}
	static async load(t, n, r = g) {
		let i = /* @__PURE__ */ new Map(), a = n.endsWith("/") ? n : n + "/";
		return await Promise.all(r.map(async (e) => {
			try {
				i.set(e.replace(/^.*\//, "").replace(/\.png$/i, ""), await t.loadImage(a + e));
			} catch {}
		})), new e(t, i);
	}
	overlay(t) {
		let n = new Map(this.images);
		for (let [e, r] of t.images) n.set(e, r);
		return new e(this.platform, n);
	}
	get(e) {
		return this.images.get(e);
	}
	set(e, t) {
		this.images.set(e, t), this.variants.delete(t);
	}
	variant(e, t, n) {
		let r = this.variants.get(e);
		r || this.variants.set(e, r = /* @__PURE__ */ new Map());
		let i = r.get(t);
		if (i) return i;
		let a = this.platform.createCanvas(e.width, e.height), o = a.getContext("2d");
		o.drawImage(e, 0, 0);
		let s = o.getImageData(0, 0, e.width, e.height);
		return n(s.data), o.putImageData(s, 0, 0), i = a, r.size > 160 && r.delete(r.keys().next().value), r.set(t, i), i;
	}
	tint(e, t, n, r) {
		return t === 1 && n === 1 && r === 1 ? e : this.variant(e, `t${t.toFixed(3)},${n.toFixed(3)},${r.toFixed(3)}`, (e) => {
			for (let i = 0; i < e.length; i += 4) e[i] *= t, e[i + 1] *= n, e[i + 2] *= r;
		});
	}
	adjust(e, t, n = 1) {
		let r = v(t, .02), i = v(n, .02);
		return Math.abs(r - 1) < 1e-6 && Math.abs(i - 1) < 1e-6 ? e : this.variant(e, `a${r.toFixed(2)},${i.toFixed(2)}`, (e) => {
			for (let t = 0; t < e.length; t += 4) e[t] = 127.5 + i * (e[t] * r - 127.5), e[t + 1] = 127.5 + i * (e[t + 1] * r - 127.5), e[t + 2] = 127.5 + i * (e[t + 2] * r - 127.5);
		});
	}
	breakShine(e, t) {
		let n = Math.sin(12.5 * t);
		return this.adjust(e, .95 + Math.max(.65 * n, 0), 1 + Math.min(-.55 * n, 0));
	}
	holdShine(e, t) {
		return this.adjust(e, .95 + .5 * Math.abs(Math.sin(12.5 * t)), 1);
	}
	grey(e) {
		return this.variant(e, "grey", (e) => {
			for (let t = 0; t < e.length; t += 4) {
				let n = (e[t] * .3 + e[t + 1] * .59 + e[t + 2] * .11) * .55;
				e[t] = e[t + 1] = e[t + 2] = n;
			}
		});
	}
	custom(e, t, n) {
		return this.variant(e, "c" + t, (t) => n(t, e.width, e.height));
	}
	createCanvas(e, t) {
		return this.platform.createCanvas(e, t);
	}
};
// src/player/assets.ts
function b() {
	let e = globalThis;
	if (e.KURUMAI_ASSETS) return e.KURUMAI_ASSETS;
	if (e.MAICANVAS_ASSETS) return e.MAICANVAS_ASSETS;
	try {
		return new URL(
			/* @vite-ignore */
			"./",
			import.meta.url
		).href;
	} catch {
		try {
			return new URL("./", document.baseURI).href;
		} catch {
			return "/";
		}
	}
}
var x = (e, t) => (e.endsWith("/") ? e : e + "/") + t, S = /* @__PURE__ */ new WeakMap();
function C(e, t) {
	let n = S.get(e);
	n || S.set(e, n = /* @__PURE__ */ new Map());
	let r = n.get(t);
	return r || n.set(t, r = p(e, x(t, "sfx/"))), r;
}
var w = null;
function T(e) {
	return w ||= (async () => {
		typeof FontFace < "u" && typeof document < "u" && await Promise.all([[
			"MaiInter",
			"fonts/Inter.ttf",
			{ weight: "100 900" }
		], ["ShareTechMono", "fonts/ShareTechMono-Regular.ttf"]].map(async ([t, n, r]) => {
			try {
				document.fonts.add(await E(t, x(e, n), r));
			} catch {}
		}));
	})();
}
async function E(e, t, n) {
	try {
		let r = await fetch(t);
		if (!r.ok) throw Error(`${r.status} ${t}`);
		return await new FontFace(e, await r.arrayBuffer(), n).load();
	} catch {
		return new FontFace(e, `url(${JSON.stringify(t)})`, n).load();
	}
}
async function D(e) {
	if (typeof e == "string" && !e.startsWith("blob:") && !e.startsWith("data:")) try {
		let t = await fetch(e);
		t.ok && (e = await t.blob());
	} catch {}
	if (typeof e != "string" && typeof createImageBitmap == "function") return createImageBitmap(e);
	let t = typeof e == "string" ? e : URL.createObjectURL(e);
	try {
		let e = new Image();
		return e.crossOrigin = "anonymous", e.decoding = "async", e.src = t, await e.decode(), e;
	} finally {
		typeof e != "string" && setTimeout(() => URL.revokeObjectURL(t), 1e3);
	}
}
function O(e) {
	return new Promise((t) => setTimeout(t, e));
}
async function k(e, t) {
	let n = typeof AbortController == "function" ? new AbortController() : null, r, i = new Promise((i, a) => {
		r = setTimeout(() => {
			n?.abort(), a(/* @__PURE__ */ Error(`Timed out after ${t} ms: ${e}`));
		}, t);
	});
	try {
		return await Promise.race([fetch(e, n ? { signal: n.signal } : void 0), i]);
	} finally {
		clearTimeout(r);
	}
}
function A(e, t, n) {
	let r = new Promise((n, r) => {
		if (typeof Image > "u" || typeof URL?.createObjectURL != "function") return r(/* @__PURE__ */ Error("no Image"));
		let i = new Image(), a = URL.createObjectURL(e);
		i.onload = () => n(i), i.onerror = () => {
			URL.revokeObjectURL(a), r(/* @__PURE__ */ Error(`Could not decode ${t}`));
		}, i.src = a;
	}).catch((t) => {
		if (typeof createImageBitmap == "function") return createImageBitmap(e);
		throw t;
	});
	return Promise.race([r, O(n).then(() => Promise.reject(/* @__PURE__ */ Error(`Decoding ${t} took over ${n} ms`)))]);
}
var j = /* @__PURE__ */ new Map(), M = /^(Tap|Star|Hold|Slide)Skins\//;
function N(e, t = {}) {
	if (t.name === "deluxe") {
		let n = x(e, "skin-deluxe/"), r = j.get(n);
		if (!r) {
			let i = g.filter((e) => M.test(e));
			r = Promise.all([N(e, {
				...t,
				name: "default"
			}), P(n, i, t.timeoutMs ?? 15e3)]).then(([e, t]) => e.overlay(t)), r.catch(() => j.delete(n)), j.set(n, r);
		}
		return r;
	}
	let n = x(e, "skin/"), r = j.get(n);
	if (!r) {
		let e = t.timeoutMs ?? 15e3, i = 0, a = {
			createCanvas: _.createCanvas,
			async loadImage(r) {
				try {
					let t = await k(r, e);
					if (!t.ok) throw Error(`${t.status} ${r}`);
					return await A(await t.blob(), r, e);
				} finally {
					t.onProgress?.(++i, g.length, r.slice(n.length));
				}
			}
		};
		(r = y.load(a, n, g)).catch(() => j.delete(n)), j.set(n, r);
	}
	return r;
}
function P(e, t, n) {
	let r = {
		createCanvas: _.createCanvas,
		async loadImage(e) {
			let t = await k(e, n);
			if (!t.ok) throw Error(`${t.status} ${e}`);
			return A(await t.blob(), e, n);
		}
	};
	return y.load(r, e, t);
}
function F() {
	j.clear();
}
export { N as a, m as c, f as d, u as f, C as i, o as l, b as n, T as o, r as p, D as r, O as s, F as t, c as u };
