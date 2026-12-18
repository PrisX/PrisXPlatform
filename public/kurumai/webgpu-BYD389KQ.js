var e = class e {
	canvas;
	device;
	kind = "webgpu";
	lost = !1;
	onLost = null;
	errors = 0;
	ctx;
	format;
	pipes;
	mipPipe = null;
	sLinear;
	sNearest;
	sMip;
	buf = null;
	bufSize = 0;
	bufOff = 0;
	cache = /* @__PURE__ */ new WeakMap();
	whiteTex;
	scr;
	enc = null;
	pass = null;
	passTarget = null;
	screenTex = null;
	submits = 1;
	pendingUse = !1;
	constructor(e, t) {
		this.canvas = e, this.device = t;
		let n = navigator.gpu;
		if (this.format = n.getPreferredCanvasFormat(), this.ctx = e.getContext("webgpu"), !this.ctx) throw Error("WebGPU canvas context is not available");
		this.ctx.configure({
			device: t,
			format: this.format,
			alphaMode: "opaque"
		});
		let r = e;
		this.scr = {
			screen: !0,
			get width() {
				return r.width;
			},
			get height() {
				return r.height;
			}
		}, this.build(), t.lost.then((e) => {
			this.lost = !0, this.onLost?.(e?.message || "device lost");
		}), t.addEventListener?.("uncapturederror", (e) => {
			this.errors++, this.errors <= 3 && console.error("[KuruMai] WebGPU error", e.error?.message ?? e), this.errors === 20 && (this.lost = !0, this.onLost?.("too many WebGPU errors"));
		});
	}
	static async create(t) {
		let n = navigator.gpu;
		if (!n) throw Error("WebGPU is not available");
		let r = await n.requestAdapter({ powerPreference: "high-performance" });
		if (!r) throw Error("No WebGPU adapter");
		let i = await r.requestDevice();
		try {
			return new e(t, i);
		} catch (e) {
			throw i.destroy(), Object.assign(e instanceof Error ? e : Error(String(e)), { contextCreated: !0 });
		}
	}
	build() {
		let e = this.device, t = e.createShaderModule({ code: "\nstruct VOut { @builtin(position) pos: vec4f, @location(0) uv: vec2f, @location(1) col: vec4f };\n@vertex fn vs(@builtin(vertex_index) vi: u32, @location(0) p0: vec2f, @location(1) ax: vec2f, @location(2) ay: vec2f, @location(3) uvr: vec4f, @location(4) col: vec4f) -> VOut {\n  let c = vec2f(f32(vi & 1u), f32(vi >> 1u));\n  var o: VOut;\n  o.pos = vec4f(p0 + ax * c.x + ay * c.y, 0.0, 1.0);\n  o.uv = uvr.xy + uvr.zw * c;\n  o.col = col;\n  return o;\n}\n@group(0) @binding(0) var smp: sampler;\n@group(0) @binding(1) var tex: texture_2d<f32>;\n@fragment fn fs(i: VOut) -> @location(0) vec4f { return textureSample(tex, smp, i.uv) * i.col; }\n" }), n = e.createBindGroupLayout({ entries: [{
			binding: 0,
			visibility: 2,
			sampler: { type: "filtering" }
		}, {
			binding: 1,
			visibility: 2,
			texture: { sampleType: "float" }
		}] });
		this.layout = n;
		let r = e.createPipelineLayout({ bindGroupLayouts: [n] }), i = {
			arrayStride: 56,
			stepMode: "instance",
			attributes: [
				{
					shaderLocation: 0,
					offset: 0,
					format: "float32x2"
				},
				{
					shaderLocation: 1,
					offset: 8,
					format: "float32x2"
				},
				{
					shaderLocation: 2,
					offset: 16,
					format: "float32x2"
				},
				{
					shaderLocation: 3,
					offset: 24,
					format: "float32x4"
				},
				{
					shaderLocation: 4,
					offset: 40,
					format: "float32x4"
				}
			]
		}, a = (n) => e.createRenderPipeline({
			layout: r,
			vertex: {
				module: t,
				entryPoint: "vs",
				buffers: [i]
			},
			fragment: {
				module: t,
				entryPoint: "fs",
				targets: [{
					format: this.format,
					blend: n
				}]
			},
			primitive: { topology: "triangle-strip" }
		});
		this.pipes = {
			over: a({
				color: {
					srcFactor: "one",
					dstFactor: "one-minus-src-alpha"
				},
				alpha: {
					srcFactor: "one",
					dstFactor: "one-minus-src-alpha"
				}
			}),
			add: a({
				color: {
					srcFactor: "one",
					dstFactor: "one"
				},
				alpha: {
					srcFactor: "one",
					dstFactor: "one"
				}
			}),
			clear: a({
				color: {
					srcFactor: "zero",
					dstFactor: "zero"
				},
				alpha: {
					srcFactor: "zero",
					dstFactor: "zero"
				}
			})
		}, this.sLinear = e.createSampler({
			magFilter: "linear",
			minFilter: "linear",
			addressModeU: "clamp-to-edge",
			addressModeV: "clamp-to-edge"
		}), this.sMip = e.createSampler({
			magFilter: "linear",
			minFilter: "linear",
			mipmapFilter: "linear",
			addressModeU: "clamp-to-edge",
			addressModeV: "clamp-to-edge"
		}), this.sNearest = e.createSampler({
			magFilter: "nearest",
			minFilter: "nearest",
			addressModeU: "clamp-to-edge",
			addressModeV: "clamp-to-edge"
		});
		let o = e.createTexture({
			size: [1, 1],
			format: "rgba8unorm",
			usage: 6
		});
		e.queue.writeTexture({ texture: o }, new Uint8Array([
			255,
			255,
			255,
			255
		]), { bytesPerRow: 4 }, [1, 1]), this.whiteTex = this.wrap(o, 1, 1, 1);
	}
	layout;
	wrap(e, t, n, r) {
		return {
			tex: e,
			width: t,
			height: n,
			flipY: !1,
			version: -1,
			uploads: 0,
			mips: r,
			groups: /* @__PURE__ */ new Map(),
			usedIn: 0
		};
	}
	screen() {
		return this.scr;
	}
	createTarget(e, t) {
		let n = {
			screen: !1,
			width: Math.max(1, e),
			height: Math.max(1, t)
		};
		return n.texture = this.wrap(this.allocTarget(n.width, n.height), n.width, n.height, 1), n;
	}
	allocTarget(e, t) {
		return this.device.createTexture({
			size: [e, t],
			format: this.format,
			usage: 21
		});
	}
	resizeTarget(e, t, n) {
		let r = e;
		this.endPass();
		let i = r.texture;
		this.submit(), i.tex.destroy(), r.width = Math.max(1, t), r.height = Math.max(1, n), r.texture = this.wrap(this.allocTarget(r.width, r.height), r.width, r.height, 1);
	}
	destroyTarget(e) {
		let t = e;
		this.submit(), t.texture?.tex.destroy();
	}
	white() {
		return this.whiteTex;
	}
	texture(e, t, n) {
		if (this.lost) return null;
		let r = e, i = r.videoWidth || r.naturalWidth || r.width || 0, a = r.videoHeight || r.naturalHeight || r.height || 0;
		if (!i || !a) return null;
		let o = this.cache.get(r);
		if (o && o.version === t && o.width === i && o.height === a) return o;
		let s = this.device, c = (o?.uploads ?? 0) + 1, l = !n && c <= 2 ? Math.floor(Math.log2(Math.max(i, a))) + 1 : 1;
		if (!o || o.width !== i || o.height !== a || o.mips !== l) {
			o && (this.submit(), o.tex.destroy());
			let e = s.createTexture({
				size: [i, a],
				format: "rgba8unorm",
				mipLevelCount: l,
				usage: 22
			});
			o = this.wrap(e, i, a, l), this.cache.set(r, o);
		} else o.usedIn === this.submits && this.pendingUse && this.submit();
		try {
			s.queue.copyExternalImageToTexture({
				source: r,
				flipY: !1
			}, {
				texture: o.tex,
				premultipliedAlpha: !0
			}, [i, a]);
		} catch (e) {
			return this.errors++ < 3 && console.error("[KuruMai] texture upload failed", e), null;
		}
		return o.version = t, o.uploads = c, l > 1 && this.genMips(o), o;
	}
	genMips(e) {
		let t = this.device;
		if (!this.mipPipe) {
			let e = t.createShaderModule({ code: "\nstruct V { @builtin(position) pos: vec4f, @location(0) uv: vec2f };\n@vertex fn vs(@builtin(vertex_index) vi: u32) -> V {\n  let c = vec2f(f32(vi & 1u), f32(vi >> 1u));\n  var o: V;\n  o.pos = vec4f(c.x * 2.0 - 1.0, 1.0 - c.y * 2.0, 0.0, 1.0);\n  o.uv = c;\n  return o;\n}\n@group(0) @binding(0) var smp: sampler;\n@group(0) @binding(1) var tex: texture_2d<f32>;\n@fragment fn fs(i: V) -> @location(0) vec4f { return textureSample(tex, smp, i.uv); }\n" });
			this.mipPipe = t.createRenderPipeline({
				layout: "auto",
				vertex: {
					module: e,
					entryPoint: "vs"
				},
				fragment: {
					module: e,
					entryPoint: "fs",
					targets: [{ format: "rgba8unorm" }]
				},
				primitive: { topology: "triangle-strip" }
			});
		}
		this.endPass();
		let n = t.createCommandEncoder();
		for (let r = 1; r < e.mips; r++) {
			let i = t.createBindGroup({
				layout: this.mipPipe.getBindGroupLayout(0),
				entries: [{
					binding: 0,
					resource: this.sLinear
				}, {
					binding: 1,
					resource: e.tex.createView({
						baseMipLevel: r - 1,
						mipLevelCount: 1
					})
				}]
			}), a = n.beginRenderPass({ colorAttachments: [{
				view: e.tex.createView({
					baseMipLevel: r,
					mipLevelCount: 1
				}),
				loadOp: "clear",
				storeOp: "store",
				clearValue: [
					0,
					0,
					0,
					0
				]
			}] });
			a.setPipeline(this.mipPipe), a.setBindGroup(0, i), a.draw(4), a.end();
		}
		this.submit(), t.queue.submit([n.finish()]);
	}
	group(e, t) {
		let n = t ? e.mips > 1 ? "m" : "l" : "n", r = e.groups.get(n);
		return r || (r = this.device.createBindGroup({
			layout: this.layout,
			entries: [{
				binding: 0,
				resource: n === "m" ? this.sMip : n === "l" ? this.sLinear : this.sNearest
			}, {
				binding: 1,
				resource: e.tex.createView()
			}]
		}), e.groups.set(n, r)), r;
	}
	targetView(e) {
		return e.screen ? (this.screenTex ||= this.ctx.getCurrentTexture(), this.screenTex.createView()) : e.texture.tex.createView();
	}
	endPass() {
		this.pass && (this.pass.end(), this.pass = null, this.passTarget = null);
	}
	submit() {
		this.endPass(), this.enc &&= (this.device.queue.submit([this.enc.finish()]), null), this.submits++, this.pendingUse = !1, this.bufOff = 0;
	}
	ensureBuffer(e) {
		this.buf && this.bufOff + e <= this.bufSize || (this.enc && this.submit(), (!this.buf || e > this.bufSize) && (this.buf?.destroy(), this.bufSize = Math.max(e, this.bufSize * 2, 524288), this.buf = this.device.createBuffer({
			size: this.bufSize,
			usage: 40
		})), this.bufOff = 0);
	}
	draw(e, t, n, r, i, a, o) {
		if (this.lost) return;
		let s = e, c = t, l = r * 14 * 4;
		this.ensureBuffer(l);
		let u = this.bufOff;
		this.device.queue.writeBuffer(this.buf, u, n.buffer, n.byteOffset, l), this.bufOff += Math.ceil(l / 256) * 256, this.passTarget !== s && (this.endPass(), this.enc ||= this.device.createCommandEncoder(), this.pass = this.enc.beginRenderPass({ colorAttachments: [{
			view: this.targetView(s),
			loadOp: "load",
			storeOp: "store"
		}] }), this.passTarget = s);
		let d = this.pass;
		d.setPipeline(this.pipes[i]), d.setBindGroup(0, this.group(c, o)), d.setVertexBuffer(0, this.buf, u, l), a ? d.setScissorRect(a.x, a.y, Math.max(0, Math.min(a.w, s.width - a.x)), Math.max(0, Math.min(a.h, s.height - a.y))) : d.setScissorRect(0, 0, s.width, s.height), d.draw(4, r), c.usedIn = this.submits, this.pendingUse = !0;
	}
	beginFrame() {
		this.screenTex = null;
	}
	endFrame() {
		this.submit(), this.screenTex = null;
	}
	destroy() {
		this.endPass(), this.enc = null;
		try {
			this.ctx.unconfigure();
		} catch {}
		this.device.destroy();
	}
};
export { e as WebGPUBackend };
