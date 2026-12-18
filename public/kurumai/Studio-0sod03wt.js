import { A as e, B as t, C as n, D as r, E as i, L as a, O as o, Q as s, R as c, S as l, _ as u, at as d, b as f, d as p, et as m, it as h, k as g, rt as _, tt as v, v as y, x as b, y as x, z as S } from "./editor-BzRwPIK9.js";
import { n as C, r as w, t as T } from "./files-CDFAesX2.js";
import { EditorApp as E, n as D, r as O, t as k } from "./EditorApp-BPamGwp0.js";
// node_modules/idb/build/index.js
var A = (e, t) => t.some((t) => e instanceof t), j, M, N = /* @__PURE__ */ new WeakMap(), P = /* @__PURE__ */ new WeakMap(), F = /* @__PURE__ */ new WeakMap();
function ee(e) {
	let t = new Promise((t, n) => {
		let r = () => {
			e.removeEventListener("success", i), e.removeEventListener("error", a);
		}, i = () => {
			t(R(e.result)), r();
		}, a = () => {
			n(e.error), r();
		};
		e.addEventListener("success", i), e.addEventListener("error", a);
	});
	return F.set(t, e), t;
}
function te(e) {
	if (N.has(e)) return;
	let t = new Promise((t, n) => {
		let r = () => {
			e.removeEventListener("complete", i), e.removeEventListener("error", a), e.removeEventListener("abort", a);
		}, i = () => {
			t(), r();
		}, a = () => {
			n(e.error || new DOMException("AbortError", "AbortError")), r();
		};
		e.addEventListener("complete", i), e.addEventListener("error", a), e.addEventListener("abort", a);
	});
	N.set(e, t);
}
var I = {
	get(e, t, n) {
		if (e instanceof IDBTransaction) {
			if (t === "done") return N.get(e);
			if (t === "store") return n.objectStoreNames[1] ? void 0 : n.objectStore(n.objectStoreNames[0]);
		}
		return R(e[t]);
	},
	set(e, t, n) {
		return e[t] = n, !0;
	},
	has(e, t) {
		return e instanceof IDBTransaction && (t === "done" || t === "store") || t in e;
	}
};
function L(e) {
	I = e(I);
}
function R(e) {
	if (e instanceof IDBRequest) return ee(e);
	if (P.has(e)) return P.get(e);
	let t = typeof e == "function" ? function(e) {
		return (M ||= [
			"advance",
			"continue",
			"continuePrimaryKey"
		].map((e) => IDBCursor.prototype[e])).includes(e) ? function(...t) {
			return e.apply(ne(this), t), R(this.request);
		} : function(...t) {
			return R(e.apply(ne(this), t));
		};
	}(e) : (e instanceof IDBTransaction && te(e), A(e, j ||= [
		IDBIndex,
		IDBObjectStore,
		IDBCursor,
		IDBDatabase,
		IDBTransaction
	]) ? new Proxy(e, I) : e);
	return Object.is(t, e) || (P.set(e, t), F.set(t, e)), t;
}
var ne = (e) => F.get(e);
function z(e, t, { blocked: n, upgrade: r, blocking: i, terminated: a } = {}) {
	let o = indexedDB.open(e, t), s = R(o);
	return r && o.addEventListener("upgradeneeded", (e) => {
		r(R(o.result), e.oldVersion, e.newVersion, R(o.transaction), e);
	}), n && o.addEventListener("blocked", (e) => n(e.oldVersion, e.newVersion, e)), s.then((e) => {
		a && e.addEventListener("close", () => a()), i && e.addEventListener("versionchange", (e) => i(e.oldVersion, e.newVersion, e));
	}).catch(() => {}), s;
}
var re = [
	"get",
	"getKey",
	"getAll",
	"getAllKeys",
	"count"
], ie = [
	"put",
	"add",
	"delete",
	"clear"
], ae = {};
function B(e, t) {
	if (!(e instanceof IDBDatabase && !(t in e) && typeof t == "string")) return;
	if (ae[t]) return ae[t];
	let n = t.replace(/FromIndex$/, ""), r = t !== n, i = ie.includes(n);
	return !(n in (r ? IDBIndex : IDBObjectStore).prototype) || !(i || re.includes(n)) ? void 0 : ae[t] = async function(e, ...t) {
		let a = this.transaction(e, i ? "readwrite" : "readonly"), o = a.store;
		return r && (o = o.index(t.shift())), (await Promise.all([o[n](...t), i && a.done]))[0];
	};
}
L((e) => ({
	...e,
	get: (t, n, r) => B(t, n) || e.get(t, n, r),
	has: (t, n) => !!B(t, n) || e.has(t, n)
}));
var oe = [
	"advance",
	"continue",
	"continuePrimaryKey"
], V = {}, H = /* @__PURE__ */ new WeakMap(), se = /* @__PURE__ */ new WeakMap(), U = { get(e, t) {
	if (!oe.includes(t)) return e[t];
	let n = V[t];
	return n ||= V[t] = function(...e) {
		H.set(this, se.get(this)[t](...e));
	};
} };
async function* ce(...e) {
	let t = this;
	if (t instanceof IDBCursor || (t = await t.openCursor(...e)), !t) return;
	t = t;
	let n = new Proxy(t, U);
	for (se.set(n, t), F.set(n, ne(t)); t;) yield n, t = await (H.get(n) || t.continue()), H.delete(n);
}
function W(e, t) {
	return t === Symbol.asyncIterator && A(e, [
		IDBIndex,
		IDBObjectStore,
		IDBCursor
	]) || t === "iterate" && A(e, [IDBIndex, IDBObjectStore]);
}
L((e) => ({
	...e,
	get(t, n, r) {
		return W(t, n) ? ce : e.get(t, n, r);
	},
	has(t, n) {
		return W(t, n) || e.has(t, n);
	}
}));
// src/library/db.ts
var le = null;
function G() {
	return le ??= z("maicanvas", 1, { upgrade(e) {
		e.createObjectStore("charts", { keyPath: "id" }).createIndex("updated", "updated"), e.createObjectStore("meta", { keyPath: "id" });
	} });
}
var ue = () => crypto.randomUUID?.() ?? Math.random().toString(36).slice(2) + Date.now().toString(36);
async function de() {
	return (await (await G()).getAll("meta")).sort((e, t) => t.updated - e.updated);
}
async function K(e) {
	return (await G()).get("charts", e);
}
async function et(e) {
	let t = (await G()).transaction(["charts", "meta"], "readwrite");
	await t.objectStore("charts").put(e), await t.objectStore("meta").put({
		id: e.id,
		title: e.title,
		artist: e.artist,
		levels: e.levels,
		updated: e.updated,
		thumb: e.thumb
	}), await t.done;
}
async function tt(e) {
	let t = (await G()).transaction(["charts", "meta"], "readwrite");
	await t.objectStore("charts").delete(e), await t.objectStore("meta").delete(e), await t.done;
}
function q(e) {
	return {
		maidata: e.maidata,
		audio: e.audio,
		background: e.background,
		video: e.video,
		extra: new Map(e.extra),
		folder: e.folder
	};
}
function nt(e, t, n) {
	return {
		id: e,
		title: n.title,
		artist: n.artist,
		levels: n.levels,
		updated: Date.now(),
		maidata: n.maidata,
		audio: t.audio,
		background: t.background,
		video: t.video,
		extra: [...t.extra],
		folder: t.folder,
		thumb: n.thumb
	};
}
async function rt() {
	try {
		if (navigator.storage?.persisted) return await navigator.storage.persisted() ? !0 : !!await navigator.storage.persist?.();
	} catch {}
	return !1;
}
async function it() {
	let [e, t, n] = await Promise.all([
		navigator.storage?.persisted?.().catch(() => !1) ?? Promise.resolve(!1),
		navigator.storage?.estimate?.().catch(() => ({
			quota: 0,
			usage: 0
		})) ?? Promise.resolve({
			quota: 0,
			usage: 0
		}),
		(await G()).getAll("charts").catch(() => [])
	]), r = new TextEncoder(), i = n.map((e) => {
		let t = r.encode(e.maidata || "").byteLength, n = e.audio?.size ?? 0, i = (e.background?.size ?? 0) + (e.thumb?.size ?? 0), a = e.video?.size ?? 0, o = (e.extra ?? []).reduce((e, [, t]) => e + (t?.size ?? 0), 0), s = t + n + i + a + o;
		return {
			id: e.id,
			title: e.title,
			artist: e.artist,
			updated: e.updated,
			maidataBytes: t,
			audioBytes: n,
			bgBytes: i,
			videoBytes: a,
			extraBytes: o,
			totalBytes: s
		};
	}).sort((e, t) => t.totalBytes - e.totalBytes), a = i.reduce((e, t) => e + t.totalBytes, 0), o = [];
	if (typeof caches < "u") try {
		let e = await caches.keys();
		for (let t of e) {
			let e = await caches.open(t), n = await e.keys(), r = 0;
			for (let t of n) {
				let n = await e.match(t);
				if (!n) continue;
				let i = Number(n.headers.get("content-length"));
				if (i > 0) r += i;
				else try {
					r += (await n.clone().blob()).size;
				} catch {}
			}
			o.push({
				name: t,
				count: n.length,
				bytes: r
			});
		}
	} catch {}
	let s = o.reduce((e, t) => e + t.bytes, 0);
	return {
		persisted: !!e,
		quota: t.quota ?? 0,
		usage: t.usage ?? a + s,
		charts: i,
		chartsTotalBytes: a,
		caches: o,
		cacheTotalBytes: s
	};
}
async function at() {
	if (typeof caches > "u") return;
	let e = await caches.keys();
	await Promise.all(e.map((e) => caches.delete(e)));
}
// src/ui/swClient.ts
var ot = s(!1), J = null, Y = !1;
function st(e) {
	J = e, e.waiting && (ot.value = !0), e.addEventListener("updatefound", () => {
		let t = e.installing;
		t && t.addEventListener("statechange", () => {
			t.state === "installed" && navigator.serviceWorker.controller && (ot.value = !0);
		});
	});
}
function ct() {
	!Y && typeof navigator < "u" && "serviceWorker" in navigator && (Y = !0, navigator.serviceWorker.getRegistration().then((e) => e && st(e)), navigator.serviceWorker.addEventListener("controllerchange", () => {
		lt && location.reload();
	}), window.addEventListener("online", () => {
		ut();
	}));
}
var lt = !1;
async function ut() {
	if (typeof navigator > "u" || !("serviceWorker" in navigator)) return "unsupported";
	if (!navigator.onLine) return "offline";
	try {
		let e = J ?? await navigator.serviceWorker.getRegistration();
		return e ? (J = e, await e.update(), e.waiting || e.installing ? (st(e), e.waiting && (ot.value = !0), "updated") : "latest") : "unsupported";
	} catch {
		return "unsupported";
	}
}
function dt() {
	lt = !0, J?.waiting ? (J.waiting.postMessage({ type: "SKIP_WAITING" }), setTimeout(() => location.reload(), 600)) : location.reload();
}
// src/ui/studio/StorageDialog.tsx
var en = "0.1.0";
function X(e) {
	return !e || e <= 0 ? "0 B" : e < 1024 ? `${e} B` : e < 1048576 ? `${(e / 1024).toFixed(1)} KB` : e < 0x40000000 ? `${(e / 1048576).toFixed(2)} MB` : `${(e / 0x40000000).toFixed(2)} GB`;
}
function tn({ onClose: t, onChanged: n, updateReady: a, onApplyUpdate: o, onCheckUpdate: s }) {
	let [c, l] = _(null), [u, d] = _(!1), [f, p] = _(null), [m, g] = _("charts"), v = async () => {
		l(await it());
	};
	h(() => {
		v();
	}, []);
	let y = async () => {
		d(!0);
		try {
			await rt(), await v();
		} finally {
			d(!1);
		}
	}, x = async (t) => {
		confirm(`${e("confirmDelete")}
${t.title || e("untitled")} (${X(t.totalBytes)})`) && (await tt(t.id), n(), await v());
	}, S = async (e) => {
		let t = await K(e.id);
		if (!t) return;
		let n = await w(q(t), D(e.title || "chart"));
		k(new Blob([n], { type: "application/zip" }), D(e.title || "chart") + ".zip");
	}, C = async () => {
		if (confirm(e("confirmClearCache"))) {
			d(!0);
			try {
				await at(), await v();
			} finally {
				d(!1);
			}
		}
	}, T = async () => {
		if (s) {
			d(!0), p(null);
			try {
				let t = await s();
				p(e(t === "updated" ? "updateAvailable" : t === "offline" ? "offline" : t === "unsupported" ? "swUnsupported" : "upToDate"));
			} finally {
				d(!1);
			}
		}
	}, E = c && c.quota > 0 ? Math.min(100, c.usage / c.quota * 100) : 0, O = c && c.usage > 0 ? Math.min(100, c.chartsTotalBytes / Math.max(c.usage, c.chartsTotalBytes + c.cacheTotalBytes) * 100) : 0, A = c && c.usage > 0 ? Math.min(100 - O, c.cacheTotalBytes / Math.max(c.usage, c.chartsTotalBytes + c.cacheTotalBytes) * 100) : 0;
	return /* @__PURE__ */ r(b, {
		title: e("storageManager"),
		onClose: t,
		children: c ? /* @__PURE__ */ r("div", {
			class: "stg-wrap",
			children: [
				/* @__PURE__ */ r("div", {
					class: "stg-summary",
					children: [
						/* @__PURE__ */ r("div", {
							class: "stg-head",
							children: [/* @__PURE__ */ r("div", { children: [/* @__PURE__ */ r("div", {
								class: "stg-big mono",
								children: X(c.usage)
							}), /* @__PURE__ */ r("div", {
								class: "muted sm",
								children: c.quota > 0 ? `${e("storageQuota")} ${X(c.quota)} (${E.toFixed(1)}%)` : e("localStorage")
							})] }), /* @__PURE__ */ r("div", {
								class: "stg-badges",
								children: c.persisted ? /* @__PURE__ */ r("span", {
									class: "stg-pill ok",
									children: [
										/* @__PURE__ */ r(i, {
											name: "check",
											size: 13
										}),
										" ",
										e("storagePersisted")
									]
								}) : /* @__PURE__ */ r("button", {
									type: "button",
									class: "btn sm",
									disabled: u,
									onClick: () => void y(),
									children: e("enablePersist")
								})
							})]
						}),
						/* @__PURE__ */ r("div", {
							class: "stg-bar",
							"aria-hidden": "true",
							children: [/* @__PURE__ */ r("div", {
								class: "stg-seg charts",
								style: { width: `${Math.max(c.chartsTotalBytes ? 2 : 0, O)}%` }
							}), /* @__PURE__ */ r("div", {
								class: "stg-seg cache",
								style: { width: `${Math.max(c.cacheTotalBytes ? 2 : 0, A)}%` }
							})]
						}),
						/* @__PURE__ */ r("div", {
							class: "stg-legend",
							children: [/* @__PURE__ */ r("span", { children: [
								/* @__PURE__ */ r("i", { class: "dot charts" }),
								" ",
								e("chartFiles"),
								" · ",
								/* @__PURE__ */ r("b", {
									class: "mono",
									children: X(c.chartsTotalBytes)
								})
							] }), /* @__PURE__ */ r("span", { children: [
								/* @__PURE__ */ r("i", { class: "dot cache" }),
								" ",
								e("offlineFramework"),
								" · ",
								/* @__PURE__ */ r("b", {
									class: "mono",
									children: X(c.cacheTotalBytes)
								})
							] })]
						})
					]
				}),
				/* @__PURE__ */ r("div", {
					class: "stg-sync",
					children: [/* @__PURE__ */ r("div", {
						class: "stg-sync-info",
						children: [/* @__PURE__ */ r("div", {
							class: "row",
							style: { gap: "8px" },
							children: [
								/* @__PURE__ */ r("span", { class: "stg-dot " + (navigator.onLine ? "on" : "off") }),
								/* @__PURE__ */ r("b", { children: ["KuruMai v", en] }),
								/* @__PURE__ */ r("span", {
									class: "muted sm",
									children: navigator.onLine ? e("onlineReady") : e("offlineMode")
								})
							]
						}), f && /* @__PURE__ */ r("div", {
							class: "muted sm",
							style: { marginTop: "2px" },
							children: f
						})]
					}), /* @__PURE__ */ r("div", {
						class: "row",
						style: { gap: "6px" },
						children: a && o ? /* @__PURE__ */ r("button", {
							type: "button",
							class: "btn sm fill",
							onClick: o,
							children: e("reloadUpdate")
						}) : /* @__PURE__ */ r("button", {
							type: "button",
							class: "btn sm",
							disabled: u,
							onClick: () => void T(),
							children: e("checkUpdate")
						})
					})]
				}),
				/* @__PURE__ */ r("div", {
					class: "tabs stg-tabs",
					children: [/* @__PURE__ */ r("button", {
						type: "button",
						class: m === "charts" ? "on" : "",
						onClick: () => g("charts"),
						children: [
							e("chartFiles"),
							" (",
							c.charts.length,
							")"
						]
					}), /* @__PURE__ */ r("button", {
						type: "button",
						class: m === "cache" ? "on" : "",
						onClick: () => g("cache"),
						children: [
							e("offlineFramework"),
							" (",
							c.caches.reduce((e, t) => e + t.count, 0),
							")"
						]
					})]
				}),
				m === "charts" ? /* @__PURE__ */ r("div", {
					class: "stg-list",
					children: c.charts.length ? c.charts.map((t) => /* @__PURE__ */ r("div", {
						class: "stg-item",
						children: [
							/* @__PURE__ */ r("div", {
								class: "stg-item-main",
								children: [/* @__PURE__ */ r("div", {
									class: "stg-item-title",
									children: t.title || e("untitled")
								}), /* @__PURE__ */ r("div", {
									class: "stg-chips",
									children: [
										/* @__PURE__ */ r("span", {
											class: "stg-chip",
											children: [
												e("maidataFile"),
												" ",
												X(t.maidataBytes)
											]
										}),
										t.audioBytes > 0 && /* @__PURE__ */ r("span", {
											class: "stg-chip",
											children: [
												e("audioFile"),
												" ",
												X(t.audioBytes)
											]
										}),
										t.bgBytes > 0 && /* @__PURE__ */ r("span", {
											class: "stg-chip",
											children: [
												e("bgFile"),
												" ",
												X(t.bgBytes)
											]
										}),
										t.videoBytes > 0 && /* @__PURE__ */ r("span", {
											class: "stg-chip",
											children: [
												e("videoFile"),
												" ",
												X(t.videoBytes)
											]
										})
									]
								})]
							}),
							/* @__PURE__ */ r("span", {
								class: "stg-size mono",
								children: X(t.totalBytes)
							}),
							/* @__PURE__ */ r("button", {
								type: "button",
								class: "btn icon sm",
								title: e("exportZip"),
								onClick: () => void S(t),
								children: /* @__PURE__ */ r(i, {
									name: "download",
									size: 14
								})
							}),
							/* @__PURE__ */ r("button", {
								type: "button",
								class: "btn icon sm",
								title: e("delete"),
								onClick: () => void x(t),
								children: /* @__PURE__ */ r(i, {
									name: "trash",
									size: 14
								})
							})
						]
					}, t.id)) : /* @__PURE__ */ r("div", {
						class: "empty",
						children: e("empty")
					})
				}) : /* @__PURE__ */ r("div", {
					class: "stg-list",
					children: [c.caches.length ? c.caches.map((t) => /* @__PURE__ */ r("div", {
						class: "stg-item",
						children: [/* @__PURE__ */ r("div", {
							class: "stg-item-main",
							children: [/* @__PURE__ */ r("div", {
								class: "stg-item-title mono",
								children: t.name
							}), /* @__PURE__ */ r("div", {
								class: "muted sm",
								children: [
									t.count,
									" ",
									e("cachedFiles")
								]
							})]
						}), /* @__PURE__ */ r("span", {
							class: "stg-size mono",
							children: X(t.bytes)
						})]
					}, t.name)) : /* @__PURE__ */ r("div", {
						class: "empty",
						children: e("noCacheYet")
					}), c.caches.length > 0 && /* @__PURE__ */ r("div", {
						class: "row",
						style: {
							justifyContent: "flex-end",
							paddingTop: "6px"
						},
						children: /* @__PURE__ */ r("button", {
							type: "button",
							class: "btn sm",
							disabled: u,
							onClick: () => void C(),
							children: e("clearOfflineCache")
						})
					})]
				}),
				/* @__PURE__ */ r("div", {
					class: "dialog-foot",
					children: /* @__PURE__ */ r("button", {
						type: "button",
						class: "btn sm fill",
						onClick: t,
						children: e("close")
					})
				})
			]
		}) : /* @__PURE__ */ r("div", {
			class: "row",
			style: {
				justifyContent: "center",
				padding: "32px"
			},
			children: /* @__PURE__ */ r("div", { class: "spinner" })
		})
	});
}
// src/ui/studio/Studio.tsx
var nn = "maicanvas:last";
function Z({ ctx: n, playerOnly: a = !1 }) {
	let { store: o, host: s } = n, u = o.player, [g, b] = _([]), [A, j] = _(null), [M, N] = _(""), [P, F] = _(() => {
		let e = s.getAttribute("library-view");
		return e === "grid" || e === "list" ? e : x("lib-view") === "grid" ? "grid" : "list";
	}), ee = (e) => {
		F(e), f("lib-view", e);
	}, [te, I] = _(() => a || s.getAttribute("view") === "play" ? "play" : "edit"), [L, R] = _(!1), [ne, z] = _(!1), [re, ie] = _(() => {
		let e = Number(x("libw"));
		return Number.isFinite(e) && e >= 200 ? Math.min(460, e) : 260;
	}), ae = (e) => {
		e.preventDefault();
		let t = e.currentTarget;
		t.setPointerCapture(e.pointerId), t.classList.add("drag");
		let n = e.clientX, r = re, i = (e) => ie(Math.max(200, Math.min(460, r + (e.clientX - n)))), a = () => {
			t.classList.remove("drag"), t.removeEventListener("pointermove", i), t.removeEventListener("pointerup", a), t.removeEventListener("pointercancel", a), ie((e) => (f("libw", String(e)), e));
		};
		t.addEventListener("pointermove", i), t.addEventListener("pointerup", a), t.addEventListener("pointercancel", a);
	}, [B, oe] = _(() => {
		let e = s.getAttribute("library");
		return e === "open" || e === "closed" ? e === "open" : x("library") !== "closed";
	}), V = (e) => {
		oe(e), f("library", e ? "open" : "closed");
	}, H = m(null), [se, U] = _(!1), [ce, W] = _(!1), [le, G] = _(null), [it, at] = _(null), [J, Y] = _(null), [st, lt] = _(null), en = m(null), X = m(null), Z = m(A);
	Z.current = A;
	let Q = m({}), $ = async () => b(await de().catch(() => []));
	v(() => {
		let e = new ResizeObserver(([e]) => R(e.contentRect.width < 1e3));
		return e.observe(en.current), () => e.disconnect();
	}, []), h(() => {
		ct(), (async () => {
			if (rt(), await $(), s.getAttribute("src") || u.chart) return;
			let e = localStorage.getItem(nn), t = await de().catch(() => []), n = t.find((t) => t.id === e)?.id ?? t[0]?.id;
			n && await nr(n);
		})();
	}, []);
	let dn = m(!1), er = (t) => tr(t).catch((t) => {
		dn.current || (dn.current = !0, o.notify(`${e("error")}: ${String(t?.message ?? t)}`, !0));
	}), tr = async (e) => {
		let t = n.files.value;
		if (!t) {
			let n = await K(e).catch(() => void 0);
			t = n ? q(n) : {
				maidata: "",
				extra: /* @__PURE__ */ new Map()
			};
		}
		let r = u.data, i = Q.current.thumb;
		t.background && t.background !== Q.current.src ? (i = await un(t.background).catch(() => void 0), Q.current = {
			src: t.background,
			thumb: i
		}) : t.background || (i = void 0);
		let a = r.difficulties.map((e) => `${y[e.index]}${e.level ? " " + e.level : ""}`).join(" · ");
		await et(nt(e, t, {
			title: r.title,
			artist: r.artist,
			levels: a,
			maidata: u.getMaidata(),
			thumb: i
		})), localStorage.setItem(nn, e), lt(Date.now()), await $();
	};
	h(() => {
		let e, t = () => {
			let e = X.current ?? ue();
			X.current = null, Q.current = {}, Z.current = e, j(e), er(e);
		}, n = (t) => {
			if (t.detail?.what === "settings" || !Z.current) return;
			clearTimeout(e);
			let n = Z.current;
			e = setTimeout(() => void er(n), 1200);
		};
		return u.addEventListener("load", t), u.addEventListener("change", n), () => {
			clearTimeout(e), u.removeEventListener("load", t), u.removeEventListener("change", n);
		};
	}, []);
	let nr = async (e) => {
		if (!(e === Z.current || it)) {
			at(e);
			try {
				let t = await K(e);
				if (!t) return;
				X.current = e, await n.openFiles(q(t)), localStorage.setItem(nn, e), L && z(!1);
			} finally {
				at(null);
			}
		}
	}, rr = async (t) => {
		confirm(e("confirmDelete")) && (await tt(t), t === Z.current && j(null), await $());
	}, ir = async (n) => {
		let r = prompt(e("rename"), n.title || e("untitled"));
		if (r === null || !r.trim()) return;
		let i = await K(n.id);
		if (!i) return;
		let a = S(t(c(i.maidata), "title", r.trim()));
		await et({
			...i,
			title: r.trim(),
			maidata: a,
			updated: Date.now()
		}), n.id === Z.current && u.setField("title", r.trim()), await $();
	}, ar = async (n) => {
		let r = await K(n.id);
		if (!r) return;
		let i = `${n.title || e("untitled")} (Copy)`, a = S(t(c(r.maidata), "title", i));
		await et({
			...r,
			id: ue(),
			title: i,
			maidata: a,
			updated: Date.now()
		}), await $(), o.notify(`${e("duplicate")}: ${i}`);
	}, or = async (e) => {
		let t = await K(e.id);
		if (!t) return;
		let n = await w(q(t), D(e.title || "chart"));
		k(new Blob([n], { type: "application/zip" }), D(e.title || "chart") + ".zip");
	}, sr = async (e) => {
		let t = await O(e ? { folder: !0 } : {
			accept: ".zip,.adx,.txt,audio/*,image/*,video/*",
			multiple: !0
		});
		if (!t.length) return;
		let r = t.length === 1 && /\.(zip|adx)$/i.test(t[0].name);
		await n.openFiles(r ? await C(t[0]) : await T(t)), L && z(!1);
	};
	h(() => {
		let e = (e) => {
			(e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === "b" && (e.preventDefault(), L ? z((e) => !e) : V(!B));
		};
		return s.addEventListener("keydown", e), () => s.removeEventListener("keydown", e);
	}, [L, B]);
	let cr = M.trim().toLowerCase(), lr = cr ? g.filter((e) => (e.title + " " + e.artist).toLowerCase().includes(cr)) : g, ur = m(null), dr = /* @__PURE__ */ r("aside", {
		class: "lib" + (L ? " drawer" : ""),
		style: L ? void 0 : { width: re + "px" },
		"aria-label": e("library"),
		onPointerDown: L ? (e) => ur.current = {
			x0: e.clientX,
			y0: e.clientY
		} : void 0,
		onPointerMove: L ? (e) => {
			let t = ur.current;
			if (!t) return;
			let n = t.x0 - e.clientX;
			n > 52 && n > Math.abs(e.clientY - t.y0) * 1.4 && (ur.current = null, z(!1));
		} : void 0,
		onPointerUp: L ? () => ur.current = null : void 0,
		children: [
			/* @__PURE__ */ r("div", {
				class: "lib-head",
				children: [
					/* @__PURE__ */ r("div", {
						class: "brand",
						children: [
							/* @__PURE__ */ r("span", {
								class: "logo",
								children: /* @__PURE__ */ r("i", {})
							}),
							/* @__PURE__ */ r("b", {
								class: "grow",
								children: "KuruMai"
							}),
							L ? /* @__PURE__ */ r(l, {
								icon: "x",
								label: e("close"),
								onClick: () => z(!1)
							}) : /* @__PURE__ */ r(l, {
								icon: "sidebar",
								label: e("closeSidebar"),
								kbd: "Ctrl+B",
								onClick: () => V(!1)
							})
						]
					}),
					/* @__PURE__ */ r("label", {
						class: "search",
						children: [/* @__PURE__ */ r(i, {
							name: "search",
							size: 15
						}), /* @__PURE__ */ r("input", {
							ref: H,
							placeholder: e("search"),
							value: M,
							"aria-label": e("search"),
							onInput: (e) => N(e.target.value),
							onKeyDown: (e) => e.stopPropagation()
						})]
					}),
					/* @__PURE__ */ r("div", {
						class: "lib-actions",
						children: [
							/* @__PURE__ */ r("button", {
								class: "lib-act primary",
								onClick: () => U(!0),
								children: [/* @__PURE__ */ r(i, {
									name: "plus",
									size: 15
								}), /* @__PURE__ */ r("span", { children: e("newChart") })]
							}),
							/* @__PURE__ */ r("button", {
								class: "lib-act",
								onClick: () => sr(!1),
								title: e("openFiles"),
								children: [/* @__PURE__ */ r(i, {
									name: "file",
									size: 15
								}), /* @__PURE__ */ r("span", { children: e("import") })]
							}),
							/* @__PURE__ */ r("button", {
								class: "lib-act",
								onClick: () => sr(!0),
								title: e("openFolder"),
								children: /* @__PURE__ */ r(i, {
									name: "folder",
									size: 15
								})
							})
						]
					}),
					/* @__PURE__ */ r("div", {
						class: "nav-label row",
						style: { justifyContent: "space-between" },
						children: [/* @__PURE__ */ r("span", { children: [
							e("library"),
							" ",
							/* @__PURE__ */ r("i", {
								class: "lib-count mono",
								children: lr.length
							})
						] }), /* @__PURE__ */ r("div", {
							class: "view-sw",
							role: "radiogroup",
							"aria-label": e("view"),
							children: [/* @__PURE__ */ r("button", {
								role: "radio",
								"aria-checked": P === "list",
								class: P === "list" ? "on" : "",
								title: e("library"),
								onClick: () => ee("list"),
								children: /* @__PURE__ */ r(i, {
									name: "list",
									size: 14
								})
							}), /* @__PURE__ */ r("button", {
								role: "radio",
								"aria-checked": P === "grid",
								class: P === "grid" ? "on" : "",
								title: e("view"),
								onClick: () => ee("grid"),
								children: /* @__PURE__ */ r(i, {
									name: "grid",
									size: 14
								})
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ r("div", {
				class: "lib-list" + (P === "grid" ? " grid" : ""),
				children: [
					!lr.length && /* @__PURE__ */ r("div", {
						class: "empty",
						children: e("empty")
					}),
					lr.map((e) => /* @__PURE__ */ r(sn, {
						it: e,
						view: P,
						on: e.id === A,
						busy: it === e.id,
						onOpen: () => nr(e.id),
						onMenu: (t, n) => Y({
							x: t,
							y: n,
							item: e
						})
					}, e.id)),
					!cr && /* @__PURE__ */ r("button", {
						class: "lib-drop-card",
						onClick: () => sr(!1),
						children: [/* @__PURE__ */ r(i, {
							name: "upload",
							size: 16
						}), /* @__PURE__ */ r("span", { children: e("noChart") })]
					})
				]
			}),
			/* @__PURE__ */ r("div", {
				class: "lib-foot",
				children: [
					/* @__PURE__ */ r(rn, { ts: st }),
					ot.value && /* @__PURE__ */ r("button", {
						class: "stg-update-dot",
						title: e("updateAvailable"),
						onClick: dt,
						children: e("reloadUpdate")
					}),
					/* @__PURE__ */ r(l, {
						icon: "storage",
						label: e("storageManager"),
						small: !0,
						onClick: () => W(!0)
					}),
					/* @__PURE__ */ r(an, {})
				]
			})
		]
	});
	return /* @__PURE__ */ r("div", {
		class: "studio",
		ref: en,
		children: [
			L ? ne && dr : B ? /* @__PURE__ */ r(d, { children: [dr, /* @__PURE__ */ r("div", {
				class: "splitter-v lib-split",
				onPointerDown: ae,
				role: "separator",
				"aria-orientation": "vertical"
			})] }) : /* @__PURE__ */ r("nav", {
				class: "lib-rail",
				"aria-label": e("library"),
				children: [
					/* @__PURE__ */ r(l, {
						icon: "sidebar",
						label: e("openSidebar"),
						kbd: "Ctrl+B",
						onClick: () => V(!0)
					}),
					/* @__PURE__ */ r(l, {
						icon: "plus",
						label: e("newChart"),
						onClick: () => U(!0)
					}),
					/* @__PURE__ */ r(l, {
						icon: "search",
						label: e("search"),
						onClick: () => (V(!0), setTimeout(() => H.current?.focus(), 30))
					}),
					/* @__PURE__ */ r(l, {
						icon: "file",
						label: e("openFiles"),
						onClick: () => sr(!1)
					}),
					/* @__PURE__ */ r(l, {
						icon: "folder",
						label: e("openFolder"),
						onClick: () => sr(!0)
					}),
					/* @__PURE__ */ r("div", { style: { flex: 1 } }),
					/* @__PURE__ */ r(l, {
						icon: "storage",
						label: e("storageManager"),
						onClick: () => W(!0)
					})
				]
			}),
			L && ne && /* @__PURE__ */ r("div", {
				class: "sheet-scrim",
				style: { zIndex: 34 },
				onClick: () => z(!1)
			}),
			/* @__PURE__ */ r("main", { children: te === "edit" && !a ? /* @__PURE__ */ r(E, {
				ctx: n,
				leading: /* @__PURE__ */ r(d, { children: [L && /* @__PURE__ */ r(l, {
					icon: "library",
					label: e("library"),
					onClick: () => z(!0)
				}), /* @__PURE__ */ r(l, {
					icon: "eye",
					label: e("player"),
					onClick: () => I("play")
				})] })
			}) : /* @__PURE__ */ r("div", {
				class: "player-view",
				children: [/* @__PURE__ */ r(p, {
					store: o,
					controls: "auto",
					controlsLayout: n.controlsLayout.value,
					controlsStyle: n.controlsStyle.value,
					onFullscreen: n.toggleFullscreen,
					playable: n.playable.value
				}), /* @__PURE__ */ r("div", {
					class: "back-btn",
					children: [L && /* @__PURE__ */ r(l, {
						icon: "library",
						label: e("library"),
						cls: "fill",
						onClick: () => z(!0)
					}), !a && /* @__PURE__ */ r("button", {
						class: "btn sm fill",
						onClick: () => (u.setPlayMode("auto"), I("edit")),
						children: [
							/* @__PURE__ */ r(i, {
								name: "edit",
								size: 16
							}),
							" ",
							e("editor")
						]
					})]
				})]
			}) }),
			se && /* @__PURE__ */ r(cn, {
				onClose: () => U(!1),
				onCreate: async (e) => {
					U(!1), await n.openFiles(e);
				}
			}),
			ce && /* @__PURE__ */ r(tn, {
				onClose: () => W(!1),
				onChanged: () => void $(),
				updateReady: ot.value,
				onApplyUpdate: dt,
				onCheckUpdate: ut
			}),
			le && /* @__PURE__ */ r(ln, {
				item: le,
				onClose: () => G(null),
				onSaved: async (e, t) => {
					G(null), await $(), e === Z.current && (X.current = e, await n.openFiles(t));
				}
			}),
			J && /* @__PURE__ */ r(on, {
				x: J.x,
				y: J.y,
				item: J.item,
				playerOnly: a,
				onClose: () => Y(null),
				onOpen: () => {
					Y(null), a || I("edit"), nr(J.item.id);
				},
				onPlay: () => {
					Y(null), I("play"), nr(J.item.id);
				},
				onEditInfo: () => {
					let e = J.item;
					Y(null), G(e);
				},
				onRename: () => {
					let e = J.item;
					Y(null), ir(e);
				},
				onDuplicate: () => {
					let e = J.item;
					Y(null), ar(e);
				},
				onExport: () => {
					let e = J.item;
					Y(null), or(e);
				},
				onDelete: () => {
					let e = J.item.id;
					Y(null), rr(e);
				}
			})
		]
	});
}
function rn({ ts: e }) {
	let [, t] = _(0);
	if (h(() => {
		if (!e) return;
		let n = setInterval(() => t((e) => e + 1), 3e4);
		return () => clearInterval(n);
	}, [e]), !e) return /* @__PURE__ */ r("span", { class: "muted sm grow" });
	let n = Math.floor((Date.now() - e) / 6e4), i = n < 1 ? "<1m ago" : n < 60 ? `${n}m ago` : `${Math.floor(n / 60)}h ago`;
	return /* @__PURE__ */ r("span", {
		class: "muted sm grow mono",
		style: {
			whiteSpace: "nowrap",
			overflow: "hidden",
			textOverflow: "ellipsis"
		},
		children: i
	});
}
var Q = [
	{
		id: "zh-TW",
		short: "繁中",
		label: "繁體中文"
	},
	{
		id: "en",
		short: "EN",
		label: "English"
	},
	{
		id: "ja",
		short: "日本語",
		label: "日本語"
	}
];
function an() {
	let [e, t] = _(null), a = Q.find((e) => e.id === o.value) ?? Q[0];
	return /* @__PURE__ */ r(d, { children: [/* @__PURE__ */ r("button", {
		type: "button",
		class: "lang-btn",
		"aria-label": "Language",
		onClick: (e) => t(e.currentTarget),
		children: [/* @__PURE__ */ r("span", { children: a.short }), /* @__PURE__ */ r(i, {
			name: "down",
			size: 12
		})]
	}), e && /* @__PURE__ */ r(n, {
		anchor: e,
		onClose: () => t(null),
		align: "end",
		width: 148,
		children: Q.map((e) => /* @__PURE__ */ r("button", {
			type: "button",
			class: "menu-item" + (e.id === o.value ? " on" : ""),
			onClick: () => {
				g(e.id), t(null);
			},
			children: [/* @__PURE__ */ r("span", {
				class: "grow",
				children: e.label
			}), e.id === o.value && /* @__PURE__ */ r(i, {
				name: "check",
				size: 14
			})]
		}, e.id))
	})] });
}
function on({ x: t, y: n, item: a, playerOnly: o, onClose: s, onOpen: c, onPlay: l, onEditInfo: u, onRename: f, onDuplicate: p, onExport: g, onDelete: y }) {
	let b = m(null), [x, S] = _({
		left: t,
		top: n
	});
	return v(() => {
		let e = b.current;
		if (!e) return;
		let r = e.offsetWidth || 190, i = e.offsetHeight || 220;
		S({
			left: Math.max(8, Math.min(innerWidth - r - 8, t)),
			top: Math.max(8, Math.min(innerHeight - i - 8, n))
		});
	}, [t, n]), h(() => {
		let e = (e) => e.key === "Escape" && (e.stopPropagation(), s());
		return addEventListener("keydown", e, !0), () => removeEventListener("keydown", e, !0);
	}, [s]), /* @__PURE__ */ r(d, { children: [/* @__PURE__ */ r("div", {
		class: "scrim",
		onPointerDown: (e) => (e.stopPropagation(), s()),
		onContextMenu: (e) => (e.preventDefault(), s())
	}), /* @__PURE__ */ r("div", {
		ref: b,
		class: "pop ctx-menu",
		style: {
			left: x.left,
			top: x.top,
			width: 196
		},
		role: "menu",
		onPointerDown: (e) => e.stopPropagation(),
		children: [
			/* @__PURE__ */ r("div", {
				class: "menu-label",
				style: {
					overflow: "hidden",
					textOverflow: "ellipsis",
					whiteSpace: "nowrap"
				},
				children: a.title || e("untitled")
			}),
			!o && /* @__PURE__ */ r("button", {
				class: "menu-item",
				onClick: c,
				children: [
					/* @__PURE__ */ r(i, {
						name: "edit",
						size: 15
					}),
					" ",
					e("editor")
				]
			}),
			/* @__PURE__ */ r("button", {
				class: "menu-item",
				onClick: l,
				children: [
					/* @__PURE__ */ r(i, {
						name: "play",
						size: 15
					}),
					" ",
					e("play")
				]
			}),
			/* @__PURE__ */ r("div", { class: "menu-sep" }),
			/* @__PURE__ */ r("button", {
				class: "menu-item",
				onClick: u,
				children: [
					/* @__PURE__ */ r(i, {
						name: "info",
						size: 15
					}),
					" ",
					e("metadata")
				]
			}),
			/* @__PURE__ */ r("button", {
				class: "menu-item",
				onClick: f,
				children: [
					/* @__PURE__ */ r(i, {
						name: "file",
						size: 15
					}),
					" ",
					e("rename")
				]
			}),
			/* @__PURE__ */ r("button", {
				class: "menu-item",
				onClick: p,
				children: [
					/* @__PURE__ */ r(i, {
						name: "copy",
						size: 15
					}),
					" ",
					e("duplicate")
				]
			}),
			/* @__PURE__ */ r("button", {
				class: "menu-item",
				onClick: g,
				children: [
					/* @__PURE__ */ r(i, {
						name: "download",
						size: 15
					}),
					" ",
					e("exportZip")
				]
			}),
			/* @__PURE__ */ r("div", { class: "menu-sep" }),
			/* @__PURE__ */ r("button", {
				class: "menu-item danger",
				onClick: y,
				children: [
					/* @__PURE__ */ r(i, {
						name: "trash",
						size: 15
					}),
					" ",
					e("delete")
				]
			})
		]
	})] });
}
function sn({ it: t, view: n = "list", on: a, busy: o, onOpen: s, onMenu: c }) {
	var l;
	let [d, f] = _(null);
	h(() => {
		if (!t.thumb) return;
		let e = URL.createObjectURL(t.thumb);
		return f(e), () => URL.revokeObjectURL(e);
	}, [t.thumb]);
	let p = (l = t.levels) ? l.split(" · ").map((e) => {
		let t = e.match(/^([A-Za-z:]+)\s*(.*)$/), n = t?.[1] ?? e, r = t?.[2] ?? "", i = Object.entries(y).find(([, e]) => e.toLowerCase() === n.toLowerCase())?.[0];
		return {
			color: i ? u[+i] : "#8a8a8a",
			name: n,
			lv: r || n[0]
		};
	}).filter((e) => e.lv) : [], m = (e) => {
		e.preventDefault(), e.stopPropagation(), c(e.clientX, e.clientY);
	};
	return n === "grid" ? /* @__PURE__ */ r("div", {
		class: "lib-card" + (a ? " on" : ""),
		role: "button",
		tabIndex: 0,
		onClick: s,
		onContextMenu: m,
		onKeyDown: (e) => e.key === "Enter" && s(),
		children: [/* @__PURE__ */ r("div", {
			class: "lib-card-art",
			children: [
				d ? /* @__PURE__ */ r("img", {
					src: d,
					alt: ""
				}) : /* @__PURE__ */ r("div", {
					class: "cover-ph",
					children: /* @__PURE__ */ r(i, {
						name: "music",
						size: 24
					})
				}),
				p.length > 0 && /* @__PURE__ */ r("div", {
					class: "lib-card-dots",
					children: p.slice(-3).map((e, t) => /* @__PURE__ */ r("span", {
						class: "lib-lv-chip mono",
						children: [/* @__PURE__ */ r("i", { style: { background: e.color } }), e.lv]
					}, t))
				}),
				o ? /* @__PURE__ */ r("span", {
					class: "lib-card-act show",
					children: /* @__PURE__ */ r("span", { class: "mini-spin" })
				}) : /* @__PURE__ */ r("button", {
					class: "lib-card-act",
					"aria-label": e("more"),
					onClick: (e) => {
						e.stopPropagation();
						let t = e.currentTarget.getBoundingClientRect();
						c(t.left, t.bottom + 4);
					},
					children: /* @__PURE__ */ r(i, {
						name: "more",
						size: 14
					})
				})
			]
		}), /* @__PURE__ */ r("div", {
			class: "lib-card-info",
			children: [/* @__PURE__ */ r("b", { children: t.title || e("untitled") }), /* @__PURE__ */ r("span", { children: t.artist || "—" })]
		})]
	}) : /* @__PURE__ */ r("div", {
		class: "lib-item" + (a ? " on" : ""),
		role: "button",
		tabIndex: 0,
		onClick: s,
		onContextMenu: m,
		onKeyDown: (e) => e.key === "Enter" && s(),
		children: [
			d ? /* @__PURE__ */ r("img", {
				src: d,
				alt: ""
			}) : /* @__PURE__ */ r("div", {
				class: "cover",
				children: /* @__PURE__ */ r(i, {
					name: "music",
					size: 18
				})
			}),
			/* @__PURE__ */ r("div", {
				class: "meta",
				children: [
					/* @__PURE__ */ r("b", { children: t.title || e("untitled") }),
					/* @__PURE__ */ r("span", { children: t.artist || "—" }),
					p.length > 0 && /* @__PURE__ */ r("div", {
						class: "lib-row-badges",
						children: p.slice(-4).map((e, t) => /* @__PURE__ */ r("span", {
							class: "lib-lv-mini mono",
							children: [/* @__PURE__ */ r("i", { style: { background: e.color } }), e.lv]
						}, t))
					})
				]
			}),
			o ? /* @__PURE__ */ r("span", { class: "mini-spin" }) : /* @__PURE__ */ r("button", {
				class: "btn icon sm act",
				"aria-label": e("more"),
				onClick: (e) => {
					e.stopPropagation();
					let t = e.currentTarget.getBoundingClientRect();
					c(t.left, t.bottom + 4);
				},
				children: /* @__PURE__ */ r(i, {
					name: "more",
					size: 15
				})
			})
		]
	});
}
var $ = [
	2,
	3,
	4,
	5,
	6
];
function cn({ onClose: t, onCreate: n }) {
	let [a, o] = _(""), [s, c] = _(""), [l, u] = _(""), [d, f] = _(5), [p, m] = _("13+"), [g, v] = _("120"), [x, S] = _("0"), [C, w] = _(8), [T, E] = _(null), [D, k] = _(null), [A, j] = _(null), [M, N] = _(null);
	h(() => {
		if (!D) return N(null);
		let e = URL.createObjectURL(D);
		return N(e), () => URL.revokeObjectURL(e);
	}, [D]);
	let P = () => {
		let t = parseFloat(g) > 0 ? parseFloat(g) : 120, r = Number.isFinite(parseFloat(x)) ? parseFloat(x) : 0, i = Array.from({ length: Math.max(1, Math.min(256, C || 8)) }, () => ",,,,").join("\n");
		n({
			maidata: [
				`&title=${a || e("untitled")}`,
				`&artist=${s}`,
				`&first=${r}`,
				`&des_${d}=${l}`,
				`&lv_${d}=${p}`,
				`&inote_${d}=(${t}){4}`,
				i,
				"E",
				""
			].join("\n"),
			audio: T ?? void 0,
			background: D ?? void 0,
			video: A ?? void 0,
			extra: /* @__PURE__ */ new Map()
		});
	}, F = async () => k((await O({ accept: "image/*" }))[0] ?? D), ee = async () => E((await O({ accept: "audio/*,.mp3,.ogg,.wav,.m4a,.flac" }))[0] ?? T), te = async () => j((await O({ accept: "video/*" }))[0] ?? A), I = (t, n, a, o, s) => /* @__PURE__ */ r("div", {
		class: "nc-media",
		children: [/* @__PURE__ */ r("button", {
			type: "button",
			class: "nc-media-btn",
			onClick: o,
			children: [
				/* @__PURE__ */ r(i, {
					name: t,
					size: 15
				}),
				/* @__PURE__ */ r("span", {
					class: "nc-media-name",
					children: a ? a.name : n
				}),
				!a && /* @__PURE__ */ r("span", {
					class: "muted sm",
					children: e("choose")
				})
			]
		}), a && /* @__PURE__ */ r("button", {
			type: "button",
			class: "btn icon sm",
			"aria-label": e("remove"),
			onClick: s,
			children: /* @__PURE__ */ r(i, {
				name: "x",
				size: 14
			})
		})]
	});
	return /* @__PURE__ */ r(b, {
		title: e("newChart"),
		onClose: t,
		children: /* @__PURE__ */ r("div", {
			class: "nc-wrap",
			children: [/* @__PURE__ */ r("div", {
				class: "nc-preview",
				children: [/* @__PURE__ */ r("button", {
					type: "button",
					class: "nc-jacket",
					onClick: () => void F(),
					onDragOver: (e) => {
						e.preventDefault(), e.stopPropagation();
					},
					onDrop: (e) => {
						e.preventDefault(), e.stopPropagation();
						let t = [...e.dataTransfer?.files ?? []].find((e) => /^image\//i.test(e.type));
						t && k(t);
					},
					children: [M ? /* @__PURE__ */ r("img", {
						src: M,
						alt: ""
					}) : /* @__PURE__ */ r("div", {
						class: "nc-jacket-ph",
						children: [/* @__PURE__ */ r(i, {
							name: "image",
							size: 24
						}), /* @__PURE__ */ r("span", { children: e("bgFile") })]
					}), /* @__PURE__ */ r("span", {
						class: "nc-bpm mono",
						children: [parseFloat(g) > 0 ? parseFloat(g) : 120, " BPM"]
					})]
				}), /* @__PURE__ */ r("div", {
					class: "nc-card-info",
					children: [
						/* @__PURE__ */ r("b", { children: a || e("untitled") }),
						/* @__PURE__ */ r("span", { children: s || "—" }),
						/* @__PURE__ */ r("div", {
							class: "nc-card-sub",
							children: [/* @__PURE__ */ r("span", { children: y[d] }), p && /* @__PURE__ */ r("span", {
								class: "mono",
								children: p
							})]
						})
					]
				})]
			}), /* @__PURE__ */ r("div", {
				class: "nc-fields",
				children: [
					/* @__PURE__ */ r("div", {
						class: "grid2",
						children: [/* @__PURE__ */ r("label", {
							class: "field",
							children: [/* @__PURE__ */ r("span", { children: e("title") }), /* @__PURE__ */ r("input", {
								class: "input",
								placeholder: e("untitled"),
								value: a,
								onInput: (e) => o(e.target.value),
								onKeyDown: (e) => e.stopPropagation()
							})]
						}), /* @__PURE__ */ r("label", {
							class: "field",
							children: [/* @__PURE__ */ r("span", { children: e("artist") }), /* @__PURE__ */ r("input", {
								class: "input",
								placeholder: "—",
								value: s,
								onInput: (e) => c(e.target.value),
								onKeyDown: (e) => e.stopPropagation()
							})]
						})]
					}),
					/* @__PURE__ */ r("div", {
						class: "grid2",
						children: [/* @__PURE__ */ r("label", {
							class: "field",
							children: [/* @__PURE__ */ r("span", { children: e("difficulty") }), /* @__PURE__ */ r("select", {
								class: "input",
								value: d,
								onChange: (e) => f(+e.target.value),
								children: $.map((e) => /* @__PURE__ */ r("option", {
									value: e,
									children: y[e]
								}, e))
							})]
						}), /* @__PURE__ */ r("label", {
							class: "field",
							children: [/* @__PURE__ */ r("span", { children: e("level") }), /* @__PURE__ */ r("input", {
								class: "input mono",
								placeholder: "13+",
								value: p,
								onInput: (e) => m(e.target.value),
								onKeyDown: (e) => e.stopPropagation()
							})]
						})]
					}),
					/* @__PURE__ */ r("div", {
						class: "grid3",
						children: [
							/* @__PURE__ */ r("label", {
								class: "field",
								children: [/* @__PURE__ */ r("span", { children: "BPM" }), /* @__PURE__ */ r("input", {
									class: "input mono",
									type: "number",
									min: "1",
									step: "0.1",
									value: g,
									onInput: (e) => v(e.target.value),
									onKeyDown: (e) => e.stopPropagation()
								})]
							}),
							/* @__PURE__ */ r("label", {
								class: "field",
								children: [/* @__PURE__ */ r("span", { children: e("first") }), /* @__PURE__ */ r("input", {
									class: "input mono",
									type: "number",
									step: "0.01",
									value: x,
									onInput: (e) => S(e.target.value),
									onKeyDown: (e) => e.stopPropagation()
								})]
							}),
							/* @__PURE__ */ r("label", {
								class: "field",
								children: [/* @__PURE__ */ r("span", { children: e("designer") }), /* @__PURE__ */ r("input", {
									class: "input",
									placeholder: "—",
									value: l,
									onInput: (e) => u(e.target.value),
									onKeyDown: (e) => e.stopPropagation()
								})]
							})
						]
					}),
					/* @__PURE__ */ r("div", {
						class: "col",
						style: { gap: "6px" },
						children: [I("music", e("audioFile"), T, () => void ee(), () => E(null)), I("film", e("videoFile"), A, () => void te(), () => j(null))]
					}),
					/* @__PURE__ */ r("div", {
						class: "row",
						style: {
							gap: "8px",
							justifyContent: "space-between",
							marginTop: "4px"
						},
						children: [/* @__PURE__ */ r("div", {
							class: "row",
							style: { gap: "2px" },
							children: [
								4,
								8,
								16,
								32
							].map((e) => /* @__PURE__ */ r("button", {
								type: "button",
								class: "chip sm" + (C === e ? " on" : ""),
								style: { whiteSpace: "nowrap" },
								onClick: () => w(e),
								children: [e, "b"]
							}, e))
						}), /* @__PURE__ */ r("div", {
							class: "row",
							style: {
								gap: "8px",
								flex: "none"
							},
							children: [/* @__PURE__ */ r("button", {
								class: "btn",
								onClick: t,
								children: e("cancel")
							}), /* @__PURE__ */ r("button", {
								class: "btn primary",
								onClick: P,
								children: e("ok")
							})]
						})]
					})
				]
			})]
		})
	});
}
function ln({ item: n, onClose: o, onSaved: s }) {
	let [l, u] = _(n.title || ""), [d, f] = _(n.artist || ""), [p, g] = _("0"), [v, x] = _(""), [C, w] = _(null), [T, E] = _(null), [D, k] = _(null), [A, j] = _(null), [M, N] = _(!1), P = m(null);
	h(() => {
		K(n.id).then((e) => {
			if (!e) return;
			P.current = e;
			let t = c(e.maidata);
			u(t.title || ""), f(t.artist || ""), g(String(t.first || 0)), x(a(t.fields, "des") ?? a(t.fields, "des_5") ?? "");
			let n = q(e);
			w(n.background ?? null), E(n.audio ?? null), k(n.video ?? null), N(!0);
		});
	}, [n.id]), h(() => {
		if (!C) return j(null);
		let e = URL.createObjectURL(C);
		return j(e), () => URL.revokeObjectURL(e);
	}, [C]);
	let F = async () => {
		let n = P.current;
		if (!n) return;
		let r = c(n.maidata);
		r = t(r, "title", l || e("untitled")), r = t(r, "artist", d), r = t(r, "first", String(Number.isFinite(parseFloat(p)) ? parseFloat(p) : 0)), v && (r = t(r, "des", v));
		let i = S(r), a = {
			...q(n),
			maidata: i,
			background: C ?? void 0,
			audio: T ?? void 0,
			video: D ?? void 0
		}, o = C ? await un(C).catch(() => n.thumb) : void 0, u = r.difficulties.map((e) => `${y[e.index]}${e.level ? " " + e.level : ""}`).join(" · ");
		await et(nt(n.id, a, {
			title: l || e("untitled"),
			artist: d,
			levels: u,
			maidata: i,
			thumb: o
		})), await s(n.id, a);
	};
	return /* @__PURE__ */ r(b, {
		title: e("metadata"),
		onClose: o,
		children: M ? /* @__PURE__ */ r("div", {
			class: "nc-wrap",
			children: [/* @__PURE__ */ r("div", {
				class: "nc-preview",
				children: [/* @__PURE__ */ r("button", {
					type: "button",
					class: "nc-jacket",
					onClick: async () => w((await O({ accept: "image/*" }))[0] ?? C),
					onDragOver: (e) => {
						e.preventDefault(), e.stopPropagation();
					},
					onDrop: (e) => {
						e.preventDefault(), e.stopPropagation();
						let t = [...e.dataTransfer?.files ?? []].find((e) => /^image\//i.test(e.type));
						t && w(t);
					},
					children: A ? /* @__PURE__ */ r("img", {
						src: A,
						alt: ""
					}) : /* @__PURE__ */ r("div", {
						class: "nc-jacket-ph",
						children: [/* @__PURE__ */ r(i, {
							name: "image",
							size: 24
						}), /* @__PURE__ */ r("span", { children: e("bgFile") })]
					})
				}), /* @__PURE__ */ r("div", {
					class: "nc-card-info",
					children: [/* @__PURE__ */ r("b", { children: l || e("untitled") }), /* @__PURE__ */ r("span", { children: d || "—" })]
				})]
			}), /* @__PURE__ */ r("div", {
				class: "nc-fields",
				children: [
					/* @__PURE__ */ r("label", {
						class: "field",
						children: [/* @__PURE__ */ r("span", { children: e("title") }), /* @__PURE__ */ r("input", {
							class: "input",
							value: l,
							onInput: (e) => u(e.target.value),
							onKeyDown: (e) => e.stopPropagation()
						})]
					}),
					/* @__PURE__ */ r("label", {
						class: "field",
						children: [/* @__PURE__ */ r("span", { children: e("artist") }), /* @__PURE__ */ r("input", {
							class: "input",
							value: d,
							onInput: (e) => f(e.target.value),
							onKeyDown: (e) => e.stopPropagation()
						})]
					}),
					/* @__PURE__ */ r("div", {
						class: "grid2",
						children: [/* @__PURE__ */ r("label", {
							class: "field",
							children: [/* @__PURE__ */ r("span", { children: e("designer") }), /* @__PURE__ */ r("input", {
								class: "input",
								value: v,
								onInput: (e) => x(e.target.value),
								onKeyDown: (e) => e.stopPropagation()
							})]
						}), /* @__PURE__ */ r("label", {
							class: "field",
							children: [/* @__PURE__ */ r("span", { children: e("first") }), /* @__PURE__ */ r("input", {
								class: "input mono",
								type: "number",
								step: "0.001",
								value: p,
								onInput: (e) => g(e.target.value),
								onKeyDown: (e) => e.stopPropagation()
							})]
						})]
					}),
					/* @__PURE__ */ r("div", {
						class: "col",
						style: { gap: "6px" },
						children: [/* @__PURE__ */ r("div", {
							class: "nc-media",
							children: /* @__PURE__ */ r("button", {
								type: "button",
								class: "nc-media-btn",
								onClick: async () => E((await O({ accept: "audio/*,.mp3,.ogg,.wav,.m4a,.flac" }))[0] ?? T),
								children: [
									/* @__PURE__ */ r(i, {
										name: "music",
										size: 15
									}),
									/* @__PURE__ */ r("span", {
										class: "nc-media-name",
										children: T instanceof File ? T.name : T ? e("mediaAudio") + " ✓" : e("audioFile")
									}),
									/* @__PURE__ */ r("span", {
										class: "muted sm",
										children: e(T ? "replace" : "choose")
									})
								]
							})
						}), /* @__PURE__ */ r("div", {
							class: "nc-media",
							children: [/* @__PURE__ */ r("button", {
								type: "button",
								class: "nc-media-btn",
								onClick: async () => k((await O({ accept: "video/*" }))[0] ?? D),
								children: [
									/* @__PURE__ */ r(i, {
										name: "film",
										size: 15
									}),
									/* @__PURE__ */ r("span", {
										class: "nc-media-name",
										children: D instanceof File ? D.name : D ? e("mediaVideo") + " ✓" : e("videoFile")
									}),
									/* @__PURE__ */ r("span", {
										class: "muted sm",
										children: e(D ? "replace" : "choose")
									})
								]
							}), D && /* @__PURE__ */ r("button", {
								type: "button",
								class: "btn icon sm",
								"aria-label": e("remove"),
								onClick: () => k(null),
								children: /* @__PURE__ */ r(i, {
									name: "x",
									size: 14
								})
							})]
						})]
					}),
					/* @__PURE__ */ r("div", {
						class: "row",
						style: {
							gap: "8px",
							justifyContent: "flex-end",
							marginTop: "6px"
						},
						children: [/* @__PURE__ */ r("button", {
							class: "btn",
							onClick: o,
							children: e("cancel")
						}), /* @__PURE__ */ r("button", {
							class: "btn primary",
							onClick: () => void F(),
							children: e("save")
						})]
					})
				]
			})]
		}) : /* @__PURE__ */ r("div", {
			class: "row",
			style: {
				justifyContent: "center",
				padding: "28px"
			},
			children: /* @__PURE__ */ r("div", { class: "spinner" })
		})
	});
}
async function un(e) {
	let t = await createImageBitmap(e), n = new OffscreenCanvas(96, 96), r = n.getContext("2d"), i = Math.max(96 / t.width, 96 / t.height);
	return r.drawImage(t, (96 - t.width * i) / 2, (96 - t.height * i) / 2, t.width * i, t.height * i), t.close(), n.convertToBlob({
		type: "image/jpeg",
		quality: .8
	});
}
export { Z as Studio };
