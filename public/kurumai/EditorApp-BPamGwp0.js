import { $ as e, A as t, C as n, D as r, E as i, F as a, G as o, H as s, J as c, K as l, L as u, P as d, S as f, T as p, U as m, W as h, Z as g, a as _, at as v, d as y, et as b, f as x, g as S, i as C, it as w, l as T, m as E, n as D, o as O, p as k, q as A, r as j, rt as M, s as N, t as P, tt as ee, u as F, v as I, w as L, x as te, y as ne } from "./editor-BzRwPIK9.js";
import { f as R, i as z, o as B } from "./geom-C1thp28j.js";
// src/ui/download.ts
function V(e, t) {
	let n = URL.createObjectURL(e), r = document.createElement("a");
	r.href = n, r.download = t, r.rel = "noopener", document.body.appendChild(r), r.click(), r.remove(), setTimeout(() => URL.revokeObjectURL(n), 3e4);
}
var H = (e) => e.replace(/[\\/:*?"<>|\u0000-\u001f]+/g, "_").trim().slice(0, 80) || "chart";
function re(e = {}) {
	return new Promise((t) => {
		let n = document.createElement("input");
		n.type = "file", e.accept && (n.accept = e.accept), n.multiple = !!e.multiple, e.folder && (n.webkitdirectory = !0), n.onchange = () => t([...n.files ?? []]), n.addEventListener("cancel", () => t([])), n.click();
	});
}
// src/ui/VideoDialog.tsx
function ie({ value: e, options: t, onChange: n }) {
	return /* @__PURE__ */ r("div", {
		class: "seg",
		role: "radiogroup",
		children: t.map(([t, i]) => /* @__PURE__ */ r("button", {
			role: "radio",
			"aria-checked": t === e,
			class: t === e ? "on" : "",
			onClick: () => n(t),
			children: i
		}, String(t)))
	});
}
function ae(e) {
	let t = e.trim();
	if (!t) return null;
	let n = t.startsWith("-"), r = (n ? t.slice(1) : t).split(":");
	if (r.length === 1) {
		let e = Number(r[0]);
		return Number.isFinite(e) ? n ? -e : e : null;
	}
	if (r.length === 2) {
		let e = Number(r[0]), t = Number(r[1]);
		if (!Number.isFinite(e) || !Number.isFinite(t)) return null;
		let i = e * 60 + t;
		return n ? -i : i;
	}
	return null;
}
function oe({ store: e, min: n, max: i, from: a, to: o, onChange: s }) {
	let c = b(null), l = b(null), u = Math.max(.1, i - n), d = (e) => Math.max(0, Math.min(100, (e - n) / u * 100)), f = d(a), p = d(o), m = d(e.player.currentTime);
	w(() => {
		let t = l.current, r = e.player.compiled;
		if (!t || !r) return;
		let i = Math.max(120, Math.round(t.clientWidth || 340)), s = Math.min(devicePixelRatio || 1, 2);
		t.width = i * s, t.height = 28 * s;
		let c = Math.max(32, Math.min(120, Math.round(i / 4))), d = new Float32Array(c);
		for (let e of r.notes) {
			let t = Math.floor((e.time - n) / u * c);
			t >= 0 && t < c && d[t]++;
		}
		let f = 1;
		for (let e of d) f = Math.max(f, e);
		let p = t.getContext("2d");
		if (!p) return;
		p.clearRect(0, 0, t.width, t.height);
		let m = t.width / c, h = Math.max(1, s), g = (a - n) / u * c, _ = (o - n) / u * c;
		for (let e = 0; e < c; e++) {
			let n = d[e];
			if (!n) continue;
			let r = Math.max(s, Math.round(n / f * (t.height - 2 * s)));
			p.fillStyle = e >= g && e <= _ ? "rgba(255,255,255,0.48)" : "rgba(255,255,255,0.12)", p.fillRect(e * m, t.height - r, Math.max(s, m - h), r);
		}
	}, [
		a,
		o,
		n,
		i,
		e.version.value
	]);
	let h = (e) => {
		let t = c.current.getBoundingClientRect(), r = Math.max(0, Math.min(1, (e - t.left) / t.width));
		return Math.round((n + r * u) * 100) / 100;
	}, g = (e, t) => {
		t.preventDefault(), t.stopPropagation();
		let r = t.currentTarget;
		r.setPointerCapture(t.pointerId);
		let l = t.clientX, d = a, f = o, p = Math.min(.5, u * .05), m = (t) => {
			if (e === "from") s(Math.max(n, Math.min(f - p, h(t.clientX))), f);
			else if (e === "to") {
				let e = Math.min(i, Math.max(d + p, h(t.clientX)));
				s(d, e);
			} else {
				let e = c.current.getBoundingClientRect(), r = (t.clientX - l) / e.width * u, a = f - d, o = Math.max(n, Math.min(i - a, Math.round((d + r) * 100) / 100));
				s(o, Math.round((o + a) * 100) / 100);
			}
		}, g = () => {
			r.removeEventListener("pointermove", m), r.removeEventListener("pointerup", g), r.removeEventListener("pointercancel", g);
		};
		r.addEventListener("pointermove", m), r.addEventListener("pointerup", g), r.addEventListener("pointercancel", g);
	};
	return /* @__PURE__ */ r("div", {
		class: "vrange",
		ref: c,
		children: [
			/* @__PURE__ */ r("canvas", {
				class: "vrange-dens",
				ref: l
			}),
			/* @__PURE__ */ r("div", {
				class: "vrange-dim",
				style: {
					left: 0,
					width: f + "%"
				}
			}),
			/* @__PURE__ */ r("div", {
				class: "vrange-dim",
				style: {
					left: p + "%",
					right: 0
				}
			}),
			/* @__PURE__ */ r("div", {
				class: "vrange-cur",
				style: { left: m + "%" }
			}),
			/* @__PURE__ */ r("div", {
				class: "vrange-band",
				style: {
					left: f + "%",
					width: Math.max(1, p - f) + "%"
				},
				onPointerDown: (e) => g("band", e)
			}),
			/* @__PURE__ */ r("button", {
				type: "button",
				class: "vrange-handle",
				style: { left: f + "%" },
				"aria-label": t("start"),
				onPointerDown: (e) => g("from", e)
			}),
			/* @__PURE__ */ r("button", {
				type: "button",
				class: "vrange-handle",
				style: { left: p + "%" },
				"aria-label": t("end"),
				onPointerDown: (e) => g("to", e)
			})
		]
	});
}
function se({ host: e, store: n, onClose: i }) {
	let a = n.player, o = a.startTime, s = a.duration, c = a.loopStart !== null && a.loopEnd !== null && a.loopEnd > a.loopStart, [l, u] = M(1080), [d, f] = M(60), [m, h] = M(!0), [g, _] = M(o), [v, y] = M(s), [x, C] = M(null), [w, T] = M(null), [E, D] = M(null), [O, k] = M(""), A = b(null), j = (e, t) => {
		let n = Math.max(o, Math.min(s - .1, e)), r = Math.min(s, Math.max(n + .1, t));
		_(n), y(r), C(null), T(null);
	}, N = (e) => {
		let t = ae(e);
		t === null ? C(null) : j(t, v);
	}, P = (e) => {
		let t = ae(e);
		t === null ? T(null) : j(g, t);
	}, ee = async () => {
		k(""), D(0);
		let r = new AbortController();
		A.current = r;
		try {
			let o = await e.recordVideo({
				from: g,
				to: v,
				size: l,
				fps: d,
				audio: m,
				signal: r.signal,
				onProgress: D
			});
			V(o, `${H(a.data.title)}.${o.type.includes("mp4") ? "mp4" : "webm"}`), n.notify(t("done")), i();
		} catch (e) {
			e.name !== "AbortError" && k(String(e.message ?? e)), D(null);
		}
	}, F = () => {
		A.current?.abort(), E === null && i();
	}, I = Math.max(0, v - g), L = Math.abs(g - o) < .05 && Math.abs(v - s) < .05, ne = c && Math.abs(g - a.loopStart) < .05 && Math.abs(v - a.loopEnd) < .05, R = Math.abs(g - a.currentTime) < .05 && Math.abs(v - s) < .05;
	return /* @__PURE__ */ r(te, {
		title: t("recordVideo"),
		onClose: F,
		children: /* @__PURE__ */ r("div", {
			class: "col vdlg",
			children: [
				/* @__PURE__ */ r("div", {
					class: "setting",
					children: [/* @__PURE__ */ r("label", { children: t("resolution") }), /* @__PURE__ */ r(ie, {
						value: l,
						options: [
							[720, "720p"],
							[1080, "1080p"],
							[1440, "1440p"],
							[2160, "4K"]
						],
						onChange: u
					})]
				}),
				/* @__PURE__ */ r("div", {
					class: "setting",
					children: [/* @__PURE__ */ r("label", { children: t("fps") }), /* @__PURE__ */ r(ie, {
						value: d,
						options: [
							[30, "30"],
							[60, "60"],
							[120, "120"]
						],
						onChange: f
					})]
				}),
				/* @__PURE__ */ r("div", {
					class: "vrange-sec",
					children: [
						/* @__PURE__ */ r("div", {
							class: "vrange-head",
							children: [/* @__PURE__ */ r("span", { children: t("duration") }), /* @__PURE__ */ r("div", {
								class: "row",
								style: { gap: "2px" },
								children: [
									/* @__PURE__ */ r("button", {
										class: "chip sm" + (L ? " on" : ""),
										onClick: () => j(o, s),
										children: t("selectAll")
									}),
									/* @__PURE__ */ r("button", {
										class: "chip sm" + (R ? " on" : ""),
										onClick: () => j(a.currentTime, s),
										children: [t("start"), " ▸"]
									}),
									c && /* @__PURE__ */ r("button", {
										class: "chip sm" + (ne ? " on" : ""),
										onClick: () => j(a.loopStart, a.loopEnd),
										children: t("loop")
									})
								]
							})]
						}),
						/* @__PURE__ */ r(oe, {
							store: n,
							min: o,
							max: s,
							from: g,
							to: v,
							onChange: j
						}),
						/* @__PURE__ */ r("div", {
							class: "vrange-inputs",
							children: [
								/* @__PURE__ */ r("input", {
									class: "vrange-in mono",
									"aria-label": t("start"),
									value: x ?? S(g, !0),
									onInput: (e) => C(e.target.value),
									onBlur: (e) => N(e.target.value),
									onKeyDown: (e) => {
										e.stopPropagation(), e.key === "Enter" && N(e.target.value);
									}
								}),
								/* @__PURE__ */ r("span", {
									class: "muted sm mono",
									children: [I.toFixed(1), "s"]
								}),
								/* @__PURE__ */ r("input", {
									class: "vrange-in mono",
									"aria-label": t("end"),
									value: w ?? S(v, !0),
									onInput: (e) => T(e.target.value),
									onBlur: (e) => P(e.target.value),
									onKeyDown: (e) => {
										e.stopPropagation(), e.key === "Enter" && P(e.target.value);
									}
								})
							]
						})
					]
				}),
				/* @__PURE__ */ r(p, {
					label: t("sfx") + " / " + t("music"),
					on: m,
					onChange: h
				}),
				/* @__PURE__ */ r("div", {
					class: "vrange-meta muted sm mono",
					children: [
						l,
						"×",
						l,
						" · ",
						d,
						" fps · ",
						Math.ceil(I * d),
						" frames"
					]
				}),
				E !== null && /* @__PURE__ */ r("div", {
					class: "col",
					style: { gap: "6px" },
					children: [/* @__PURE__ */ r("div", {
						class: "progress",
						role: "progressbar",
						"aria-valuenow": Math.round(E * 100),
						"aria-valuemin": 0,
						"aria-valuemax": 100,
						children: /* @__PURE__ */ r("div", { style: { width: `${E * 100}%` } })
					}), /* @__PURE__ */ r("span", {
						class: "muted sm",
						children: [
							t("recording"),
							" ",
							Math.round(E * 100),
							"%"
						]
					})]
				}),
				O && /* @__PURE__ */ r("span", {
					style: {
						color: "var(--red)",
						fontSize: "13px"
					},
					children: O
				}),
				/* @__PURE__ */ r("div", {
					class: "row",
					style: {
						gap: "8px",
						justifyContent: "flex-end",
						marginTop: "4px"
					},
					children: [/* @__PURE__ */ r("button", {
						class: "btn",
						onClick: F,
						children: t("cancel")
					}), /* @__PURE__ */ r("button", {
						class: "btn primary",
						disabled: E !== null,
						onClick: ee,
						children: t("start")
					})]
				})
			]
		})
	});
}
// src/editor/ring.ts
var U = [
	...[
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8
	].map((e) => "A" + e),
	...[
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8
	].map((e) => "B" + e),
	"C",
	...[
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8
	].map((e) => "D" + e),
	...[
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8
	].map((e) => "E" + e)
];
function W(e, t) {
	return ((Math.round((5 - 8 * Math.atan2(t, e) / Math.PI) / 2) - 1) % 8 + 8) % 8 + 1;
}
function ce(e, t) {
	if (Math.hypot(e, t) < .9) return "C";
	let n = "C", r = 1e400;
	for (let i of U) {
		let [a, o] = R(i), s = Math.hypot(a - e, o - t) * (i === "C" ? 1.4 : 1);
		s < r && (r = s, n = i);
	}
	return n;
}
var le = [
	"-",
	"^",
	">",
	"<",
	"v",
	"p",
	"q",
	"pp",
	"qq",
	"s",
	"z",
	"w"
];
function ue(e, t) {
	let n = [], r = (r, i) => {
		let a = `${e}${r}${i.join("")}`;
		if (r === "w") {
			if ((t - e + 8) % 8 != 4) return;
			let o = B(e), s = B(t);
			n.push({
				shape: r,
				keys: i,
				code: a,
				path: [o, s],
				score: 0
			});
		} else try {
			let e = s([a]);
			n.push({
				shape: r,
				keys: i,
				code: a,
				path: e.arrowPoses.map((e) => [e.x, e.y]),
				score: 0
			});
		} catch {}
	};
	for (let e of le) r(e, [t]);
	for (let n of [(e + 1) % 8 + 1, (e + 5) % 8 + 1]) n !== t && r("V", [n, t]);
	return n;
}
function de(e, t) {
	if (e.length < 2) return e.slice();
	let n = [0];
	for (let t = 1; t < e.length; t++) n.push(n[t - 1] + Math.hypot(e[t][0] - e[t - 1][0], e[t][1] - e[t - 1][1]));
	let r = n[n.length - 1] || 1, i = [], a = 1;
	for (let o = 0; o < t; o++) {
		let s = r * o / (t - 1);
		for (; a < n.length - 1 && n[a] < s;) a++;
		let c = (s - n[a - 1]) / (n[a] - n[a - 1] || 1);
		i.push([e[a - 1][0] + (e[a][0] - e[a - 1][0]) * c, e[a - 1][1] + (e[a][1] - e[a - 1][1]) * c]);
	}
	return i;
}
function et(e, t) {
	let n = de(e, 32);
	for (let e of t) {
		let t = de(e.path, 32), r = 0;
		for (let e = 0; e < 32; e++) r += Math.hypot(n[e][0] - t[e][0], n[e][1] - t[e][1]);
		e.score = r / 32 + (e.shape === "w" ? .35 : 0);
	}
	return t.sort((e, t) => e.score - t.score);
}
// src/ui/editor/Panels.tsx
function G(e) {
	let [, t] = M(0);
	w(() => {
		let n = () => t((e) => e + 1);
		return e.addEventListener("change", n), e.addEventListener("select", n), () => {
			e.removeEventListener("change", n), e.removeEventListener("select", n);
		};
	}, [e]);
}
function K(e) {
	let t = Math.floor(c(e)), n = o(e.n - t * e.d, e.d);
	return n.n === 0 ? `${t + 1}` : `${t + 1} + ${l(n)}`;
}
var q = {
	tap: "tap",
	hold: "hold",
	slide: "slide",
	touch: "touch",
	touchHold: "touchHold"
};
function tt({ editor: e, store: n }) {
	G(e);
	let a = e.selectedNotes();
	if (!a.length) return /* @__PURE__ */ r(ot, { editor: e });
	let s = a.length === 1 ? a[0] : null, c = new Set(a.map((e) => e.note.kind)), l = (e) => a.every((t) => j(t.note, e)), u = a.map((e) => e.id), d = o(1, e.divisor);
	return /* @__PURE__ */ r("div", {
		class: "panel",
		children: [
			/* @__PURE__ */ r("div", {
				class: "insp-hero",
				children: [
					/* @__PURE__ */ r("div", {
						class: "insp-hero-icon",
						children: /* @__PURE__ */ r(i, {
							name: s ? s.note.kind === "touchHold" ? "touchhold" : s.note.kind : "select",
							size: 18
						})
					}),
					/* @__PURE__ */ r("div", {
						class: "insp-hero-main",
						children: [/* @__PURE__ */ r("b", {
							class: "insp-hero-title",
							children: s ? t(q[s.note.kind]) : `${a.length} ${t("selected")}`
						}), /* @__PURE__ */ r("span", {
							class: "muted mono sm",
							children: s ? `${K(s.pos)} · ${S(e.timeOf(s.pos), !0)}` : [...c].map((e) => t(q[e])).join(" / ")
						})]
					}),
					/* @__PURE__ */ r("button", {
						type: "button",
						class: "btn icon sm",
						title: t("play"),
						onClick: () => n.player.seek(e.timeOf(a[0].pos) - .5),
						children: /* @__PURE__ */ r(i, {
							name: "play",
							size: 14
						})
					})
				]
			}),
			s && /* @__PURE__ */ r(nt, {
				editor: e,
				id: s.id,
				note: s.note
			}, s.id),
			/* @__PURE__ */ r("div", {
				class: "card",
				children: [
					/* @__PURE__ */ r("h3", { children: t("position") }),
					/* @__PURE__ */ r("div", {
						class: "row",
						style: { gap: "6px" },
						children: [
							/* @__PURE__ */ r("button", {
								class: "btn sm",
								onClick: () => e.move(u, o(-d.n, d.d)),
								title: "Alt+←",
								children: [
									/* @__PURE__ */ r(i, {
										name: "left",
										size: 16
									}),
									" 1/",
									e.divisor
								]
							}),
							/* @__PURE__ */ r("button", {
								class: "btn sm",
								onClick: () => e.move(u, d),
								title: "Alt+→",
								children: [
									"1/",
									e.divisor,
									" ",
									/* @__PURE__ */ r(i, {
										name: "right",
										size: 16
									})
								]
							}),
							/* @__PURE__ */ r("span", { class: "grow" }),
							/* @__PURE__ */ r("button", {
								class: "btn sm",
								onClick: () => n.player.seek(e.timeOf(a[0].pos) - .5),
								children: /* @__PURE__ */ r(i, {
									name: "play",
									size: 14
								})
							})
						]
					}),
					s && (s.note.kind === "touch" || s.note.kind === "touchHold") ? /* @__PURE__ */ r("label", {
						class: "field",
						children: [/* @__PURE__ */ r("span", { children: t("sensor") }), /* @__PURE__ */ r("select", {
							class: "input",
							value: s.note.sensor,
							onChange: (t) => e.update(u, (e) => {
								(e.kind === "touch" || e.kind === "touchHold") && (e.sensor = t.target.value);
							}, "Sensor"),
							children: U.map((e) => /* @__PURE__ */ r("option", {
								value: e,
								children: e
							}))
						})]
					}) : s && /* @__PURE__ */ r("div", {
						class: "field",
						children: [/* @__PURE__ */ r("span", { children: t("key") }), /* @__PURE__ */ r("div", {
							class: "keys8",
							children: [
								1,
								2,
								3,
								4,
								5,
								6,
								7,
								8
							].map((t) => /* @__PURE__ */ r("button", {
								class: "key" in s.note && s.note.key === t ? "on" : "",
								onClick: () => e.update(u, (e) => {
									"key" in e && (e.key = t);
								}, "Button"),
								children: t
							}))
						})]
					})
				]
			}),
			a.some((e) => e.note.kind === "hold" || e.note.kind === "touchHold" || e.note.kind === "slide") && /* @__PURE__ */ r("div", {
				class: "card",
				children: [/* @__PURE__ */ r("h3", { children: t("length") }), /* @__PURE__ */ r(at, {
					value: rt(a.find((e) => e.note.kind !== "tap" && e.note.kind !== "touch").note),
					onChange: (t) => e.update(u, (e) => it(e, t), "Length")
				})]
			}),
			c.has("slide") && (() => {
				let o = a.find((e) => e.note.kind === "slide"), s = o.note, c = rt(s), l = 60 / (n.player.compiled?.timing.bpmAt(e.timeOf(o.pos)) || 120), d = (t) => e.update(u, (e) => {
					if (e.kind === "slide") for (let n of e.paths) {
						let e = n.segments[n.segments.length - 1], r = e.dur ? { ...e.dur } : {
							div: 4,
							num: 1
						};
						t === void 0 ? delete r.wait : r.wait = Math.max(0, Math.round(t * 1e3) / 1e3), e.dur = r;
					}
				}, "Slide delay"), f = (t) => e.update(u, (e) => {
					e.kind === "slide" && (e.head = t);
				}, "Slide head"), p = c?.wait, m = [
					{
						lbl: t("slideWaitDefault"),
						w: void 0
					},
					{
						lbl: "0",
						w: 0
					},
					{
						lbl: "½",
						w: l * .5
					},
					{
						lbl: "1.5",
						w: l * 1.5
					},
					{
						lbl: "2",
						w: l * 2
					}
				];
				return /* @__PURE__ */ r("div", {
					class: "card",
					children: [
						/* @__PURE__ */ r("h3", { children: t("slideWait") }),
						/* @__PURE__ */ r("div", {
							class: "row",
							style: {
								gap: "4px",
								flexWrap: "wrap"
							},
							children: m.map((e) => {
								let t = e.w === void 0 ? p === void 0 : p !== void 0 && Math.abs(p - e.w) < .005;
								return /* @__PURE__ */ r("button", {
									type: "button",
									class: "btn sm" + (t ? " fill" : ""),
									onClick: () => d(e.w),
									children: e.lbl
								}, e.lbl);
							})
						}),
						/* @__PURE__ */ r("div", {
							class: "row",
							style: { gap: "6px" },
							children: [
								/* @__PURE__ */ r("input", {
									class: "input mono",
									type: "number",
									step: "0.05",
									min: "0",
									placeholder: `${l.toFixed(2)}`,
									value: p === void 0 ? "" : p,
									style: { width: "96px" },
									onChange: (e) => {
										let t = e.target.value.trim();
										if (!t) d(void 0);
										else {
											let e = parseFloat(t);
											Number.isFinite(e) && e >= 0 && d(e);
										}
									},
									onKeyDown: (e) => e.stopPropagation()
								}),
								/* @__PURE__ */ r("span", {
									class: "muted sm",
									children: "s"
								}),
								/* @__PURE__ */ r("span", { class: "grow" }),
								/* @__PURE__ */ r("button", {
									type: "button",
									class: "btn icon sm",
									"aria-label": "−0.05s",
									onClick: () => d(Math.max(0, (p ?? l) - .05)),
									children: /* @__PURE__ */ r(i, {
										name: "minus",
										size: 14
									})
								}),
								/* @__PURE__ */ r("button", {
									type: "button",
									class: "btn icon sm",
									"aria-label": "+0.05s",
									onClick: () => d((p ?? l) + .05),
									children: /* @__PURE__ */ r(i, {
										name: "plus",
										size: 14
									})
								})
							]
						}),
						/* @__PURE__ */ r("div", {
							class: "field",
							style: { marginTop: "4px" },
							children: [/* @__PURE__ */ r("span", { children: t("head") }), /* @__PURE__ */ r("div", {
								class: "seg",
								style: {
									display: "flex",
									width: "100%",
									background: "var(--s2)",
									padding: "3px",
									borderRadius: "10px",
									gap: "2px"
								},
								children: [
									["star", t("slideHeadStar")],
									["tap", t("slideHeadTap")],
									["none", t("slideHeadNone")],
									["sudden", t("slideHeadSudden")]
								].map(([e, t]) => /* @__PURE__ */ r("button", {
									type: "button",
									class: s.head === e ? "on" : "",
									style: {
										flex: 1,
										minWidth: 0,
										padding: "0 4px",
										fontSize: "11.5px"
									},
									onClick: () => f(e),
									children: t
								}, e))
							})]
						})
					]
				});
			})(),
			/* @__PURE__ */ r("div", {
				class: "card",
				children: [
					/* @__PURE__ */ r("h3", { children: t("more") }),
					/* @__PURE__ */ r(p, {
						label: "Break",
						on: l("break"),
						onChange: () => e.toggleFlag("break", u)
					}),
					/* @__PURE__ */ r(p, {
						label: "EX",
						on: l("ex"),
						onChange: () => e.toggleFlag("ex", u)
					}),
					c.has("tap") && /* @__PURE__ */ r(p, {
						label: t("star"),
						on: l("star"),
						onChange: () => e.toggleFlag("star", u)
					}),
					(c.has("touch") || c.has("touchHold")) && /* @__PURE__ */ r(p, {
						label: t("firework"),
						on: l("firework"),
						onChange: () => e.toggleFlag("firework", u)
					}),
					/* @__PURE__ */ r(p, {
						label: t("mine"),
						on: l("mine"),
						onChange: () => e.toggleFlag("mine", u)
					})
				]
			}),
			/* @__PURE__ */ r("div", {
				class: "grid2",
				children: [
					/* @__PURE__ */ r("button", {
						class: "btn",
						onClick: () => e.mirror("lr"),
						children: [
							/* @__PURE__ */ r(i, {
								name: "mirror",
								size: 16
							}),
							" ",
							t("mirrorLR")
						]
					}),
					/* @__PURE__ */ r("button", {
						class: "btn",
						onClick: () => e.mirror("ud"),
						children: [
							/* @__PURE__ */ r(i, {
								name: "mirror",
								size: 16,
								style: { transform: "rotate(90deg)" }
							}),
							" ",
							t("mirrorUD")
						]
					}),
					/* @__PURE__ */ r("button", {
						class: "btn",
						onClick: () => e.rotate(-1),
						children: [
							/* @__PURE__ */ r(i, {
								name: "rotate",
								size: 16,
								style: { transform: "scaleX(-1)" }
							}),
							" ",
							t("rotate"),
							" −45°"
						]
					}),
					/* @__PURE__ */ r("button", {
						class: "btn",
						onClick: () => e.rotate(1),
						children: [
							/* @__PURE__ */ r(i, {
								name: "rotate",
								size: 16
							}),
							" ",
							t("rotate"),
							" +45°"
						]
					}),
					/* @__PURE__ */ r("button", {
						class: "btn",
						onClick: () => e.copy(),
						children: [
							/* @__PURE__ */ r(i, {
								name: "copy",
								size: 16
							}),
							" ",
							t("copy")
						]
					}),
					/* @__PURE__ */ r("button", {
						class: "btn",
						onClick: () => e.remove(),
						style: { color: "var(--red)" },
						children: [
							/* @__PURE__ */ r(i, {
								name: "trash",
								size: 16
							}),
							" ",
							t("delete")
						]
					})
				]
			})
		]
	});
}
function nt({ editor: e, id: t, note: n }) {
	let i = N(n), [a, o] = M(i), [s, c] = M("");
	w(() => {
		o(i), c("");
	}, [i]);
	let l = () => {
		if (a === i) return;
		let n = [], r = d(a.trim(), (e, t) => t !== "warning" && n.push(e));
		!r || n.length ? c(n[0] ?? "Invalid") : e.update([t], () => r, "Edit note");
	};
	return /* @__PURE__ */ r("label", {
		class: "field",
		children: [
			/* @__PURE__ */ r("span", { children: "simai" }),
			/* @__PURE__ */ r("input", {
				class: "input mono",
				value: a,
				spellcheck: !1,
				onInput: (e) => o(e.target.value),
				onKeyDown: (e) => {
					e.stopPropagation(), e.key === "Enter" && l(), e.key === "Escape" && o(i);
				},
				onBlur: l
			}),
			s && /* @__PURE__ */ r("span", {
				style: {
					color: "var(--red)",
					fontSize: "12px"
				},
				children: s
			})
		]
	});
}
function rt(e) {
	if (e.kind === "hold" || e.kind === "touchHold") return e.dur;
	if (e.kind === "slide") return e.paths[0]?.segments[e.paths[0].segments.length - 1]?.dur;
}
function it(e, t) {
	if ((e.kind === "hold" || e.kind === "touchHold") && (e.dur = { ...t }), e.kind === "slide") for (let n of e.paths) n.segments.forEach((e) => delete e.dur), n.segments[n.segments.length - 1].dur = {
		...t,
		wait: n.segments[n.segments.length - 1].dur?.wait
	}, n.segments[n.segments.length - 1].dur.wait === void 0 && delete n.segments[n.segments.length - 1].dur.wait;
}
function at({ value: e, onChange: t }) {
	let n = e?.sec !== void 0 && e.div === void 0, a = e?.div ?? 4, o = e?.num ?? 1;
	if (n) return /* @__PURE__ */ r("div", {
		class: "row",
		style: { gap: "6px" },
		children: [
			/* @__PURE__ */ r("input", {
				class: "input mono",
				type: "number",
				step: "0.05",
				min: "0",
				value: e.sec,
				style: { width: "96px" },
				onChange: (n) => t({
					...e,
					sec: +n.target.value
				}),
				onKeyDown: (e) => e.stopPropagation()
			}),
			/* @__PURE__ */ r("span", {
				class: "muted",
				children: "s"
			}),
			/* @__PURE__ */ r("button", {
				class: "btn sm",
				onClick: () => t({
					div: 4,
					num: 1
				}),
				children: "[4:1]"
			})
		]
	});
	let s = (n, r) => t({
		...e,
		div: Math.max(1, n),
		num: Math.max(0, r),
		sec: void 0,
		bpm: e?.bpm
	});
	return /* @__PURE__ */ r("div", {
		class: "row",
		style: { gap: "8px" },
		children: [
			/* @__PURE__ */ r("div", {
				class: "dur",
				title: "[divisor : count]",
				children: [
					/* @__PURE__ */ r("input", {
						type: "number",
						min: "1",
						value: a,
						"aria-label": "divisor",
						onChange: (e) => s(+e.target.value, o),
						onKeyDown: (e) => e.stopPropagation()
					}),
					/* @__PURE__ */ r("span", { children: ":" }),
					/* @__PURE__ */ r("input", {
						type: "number",
						min: "0",
						value: o,
						"aria-label": "count",
						onChange: (e) => s(a, +e.target.value),
						onKeyDown: (e) => e.stopPropagation()
					})
				]
			}),
			/* @__PURE__ */ r("span", { class: "grow" }),
			/* @__PURE__ */ r("button", {
				class: "btn icon sm fill",
				"aria-label": "−",
				onClick: () => s(a, Math.max(0, o - 1)),
				children: /* @__PURE__ */ r(i, {
					name: "minus",
					size: 14
				})
			}),
			/* @__PURE__ */ r("button", {
				class: "btn icon sm fill",
				"aria-label": "+",
				onClick: () => s(a, o + 1),
				children: /* @__PURE__ */ r(i, {
					name: "plus",
					size: 14
				})
			})
		]
	});
}
function ot({ editor: e }) {
	let n = e.flags, i = (t, r) => {
		e.flags = {
			...n,
			[t]: r
		}, e.dispatchEvent(new Event("select"));
	};
	return /* @__PURE__ */ r("div", {
		class: "panel",
		children: [
			/* @__PURE__ */ r("p", {
				class: "muted",
				style: { margin: 0 },
				children: t("noSelection")
			}),
			/* @__PURE__ */ r("div", {
				class: "card",
				children: [
					/* @__PURE__ */ r("h3", { children: t("length") }),
					/* @__PURE__ */ r("div", {
						class: "dur-row",
						children: [/* @__PURE__ */ r("span", {
							class: "dur-row-lbl",
							children: t("hold")
						}), /* @__PURE__ */ r("div", {
							class: "grow",
							children: /* @__PURE__ */ r(at, {
								value: e.holdLen,
								onChange: (t) => {
									e.holdLen = t, e.dispatchEvent(new Event("select"));
								}
							})
						})]
					}),
					/* @__PURE__ */ r("div", {
						class: "dur-row",
						children: [/* @__PURE__ */ r("span", {
							class: "dur-row-lbl",
							children: t("slide")
						}), /* @__PURE__ */ r("div", {
							class: "grow",
							children: /* @__PURE__ */ r(at, {
								value: e.slideLen,
								onChange: (t) => {
									e.slideLen = t, e.dispatchEvent(new Event("select"));
								}
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ r("div", {
				class: "card",
				children: [
					/* @__PURE__ */ r("h3", { children: t("more") }),
					/* @__PURE__ */ r(p, {
						label: "Break (B)",
						on: n.break,
						onChange: (e) => i("break", e)
					}),
					/* @__PURE__ */ r(p, {
						label: "EX (X)",
						on: n.ex,
						onChange: (e) => i("ex", e)
					}),
					/* @__PURE__ */ r(p, {
						label: `${t("star")} ($)`,
						on: n.star,
						onChange: (e) => i("star", e)
					}),
					/* @__PURE__ */ r(p, {
						label: `${t("firework")} (F)`,
						on: n.firework,
						onChange: (e) => i("firework", e)
					})
				]
			}),
			/* @__PURE__ */ r(st, {})
		]
	});
}
function st() {
	let e = [
		["1–8", `${t("tap")} / ${t("slide")}`],
		["Q W E R T Y", t("tools")],
		["B X F", "Break / EX / " + t("firework")],
		["Space", `${t("play")} / ${t("pause")}`],
		["P", t("testPlay")],
		["← →", t("divisor")],
		["↑ ↓", t("notes")],
		["Alt + ← →", t("position")],
		["[ ]", t("divisor")],
		["M / Shift+M", `${t("mirrorLR")} / ${t("mirrorUD")}`],
		["< >", t("rotate")],
		["Ctrl+Z / Y", `${t("undo")} / ${t("redo")}`],
		["Ctrl+C / X / V", `${t("copy")} / ${t("cut")} / ${t("paste")}`],
		["Del", t("delete")]
	];
	return /* @__PURE__ */ r("div", {
		class: "card",
		children: [/* @__PURE__ */ r("h3", { children: t("shortcuts") }), /* @__PURE__ */ r("div", {
			class: "kbd-list",
			children: e.map(([e, t]) => /* @__PURE__ */ r("div", {
				class: "kbd-row",
				children: [/* @__PURE__ */ r("span", { children: t }), /* @__PURE__ */ r("kbd", { children: e })]
			}, e))
		})]
	});
}
function J(e, t) {
	let n = o(0), r = 4, i = 0;
	for (let a = 0; a < t && a < e.length; a++) {
		let t = e[a];
		if (t === "{" && i === 0) {
			let t = e.indexOf("}", a);
			if (t > 0) {
				let n = e.slice(a + 1, t);
				r = n.startsWith("#") ? r : Math.max(1, parseInt(n) || r), a = t;
			}
		} else t === "[" || t === "(" ? i++ : t === "]" || t === ")" ? i = Math.max(0, i - 1) : t === "," && i === 0 && (n = m(n, o(1, r)));
	}
	return n;
}
function Y({ editor: e, store: n }) {
	G(e);
	let a = b(null), [o, s] = M(null), c = b(void 0), l = o ?? e.text, u = [...e.diagnostics.map((e) => ({
		sev: e.severity,
		msg: e.message,
		start: e.start,
		end: e.end
	})), ...(n.player.compiled?.problems ?? []).map((e) => ({
		sev: "warning",
		msg: e.message,
		start: -1,
		end: -1,
		group: e.groupId
	}))], d = (t) => {
		clearTimeout(c.current), e.setText(t), s(null);
	}, f = () => {
		let t = a.current;
		if (!t || o !== null) return;
		let r = J(t.value, t.selectionStart);
		n.player.seek(e.timeOf(r));
	};
	return /* @__PURE__ */ r("div", {
		class: "panel",
		style: { gap: "8px" },
		children: [
			/* @__PURE__ */ r(ct, {
				editor: e,
				store: n
			}),
			/* @__PURE__ */ r("textarea", {
				ref: a,
				class: "code",
				spellcheck: !1,
				value: l,
				onInput: (e) => {
					let t = e.target.value;
					s(t), clearTimeout(c.current), c.current = setTimeout(() => d(t), 600);
				},
				onBlur: () => o !== null && d(o),
				onClick: f,
				onKeyUp: (e) => (e.key.startsWith("Arrow") || e.key === "Home" || e.key === "End") && f(),
				onKeyDown: (e) => e.stopPropagation()
			}),
			/* @__PURE__ */ r("div", {
				class: "col",
				style: {
					gap: "2px",
					maxHeight: "160px",
					overflow: "auto",
					flex: "none"
				},
				children: u.length ? u.slice(0, 100).map((t) => /* @__PURE__ */ r("button", {
					class: "diag",
					onClick: () => {
						let r = a.current;
						if (r && t.start >= 0) r.focus(), r.setSelectionRange(t.start, Math.max(t.start + 1, t.end));
						else if ("group" in t) {
							let r = e.group(t.group);
							r && (e.select(r.notes.map((e, t) => `${r.id}:${t}`)), n.player.seek(e.timeOf(r.pos) - .3));
						}
					},
					children: [/* @__PURE__ */ r(i, {
						name: t.sev === "error" ? "x" : "warn",
						style: { color: t.sev === "error" ? "var(--red)" : "#f5c542" }
					}), /* @__PURE__ */ r("span", { children: t.msg })]
				})) : /* @__PURE__ */ r("span", {
					class: "muted sm row",
					style: { gap: "6px" },
					children: [
						/* @__PURE__ */ r(i, {
							name: "check",
							size: 14
						}),
						" ",
						t("noProblems")
					]
				})
			})
		]
	});
}
function ct({ editor: e, store: n }) {
	let [o, s] = M(""), [c, l] = M(""), u = () => {
		let t = o.trim();
		if (!t) return;
		let r = [], i = a(t, (e, t) => t !== "warning" && r.push(e));
		r.length || !i.length ? l(r[0] ?? "Invalid") : (e.addNotes(e.snap(n.player.currentTime), i, "Insert"), s(""), l(""));
	};
	return /* @__PURE__ */ r("div", {
		class: "col",
		style: {
			gap: "4px",
			flex: "none"
		},
		children: [/* @__PURE__ */ r("div", {
			class: "row",
			style: { gap: "6px" },
			children: [/* @__PURE__ */ r("input", {
				class: "input mono grow",
				placeholder: t("quickInput"),
				value: o,
				spellcheck: !1,
				onInput: (e) => {
					s(e.target.value), l("");
				},
				onKeyDown: (e) => {
					e.stopPropagation(), e.key === "Enter" && u();
				}
			}), /* @__PURE__ */ r("button", {
				class: "btn",
				onClick: u,
				"aria-label": t("apply"),
				children: /* @__PURE__ */ r(i, {
					name: "plus",
					size: 16
				})
			})]
		}), c && /* @__PURE__ */ r("span", {
			style: {
				color: "var(--red)",
				fontSize: "12px"
			},
			children: c
		})]
	});
}
function lt({ editor: e, store: n, files: a, onReplaceMedia: o }) {
	G(e);
	let s = n.player;
	n.version.value;
	let c = s.difficulty, l = (e) => u(s.data.fields, e) ?? "", d = s.compiled?.totals, f = (e, t, n = "text") => /* @__PURE__ */ r("label", {
		class: "field",
		children: [/* @__PURE__ */ r("span", { children: e }), n === "number" ? /* @__PURE__ */ r("input", {
			class: "input",
			type: "number",
			step: "0.001",
			value: l(t),
			onChange: (e) => s.setField(t, e.target.value),
			onKeyDown: (e) => e.stopPropagation()
		}) : /* @__PURE__ */ r("input", {
			class: "input",
			type: "text",
			value: l(t),
			onChange: (e) => s.setField(t, e.target.value),
			onKeyDown: (e) => e.stopPropagation()
		})]
	}), [p, m] = M(null);
	return w(() => {
		if (!a?.background) return m(null);
		let e = URL.createObjectURL(a.background);
		return m(e), () => URL.revokeObjectURL(e);
	}, [a?.background]), /* @__PURE__ */ r("div", {
		class: "panel",
		children: [
			/* @__PURE__ */ r("div", {
				class: "info-hero",
				children: [/* @__PURE__ */ r("button", {
					type: "button",
					class: "info-jacket",
					title: t("bgFile"),
					onClick: () => void o("background"),
					children: p ? /* @__PURE__ */ r("img", {
						src: p,
						alt: ""
					}) : /* @__PURE__ */ r(i, {
						name: "image",
						size: 20
					})
				}), /* @__PURE__ */ r("div", {
					class: "info-hero-meta",
					children: [
						/* @__PURE__ */ r("div", {
							class: "info-hero-title",
							children: l("title") || t("untitled")
						}),
						/* @__PURE__ */ r("div", {
							class: "muted sm",
							style: {
								overflow: "hidden",
								textOverflow: "ellipsis",
								whiteSpace: "nowrap"
							},
							children: l("artist") || "—"
						}),
						/* @__PURE__ */ r("div", {
							class: "info-hero-tags",
							children: [/* @__PURE__ */ r("span", {
								class: "stg-chip",
								children: [
									I[c] ?? c,
									" ",
									l(`lv_${c}`)
								]
							}), d && /* @__PURE__ */ r("span", {
								class: "stg-chip mono",
								children: [d.all, " notes"]
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ r("div", {
				class: "card",
				children: [
					/* @__PURE__ */ r("h3", { children: t("metadata") }),
					f(t("title"), "title"),
					f(t("artist"), "artist"),
					/* @__PURE__ */ r("div", {
						class: "grid2",
						children: [f(`${t("level")} (${I[c] ?? c})`, `lv_${c}`), f(t("designer"), `des_${c}`)]
					}),
					f(t("first"), "first", "number")
				]
			}),
			d && /* @__PURE__ */ r("div", {
				class: "card",
				children: [/* @__PURE__ */ r("h3", { children: t("noteCount") }), /* @__PURE__ */ r("div", {
					class: "stats",
					children: [
						/* @__PURE__ */ r("div", {
							class: "stat",
							children: [/* @__PURE__ */ r("b", { children: d.all }), /* @__PURE__ */ r("span", { children: "Total" })]
						}),
						/* @__PURE__ */ r("div", {
							class: "stat",
							children: [/* @__PURE__ */ r("b", { children: d.tap }), /* @__PURE__ */ r("span", { children: "Tap" })]
						}),
						/* @__PURE__ */ r("div", {
							class: "stat",
							children: [/* @__PURE__ */ r("b", { children: d.hold }), /* @__PURE__ */ r("span", { children: "Hold" })]
						}),
						/* @__PURE__ */ r("div", {
							class: "stat",
							children: [/* @__PURE__ */ r("b", { children: d.slide }), /* @__PURE__ */ r("span", { children: "Slide" })]
						}),
						/* @__PURE__ */ r("div", {
							class: "stat",
							children: [/* @__PURE__ */ r("b", { children: d.touch }), /* @__PURE__ */ r("span", { children: "Touch" })]
						}),
						/* @__PURE__ */ r("div", {
							class: "stat",
							children: [/* @__PURE__ */ r("b", { children: d.break }), /* @__PURE__ */ r("span", { children: "Break" })]
						})
					]
				})]
			}),
			/* @__PURE__ */ r(ut, {
				editor: e,
				store: n
			}),
			/* @__PURE__ */ r("div", {
				class: "card",
				children: [
					/* @__PURE__ */ r("h3", { children: t("media") }),
					/* @__PURE__ */ r(rn, {
						kind: "audio",
						file: a?.audio,
						ready: !!s.musicBuffer,
						detail: s.musicBuffer ? S(s.musicBuffer.duration) : void 0,
						onSet: o
					}),
					/* @__PURE__ */ r(rn, {
						kind: "background",
						file: a?.background,
						ready: !!s.background,
						onSet: o
					}),
					/* @__PURE__ */ r(rn, {
						kind: "video",
						file: a?.video,
						ready: !!s.video,
						onSet: o
					})
				]
			})
		]
	});
}
function ut({ editor: e, store: n }) {
	let [a, o] = M("bpm"), [s, c] = M(""), l = n.player.compiled?.timing, u = e.chart.events, d = () => {
		let t = parseFloat(s);
		t > 0 && (e.setEvent(e.snap(n.player.currentTime), a, t), c(""));
	}, f = l ? l.bpmAt(n.player.currentTime) : 0;
	return /* @__PURE__ */ r("div", {
		class: "card",
		children: [
			/* @__PURE__ */ r("h3", { children: t("events") }),
			/* @__PURE__ */ r("div", {
				class: "col",
				style: {
					gap: "2px",
					maxHeight: "200px",
					overflow: "auto"
				},
				children: u.map((a) => /* @__PURE__ */ r("div", {
					class: "row hist-item",
					style: { cursor: "default" },
					children: [
						/* @__PURE__ */ r("button", {
							class: "btn sm",
							style: { border: 0 },
							onClick: () => n.player.seek(e.timeOf(a.pos)),
							children: /* @__PURE__ */ r("span", {
								class: "mono",
								children: K(a.pos)
							})
						}),
						/* @__PURE__ */ r("span", {
							class: "grow mono",
							children: a.kind === "bpm" ? `${a.value} BPM` : `${a.kind.toUpperCase()} ×${a.value}`
						}),
						/* @__PURE__ */ r("button", {
							class: "btn sm",
							style: { border: 0 },
							"aria-label": t("delete"),
							onClick: () => e.setEvent(a.pos, a.kind, null),
							children: /* @__PURE__ */ r(i, {
								name: "x",
								size: 14
							})
						})
					]
				}))
			}),
			/* @__PURE__ */ r("div", {
				class: "row",
				style: { gap: "6px" },
				children: [
					/* @__PURE__ */ r("div", {
						class: "seg",
						role: "radiogroup",
						"aria-label": t("events"),
						children: ["bpm", "hs"].map((e) => /* @__PURE__ */ r("button", {
							role: "radio",
							"aria-checked": a === e,
							class: a === e ? "on" : "",
							onClick: () => o(e),
							children: e.toUpperCase()
						}, e))
					}),
					/* @__PURE__ */ r("label", {
						class: "num-field grow",
						children: [/* @__PURE__ */ r("input", {
							type: "number",
							inputMode: "decimal",
							min: "0",
							step: a === "bpm" ? "0.01" : "0.05",
							placeholder: a === "bpm" ? String(Math.round(f * 100) / 100 || 120) : "1",
							value: s,
							onInput: (e) => c(e.target.value),
							onKeyDown: (e) => {
								e.stopPropagation(), e.key === "Enter" && d();
							}
						}), /* @__PURE__ */ r("span", {
							class: "unit",
							children: a === "bpm" ? "BPM" : "×"
						})]
					}),
					/* @__PURE__ */ r("button", {
						class: "btn",
						onClick: d,
						children: t("addEvent")
					})
				]
			}),
			/* @__PURE__ */ r(en, {
				store: n,
				currentBpm: parseFloat(s) || Math.round(f * 100) / 100 || 120,
				onBpm: (e) => c(String(e))
			})
		]
	});
}
function dt(e, t = !1) {
	e.state !== "running" && e.resume().catch(() => {});
	let n = e.currentTime, r = e.createOscillator(), i = e.createGain();
	r.type = "triangle", r.frequency.setValueAtTime(t ? 1320 : 880, n), r.frequency.exponentialRampToValueAtTime(t ? 660 : 440, n + .028), i.gain.setValueAtTime(t ? .32 : .2, n), i.gain.exponentialRampToValueAtTime(1e-4, n + .032), r.connect(i), i.connect(e.destination), r.start(n), r.stop(n + .036);
}
function en({ store: e, currentBpm: n, onBpm: a }) {
	let o = b([]), [s, c] = M(0), [l, u] = M(0), [d, f] = M(0), [p, m] = M(!1), h = s || n || 120;
	w(() => {
		if (!p || !(h > 0)) return;
		let t = e.player, n = 60 / h, r = -1e400, i = performance.now(), a = 0, o = window.setInterval(() => {
			if (t.paused) {
				r = -1e400;
				let e = performance.now();
				e >= i && (dt(t.audio.ctx, a % 4 == 0), f((e) => e + 1), a++, i = e + n * 1e3);
			} else {
				let e = t.currentTime, i = Math.floor(e / n);
				i !== r && e >= -.02 && (r = i, dt(t.audio.ctx, (i % 4 + 4) % 4 == 0), f((e) => e + 1));
			}
		}, 16);
		return () => clearInterval(o);
	}, [
		p,
		h,
		e.player
	]);
	let g = () => {
		let t = performance.now(), n = o.current, r = n.length && t - n[n.length - 1] > 2200 ? [] : n.slice(-15);
		if (r.push(t), o.current = r, u(r.length), dt(e.player.audio.ctx, (r.length - 1) % 4 == 0), f((e) => e + 1), r.length >= 2) {
			let e = [];
			for (let t = 1; t < r.length; t++) e.push(r[t] - r[t - 1]);
			let t = e.slice().sort((e, t) => e - t), n = t[t.length >> 1], i = e.filter((e) => Math.abs(e - n) <= n * .35), o = (i.length ? i : e).reduce((e, t) => e + t, 0) / (i.length || e.length);
			if (o > 80) {
				let e = Math.round(6e4 / o);
				c(e), a(e);
			}
		}
	}, _ = (e) => {
		let t = Math.round(h * e * 10) / 10;
		t <= 0 || (c(t), a(t));
	};
	return /* @__PURE__ */ r("div", {
		class: "tap-bpm",
		children: [
			/* @__PURE__ */ r("button", {
				class: "btn sm fill grow tap-btn",
				onClick: g,
				children: [
					/* @__PURE__ */ r("i", { class: "beat-dot" + (d ? " flash" : "") }, d),
					/* @__PURE__ */ r("span", { children: t("tapBpm") }),
					s > 0 && /* @__PURE__ */ r("b", {
						class: "mono",
						children: s
					}),
					l > 0 && /* @__PURE__ */ r("span", {
						class: "muted sm mono",
						children: [
							"(",
							l,
							")"
						]
					})
				]
			}),
			/* @__PURE__ */ r("button", {
				class: "btn icon sm" + (p ? " on" : ""),
				title: `${t("metronome")} (${h} BPM)`,
				"aria-label": t("metronome"),
				"aria-pressed": p,
				onClick: () => m((e) => !e),
				children: /* @__PURE__ */ r(i, {
					name: "metronome",
					size: 15
				})
			}),
			s > 0 && /* @__PURE__ */ r(v, { children: [
				/* @__PURE__ */ r("button", {
					class: "btn sm",
					style: { padding: "0 7px" },
					title: "÷2",
					onClick: () => _(.5),
					children: "½×"
				}),
				/* @__PURE__ */ r("button", {
					class: "btn sm",
					style: { padding: "0 7px" },
					title: "×2",
					onClick: () => _(2),
					children: "2×"
				}),
				/* @__PURE__ */ r("button", {
					class: "btn icon sm",
					"aria-label": t("close"),
					onClick: () => {
						o.current = [], c(0), u(0);
					},
					children: /* @__PURE__ */ r(i, {
						name: "x",
						size: 13
					})
				})
			] })
		]
	});
}
function tn({ editor: t }) {
	G(t);
	let n = b(null), a = t.historyIndex, o = e(() => t.history.map((e, t) => ({
		...e,
		i: t
	})).reverse(), [t.history.length, a]);
	return /* @__PURE__ */ r("div", {
		class: "panel",
		ref: n,
		style: { gap: "2px" },
		children: o.map((e) => /* @__PURE__ */ r("button", {
			class: "hist-item" + (e.i === a ? " on" : e.i > a ? " future" : ""),
			onClick: () => t.goto(e.i),
			children: [
				/* @__PURE__ */ r(i, {
					name: e.i === a ? "check" : "undo",
					size: 14,
					style: { opacity: e.i === a ? 1 : .4 }
				}),
				/* @__PURE__ */ r("span", {
					class: "grow",
					children: e.label
				}),
				/* @__PURE__ */ r("span", {
					class: "mono sm muted",
					children: ["#", e.i]
				})
			]
		}))
	});
}
var nn = (e) => e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
function rn({ kind: e, file: n, ready: a, detail: o, onSet: s }) {
	let [c, l] = M(null), [u, d] = M(!1);
	w(() => {
		if (!n || e === "audio") return l(null);
		let t = URL.createObjectURL(n);
		return l(t), () => URL.revokeObjectURL(t);
	}, [n, e]);
	let f = t(e === "audio" ? "mediaAudio" : e === "background" ? "mediaBg" : "mediaVideo"), p = e === "audio" ? /^audio\//i : e === "video" ? /^video\//i : /^image\//i, m = e === "audio" ? /\.(mp3|ogg|wav|m4a|flac|aac|opus)$/i : e === "video" ? /\.(mp4|webm|mov|m4v)$/i : /\.(png|jpe?g|webp|gif|avif|bmp)$/i, h = a || !!n, g = n instanceof File ? n.name : void 0;
	return /* @__PURE__ */ r("div", {
		class: "media" + (u ? " over" : "") + (h ? "" : " empty"),
		onDragOver: (e) => {
			e.preventDefault(), e.stopPropagation(), d(!0);
		},
		onDragLeave: () => d(!1),
		onDrop: (t) => {
			t.preventDefault(), t.stopPropagation(), d(!1);
			let n = [...t.dataTransfer?.files ?? []].find((e) => p.test(e.type) || m.test(e.name));
			n && s(e, n);
		},
		children: [
			/* @__PURE__ */ r("button", {
				class: "media-thumb",
				"aria-label": t(h ? "replace" : "choose"),
				onClick: () => void s(e),
				children: e === "background" && c ? /* @__PURE__ */ r("img", {
					src: c,
					alt: ""
				}) : e === "video" && c ? /* @__PURE__ */ r("video", {
					src: c + "#t=0.5",
					muted: !0,
					playsInline: !0,
					preload: "metadata"
				}) : /* @__PURE__ */ r(i, {
					name: e === "audio" ? "music" : e === "video" ? "film" : "image",
					size: 20
				})
			}),
			/* @__PURE__ */ r("div", {
				class: "media-meta",
				children: [/* @__PURE__ */ r("b", { children: f }), /* @__PURE__ */ r("span", { children: h ? [
					g,
					o,
					n ? nn(n.size) : ""
				].filter(Boolean).join(" · ") || "✓" : t("dropOrChoose") })]
			}),
			/* @__PURE__ */ r("button", {
				class: "btn sm",
				onClick: () => void s(e),
				children: t(h ? "replace" : "choose")
			}),
			h && /* @__PURE__ */ r("button", {
				class: "btn icon sm",
				"aria-label": t("remove"),
				title: t("remove"),
				onClick: () => void s(e, null),
				children: /* @__PURE__ */ r(i, {
					name: "trash",
					size: 15
				})
			})
		]
	});
}
// src/ui/editor/TimingPanel.tsx
function an(e, t = !1) {
	e.state !== "running" && e.resume().catch(() => {});
	let n = e.currentTime, r = e.createOscillator(), i = e.createGain();
	r.type = "triangle", r.frequency.setValueAtTime(t ? 1760 : 1180, n), r.frequency.exponentialRampToValueAtTime(t ? 880 : 590, n + .03), i.gain.setValueAtTime(t ? .95 : .7, n), i.gain.exponentialRampToValueAtTime(1e-4, n + .042), r.connect(i), i.connect(e.destination), r.start(n), r.stop(n + .045);
	let a = e.createOscillator(), o = e.createGain();
	a.type = "sine", a.frequency.setValueAtTime(t ? 3200 : 2400, n), o.gain.setValueAtTime(t ? .5 : .32, n), o.gain.exponentialRampToValueAtTime(1e-4, n + .014), a.connect(o), o.connect(e.destination), a.start(n), a.stop(n + .016);
}
function on({ store: e, bpm: t, offsetSec: n }) {
	let i = b(null);
	return w(() => {
		let r = i.current;
		if (!r) return;
		let a = 0, o = () => {
			let i = e.player, s = i.musicBuffer, c = Math.max(120, Math.round(r.clientWidth || 180)), l = Math.max(100, Math.round(r.clientHeight || 132)), u = Math.min(devicePixelRatio || 1, 2);
			(r.width !== c * u || r.height !== l * u) && (r.width = c * u, r.height = l * u);
			let d = r.getContext("2d");
			if (!d) return;
			d.setTransform(u, 0, 0, u, 0, 0), d.clearRect(0, 0, c, l);
			let f = 60 / Math.max(20, Math.min(600, t || 120)), p = Math.floor(i.currentTime / f), m = Math.max(0, p - 3), h = l / 7, g = f * .5;
			if (s) {
				let e = s.getChannelData(0), t = s.sampleRate, r = Math.max(80, Math.round(c)), i = new Float32Array(r);
				for (let a = 0; a < 7; a++) {
					let o = m + a, s = n + o * f, l = a * h + h / 2, u = o === p, _ = o % 4 == 0;
					u && (d.fillStyle = "rgba(255,255,255,0.06)", d.fillRect(0, a * h, c, h)), d.font = "600 9px ui-monospace, monospace", d.fillStyle = u ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.28)", d.textBaseline = "middle", d.fillText(String(o + 1), 3, l);
					let v = Math.max(1, Math.floor(g * 2 / r * t)), y = Math.max(1, Math.floor(v / 12));
					for (let n = 0; n < r; n++) {
						let a = s - g + (n + .5) / r * (g * 2), o = Math.floor(a * t);
						if (o < 0 || o >= e.length) {
							i[n] = 0;
							continue;
						}
						let c = 0, l = Math.min(e.length, o + v);
						for (let t = o; t < l; t += y) {
							let n = Math.abs(e[t]);
							n > c && (c = n);
						}
						i[n] = c ** 1.45 * (h * .48);
					}
					d.fillStyle = _ ? "rgba(94, 234, 212, 0.85)" : u ? "rgba(94, 234, 212, 0.7)" : "rgba(94, 234, 212, 0.44)", d.beginPath(), d.moveTo(0, l - Math.max(.5, i[0]));
					for (let e = 1; e < r; e++) {
						let t = i[e - 1] * .25 + i[e] * .5 + (i[e + 1] ?? i[e]) * .25;
						d.lineTo(e / (r - 1) * c, l - Math.max(.5, t));
					}
					for (let e = r - 1; e >= 0; e--) {
						let t = (i[e - 1] ?? i[e]) * .25 + i[e] * .5 + (i[e + 1] ?? i[e]) * .25;
						d.lineTo(e / (r - 1) * c, l + Math.max(.5, t));
					}
					d.closePath(), d.fill();
				}
			} else d.fillStyle = "rgba(255,255,255,0.25)", d.font = "12px sans-serif", d.textAlign = "center", d.textBaseline = "middle", d.fillText("No audio", c / 2, l / 2), d.textAlign = "left";
			d.fillStyle = "#ffffff", d.fillRect(Math.round(c / 2) - .5, 0, 1.5, l), i.paused || (a = requestAnimationFrame(o));
		};
		o();
		let s = () => o();
		return e.player.addEventListener("frame", s), e.player.addEventListener("seek", s), e.player.addEventListener("play", s), e.player.addEventListener("change", s), () => {
			cancelAnimationFrame(a), e.player.removeEventListener("frame", s), e.player.removeEventListener("seek", s), e.player.removeEventListener("play", s), e.player.removeEventListener("change", s);
		};
	}, [
		e.player,
		t,
		n
	]), /* @__PURE__ */ r("canvas", {
		class: "beat-wf",
		ref: i
	});
}
function sn({ label: e, value: t, unit: n, steps: i, precision: a, onChange: o }) {
	let [s, c] = M(null), l = b(t);
	l.current = t;
	let u = (e, t) => {
		t.preventDefault();
		let n = () => o(Number((l.current + e).toFixed(a)));
		n();
		let r = 0, i = window.setTimeout(() => {
			r = window.setInterval(n, 65);
		}, 320), s = () => {
			clearTimeout(i), clearInterval(r), removeEventListener("pointerup", s, !0), removeEventListener("pointercancel", s, !0);
		};
		addEventListener("pointerup", s, !0), addEventListener("pointercancel", s, !0);
	}, d = (e) => {
		let t = parseFloat(e);
		Number.isFinite(t) && o(Number(t.toFixed(a))), c(null);
	}, f = [
		{
			d: -i[2],
			lbl: `−${i[2]}`,
			tier: 2
		},
		{
			d: -i[1],
			lbl: `−${i[1]}`,
			tier: 1
		},
		{
			d: -i[0],
			lbl: `−${i[0]}`,
			tier: 0
		},
		{
			d: i[0],
			lbl: `+${i[0]}`,
			tier: 0
		},
		{
			d: i[1],
			lbl: `+${i[1]}`,
			tier: 1
		},
		{
			d: i[2],
			lbl: `+${i[2]}`,
			tier: 2
		}
	];
	return /* @__PURE__ */ r("div", {
		class: "scrub-row",
		children: [/* @__PURE__ */ r("div", {
			class: "scrub-meta",
			children: [/* @__PURE__ */ r("span", { children: e }), /* @__PURE__ */ r("div", {
				class: "scrub-val-wrap",
				children: [/* @__PURE__ */ r("input", {
					class: "scrub-input mono",
					value: s ?? t.toFixed(a),
					onInput: (e) => c(e.target.value),
					onBlur: (e) => d(e.target.value),
					onKeyDown: (e) => {
						e.stopPropagation(), e.key === "Enter" && d(e.target.value), e.key === "Escape" && c(null);
					}
				}), /* @__PURE__ */ r("span", {
					class: "scrub-unit",
					children: n
				})]
			})]
		}), /* @__PURE__ */ r("div", {
			class: "step-strip",
			children: f.map((e, t) => /* @__PURE__ */ r("button", {
				type: "button",
				class: `step-btn t${e.tier}`,
				title: `${e.lbl} ${n}`,
				onPointerDown: (t) => u(e.d, t),
				children: e.lbl
			}, t))
		})]
	});
}
function cn({ editor: e, store: n }) {
	G(e);
	let a = n.player;
	n.version.value;
	let s = n.rate.value, c = a.compiled?.timing, l = c && Math.round(c.bpmAt(a.currentTime) * 100) / 100 || 120, u = Math.round((a.data.first || 0) * 1e3), [d, f] = M(!1), [p, m] = M(0), [h, g] = M([]), [_, v] = M(null), [y, b] = M(0), [x, C] = M("bpm"), [T, E] = M(""), D = _ ?? l, O = (e) => {
		let t = Math.round(e) / 1e3;
		a.setField("first", t.toFixed(3));
	}, k = (t) => {
		let n = Math.max(10, Math.min(999, Math.round(t * 100) / 100)), r = e.chart.events.find((e) => e.kind === "bpm");
		e.setEvent(r ? r.pos : o(0), "bpm", n);
	};
	w(() => {
		if (!d || !(D > 0)) return;
		let e = 60 / D, t = -1e400, n = performance.now(), r = 0, i = window.setInterval(() => {
			if (a.paused) {
				t = -1e400;
				let i = performance.now();
				i >= n && (an(a.audio.ctx, r % 4 == 0), m(r), b((e) => e + 1), r++, n = i + e * 1e3);
			} else {
				let n = a.currentTime, r = Math.floor(n / e);
				r !== t && n >= -.02 && (t = r, an(a.audio.ctx, (r % 4 + 4) % 4 == 0), m(r), b((e) => e + 1));
			}
		}, 16);
		return () => clearInterval(i);
	}, [
		d,
		D,
		a
	]);
	let A = () => {
		let e = performance.now(), t = h.length && e - h[h.length - 1] > 2200 ? [] : h.slice(-15);
		if (t.push(e), g(t), an(a.audio.ctx, (t.length - 1) % 4 == 0), m(t.length - 1), b((e) => e + 1), t.length >= 2) {
			let e = [];
			for (let n = 1; n < t.length; n++) e.push(t[n] - t[n - 1]);
			let n = e.slice().sort((e, t) => e - t), r = n[n.length >> 1], i = e.filter((e) => Math.abs(e - r) <= r * .35), a = (i.length ? i : e).reduce((e, t) => e + t, 0) / (i.length || e.length);
			if (a > 80) {
				let e = Math.round(6e4 / a);
				v(e), k(e);
			}
		}
	}, j = () => {
		g([]), v(null);
	}, N = () => {
		let e = Math.max(0, a.currentTime + (a.data.first || 0));
		O(Math.round(e * 1e3));
	}, P = () => {
		let t = parseFloat(T);
		t > 0 && (e.setEvent(e.snap(a.currentTime), x, t), E(""));
	}, ee = d || h.length > 0 ? p % 2 == 0 ? -18 : 18 : 0;
	return /* @__PURE__ */ r("div", {
		class: "panel timing-panel",
		children: [
			/* @__PURE__ */ r("div", {
				class: "timing-hero",
				children: [/* @__PURE__ */ r("div", {
					class: "metro-box",
					onClick: () => f((e) => !e),
					role: "button",
					tabIndex: 0,
					title: t("metronome"),
					children: [
						/* @__PURE__ */ r("svg", {
							class: "metro-svg",
							viewBox: "0 0 64 78",
							"aria-hidden": "true",
							children: [
								/* @__PURE__ */ r("path", {
									d: "M18 68 L28 10 L36 10 L46 68 Z",
									fill: "var(--s3)",
									stroke: "var(--border-strong)",
									"stroke-width": "1.5"
								}),
								/* @__PURE__ */ r("g", {
									class: "metro-arm",
									style: { transform: `rotate(${ee}deg)` },
									children: [/* @__PURE__ */ r("line", {
										x1: "32",
										y1: "62",
										x2: "32",
										y2: "14",
										stroke: d ? "#5eead4" : "var(--text-2)",
										"stroke-width": "2",
										"stroke-linecap": "round"
									}), /* @__PURE__ */ r("rect", {
										x: "27",
										y: "24",
										width: "10",
										height: "7",
										rx: "2",
										fill: d ? "#5eead4" : "var(--text)"
									})]
								}),
								/* @__PURE__ */ r("circle", {
									cx: "32",
									cy: "62",
									r: "3",
									fill: "var(--text-2)"
								})
							]
						}),
						/* @__PURE__ */ r("span", {
							class: "metro-bpm mono",
							children: D
						}),
						/* @__PURE__ */ r("span", {
							class: "metro-tag" + (d ? " on" : ""),
							children: d ? "ON" : "OFF"
						})
					]
				}), /* @__PURE__ */ r("div", {
					class: "beat-wf-wrap",
					children: /* @__PURE__ */ r(on, {
						store: n,
						bpm: D,
						offsetSec: a.data.first || 0
					})
				})]
			}),
			/* @__PURE__ */ r("div", {
				class: "row",
				style: { gap: "6px" },
				children: [/* @__PURE__ */ r("button", {
					class: "btn sm fill grow",
					onClick: N,
					children: [
						/* @__PURE__ */ r(i, {
							name: "magnet",
							size: 14
						}),
						" ",
						t("useCurrentTime")
					]
				}), /* @__PURE__ */ r("div", {
					class: "seg",
					role: "radiogroup",
					"aria-label": t("rate"),
					children: [
						.5,
						.75,
						1
					].map((e) => /* @__PURE__ */ r("button", {
						class: s === e ? "on" : "",
						style: {
							padding: "0 8px",
							height: "28px",
							fontSize: "12px"
						},
						onClick: () => a.playbackRate = e,
						children: [e, "×"]
					}, e))
				})]
			}),
			/* @__PURE__ */ r(sn, {
				label: "Offset",
				value: u,
				unit: "ms",
				steps: [
					1,
					5,
					10
				],
				precision: 0,
				onChange: O
			}),
			/* @__PURE__ */ r(sn, {
				label: "BPM",
				value: D,
				unit: "BPM",
				steps: [
					.1,
					1,
					5
				],
				precision: 1,
				onChange: (e) => {
					v(null), k(e);
				}
			}),
			/* @__PURE__ */ r("div", {
				class: "tap-deck",
				children: [
					/* @__PURE__ */ r("div", {
						class: "tap-side-btns",
						children: [/* @__PURE__ */ r("button", {
							class: "btn icon sm" + (d ? " on" : ""),
							title: t("metronome"),
							"aria-pressed": d,
							onClick: () => f((e) => !e),
							children: /* @__PURE__ */ r(i, {
								name: "metronome",
								size: 16
							})
						}), /* @__PURE__ */ r("button", {
							class: "btn icon sm",
							title: t("play"),
							onClick: () => void a.toggle(),
							children: /* @__PURE__ */ r(i, {
								name: n.playing.value ? "pause" : "play",
								size: 15
							})
						})]
					}),
					/* @__PURE__ */ r("button", {
						class: "tap-pad" + (y ? " hit" : ""),
						onPointerDown: (e) => (e.preventDefault(), A()),
						children: [/* @__PURE__ */ r("b", { children: "Tap" }), /* @__PURE__ */ r("span", { children: h.length ? `${h.length} taps` : "the beat" })]
					}, y),
					/* @__PURE__ */ r("div", {
						class: "tap-side-btns",
						children: [
							/* @__PURE__ */ r("button", {
								class: "btn sm",
								style: {
									padding: "0 6px",
									height: "28px",
									fontSize: "12px"
								},
								title: "÷2",
								onClick: () => {
									let e = Math.round(D * 5) / 10;
									v(e), k(e);
								},
								children: "½×"
							}),
							/* @__PURE__ */ r("button", {
								class: "btn sm",
								style: {
									padding: "0 6px",
									height: "28px",
									fontSize: "12px"
								},
								title: "×2",
								onClick: () => {
									let e = Math.round(D * 20) / 10;
									v(e), k(e);
								},
								children: "2×"
							}),
							h.length > 0 && /* @__PURE__ */ r("button", {
								class: "btn icon sm",
								"aria-label": t("close"),
								onClick: j,
								children: /* @__PURE__ */ r(i, {
									name: "x",
									size: 13
								})
							})
						]
					})
				]
			}),
			/* @__PURE__ */ r("div", {
				class: "card",
				style: { paddingTop: "14px" },
				children: [
					/* @__PURE__ */ r("h3", { children: t("events") }),
					/* @__PURE__ */ r("div", {
						class: "col",
						style: {
							gap: "2px",
							maxHeight: "160px",
							overflow: "auto"
						},
						children: e.chart.events.map((n) => /* @__PURE__ */ r("div", {
							class: "row hist-item",
							style: { cursor: "default" },
							children: [
								/* @__PURE__ */ r("button", {
									class: "btn sm",
									style: { border: 0 },
									onClick: () => a.seek(e.timeOf(n.pos)),
									children: /* @__PURE__ */ r("span", {
										class: "mono",
										children: K(n.pos)
									})
								}),
								/* @__PURE__ */ r("span", {
									class: "grow mono",
									children: n.kind === "bpm" ? `${n.value} BPM` : `${n.kind.toUpperCase()} ×${n.value}`
								}),
								/* @__PURE__ */ r("span", {
									class: "muted sm mono",
									children: S(e.timeOf(n.pos), !0)
								}),
								/* @__PURE__ */ r("button", {
									class: "btn sm",
									style: { border: 0 },
									"aria-label": t("delete"),
									onClick: () => e.setEvent(n.pos, n.kind, null),
									children: /* @__PURE__ */ r(i, {
										name: "x",
										size: 14
									})
								})
							]
						}))
					}),
					/* @__PURE__ */ r("div", {
						class: "row",
						style: { gap: "6px" },
						children: [
							/* @__PURE__ */ r("div", {
								class: "seg",
								role: "radiogroup",
								"aria-label": t("events"),
								children: ["bpm", "hs"].map((e) => /* @__PURE__ */ r("button", {
									role: "radio",
									"aria-checked": x === e,
									class: x === e ? "on" : "",
									onClick: () => C(e),
									children: e.toUpperCase()
								}, e))
							}),
							/* @__PURE__ */ r("label", {
								class: "num-field grow",
								children: [/* @__PURE__ */ r("input", {
									type: "number",
									inputMode: "decimal",
									min: "0",
									step: x === "bpm" ? "0.01" : "0.05",
									placeholder: x === "bpm" ? String(l) : "1",
									value: T,
									onInput: (e) => E(e.target.value),
									onKeyDown: (e) => {
										e.stopPropagation(), e.key === "Enter" && P();
									}
								}), /* @__PURE__ */ r("span", {
									class: "unit",
									children: x === "bpm" ? "BPM" : "×"
								})]
							}),
							/* @__PURE__ */ r("button", {
								class: "btn",
								onClick: P,
								children: t("addEvent")
							})
						]
					})
				]
			})
		]
	});
}
// src/ui/editor/MarkingMenu.tsx
var X = 104, Z = 36, ln = 72, un = 22, Q = 460;
function dn(e, t) {
	let n = .018, r = n * X / Z, i = (e, t) => `${(Math.cos(t) * e).toFixed(2)} ${(Math.sin(t) * e).toFixed(2)}`, a = +(t - e > Math.PI);
	return `M${i(X, e + n)}A${X} ${X} 0 ${a} 1 ${i(X, t - n)}L${i(Z, t - r)}A${Z} ${Z} 0 ${a} 0 ${i(Z, e + r)}Z`;
}
function er(e, t, n, r) {
	let i = e.pointerType === "mouse";
	if (n ??= i ? Q : 380, r ??= i ? 5 : 9, i && e.button !== 0) return () => {};
	let a = e.pointerId, o = e.clientX, s = e.clientY, c = 0, l = () => {
		clearTimeout(c), removeEventListener("pointermove", u, !0), removeEventListener("pointerup", l, !0), removeEventListener("pointercancel", l, !0);
	}, u = (e) => {
		e.pointerId === a && Math.hypot(e.clientX - o, e.clientY - s) > r && l();
	};
	return addEventListener("pointermove", u, !0), addEventListener("pointerup", l, !0), addEventListener("pointercancel", l, !0), c = window.setTimeout(() => {
		l();
		try {
			navigator.vibrate?.(12);
		} catch {}
		t();
	}, n), l;
}
function tr({ req: e, onClose: t }) {
	let n = b(null), [a, o] = M(null), [s, c] = M(-1), [l, u] = M(e.pointerId === void 0), d = e.items.slice(0, 8), f = d.length, p = (e) => -Math.PI / 2 + e * 2 * Math.PI / f;
	ee(() => {
		let t = (n.current?.offsetParent)?.getBoundingClientRect(), r = t?.left || 0, i = t?.top || 0, a = t?.width || innerWidth, s = t?.height || innerHeight, c = Math.max(114, Math.min(a - 114, e.x - r)), l = Math.max(154, Math.min(s - 114, e.y - i));
		o({
			x: c,
			y: l,
			cx: c + r,
			cy: l + i
		});
	}, [e]);
	let m = (e, t) => {
		if (!a) return -1;
		let n = e - a.cx, r = t - a.cy;
		if (Math.hypot(n, r) < un) return -1;
		let i = Math.atan2(r, n), o = -1, s = 1e400;
		return d.forEach((e, t) => {
			if (e.disabled) return;
			let n = Math.abs(i - p(t));
			(n = Math.min(n, 2 * Math.PI - n)) < s && (s = n, o = t);
		}), s <= Math.PI / Math.max(1, f) + .01 ? o : -1;
	}, h = (e) => {
		let n = d[e];
		n && !n.disabled && (t(), n.run());
	};
	w(() => {
		if (l || e.pointerId === void 0 || !a) return;
		let t = e.pointerId, n = (e) => {
			e.pointerId === t && (e.preventDefault(), c(m(e.clientX, e.clientY)));
		}, r = (e) => {
			if (e.pointerId !== t) return;
			e.preventDefault();
			let n = e.type === "pointerup" ? m(e.clientX, e.clientY) : -1;
			n >= 0 ? h(n) : (c(-1), u(!0));
		};
		return addEventListener("pointermove", n, !0), addEventListener("pointerup", r, !0), addEventListener("pointercancel", r, !0), () => {
			removeEventListener("pointermove", n, !0), removeEventListener("pointerup", r, !0), removeEventListener("pointercancel", r, !0);
		};
	}, [l, a]), w(() => {
		let e = (e) => {
			e.key === "Escape" && (e.stopPropagation(), t());
		};
		return addEventListener("keydown", e, !0), () => removeEventListener("keydown", e, !0);
	}, []);
	let g = s >= 0 ? d[s].label : e.title ?? "", _ = 2 * Math.PI / Math.max(1, f);
	return /* @__PURE__ */ r(v, { children: [l && /* @__PURE__ */ r("div", {
		class: "scrim",
		onPointerDown: (e) => (e.stopPropagation(), t())
	}), /* @__PURE__ */ r("div", {
		ref: n,
		class: "mark-menu" + (l ? " sticky" : ""),
		style: {
			left: a?.x ?? -9999,
			top: a?.y ?? -9999
		},
		role: "menu",
		"aria-label": e.title,
		children: [
			/* @__PURE__ */ r("svg", {
				class: "mark-ring",
				width: 208,
				height: 208,
				viewBox: "-104 -104 208 208",
				children: [d.map((e, t) => {
					let n = p(t);
					return /* @__PURE__ */ r("path", {
						d: dn(n - _ / 2, n + _ / 2),
						role: "menuitem",
						"aria-label": e.label,
						"aria-disabled": e.disabled,
						tabIndex: e.disabled ? -1 : 0,
						class: "mark-seg" + (t === s ? " hot" : "") + (e.on ? " on" : "") + (e.danger ? " danger" : "") + (e.disabled ? " off" : ""),
						onPointerDown: (e) => e.stopPropagation(),
						onPointerEnter: () => l && !e.disabled && c(t),
						onPointerLeave: () => l && c((e) => e === t ? -1 : e),
						onKeyDown: (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), h(t)),
						onClick: () => h(t)
					}, e.id);
				}), /* @__PURE__ */ r("circle", {
					class: "mark-hub",
					r: 29
				})]
			}),
			d.map((e, t) => {
				let n = p(t);
				return /* @__PURE__ */ r("span", {
					class: "mark-ico" + (t === s ? " hot" : "") + (e.on ? " on" : "") + (e.disabled ? " off" : ""),
					style: { transform: `translate(${Math.cos(n) * ln}px, ${Math.sin(n) * ln}px)` },
					children: [/* @__PURE__ */ r(i, {
						name: e.icon,
						size: 22
					}), e.on && /* @__PURE__ */ r("i", { class: "mark-on" })]
				}, e.id);
			}),
			g && /* @__PURE__ */ r("div", {
				class: "mark-label",
				children: g
			})
		]
	})] });
}
// src/ui/editor/wheelScroll.ts
var nr = [
	4,
	8,
	12,
	16,
	24,
	32,
	48,
	64
];
function rr(e, t) {
	return e % t === 0 ? "rgba(255,255,255,0.56)" : e * 4 % t == 0 ? "rgba(255,255,255,0.34)" : e * 8 % t == 0 ? "rgba(248,113,113,0.48)" : e * 12 % t == 0 || e * 24 % t == 0 ? "rgba(192,132,252,0.44)" : e * 16 % t == 0 ? "rgba(96,165,250,0.44)" : e * 32 % t == 0 ? "rgba(250,204,21,0.38)" : "rgba(255,255,255,0.15)";
}
function ir(e, t) {
	let n = e.divisor || 16, r = nr.findIndex((e) => e >= n);
	r < 0 && (r = nr.length - 1);
	let i = nr[Math.max(0, Math.min(nr.length - 1, r + (t > 0 ? 1 : -1)))];
	return i !== e.divisor && (e.divisor = i, e.dispatchEvent(new Event("select"))), i;
}
function ar(e, t) {
	let n = 0, r = 0, i = 0, a = 0, o = () => {
		n = 0, i = 0, a = 0;
	}, s = (t) => Math.max(e.startTime, Math.min(e.duration, t)), c = (n, r) => {
		let i = t(), a = e.compiled?.timing;
		if (!a) return s(n + r * .125);
		let o = i.divisor || 4;
		if (n < 0) {
			let e = 240 / (a.segs[0]?.bpm || 120) / o, t = n / e, i = (r < 0 ? Math.ceil(t - 1e-4) : Math.floor(t + 1e-4)) + r;
			return s(i < 0 ? i * e : a.timeAt(i / o));
		}
		let c = a.posAt(n) * o, l = (e.paused ? Math.round(c) : r < 0 ? Math.ceil(c - .15) : Math.floor(c + .15)) + r;
		if (l < 0) {
			let e = 240 / (a.segs[0]?.bpm || 120) / o;
			return s(l * e);
		}
		return s(a.timeAt(l / o));
	};
	return {
		scroll: (t, o) => {
			let s = performance.now(), l = s - r, u = Math.sign(t);
			(l > 240 || n !== 0 && u !== Math.sign(n)) && (n = 0), i = l < 115 && u === a && u !== 0 ? Math.min(8, i + 1) : 0, a = u, r = s;
			let d = 0;
			if (Math.abs(t) >= 50) d = u * Math.max(1, Math.round(Math.abs(t) / 100)), n = 0;
			else {
				if (n += t, (d = Math.trunc(n / 24)) === 0) return;
				n -= d * 24;
			}
			let f = Math.sign(d) * Math.min(Math.abs(d) * (o || i >= 5 ? 4 : i >= 3 ? 3 : i >= 1 ? 2 : 1), 16), p = c(e.currentTime, f);
			e.seekSmooth(p);
		},
		stop: o
	};
}
// src/ui/editor/Timeline.tsx
var $ = 30, or = 22, sr = 36, cr = 9, lr = {
	tap: "#ff5aa5",
	each: "#ffcf33",
	brk: "#ff8a1f",
	star: "#47b6ff",
	touch: "#47b6ff",
	ex: "#ffffff",
	mine: "#8a8a8a"
};
function ur(e) {
	return e.mine ? lr.mine : e.break ? lr.brk : e.each ? lr.each : e.type === "slide" || e.type === "tap" && e.star || e.type === "touch" || e.type === "touchHold" ? lr.star : lr.tap;
}
var dr = (e) => e.type === "touch" || e.type === "touchHold" ? 8 : e.key - 1, ei = (e) => _(e.groupId, e.index);
function ti(e, t = 200) {
	let n = Math.ceil(e.duration * t), r = new Float32Array(n), i = e.sampleRate / t, a = Math.min(2, e.numberOfChannels);
	for (let t = 0; t < a; t++) {
		let a = e.getChannelData(t);
		for (let e = 0; e < n; e++) {
			let t = 0, n = Math.floor(e * i), o = Math.min(a.length, Math.floor((e + 1) * i));
			for (let e = n; e < o; e += 4) {
				let n = a[e] < 0 ? -a[e] : a[e];
				n > t && (t = n);
			}
			t > r[e] && (r[e] = t);
		}
	}
	return r;
}
function ni({ store: e, editor: t, touchSensor: n, vertical: a = !1, readonly: s = !1, onMenu: l }) {
	let u = b(null), d = b("mouse"), f = a ? sr : or, p = b(null), m = b(null), g = b({
		pps: 180,
		hover: null,
		drag: null,
		pointers: /* @__PURE__ */ new Map(),
		peaks: null,
		peaksFor: null,
		dpr: 1,
		w: 0,
		h: 0
	}).current, _ = e.player;
	w(() => {
		let e = m.current, n = new ResizeObserver(() => {
			g.dpr = Math.min(devicePixelRatio || 1, 2), g.w = a ? e.clientHeight : e.clientWidth, g.h = a ? e.clientWidth : e.clientHeight, e.width = Math.round(e.clientWidth * g.dpr), e.height = Math.round(e.clientHeight * g.dpr), I();
		});
		n.observe(e);
		let r = () => I();
		return _.addEventListener("frame", r), _.addEventListener("change", r), t.addEventListener("select", r), () => {
			n.disconnect(), _.removeEventListener("frame", r), _.removeEventListener("change", r), t.removeEventListener("select", r);
		};
	}, [t, a]);
	let v = (e) => a && e >= 0 && e < 8 ? 7 - e : e, y = () => Math.max(10, Math.min(30, (g.h - f - 4) / cr)), x = (e) => f + 2 + v(e) * y(), T = () => _.displayTime - (g.w - $) * .25 / g.pps, E = (e, t = T()) => $ + (e - t) * g.pps, k = (e, t = T()) => t + (e - $) / g.pps, j = (e) => {
		let t = Math.floor((e - f - 2) / y());
		return a && t >= 0 && t < 8 ? 7 - t : t;
	};
	function M() {
		let e = _.compiled;
		if (!e) return [];
		let t = T(), n = t + g.w / g.pps;
		return e.notes.filter((e) => (e.type === "hold" || e.type === "touchHold" ? e.time + e.dur : e.type === "slide" ? e.start + e.dur : e.time) >= t - .2 && e.time <= n + .2);
	}
	function N(e, t) {
		let n = j(t);
		if (n < 0 || n >= cr) return null;
		let r = y(), i = Math.max(5, r * .42), a = null;
		for (let t of M()) {
			if (dr(t) !== n) continue;
			let r = E(t.time), o = t.type === "hold" || t.type === "touchHold" ? t.dur : t.type === "slide" ? t.start + t.dur - t.time : 0, s = E(t.time + o), c = 1e400, l = !1;
			o > 0 && Math.abs(e - s) <= 6 ? (c = Math.abs(e - s), l = !0) : Math.abs(e - r) <= i ? c = Math.abs(e - r) : o > 0 && e > r && e < s && (c = i), c < (a?.d ?? 1e400) && (a = {
				id: ei(t),
				tail: l,
				n: t,
				d: c
			});
		}
		return a;
	}
	function P(e) {
		let t = _.sprites;
		if (!t) return;
		let n = e.break ? "_break" : e.each ? "_each" : "";
		if (e.type === "touch" || e.type === "touchHold") return t.get(e.break ? "touch_break" : e.each ? "touch_each" : "touch") ?? t.get("touch");
		if (e.type === "tap" && e.star) return t.get(e.ex && !e.break ? "star_ex" : "star" + n) ?? t.get("star");
		if (e.type === "tap" || e.type === "hold") return t.get(e.ex && !e.break ? "tap_ex" : "tap" + n) ?? t.get("tap");
	}
	function ee(e, t, n, r) {
		e.save(), e.translate(t, n), a && e.rotate(Math.PI / 2), r(), e.restore();
	}
	function F(e, t, n, r, i) {
		if (!a) return e.fillText(t, n, r);
		let o = e.textAlign, s = e.textBaseline;
		ee(e, n + (i?.dx ?? 0), r + (i?.dy ?? 0), () => {
			i?.align && (e.textAlign = i.align), i?.base && (e.textBaseline = i.base), e.fillText(t, 0, 0);
		}), e.textAlign = o, e.textBaseline = s;
	}
	function I() {
		let e = m.current;
		if (!e || !g.w) return;
		let n = e.getContext("2d"), { dpr: r, w: i, h: s } = g;
		a ? n.setTransform(0, -r, r, 0, 0, i * r) : n.setTransform(r, 0, 0, r, 0, 0), n.fillStyle = "#121212", n.fillRect(0, 0, i, s);
		let l = y(), u = T(), d = u + (i - $) / g.pps, p = _.displayTime;
		for (let e = 0; e < cr; e++) n.fillStyle = e === 8 ? "#161a20" : e % 2 ? "#141414" : "#171717", n.fillRect($, x(e), i - $, l);
		let h = _.musicBuffer;
		if (h && g.peaksFor !== h && (g.peaks = ti(h), g.peaksFor = h), h && g.peaks) {
			let e = g.peaks, t = f + 2 + l * 8 / 2, r = l * 8 / 2;
			n.fillStyle = "rgba(255,255,255,0.07)", n.beginPath();
			let a = _.data.first;
			for (let o = $; o < i; o++) {
				let i = (k(o, u) + a) * 200, s = i >= 0 && i < e.length ? e[i | 0] : 0;
				n.rect(o, t - s * r, 1, Math.max(1, s * r * 2));
			}
			n.fill();
		}
		let v = _.compiled?.timing;
		if (v) {
			let e = t.divisor, r = Math.max(0, Math.floor(v.posAt(u) * e)), i = Math.ceil(v.posAt(d) * e), a = (v.timeAt((r + 1) / e) - v.timeAt(r / e)) * g.pps, o = a < 4 ? Math.ceil(4 / Math.max(a, .01)) : 1;
			n.font = "10px ui-monospace, monospace", n.textBaseline = "middle";
			for (let t = r; t <= i; t++) {
				let r = t % e === 0, i = t * 4 % e == 0;
				if (!r && !i && t % o) continue;
				let a = Math.round(E(v.timeAt(t / e), u)) + .5;
				a < $ || (n.fillStyle = rr(t, e), n.fillRect(a, r ? 0 : f, r ? 1.5 : 1, s), r && (n.fillStyle = "#a3a3a3", F(n, String(t / e + 1), a + 4, f / 2, {
					align: "left",
					base: "bottom",
					dx: -2,
					dy: -f / 2 + 3
				})));
			}
		}
		if (n.fillStyle = "rgba(255,255,255,0.02)", n.fillRect($, 0, i - $, f), v && _.compiled) {
			n.font = "600 10px ui-monospace, monospace";
			for (let e of v.segs) {
				let t = E(e.time, u);
				t < -10 || t > i || (n.fillStyle = "#f5b83d", n.fillRect(t, 0, 2, f), F(n, `${+e.bpm.toFixed(3)}`, t + 5, f / 2 + .5, {
					align: "right",
					base: "top",
					dx: -3,
					dy: f / 2 - 3
				}));
			}
			for (let e of v.hs) {
				let t = E(e.time, u);
				t < -10 || t > i || (n.fillStyle = "#7cc4ff", n.fillRect(t, f - 6, 2, 6), F(n, `HS${e.value}`, t + 5, f - 4, {
					align: "left",
					base: "top",
					dx: -7,
					dy: 7 - f
				}));
			}
		}
		let b = t.selection, C = g.drag, w = Math.max(4, l * .36), D = M();
		for (let e of [0, 1]) for (let r of D) {
			let i = ei(r), s = b.has(i);
			if (e === 1 !== s) continue;
			let d = r.time, f = dr(r), p = 0;
			if (C && s && C.kind === "move" && C.dPos && v) {
				let e = c(t.posOf(i) ?? o(0)) + c(C.dPos);
				d = v.timeAt(e), f < 8 && (f = O(f + 1, C.dRow ?? 0) - 1);
			}
			C && C.kind === "resize" && C.id === i && C.endPos && v && (p = v.timeAt(C.endPos) - (r.type === "slide" ? r.start + r.dur : r.type === "hold" || r.type === "touchHold" ? r.time + r.dur : r.time));
			let m = E(d, u), h = x(f) + l / 2, g = ur(r);
			if (r.type === "hold" || r.type === "touchHold") {
				let e = E(d + r.dur + p, u);
				n.fillStyle = g, n.globalAlpha = .55, oi(n, m - w, h - w * .7, Math.max(w * 2, e - m + w), w * 1.4, w * .7), n.fill(), n.globalAlpha = 1;
			}
			if (r.type === "slide") {
				let e = E(r.start + (d - r.time), u), t = E(r.start + r.dur + (d - r.time) + p, u), i = f - dr(r), a = (e) => x(((e - 1 + i) % 8 + 8) % 8) + l / 2, o = [[e, h]], s = r.segments.length ? r.segments : [`${r.key}-${r.end}`];
				s.forEach((n, i) => {
					let c = n.match(/(\d)\D*$/), l = i === s.length - 1 ? r.end : c ? +c[1] : r.end;
					o.push([e + (t - e) * (i + 1) / s.length, a(l)]);
				}), n.strokeStyle = g, n.globalAlpha = .75, n.lineWidth = 1.5, n.setLineDash([2, 3]), n.beginPath(), n.moveTo(m, h), n.lineTo(e, h), n.stroke(), n.setLineDash([]), n.lineWidth = Math.max(3, w * .55), n.lineJoin = "round", n.lineCap = "round", n.beginPath(), n.moveTo(o[0][0], o[0][1]);
				for (let e of o.slice(1)) n.lineTo(e[0], e[1]);
				n.stroke(), n.globalAlpha = 1;
				let [c, _] = o[o.length - 2], [v, y] = o[o.length - 1], b = Math.atan2(y - _, v - c), S = Math.max(7, w * .95);
				n.fillStyle = g, n.beginPath(), n.moveTo(v + Math.cos(b) * S * .6, y + Math.sin(b) * S * .6), n.lineTo(v + Math.cos(b + 2.5) * S, y + Math.sin(b + 2.5) * S), n.lineTo(v + Math.cos(b - 2.5) * S, y + Math.sin(b - 2.5) * S), n.closePath(), n.fill(), n.strokeStyle = "rgba(0,0,0,.55)", n.lineWidth = 1, n.stroke(), t - e > 36 && (n.font = "600 10px ui-monospace, monospace", n.fillStyle = "#fff", n.textBaseline = "middle", F(n, r.segments.map((e) => e.slice(1)).join(""), e + 4, h - w - 3 < x(f) ? h + .5 : h - w, {
					align: "left",
					base: "middle",
					dx: 0,
					dy: 0
				})), r.head === "none" || r.head;
				continue;
			}
			n.fillStyle = g;
			let _ = P(r);
			if (_) {
				let e = w * (r.type === "touch" || r.type === "touchHold" ? 2.3 : r.type === "tap" && r.star ? 2.9 : 2.6);
				ee(n, m, h, () => n.drawImage(_, -e / 2, -e / 2, e, e));
			} else r.type === "tap" && r.star ? si(n, m, h, w * 1.15) : r.type === "touch" || r.type === "touchHold" ? (n.beginPath(), n.moveTo(m, h - w), n.lineTo(m + w, h), n.lineTo(m, h + w), n.lineTo(m - w, h), n.closePath(), n.fill()) : (n.beginPath(), n.arc(m, h, w, 0, Math.PI * 2), n.fill());
			(r.type === "touch" || r.type === "touchHold") && _ && (n.font = `700 ${Math.max(9, w * .95)}px ShareTechMono, ui-monospace, monospace`, n.textAlign = "center", n.textBaseline = "top", n.fillStyle = "#d4d4d4", a ? F(n, r.sensor === "C1" || r.sensor === "C2" ? "C" : r.sensor, m, h, {
				align: "center",
				base: "middle",
				dy: 0
			}) : n.fillText(r.sensor === "C1" || r.sensor === "C2" ? "C" : r.sensor, m, h + w * 1.2), n.textAlign = "left"), r.ex && !_ && (n.strokeStyle = "#fff", n.lineWidth = 1.5, n.beginPath(), n.arc(m, h, w + 2.5, 0, Math.PI * 2), n.stroke()), r.type !== "touch" && r.type !== "touchHold" || _ || (n.fillStyle = "#0d0d0d", n.font = `700 ${Math.max(8, w)}px ui-monospace, monospace`, n.textAlign = "center", n.textBaseline = "middle", F(n, r.sensor === "C1" || r.sensor === "C2" ? "C" : r.sensor, m, h + .5), n.textAlign = "left");
		}
		for (let e of D) {
			if (!b.has(ei(e))) continue;
			let r = e.time, i = dr(e);
			C && C.kind === "move" && C.dPos && v && (r = v.timeAt(c(t.posOf(ei(e)) ?? o(0)) + c(C.dPos)), i < 8 && (i = O(i + 1, C.dRow ?? 0) - 1));
			let a = E(r, u), s = x(i) + l / 2;
			n.strokeStyle = "#fff", n.lineWidth = 2, n.beginPath(), n.arc(a, s, w + 3, 0, Math.PI * 2), n.stroke();
		}
		let A = g.hover;
		if (A && !C && t.tool !== "select" && v) {
			let e = j(A.y), r = t.tool === "touch" || t.tool === "touchHold";
			if (e >= 0 && e < cr && e === 8 === r) {
				let r = t.snap(k(A.x, u)), i = E(v.timeAt(r), u), a = x(e) + l / 2;
				n.globalAlpha = .4, n.fillStyle = "#fff", n.beginPath(), n.arc(i, a, w, 0, Math.PI * 2), n.fill(), n.globalAlpha = 1;
			}
		}
		if (C && C.kind === "place" && C.pos && v) {
			let e = E(v.timeAt(C.pos), u), t = C.endPos ? E(v.timeAt(C.endPos), u) : e, r = x(C.row0) + l / 2;
			n.globalAlpha = .6, n.fillStyle = "#fff", oi(n, e - w, r - w * .7, Math.max(w * 2, t - e + w), w * 1.4, w * .7), n.fill(), n.globalAlpha = 1;
		}
		if (C && C.kind === "box" && C.x1 !== void 0 && C.y1 !== void 0) {
			n.fillStyle = "rgba(255,255,255,0.08)", n.strokeStyle = "rgba(255,255,255,0.5)", n.lineWidth = 1;
			let e = Math.min(C.x0, C.x1), t = Math.min(C.y0, C.y1);
			n.fillRect(e, t, Math.abs(C.x1 - C.x0), Math.abs(C.y1 - C.y0)), n.strokeRect(e + .5, t + .5, Math.abs(C.x1 - C.x0), Math.abs(C.y1 - C.y0));
		}
		n.fillStyle = "#0d0d0d", n.fillRect(0, 0, $, s), n.fillStyle = "#6b6b6b", n.font = "600 11px ui-monospace, monospace", n.textAlign = "center", n.textBaseline = "middle";
		for (let e = 0; e < cr; e++) F(n, e === 8 ? "T" : String(e + 1), $ / 2, x(e) + l / 2 + .5);
		n.fillStyle = "#a3a3a3", n.font = "10px ui-monospace, monospace", a || n.fillText(S(p, !0).replace(/^0:/, ""), $ / 2, f / 2), n.textAlign = "left";
		let N = Math.round(E(p, u));
		n.fillStyle = "#fff", n.fillRect(N, 0, 2, s), n.beginPath(), n.moveTo(N - 5, 0), n.lineTo(N + 7, 0), n.lineTo(N + 1, 7), n.fill();
	}
	let L = (e) => {
		let t = m.current.getBoundingClientRect();
		return a ? {
			x: t.bottom - e.clientY,
			y: e.clientX - t.left
		} : {
			x: e.clientX - t.left,
			y: e.clientY - t.top
		};
	}, te = (e) => {
		d.current = e.pointerType, m.current.setPointerCapture(e.pointerId);
		let { x: n, y: r } = L(e);
		if (g.pointers.set(e.pointerId, {
			x: n,
			y: r
		}), p.current?.closest(".ed")?.focus?.(), u.current?.(), u.current = null, g.pointers.size === 2) {
			let [e, t] = [...g.pointers.values()];
			g.drag = {
				kind: "pinch",
				x0: (e.x + t.x) / 2,
				y0: 0,
				t0: _.currentTime,
				row0: 0,
				dist0: Math.abs(e.x - t.x) || 1,
				pps0: g.pps,
				at: performance.now()
			};
			return;
		}
		if (e.button === 2) return;
		let i = k(n), a = j(r);
		l && r >= f && n >= $ && (u.current = er(e, () => {
			if (u.current = null, g.pointers.size !== 1) return;
			let t = N(n, r);
			g.drag = null, I(), l({
				x: e.clientX,
				y: e.clientY,
				pointerId: e.pointerId,
				id: t?.id ?? null,
				time: t ? null : i
			});
		}));
		let s = {
			kind: "scrub",
			x0: n,
			y0: r,
			t0: i,
			row0: a,
			wasPlaying: !_.paused,
			view0: _.currentTime
		};
		if (r < f || n < $) {
			_.paused || _.pause(), _.seek(i), g.drag = s;
			return;
		}
		let c = N(n, r);
		if (c) {
			e.shiftKey || e.ctrlKey || e.metaKey ? t.select([c.id], "toggle") : t.selection.has(c.id) || t.select([c.id]), g.drag = c.tail ? {
				...s,
				kind: "resize",
				id: c.id
			} : {
				...s,
				kind: "move",
				ids: [...t.selection],
				dPos: o(0),
				dRow: 0
			};
			return;
		}
		let h = t.tool;
		if (h !== "select" && a >= 0 && a < cr && a === 8 == (h === "touch" || h === "touchHold")) {
			let e = t.snap(i);
			g.drag = {
				...s,
				kind: "place",
				pos: e,
				key: a + 1
			}, I();
		} else e.pointerType === "mouse" ? (e.shiftKey || e.ctrlKey || e.metaKey || t.clearSelection(), g.drag = {
			...s,
			kind: "box",
			x1: n,
			y1: r
		}) : g.drag = {
			...s,
			kind: "pan"
		};
	}, ne = (e) => {
		let { x: n, y: r } = L(e);
		g.pointers.has(e.pointerId) && g.pointers.set(e.pointerId, {
			x: n,
			y: r
		});
		let i = g.drag;
		if (!i) {
			if (e.pointerType === "mouse") {
				g.hover = {
					x: n,
					y: r
				};
				let e = N(n, r);
				m.current.style.cursor = e ? e.tail ? a ? "ns-resize" : "ew-resize" : "grab" : r < f ? a ? "row-resize" : "col-resize" : t.tool === "select" ? "default" : "crosshair", I();
			}
			return;
		}
		i.moved ||= Math.abs(n - i.x0) > 3 || Math.abs(r - i.y0) > 3;
		let s = _.compiled?.timing;
		switch (i.kind) {
			case "pinch": {
				let [e, t] = [...g.pointers.values()];
				if (!e || !t) return;
				g.pps = ri(i.pps0 * Math.abs(e.x - t.x) / i.dist0), I();
				return;
			}
			case "scrub":
				_.seek(k(n));
				return;
			case "pan": {
				if (!i.moved) return;
				let e = (n - i.x0) / g.pps;
				_.paused || _.pause(), _.seek(i.view0 - e);
				return;
			}
			case "box":
				i.x1 = n, i.y1 = r, I();
				return;
			case "move": {
				if (!s || !i.moved) return;
				i.dPos = A(t.snap(k(n, R(i))), t.snap(i.t0));
				let e = j(r);
				i.dRow = i.row0 < 8 && e >= 0 && e < 8 ? e - i.row0 : 0, I();
				return;
			}
			case "resize":
			case "place": {
				if (!s) return;
				let e = i.id, r = i.kind === "place" ? i.pos : t.posOf(e);
				if (!r) return;
				let a = t.snap(k(n, R(i)));
				if (i.kind === "resize" && t.note(e)?.kind === "slide") {
					let e = t.snap(s.timeAt(r) + 60 / s.bpmAt(r) + .001);
					h(a, e) < 0 && (a = e);
				}
				h(a, r) <= 0 && (a = o(r.n * t.divisor + r.d, r.d * t.divisor)), i.endPos = a, I();
			}
		}
	}, R = (e) => (e.view0 ?? _.currentTime) - (g.w - $) * .25 / g.pps, z = (e) => {
		g.pointers.delete(e.pointerId);
		let r = g.drag;
		if (g.drag = null, !r) return;
		let i = _.compiled?.timing;
		switch (r.kind) {
			case "pinch":
				performance.now() - (r.at ?? 0) < 260 && Math.abs(g.pps / (r.pps0 ?? g.pps) - 1) < .08 && !s && t.undo();
				break;
			case "scrub":
			case "pan":
				r.kind === "pan" && !r.moved && _.seek(t.timeOf(t.snap(r.t0))), r.wasPlaying && _.play();
				break;
			case "box": {
				if (!r.moved) {
					_.seek(t.timeOf(t.snap(r.t0)));
					break;
				}
				let n = k(Math.min(r.x0, r.x1), R(r)), i = k(Math.max(r.x0, r.x1), R(r)), a = Math.floor((Math.min(r.y0, r.y1) - f - 2) / y()), o = Math.floor((Math.max(r.y0, r.y1) - f - 2) / y()), s = (_.compiled?.notes ?? []).filter((e) => {
					let t = v(dr(e));
					return e.time >= n && e.time <= i && t >= a && t <= o;
				}).map(ei);
				t.select(s, e.shiftKey ? "add" : "set");
				break;
			}
			case "move":
				if (r.moved && r.dPos && (r.dPos.n !== 0 || r.dRow)) {
					let e = r.dRow ?? 0;
					t.move(r.ids, r.dPos, e ? (t) => ii(t, e) : void 0);
				} else if (!r.moved && !e.shiftKey) {
					let e = N(r.x0, r.y0);
					e && (t.select([e.id]), _.settings.seekOnSelect && _.seek(e.n.time));
				}
				break;
			case "resize":
				if (r.endPos && r.id && i) {
					let e = t.posOf(r.id);
					t.update([r.id], (t) => ai(t, e, r.endPos, i), "Change length");
				}
				break;
			case "place": {
				if (!r.pos || !i) break;
				let e = t.flags, a = r.endPos ? D(A(r.endPos, r.pos)) : t.holdLen, o;
				switch (t.tool) {
					case "hold":
						o = C.hold(r.key, e, a);
						break;
					case "touchHold":
						o = C.touchHold(n.current === "C" ? "C" : n.current, e, a);
						break;
					case "touch":
						o = C.touch(n.current, e);
						break;
					case "slide":
						o = C.slide(r.key, "-", [O(r.key, 4)], e, r.endPos ? D(A(r.endPos, r.pos)) : t.slideLen);
						break;
					default: o = C.tap(r.key, e);
				}
				let s = t.findAt(r.pos, o);
				s ? t.select([s]) : t.addNotes(r.pos, [o]);
			}
		}
		I();
	}, B = b(t);
	B.current = t;
	let V = b(null);
	w(() => {
		let e = ar(_, () => B.current);
		return V.current = e, () => e.stop();
	}, [_]);
	let H = (t) => {
		if (t.preventDefault(), t.ctrlKey || t.metaKey) {
			let n = t.deltaY < 0 ? 1 : -1, r = ir(B.current, n);
			e.notify(`1/${r}`), I();
			return;
		}
		if (t.altKey) {
			g.pps = ri(g.pps * Math.exp(-t.deltaY * .002)), I();
			return;
		}
		let n = (Math.abs(t.deltaX) > Math.abs(t.deltaY) ? t.deltaX : a ? -t.deltaY : t.deltaY) * (t.deltaMode === 1 ? 16 : 1);
		V.current?.scroll(n, t.shiftKey);
	};
	w(() => {
		let e = m.current;
		return e.addEventListener("wheel", H, { passive: !1 }), () => e.removeEventListener("wheel", H);
	}, [t, a]);
	let re = (e) => {
		g.pps = ri(g.pps * e), I();
	};
	return /* @__PURE__ */ r("div", {
		class: "timeline" + (a ? " vertical" : ""),
		ref: p,
		children: [/* @__PURE__ */ r("canvas", {
			ref: m,
			onPointerDown: te,
			onPointerMove: ne,
			onPointerUp: z,
			onPointerCancel: z,
			onPointerLeave: () => {
				g.hover = null, I();
			},
			onContextMenu: (e) => {
				if (e.preventDefault(), d.current !== "mouse") return;
				let { x: n, y: r } = L(e), i = N(n, r);
				i && t.remove([i.id]);
			},
			onDblClick: (e) => {
				let { x: n, y: r } = L(e);
				N(n, r) || _.seek(t.timeOf(t.snap(k(n))));
			}
		}), /* @__PURE__ */ r("div", {
			class: "tl-zoom",
			onPointerDown: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ r("button", {
				type: "button",
				title: "Zoom in (Alt+Wheel)",
				"aria-label": "Zoom in",
				onClick: () => re(1.28),
				children: /* @__PURE__ */ r(i, {
					name: "zoomin",
					size: 14
				})
			}), /* @__PURE__ */ r("button", {
				type: "button",
				title: "Zoom out (Alt+Wheel)",
				"aria-label": "Zoom out",
				onClick: () => re(.78125),
				children: /* @__PURE__ */ r(i, {
					name: "zoomout",
					size: 14
				})
			})]
		})]
	});
}
var ri = (e) => Math.max(15, Math.min(3e3, e));
function ii(e, t) {
	let n = structuredClone(e);
	if (n.kind === "tap" || n.kind === "hold") n.key = O(n.key, t);
	else if (n.kind === "slide") {
		n.key = O(n.key, t);
		for (let e of n.paths) for (let n of e.segments) n.shape !== "code" && (n.keys = n.keys.map((e) => O(e, t)));
	}
	return n;
}
function ai(e, t, n, r) {
	let i = structuredClone(e), a = A(n, t);
	if (i.kind === "hold" || i.kind === "touchHold") i.dur = D(a);
	else if (i.kind === "slide") {
		let e = o(1, 4), t = A(a, e);
		if (t.n > 0) {
			let e = i.paths[0].segments[i.paths[0].segments.length - 1], n = i.paths[0].segments;
			for (let e of n) delete e.dur;
			e.dur = D(t);
		}
	}
	return i;
}
function oi(e, t, n, r, i, a) {
	e.beginPath(), e.roundRect ? e.roundRect(t, n, r, i, Math.min(a, i / 2, r / 2)) : e.rect(t, n, r, i);
}
function si(e, t, n, r) {
	e.beginPath();
	for (let i = 0; i < 10; i++) {
		let a = -Math.PI / 2 + i * Math.PI / 5, o = i % 2 ? r * .45 : r;
		e.lineTo(t + Math.cos(a) * o, n + Math.sin(a) * o);
	}
	e.closePath(), e.fill();
}
// src/ui/editor/menus.ts
function ci(e, n) {
	let r = e.selection.has(n) && e.selection.size > 1 ? [...e.selection] : [n];
	e.selection.has(n) || e.select([n]);
	let i = r.map((t) => e.note(t)).filter(Boolean), a = (e) => i.length > 0 && i.every((t) => j(t, e)), o = (n, i) => ({
		id: n,
		icon: i,
		label: t(n),
		on: a(n),
		run: () => e.toggleFlag(n, r)
	}), s = i.some((e) => e.kind === "tap");
	return [
		o("break", "break"),
		o("ex", "ex"),
		{
			id: "mirror",
			icon: "mirror",
			label: t("mirrorLR"),
			run: () => e.mirror("lr", r)
		},
		{
			id: "rotate",
			icon: "rotate",
			label: t("rotate"),
			run: () => e.rotate(1, r)
		},
		{
			id: "delete",
			icon: "trash",
			label: t("delete"),
			danger: !0,
			run: () => e.remove(r)
		},
		{
			id: "copy",
			icon: "copy",
			label: t("copy"),
			run: () => void e.copy(r)
		},
		{
			id: "star",
			icon: "star",
			label: t("star"),
			on: a("star"),
			disabled: !s,
			run: () => e.toggleFlag("star", r)
		},
		o("firework", "firework")
	];
}
function li(e, n, r = {}) {
	let i = (r, i) => ({
		id: r,
		icon: i,
		label: t(r),
		on: e.tool === r,
		run: () => n(r)
	});
	return [
		i("tap", "tap"),
		i("hold", "hold"),
		i("slide", "slide"),
		i("touch", "touch"),
		i("touchHold", "touchhold"),
		{
			id: "seek",
			icon: "right",
			label: t("seekHere"),
			disabled: !r.seek,
			run: () => r.seek?.()
		},
		i("select", "cursor"),
		{
			id: "paste",
			icon: "paste",
			label: t("paste"),
			disabled: !r.paste || !e.clipboard.length,
			run: () => r.paste?.()
		}
	];
}
// src/ui/editor/useRingInput.ts
var ui = .95;
function di(e, n, r) {
	let i = b({
		hover: null,
		stroke: null,
		from: null,
		keyFrom: null,
		aborted: !1
	}), [a, o] = M(null), s = b(a);
	s.current = a;
	let c = (t) => {
		let n = e.canvas, r = n.getBoundingClientRect(), i = n.width / (r.width || 1), a = n.height / (r.height || 1), o = e.view(), s = o.unit, c = (t.clientX - r.left) * i, l = (t.clientY - r.top) * a;
		return [(c - (o.x + o.size / 2)) / s, -(l - (o.y + o.size / 2)) / s];
	}, l = (e) => n.tool === "touch" || n.tool === "touchHold" ? {
		kind: "sensor",
		sensor: ce(e[0], e[1])
	} : {
		kind: "key",
		key: W(e[0], e[1])
	}, u = (t) => {
		let n = e.compiled;
		if (!n) return null;
		let r = e.currentTime, i = null, a = ui;
		for (let e of n.notes) {
			let n = e.type === "hold" || e.type === "touchHold" ? e.time + e.dur : e.type === "slide" ? e.start + e.dur : e.time;
			if (r < e.time - .35 || r > n + .05) continue;
			let o = e.type === "touch" || e.type === "touchHold" ? R(e.sensor) : B(e.key, z), s = Math.hypot(o[0] - t[0], o[1] - t[1]) + Math.abs(e.time - r) * .6;
			s < a && (a = s, i = e);
		}
		return i;
	}, d = (t) => {
		let r = n.snap(e.currentTime), i = n.flags, a;
		switch (n.tool) {
			case "hold":
				a = C.hold(t.key, i, n.holdLen);
				break;
			case "touch":
				a = C.touch(t.sensor, i);
				break;
			case "touchHold":
				a = C.touchHold(t.sensor, i, n.holdLen);
				break;
			default: a = C.tap(t.key, i);
		}
		return n.addNotes(r, [a]);
	}, f = (t, r, i) => {
		let a = et(i, ue(t, r));
		if (!a.length) return;
		let s = [];
		for (let e of a) s.some((t) => ta(t.path, e.path)) || s.push(e);
		let c = s[0], l = n.snap(e.currentTime), u = n.addNotes(l, [C.slide(t, c.shape, c.keys, n.flags, n.slideLen)], "Add slide");
		u[0] && o({
			id: u[0],
			from: t,
			cands: s.slice(0, 6),
			chosen: 0
		});
	}, p = (e) => {
		let t = s.current;
		if (!t) return;
		let r = t.cands[e];
		n.update([t.id], (e) => {
			if (e.kind !== "slide") return;
			let t = e.paths[0].segments[0];
			t.shape = r.shape, t.keys = [...r.keys];
		}, "Slide shape"), o({
			...t,
			chosen: e
		});
	};
	w(() => {
		let e = () => {
			let e = s.current;
			e && (!n.selection.has(e.id) || n.selection.size !== 1) && o(null);
		};
		return n.addEventListener("select", e), () => n.removeEventListener("select", e);
	}, [n]);
	let m = (t) => {
		if (t.button !== 0 && t.pointerType === "mouse") return;
		let a = c(t);
		if (Math.hypot(a[0], a[1]) > 5.6) return;
		if (i.current.aborted = !1, n.tool === "select" || r) {
			let r = u(a), i = t.shiftKey || t.ctrlKey || t.metaKey;
			r ? n.select([_(r.groupId, r.index)], i ? "toggle" : "set") : i || n.clearSelection(), e.invalidate();
			return;
		}
		t.preventDefault();
		let o = e.canvas;
		o.setPointerCapture(t.pointerId);
		let s = i.current;
		s.hover = l(a), n.tool === "slide" && (s.from = W(a[0], a[1]), s.stroke = [B(s.from), a]), e.invalidate();
		let p = (t) => {
			let n = c(t);
			s.stroke ? s.stroke.push(n) : s.hover = l(n), e.invalidate();
		}, m = (n) => {
			o.removeEventListener("pointermove", p), o.removeEventListener("pointerup", m), o.removeEventListener("pointercancel", m);
			let r = c(n);
			if (n.type === "pointerup" && !s.aborted) {
				if (s.stroke && s.from != null) {
					let e = W(r[0], r[1]), t = Math.hypot(r[0], r[1]) > 2.6 || s.stroke.length > 3;
					e !== s.from && t && f(s.from, e, [...s.stroke, B(e)]);
				} else s.hover && d(s.hover);
			}
			s.stroke = null, s.from = null, t.pointerType !== "mouse" && (s.hover = null), e.invalidate();
		};
		o.addEventListener("pointermove", p), o.addEventListener("pointerup", m), o.addEventListener("pointercancel", m);
	}, h = (t) => {
		if (t.pointerType !== "mouse" || i.current.stroke) return;
		let a = c(t), o = n.tool === "select" || r || Math.hypot(a[0], a[1]) > 5.6 ? null : l(a), s = i.current.hover;
		JSON.stringify(o) !== JSON.stringify(s) && (i.current.hover = o, e.invalidate());
	};
	return w(() => {
		let t = e.canvas, n = () => {
			i.current.hover = null, e.invalidate();
		};
		return t.addEventListener("pointermove", h), t.addEventListener("pointerleave", n), () => {
			t.removeEventListener("pointermove", h), t.removeEventListener("pointerleave", n);
		};
	}), {
		onPointerDown: m,
		overlay: (t, r) => {
			let a = r.unit, o = r.x + r.size / 2, s = r.y + r.size / 2, c = (e) => o + e[0] * a, l = (e) => s - e[1] * a, u = i.current;
			t.save(), t.lineCap = "round", t.lineJoin = "round";
			let d = e.compiled;
			if (d && n.selection.size) {
				for (let e of d.notes) {
					if (!n.selection.has(_(e.groupId, e.index))) continue;
					let i = e.time - r.time;
					if (i < -.25 || i > 1) continue;
					let o = 1 - Math.max(0, i), s = e.type === "touch" || e.type === "touchHold" ? R(e.sensor) : B(e.key, z);
					t.strokeStyle = `rgba(255,255,255,${.25 + .65 * o})`, t.lineWidth = Math.max(2, a * .08), t.setLineDash([a * .18, a * .12]), t.beginPath(), t.arc(c(s), l(s), a * .78, 0, Math.PI * 2), t.stroke();
				}
				t.setLineDash([]);
			}
			if (u.hover) {
				let e = u.hover.kind === "key" ? B(u.hover.key, z) : R(u.hover.sensor);
				t.fillStyle = "rgba(255,255,255,0.14)", t.strokeStyle = "rgba(255,255,255,0.7)", t.lineWidth = Math.max(1.5, a * .05), t.beginPath(), t.arc(c(e), l(e), a * (u.hover.kind === "key" ? .62 : .55), 0, Math.PI * 2), t.fill(), t.stroke(), t.fillStyle = "#fff", t.font = `600 ${Math.round(a * .42)}px system-ui, sans-serif`, t.textAlign = "center", t.textBaseline = "middle";
				let n = u.hover.kind === "key" ? String(u.hover.key) : u.hover.sensor, r = u.hover.kind === "key" ? B(u.hover.key, z + .85) : e;
				t.fillText(n, c(r), l(r) + (u.hover.kind === "key" ? 0 : -a * .75));
			}
			if (u.stroke && u.from != null && u.stroke.length > 1) {
				let e = u.stroke[u.stroke.length - 1], n = W(e[0], e[1]);
				if (n !== u.from) {
					let e = et([...u.stroke, B(n)], ue(u.from, n))[0];
					e && (t.strokeStyle = "rgba(71,182,255,0.9)", t.lineWidth = a * .22, t.globalAlpha = .55, ea(t, e.path, c, l), t.globalAlpha = 1, t.fillStyle = "#fff", t.font = `600 ${Math.round(a * .4)}px ui-monospace, monospace`, t.textAlign = "center", t.fillText(e.code, o, s + a * 5.9 > r.y + r.size ? s - a * .2 : s + a * .2));
					let i = B(n, z);
					t.strokeStyle = "rgba(255,255,255,0.8)", t.lineWidth = Math.max(1.5, a * .05), t.beginPath(), t.arc(c(i), l(i), a * .62, 0, Math.PI * 2), t.stroke();
				}
				t.strokeStyle = "rgba(255,255,255,0.5)", t.lineWidth = Math.max(2, a * .06), ea(t, u.stroke, c, l);
			}
			t.restore();
		},
		key: (t) => {
			if (r) return !1;
			let a = i.current;
			if (n.tool === "select") return !1;
			if (n.tool === "touch" || n.tool === "touchHold") return d({
				kind: "sensor",
				sensor: "A" + t
			}), !0;
			if (n.tool === "slide") {
				if (a.keyFrom == null || a.keyFrom === t) return a.keyFrom = t, a.hover = {
					kind: "key",
					key: t
				}, e.invalidate(), !0;
				let n = a.keyFrom;
				return a.keyFrom = null, a.hover = null, f(n, t, [B(n), B(t)]), !0;
			}
			return d({
				kind: "key",
				key: t
			}), !0;
		},
		choice: a,
		choose: p,
		menuAt: (a, o) => {
			let s = c(a);
			if (Math.hypot(s[0], s[1]) > 5.6) return null;
			let l = i.current;
			l.aborted = !0, l.stroke = null, l.from = null, l.hover = null, e.invalidate();
			let f = u(s);
			if (f) return {
				items: ci(n, _(f.groupId, f.index)),
				title: ""
			};
			if (r) return null;
			let p = W(s[0], s[1]), m = ce(s[0], s[1]), h = (e, t) => () => {
				let r = n.tool;
				n.tool = e, d(t), n.tool = r;
			};
			return {
				items: [
					{
						id: "p-tap",
						icon: "tap",
						label: `${t("tap")} · ${p}`,
						run: h("tap", {
							kind: "key",
							key: p
						})
					},
					{
						id: "p-hold",
						icon: "hold",
						label: `${t("hold")} · ${p}`,
						run: h("hold", {
							kind: "key",
							key: p
						})
					},
					{
						id: "p-touch",
						icon: "touch",
						label: `${t("touch")} · ${m}`,
						run: h("touch", {
							kind: "sensor",
							sensor: m
						})
					},
					{
						id: "p-touchHold",
						icon: "touchhold",
						label: `${t("touchHold")} · ${m}`,
						run: h("touchHold", {
							kind: "sensor",
							sensor: m
						})
					},
					...function(e) {
						return ["break", "ex"].map((n) => ({
							id: "flag-" + n,
							icon: n,
							label: t(n),
							on: e.flags[n],
							run: () => {
								e.flags = {
									...e.flags,
									[n]: !e.flags[n]
								}, e.dispatchEvent(new Event("select"));
							}
						}));
					}(n),
					{
						id: "slide",
						icon: "slide",
						label: t("slide"),
						on: n.tool === "slide",
						run: () => o.setTool("slide")
					},
					{
						id: "select",
						icon: "cursor",
						label: t("select"),
						on: n.tool === "select",
						run: () => o.setTool("select")
					}
				],
				title: t("placeHere")
			};
		},
		clearChoice: () => o(null),
		cancel: () => {
			let t = i.current.keyFrom != null;
			return i.current.keyFrom = null, i.current.hover = null, e.invalidate(), t;
		}
	};
}
function ea(e, t, n, r) {
	e.beginPath(), t.forEach((t, i) => i ? e.lineTo(n(t), r(t)) : e.moveTo(n(t), r(t))), e.stroke();
}
function ta(e, t) {
	if (e.length !== t.length) {
		let n = (e) => e[Math.floor(e.length / 2)];
		return Math.hypot(n(e)[0] - n(t)[0], n(e)[1] - n(t)[1]) < .05 && e.length > 2 == t.length > 2;
	}
	return e.every((e, n) => Math.hypot(e[0] - t[n][0], e[1] - t[n][1]) < .05);
}
// src/ui/editor/EditorApp.tsx
var na = [
	{
		id: "select",
		icon: "cursor",
		key: "Q"
	},
	{
		id: "tap",
		icon: "tap",
		key: "W"
	},
	{
		id: "hold",
		icon: "hold",
		key: "E"
	},
	{
		id: "slide",
		icon: "slide",
		key: "R"
	},
	{
		id: "touch",
		icon: "touch",
		key: "T"
	},
	{
		id: "touchHold",
		icon: "touchhold",
		key: "Y"
	}
], ra = [
	1,
	2,
	3,
	4,
	6,
	8,
	12,
	16,
	24,
	32,
	48,
	64,
	96,
	128,
	192,
	384
], ia = (e, t) => {
	try {
		let n = Number(localStorage.getItem("maicanvas:" + e));
		return Number.isFinite(n) && n > 0 ? n : t;
	} catch {
		return t;
	}
}, aa = (e, t) => {
	try {
		localStorage.setItem("maicanvas:" + e, String(t));
	} catch {}
};
function oa({ ctx: n, leading: a }) {
	let { store: s } = n, c = s.player, l = n.readonly.value, u = b(/* @__PURE__ */ new Map()), d = () => {
		let e = c.difficulty, t = u.current.get(e);
		if (t && t.text === c.chart) return t;
		let n = new P({
			apply: (e, t) => c.setChartModel(e, t),
			timing: () => c.compiled?.timing ?? null
		}, c.chart);
		return u.current.set(e, n), n;
	}, [f, p] = M(d), h = b(f);
	h.current = f, w(() => {
		let e = () => {
			u.current.clear(), p(d());
		};
		return c.addEventListener("load", e), () => c.removeEventListener("load", e);
	}, []), g(() => {
		s.difficulty.value, s.version.value;
		let e = d();
		e !== h.current && p(e);
	}), G(f);
	let _ = b(null), [S, C] = M("wide");
	ee(() => {
		let e = new ResizeObserver(([e]) => {
			let t = e.contentRect.width;
			C(t >= 1100 ? "wide" : t >= 700 ? "medium" : "narrow");
		});
		return e.observe(_.current), () => e.disconnect();
	}, []);
	let [T, D] = M("props"), [O, j] = M(!1), [N, F] = M(() => ia("dock", 210)), [I, te] = M(!1), [R, z] = M(() => ia("tlw", 300)), [B, ie] = M(() => ia("sidew", 340)), [ae, oe] = M(() => ia("side", 1) !== 0), U = n.timeline.value === "vertical", [W, ce] = M(null), le = b(null);
	le.current = W;
	let [ue, de] = M(!1), et = b("C");
	w(() => {
		if (l || n.host.getAttribute("tour") === "off" || ne("tour-editor")) return;
		let e = setTimeout(() => {
			n.layer.value || (n.layer.value = "tour");
		}, 700);
		return () => clearTimeout(e);
	}, []);
	let K = di(c, f, l), q = b(K);
	q.current = K, w(() => (c.overlay = W === null ? (e, t) => q.current.overlay(e, t) : void 0, c.invalidate(), () => {
		c.overlay = void 0, c.invalidate();
	}), [W]), w(() => {
		let e = () => c.invalidate();
		return f.addEventListener("select", e), () => f.removeEventListener("select", e);
	}, [f]);
	let [tt, nt] = M(null), rt = b("mouse"), it = b(() => {}), at = (e, t) => {
		let n = q.current.menuAt(e, { setTool: (e) => it.current(e) });
		n && nt({
			x: e.clientX,
			y: e.clientY,
			pointerId: t,
			items: n.items,
			title: n.title
		});
	}, ot = e(() => (e) => {
		rt.current = e.pointerType, q.current.onPointerDown(e), le.current === null && er(e, () => at(e, e.pointerId));
	}, []);
	w(() => {
		let e = c.canvas, t = (e) => {
			e.preventDefault(), rt.current === "mouse" && le.current === null && at(e);
		}, n = ar(c, () => h.current), r = (e) => {
			if (le.current !== null) return;
			if (e.preventDefault(), e.ctrlKey || e.metaKey) {
				let t = ir(h.current, e.deltaY < 0 ? 1 : -1);
				s.notify(`1/${t}`);
				return;
			}
			let t = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : -e.deltaY) * (e.deltaMode === 1 ? 16 : 1);
			n.scroll(t, e.shiftKey);
		};
		return e.addEventListener("contextmenu", t), e.addEventListener("wheel", r, { passive: !1 }), () => {
			n.stop(), e.removeEventListener("contextmenu", t), e.removeEventListener("wheel", r);
		};
	}, []);
	let st = (e) => {
		if (e.id) return nt({
			x: e.x,
			y: e.y,
			pointerId: e.pointerId,
			items: ci(f, e.id)
		});
		l || nt({
			x: e.x,
			y: e.y,
			pointerId: e.pointerId,
			title: t("toolMenu"),
			items: li(f, (e) => it.current(e), {
				seek: e.time === null ? void 0 : () => c.seek(f.timeOf(f.snap(e.time))),
				paste: e.time === null ? void 0 : () => f.paste(f.snap(e.time))
			})
		});
	}, J = (e) => {
		f.tool = e, K.cancel(), f.dispatchEvent(new Event("select"));
	};
	it.current = J;
	let Y = (e) => {
		f.selection.size ? f.toggleFlag(e) : (f.flags = {
			...f.flags,
			[e]: !f.flags[e]
		}, f.dispatchEvent(new Event("select")));
	}, ct = (e) => {
		f.divisor = e, f.dispatchEvent(new Event("select")), c.invalidate();
	}, lt = (e) => {
		let t = ra.indexOf(f.divisor), n = t < 0 ? ra.findIndex((e) => e > f.divisor) : t + e;
		ct(ra[Math.max(0, Math.min(ra.length - 1, n))]);
	}, ut = (e, t = !1) => {
		let n = c.currentTime, r = t ? 1 : f.divisor, i = f.snap(n, r), a = f.timeOf(i), s = o(1, r);
		e > 0 && a <= n + 1e-4 && (i = m(i, s)), e < 0 && a >= n - 1e-4 && (i = A(i, s)), i.n < 0 && (i = o(0)), c.seek(f.timeOf(i));
	}, dt = (e) => {
		let t = c.currentTime, n = f.chart.groups, r = n.map((e) => f.timeOf(e.pos)), i = -1;
		if (e > 0) i = r.findIndex((e) => e > t + .001);
		else for (let e = r.length - 1; e >= 0; e--) if (r[e] < t - .001) {
			i = e;
			break;
		}
		if (i < 0) return;
		let a = n[i];
		c.seek(r[i]), f.select(a.notes.map((e, t) => `${a.id}:${t}`));
	}, en = () => {
		if (W !== null) return;
		let e = c.currentTime;
		ce(e), c.setPlayMode("auto"), c.seek(Math.max(c.startTime, e - 2)), c.play();
	}, tn = () => {
		W !== null && (c.pause(), c.setPlayMode("auto"), c.seek(W), ce(null));
	}, nn = async () => V(await n.host.exportZip(), H(c.data.title) + ".zip"), rn = () => V(new Blob([c.getMaidata()], { type: "text/plain;charset=utf-8" }), "maidata.txt"), an = async () => V(await n.host.captureFrame({ size: 1080 }), H(c.data.title) + ".png"), on = async (e, r) => {
		let i = n.files.value ?? {
			maidata: c.getMaidata(),
			extra: /* @__PURE__ */ new Map()
		};
		if (r === null) {
			e === "audio" ? await c.setAudio(null) : e === "background" ? await c.setBackground(null) : c.setVideo(null), n.files.value = {
				...i,
				[e]: void 0
			}, s.version.value++;
			return;
		}
		let a = r ?? (await re({ accept: e === "audio" ? "audio/*,.mp3,.ogg,.wav,.m4a,.flac" : e === "video" ? "video/*" : "image/*" }))[0];
		if (!a) return;
		try {
			e === "audio" ? await c.setAudio(a) : e === "background" ? await c.setBackground(a) : c.setVideo(a);
		} catch (e) {
			s.notify(`${t("error")}: ${String(e?.message ?? e)}`, !0);
			return;
		}
		let o = e === "audio" ? "track" + sa(a.name, ".mp3") : e === "background" ? "bg" + sa(a.name, ".jpg") : "pv" + sa(a.name, ".mp4");
		n.files.value = {
			...i,
			[e]: new File([a], o, { type: a.type })
		}, s.version.value++;
	}, sn = {
		editor: f,
		undo: () => f.undo(),
		redo: () => f.redo(),
		select: (e) => f.select(e),
		onKey: (e) => {
			if (W !== null) return e.key === "Escape" || e.key.toLowerCase() === "p" ? (tn(), !0) : !1;
			let t = e.ctrlKey || e.metaKey, n = e.key, r = n.length === 1 ? n.toLowerCase() : n, i = !0;
			if (t) r === "z" && !e.shiftKey ? f.undo() : r === "z" && e.shiftKey || r === "y" ? f.redo() : r === "c" ? f.copy() : r === "x" && !l ? f.cut() : r === "v" && !l ? f.paste(f.snap(c.currentTime)) : r === "a" ? f.selectAll() : r === "d" && !l ? (f.copy(), f.paste(m(f.snap(c.currentTime), o(1, f.divisor)))) : i = !1;
			else if (/^Digit[1-8]$|^Numpad[1-8]$/.test(e.code) && !e.altKey) i = K.key(+e.code.slice(-1));
			else if (n === " ") c.toggle();
			else if (n === "ArrowLeft" || n === "ArrowRight") {
				let t = n === "ArrowRight" ? 1 : -1;
				e.altKey && f.selection.size && !l ? f.move(f.selection, o(t, f.divisor)) : ut(t, e.shiftKey);
			} else n === "ArrowUp" || n === "ArrowDown" ? e.altKey && f.selection.size && !l ? f.rotate(n === "ArrowUp" ? 1 : -1) : dt(n === "ArrowDown" ? 1 : -1) : n === "Delete" || n === "Backspace" ? l || f.remove() : n === "Escape" ? K.cancel() || (K.choice ? K.clearChoice() : f.selection.size ? f.clearSelection() : f.tool === "select" ? i = !1 : J("select")) : n === "Home" ? c.seek(c.startTime) : n === "[" ? lt(-1) : n === "]" ? lt(1) : l ? i = !1 : r === "p" ? en() : "qwerty".includes(r) && r.length === 1 ? J(na["qwerty".indexOf(r)].id) : r === "b" ? Y("break") : r === "x" ? Y("ex") : r === "f" ? Y("firework") : n === "`" || n === "$" ? Y("star") : r === "m" && f.selection.size ? f.mirror(e.shiftKey ? "ud" : "lr") : (n === "<" || n === ",") && f.selection.size ? f.rotate(-1) : (n === ">" || n === ".") && f.selection.size ? f.rotate(1) : i = !1;
			return i && e.preventDefault(), i;
		}
	};
	n.editor.current = sn, w(() => () => {
		n.editor.current?.editor === f && (n.editor.current = null);
	}, [f]);
	let cn = (e) => {
		e.preventDefault();
		let t = e.currentTarget;
		t.setPointerCapture(e.pointerId), t.classList.add("drag");
		let n = e.clientY, r = N, i = I, a = Math.max(220, Math.round((_.current?.clientHeight ?? 700) * .68)), o = !1, s = r, c = (e) => {
			let t = e.clientY - n;
			if (Math.abs(t) > 4 && (o = !0), Q && i) {
				te(!(t < -20));
				let e = -t - 68;
				if (e > 0) {
					let t = Math.min(a, 68 + e);
					s = t, F(t);
				} else s = 68, F(68);
				return;
			}
			let c = r - t;
			if (s = c, Q) {
				if (!i && c < 26) {
					te(!0), F(68);
					return;
				}
				if (c <= 84) {
					F(68);
					return;
				}
			}
			F(Math.max(68, Math.min(a, c)));
		}, l = () => {
			if (t.classList.remove("drag"), t.removeEventListener("pointermove", c), t.removeEventListener("pointerup", l), t.removeEventListener("pointercancel", l), !o) {
				if (i) {
					te(!1), F(68);
					return;
				}
				if (r <= 72) {
					F(200), aa("dock", 200);
					return;
				}
			}
			F((e) => {
				let t = s < 94 ? 68 : e;
				return aa("dock", t), t;
			});
		};
		t.addEventListener("pointermove", c), t.addEventListener("pointerup", l), t.addEventListener("pointercancel", l);
	}, X = (e) => {
		let t = e.currentTarget;
		t.setPointerCapture(e.pointerId), t.classList.add("drag");
		let n = e.clientX, r = R, i = Math.max(180, (_.current?.clientWidth ?? 900) - 260), a = (e) => z(Math.max(150, Math.min(i, r - (e.clientX - n)))), o = () => {
			t.classList.remove("drag"), t.removeEventListener("pointermove", a), t.removeEventListener("pointerup", o), z((e) => (aa("tlw", e), e));
		};
		t.addEventListener("pointermove", a), t.addEventListener("pointerup", o);
	}, Z = (e) => {
		let t = e.currentTarget;
		t.setPointerCapture(e.pointerId), t.classList.add("drag");
		let n = e.clientX, r = B, i = (e) => ie(Math.max(280, Math.min(560, r - (e.clientX - n)))), a = () => {
			t.classList.remove("drag"), t.removeEventListener("pointermove", i), t.removeEventListener("pointerup", a), ie((e) => (aa("sidew", e), e));
		};
		t.addEventListener("pointermove", i), t.addEventListener("pointerup", a);
	}, ln = () => {
		if (S !== "wide") return j((e) => !e);
		oe((e) => (aa("side", +!e), !e));
	}, un = f.diagnostics.filter((e) => e.severity === "error").length + (c.compiled?.problems.length ?? 0), Q = S === "narrow", dn = /* @__PURE__ */ r(ua, {
		tab: T,
		setTab: D,
		editor: f,
		ctx: n,
		onReplaceMedia: on,
		onClose: S === "medium" ? () => j(!1) : void 0,
		width: S === "wide" ? B : void 0
	});
	return W === null ? /* @__PURE__ */ r("div", {
		class: "ed",
		ref: _,
		children: [
			/* @__PURE__ */ r(ca, {
				ctx: n,
				leading: a,
				editor: f,
				size: S,
				problems: un,
				onTest: en,
				onExportZip: nn,
				onExportTxt: rn,
				onExportPng: an,
				onVideo: () => de(!0),
				onProblems: () => {
					D("code"), S === "wide" ? ae || oe(!0) : j(!0);
				},
				onSide: ln,
				sideOpen: S === "wide" ? ae : O
			}),
			/* @__PURE__ */ r("div", {
				class: "ed-body",
				children: [
					!Q && !l && /* @__PURE__ */ r(da, {
						editor: f,
						setTool: J,
						flag: Y,
						setDivisor: ct
					}),
					/* @__PURE__ */ r("div", {
						class: "ed-center" + (U ? " vert" : ""),
						children: [/* @__PURE__ */ r("div", {
							class: "ed-main",
							children: [
								/* @__PURE__ */ r(k, {
									store: s,
									onCanvasPointer: ot,
									tour: "stage",
									children: K.choice && /* @__PURE__ */ r("div", {
										class: "chips-float",
										role: "listbox",
										"aria-label": t("shape"),
										children: [K.choice.cands.map((e, t) => /* @__PURE__ */ r("button", {
											class: "chip" + (t === K.choice.chosen ? " on" : ""),
											onClick: () => K.choose(t),
											children: e.code
										})), /* @__PURE__ */ r("button", {
											class: "chip",
											"aria-label": t("close"),
											onClick: K.clearChoice,
											children: /* @__PURE__ */ r(i, {
												name: "x",
												size: 14
											})
										})]
									})
								}),
								!U && /* @__PURE__ */ r("div", {
									class: "splitter",
									onPointerDown: cn,
									role: "separator",
									"aria-orientation": "horizontal"
								}),
								/* @__PURE__ */ r("div", {
									class: "ed-dock" + (!U && N <= 70 ? " collapsed" : ""),
									style: U ? void 0 : { height: Math.min(N, Math.round((_.current?.clientHeight ?? 700) * .68)) + "px" },
									"data-tour": "transport",
									children: [
										/* @__PURE__ */ r(x, { store: s }),
										/* @__PURE__ */ r(E, {
											store: s,
											difficulty: !1,
											onFullscreen: Q ? void 0 : n.toggleFullscreen,
											extra: Q && !l ? /* @__PURE__ */ r(to, {
												editor: f,
												setDivisor: ct
											}) : void 0
										}),
										!U && N > 70 && /* @__PURE__ */ r(ni, {
											store: s,
											editor: f,
											touchSensor: et,
											readonly: l,
											onMenu: st
										})
									]
								})
							]
						}), U && /* @__PURE__ */ r(v, { children: [/* @__PURE__ */ r("div", {
							class: "splitter-v",
							onPointerDown: X,
							role: "separator",
							"aria-orientation": "vertical"
						}), /* @__PURE__ */ r("div", {
							class: "ed-vtl",
							style: { width: (Q ? Math.min(R, Math.round((_.current?.clientWidth ?? 400) * .45)) : R) + "px" },
							"data-tour": "timeline",
							children: /* @__PURE__ */ r(ni, {
								store: s,
								editor: f,
								touchSensor: et,
								readonly: l,
								vertical: !0,
								onMenu: st
							})
						})] })]
					}),
					S === "wide" && ae && /* @__PURE__ */ r(v, { children: [/* @__PURE__ */ r("div", {
						class: "splitter-v side-split",
						onPointerDown: Z,
						role: "separator",
						"aria-orientation": "vertical"
					}), dn] }),
					S === "medium" && O && dn
				]
			}),
			Q && !l && /* @__PURE__ */ r(no, {
				hidden: I,
				editor: f,
				setTool: J,
				flag: Y,
				onPanel: (e) => {
					D(e), j(!0);
				}
			}),
			Q && O && /* @__PURE__ */ r(L, {
				onClose: () => j(!1),
				children: /* @__PURE__ */ r("div", {
					style: {
						height: "70vh",
						display: "flex",
						flexDirection: "column",
						minHeight: 0
					},
					children: dn
				})
			}),
			ue && /* @__PURE__ */ r(se, {
				host: n.host,
				store: s,
				onClose: () => de(!1)
			}),
			tt && /* @__PURE__ */ r(tr, {
				req: tt,
				onClose: () => nt(null)
			})
		]
	}) : /* @__PURE__ */ r("div", {
		class: "ed",
		ref: _,
		children: /* @__PURE__ */ r("div", {
			class: "test-view",
			children: [/* @__PURE__ */ r(y, {
				store: s,
				controls: "always",
				onFullscreen: n.toggleFullscreen,
				retryFrom: W,
				onPlayMode: (e) => {
					c.setPlayMode(e, e === "play" ? W : void 0), e === "play" && (c.seek(Math.max(c.startTime, W - 2)), c.play());
				}
			}), /* @__PURE__ */ r("button", {
				class: "btn sm fill back-btn",
				onClick: tn,
				children: [
					/* @__PURE__ */ r(i, {
						name: "left",
						size: 16
					}),
					" ",
					t("backToEdit")
				]
			})]
		})
	});
}
var sa = (e, t) => {
	let n = e.match(/\.[a-z0-9]{2,5}$/i);
	return n ? n[0].toLowerCase() : t;
};
function ca(e) {
	let { ctx: a, editor: o, size: s } = e, c = a.store, l = c.player;
	c.version.value;
	let [u, d] = M(null);
	return /* @__PURE__ */ r("div", {
		class: "ed-top",
		children: [
			e.leading,
			s !== "narrow" && /* @__PURE__ */ r("div", {
				class: "ed-title",
				style: { maxWidth: s === "wide" ? "240px" : "160px" },
				children: [/* @__PURE__ */ r("b", { children: l.data.title || t("untitled") }), /* @__PURE__ */ r("span", { children: l.data.artist || "—" })]
			}),
			/* @__PURE__ */ r(T, {
				store: c,
				variant: a.diffPicker.value,
				compact: s === "narrow",
				onAdd: a.readonly.value ? void 0 : (e) => {
					let t = Math.round((l.compiled?.timing.bpmAt(0) ?? 120) * 100) / 100 || 120;
					l.setField(`inote_${e}`, `(${t}){4}
,,,,
E`), l.difficulty = e;
				}
			}),
			/* @__PURE__ */ r("div", { class: "grow" }),
			/* @__PURE__ */ r(f, {
				icon: "undo",
				label: t("undo"),
				kbd: "Ctrl+Z",
				disabled: !o.canUndo,
				onClick: () => o.undo()
			}),
			/* @__PURE__ */ r(f, {
				icon: "redo",
				label: t("redo"),
				kbd: "Ctrl+Y",
				disabled: !o.canRedo,
				onClick: () => o.redo()
			}),
			e.problems > 0 && /* @__PURE__ */ r("button", {
				class: "btn sm",
				onClick: e.onProblems,
				title: t("problems"),
				children: [
					/* @__PURE__ */ r(i, {
						name: "warn",
						size: 16,
						style: { color: "#f5c542" }
					}),
					" ",
					e.problems
				]
			}),
			!a.readonly.value && /* @__PURE__ */ r("button", {
				class: "btn sm fill",
				onClick: e.onTest,
				title: `${t("testPlay")} (P)`,
				"aria-label": t("testPlay"),
				"data-tour": "test",
				children: [
					/* @__PURE__ */ r(i, {
						name: "testplay",
						size: 16
					}),
					" ",
					s === "narrow" ? "" : t(s === "wide" ? "testPlay" : "testPlayShort")
				]
			}),
			s === "wide" ? /* @__PURE__ */ r("button", {
				class: "btn sm",
				onClick: (e) => d(e.currentTarget),
				children: [
					/* @__PURE__ */ r(i, {
						name: "download",
						size: 16
					}),
					" ",
					t("export")
				]
			}) : /* @__PURE__ */ r(f, {
				icon: "download",
				label: t("export"),
				onClick: (e) => d(e.currentTarget)
			}),
			u && /* @__PURE__ */ r(n, {
				anchor: u,
				onClose: () => d(null),
				placement: "bottom",
				align: "end",
				children: [
					/* @__PURE__ */ r("button", {
						class: "menu-item",
						onClick: () => (d(null), e.onExportZip()),
						children: [
							/* @__PURE__ */ r(i, {
								name: "download",
								size: 16
							}),
							" ",
							t("exportZip")
						]
					}),
					/* @__PURE__ */ r("button", {
						class: "menu-item",
						onClick: () => (d(null), e.onExportTxt()),
						children: [
							/* @__PURE__ */ r(i, {
								name: "file",
								size: 16
							}),
							" ",
							t("exportTxt")
						]
					}),
					/* @__PURE__ */ r("button", {
						class: "menu-item",
						onClick: () => (d(null), e.onExportPng()),
						children: [/* @__PURE__ */ r(i, {
							name: "image",
							size: 16
						}), " PNG"]
					}),
					/* @__PURE__ */ r("button", {
						class: "menu-item",
						onClick: () => (d(null), e.onVideo()),
						children: [
							/* @__PURE__ */ r(i, {
								name: "record",
								size: 16
							}),
							" ",
							t("recordVideo")
						]
					})
				]
			}),
			/* @__PURE__ */ r(f, {
				tour: "layout",
				icon: a.timeline.value === "vertical" ? "layoutV" : "layoutH",
				label: a.timeline.value === "vertical" ? t("timelineVertical") : t("timelineHorizontal"),
				onClick: () => a.setTimeline(a.timeline.value === "vertical" ? "horizontal" : "vertical")
			}),
			/* @__PURE__ */ r(F, {
				store: c,
				where: "editor"
			}),
			/* @__PURE__ */ r(la, { ctx: a }),
			s !== "narrow" && /* @__PURE__ */ r(f, {
				tour: "side",
				icon: "sidebar",
				label: t("inspector"),
				onClick: e.onSide,
				on: e.sideOpen
			})
		]
	});
}
function la({ ctx: e }) {
	let [a, o] = M(null);
	return /* @__PURE__ */ r(v, { children: [/* @__PURE__ */ r(f, {
		tour: "help",
		icon: "help",
		label: t("help"),
		kbd: "?",
		onClick: (e) => o(e.currentTarget)
	}), a && /* @__PURE__ */ r(n, {
		anchor: a,
		onClose: () => o(null),
		placement: "bottom",
		align: "end",
		children: [/* @__PURE__ */ r("button", {
			class: "menu-item",
			onClick: () => (o(null), e.layer.value = "tour"),
			children: [
				/* @__PURE__ */ r(i, {
					name: "info",
					size: 16
				}),
				" ",
				t("tour")
			]
		}), /* @__PURE__ */ r("button", {
			class: "menu-item",
			onClick: () => (o(null), e.layer.value = "shortcuts"),
			children: [
				/* @__PURE__ */ r(i, {
					name: "keyboard",
					size: 16
				}),
				" ",
				t("shortcuts"),
				/* @__PURE__ */ r("span", {
					class: "hint",
					children: "?"
				})
			]
		})]
	})] });
}
function ua({ tab: e, setTab: n, editor: i, ctx: a, onReplaceMedia: o, onClose: s, width: c }) {
	let l = [
		["props", t("inspector")],
		["timing", t("timingTab")],
		["code", t("code")],
		["info", t("metadata")],
		["history", t("history")]
	];
	return /* @__PURE__ */ r("div", {
		class: "ed-side" + (s ? " drawer" : ""),
		"data-tour": "side",
		style: c ? { width: c + "px" } : void 0,
		children: [
			/* @__PURE__ */ r("div", {
				class: "tabs",
				children: [l.map(([t, i]) => /* @__PURE__ */ r("button", {
					class: "tab" + (e === t ? " on" : ""),
					onClick: () => n(t),
					children: i
				})), s && /* @__PURE__ */ r(v, { children: [/* @__PURE__ */ r("span", { class: "grow" }), /* @__PURE__ */ r(f, {
					icon: "x",
					label: t("close"),
					onClick: s
				})] })]
			}),
			e === "props" && /* @__PURE__ */ r(tt, {
				editor: i,
				store: a.store
			}),
			e === "timing" && /* @__PURE__ */ r(cn, {
				editor: i,
				store: a.store
			}),
			e === "code" && /* @__PURE__ */ r(Y, {
				editor: i,
				store: a.store
			}),
			e === "info" && /* @__PURE__ */ r(lt, {
				editor: i,
				store: a.store,
				files: a.files.value,
				onReplaceMedia: o
			}),
			e === "history" && /* @__PURE__ */ r(tn, { editor: i })
		]
	});
}
function da({ editor: e, setTool: n, flag: a, setDivisor: o }) {
	return /* @__PURE__ */ r("div", {
		class: "ed-tools",
		role: "toolbar",
		"aria-orientation": "vertical",
		"aria-label": t("tools"),
		"data-tour": "tools",
		children: [
			na.map((a) => /* @__PURE__ */ r("button", {
				class: "tool" + (e.tool === a.id ? " on" : ""),
				title: `${t(a.id)} (${a.key})`,
				"aria-pressed": e.tool === a.id,
				onClick: () => n(a.id),
				children: [/* @__PURE__ */ r(i, { name: a.icon }), /* @__PURE__ */ r("span", {
					class: "k",
					children: a.key
				})]
			})),
			/* @__PURE__ */ r("div", { class: "sep-h" }),
			/* @__PURE__ */ r(eo, {
				editor: e,
				flag: a
			}),
			/* @__PURE__ */ r("div", { class: "sep-h" }),
			/* @__PURE__ */ r(to, {
				editor: e,
				setDivisor: o
			})
		]
	});
}
function eo({ editor: e, flag: n }) {
	let a = e.selectedNotes(), o = (t) => a.length ? a.every((e) => t === "star" ? e.note.kind === "tap" && e.note.star > 0 : t === "firework" ? "firework" in e.note && e.note.firework : t === "break" ? e.note.kind === "slide" ? e.note.headBreak : e.note.break : e.note.kind === "slide" ? e.note.headEx : e.note.ex) : e.flags[t], s = [
		{
			f: "break",
			icon: "break",
			key: "B",
			label: "Break"
		},
		{
			f: "ex",
			icon: "ex",
			key: "X",
			label: "EX"
		},
		{
			f: "firework",
			icon: "firework",
			key: "F",
			label: t("firework")
		},
		{
			f: "star",
			icon: "star",
			key: "`",
			label: t("star")
		}
	];
	return /* @__PURE__ */ r(v, { children: s.map((e) => /* @__PURE__ */ r("button", {
		class: "tool flag" + (o(e.f) ? " on" : ""),
		title: `${e.label} (${e.key})`,
		"aria-pressed": o(e.f),
		onClick: () => n(e.f),
		children: [/* @__PURE__ */ r(i, { name: e.icon }), /* @__PURE__ */ r("span", {
			class: "k",
			children: e.key
		})]
	})) });
}
function to({ editor: e, setDivisor: i }) {
	let [a, o] = M(null);
	return /* @__PURE__ */ r(v, { children: [/* @__PURE__ */ r("button", {
		class: "div-btn",
		title: `${t("divisor")} ([ ])`,
		onClick: (e) => o(e.currentTarget),
		children: ["1/", e.divisor]
	}), a && /* @__PURE__ */ r(n, {
		anchor: a,
		onClose: () => o(null),
		children: [/* @__PURE__ */ r("div", {
			class: "menu-label",
			children: t("divisor")
		}), /* @__PURE__ */ r("div", {
			style: {
				display: "grid",
				gridTemplateColumns: "repeat(4, 1fr)",
				gap: "4px",
				padding: "4px"
			},
			children: ra.map((t) => /* @__PURE__ */ r("button", {
				class: "chip" + (t === e.divisor ? " on" : ""),
				style: { justifyContent: "center" },
				onClick: () => (i(t), o(null)),
				children: t
			}))
		})]
	})] });
}
function no({ hidden: e = !1, editor: n, setTool: a, flag: o, onPanel: s }) {
	let c = b(null), l = b(null), u = (e) => {
		e.currentTarget.setPointerCapture(e.pointerId), l.current = {
			y0: e.clientY,
			dy: 0,
			moved: !1
		}, c.current && (c.current.style.transition = "none");
	}, d = (e) => {
		let t = l.current;
		t && (t.dy = Math.max(0, t.y0 - e.clientY), t.dy > 4 && (t.moved = !0), c.current && (c.current.style.transform = `translateY(${-Math.min(44, t.dy * .55)}px)`));
	}, f = () => {
		let e = l.current;
		l.current = null, c.current && (c.current.style.transition = "", c.current.style.transform = ""), e && (!e.moved || e.dy >= 22) && s("props");
	};
	return /* @__PURE__ */ r("div", {
		class: "mobile-tools-wrap" + (e ? " hidden" : ""),
		ref: c,
		children: [/* @__PURE__ */ r("div", {
			class: "mobile-pull",
			role: "button",
			"aria-label": t("inspector"),
			onPointerDown: u,
			onPointerMove: d,
			onPointerUp: f,
			onPointerCancel: f,
			children: /* @__PURE__ */ r("i", {})
		}), /* @__PURE__ */ r("div", {
			class: "mobile-tools",
			role: "toolbar",
			"aria-label": t("tools"),
			"data-tour": "tools",
			children: [
				na.map((e) => /* @__PURE__ */ r("button", {
					class: "tool" + (n.tool === e.id ? " on" : ""),
					"aria-label": t(e.id),
					"aria-pressed": n.tool === e.id,
					onClick: () => a(e.id),
					children: /* @__PURE__ */ r(i, { name: e.icon })
				})),
				/* @__PURE__ */ r("div", { class: "hsep" }),
				/* @__PURE__ */ r(eo, {
					editor: n,
					flag: o
				}),
				/* @__PURE__ */ r("div", { class: "hsep" }),
				/* @__PURE__ */ r("button", {
					class: "tool",
					"aria-label": t("undo"),
					disabled: !n.canUndo,
					onClick: () => n.undo(),
					children: /* @__PURE__ */ r(i, { name: "undo" })
				}),
				/* @__PURE__ */ r("button", {
					class: "tool",
					"aria-label": t("delete"),
					disabled: !n.selection.size,
					onClick: () => n.remove(),
					children: /* @__PURE__ */ r(i, { name: "trash" })
				}),
				/* @__PURE__ */ r("button", {
					class: "tool",
					"aria-label": t("inspector"),
					onClick: () => s("props"),
					children: /* @__PURE__ */ r(i, { name: "sliders" })
				}),
				/* @__PURE__ */ r("button", {
					class: "tool",
					"aria-label": t("code"),
					onClick: () => s("code"),
					children: /* @__PURE__ */ r(i, { name: "code" })
				}),
				/* @__PURE__ */ r("button", {
					class: "tool",
					"aria-label": t("metadata"),
					onClick: () => s("info"),
					children: /* @__PURE__ */ r(i, { name: "info" })
				})
			]
		})]
	});
}
export { oa as EditorApp, H as n, re as r, V as t };
