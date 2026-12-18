var e = class {
	canvas;
	kind = "webgl2";
	lost = !1;
	gl;
	prog;
	vao;
	buf;
	bufSize = 0;
	ringOff = 0;
	cache = /* @__PURE__ */ new WeakMap();
	whiteTex;
	targets = /* @__PURE__ */ new Set();
	scr;
	gen = 0;
	bound;
	maxTex;
	onLost = null;
	constructor(e) {
		this.canvas = e;
		let t = e.getContext("webgl2", {
			alpha: !1,
			antialias: !1,
			premultipliedAlpha: !0,
			depth: !1,
			stencil: !1,
			preserveDrawingBuffer: !1,
			powerPreference: "high-performance"
		});
		if (!t) throw Error("WebGL2 is not available");
		this.gl = t, this.maxTex = t.getParameter(t.MAX_TEXTURE_SIZE);
		let n = e;
		this.scr = {
			get width() {
				return n.width;
			},
			get height() {
				return n.height;
			}
		}, this.init(), e.addEventListener("webglcontextlost", (e) => {
			e.preventDefault(), this.lost = !0;
		}), e.addEventListener("webglcontextrestored", () => {
			this.lost = !1, this.init(), this.onLost?.();
		});
	}
	init() {
		let e = this.gl;
		this.gen++;
		let t = (t, n) => {
			let r = e.createShader(t);
			if (e.shaderSource(r, n), e.compileShader(r), !e.getShaderParameter(r, e.COMPILE_STATUS) && !e.isContextLost()) throw Error("shader: " + e.getShaderInfoLog(r));
			return r;
		}, n = e.createProgram();
		if (e.attachShader(n, t(e.VERTEX_SHADER, "#version 300 es\nlayout(location=0) in vec2 p0;\nlayout(location=1) in vec2 ax;\nlayout(location=2) in vec2 ay;\nlayout(location=3) in vec4 uvr;\nlayout(location=4) in vec4 col;\nout vec2 vUv;\nout vec4 vCol;\nvoid main() {\n  vec2 c = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n  gl_Position = vec4(p0 + ax * c.x + ay * c.y, 0.0, 1.0);\n  vUv = uvr.xy + uvr.zw * c;\n  vCol = col;\n}")), e.attachShader(n, t(e.FRAGMENT_SHADER, "#version 300 es\nprecision highp float;\nuniform sampler2D tex;\nin vec2 vUv;\nin vec4 vCol;\nout vec4 o;\nvoid main() { o = texture(tex, vUv) * vCol; }")), e.linkProgram(n), !e.getProgramParameter(n, e.LINK_STATUS) && !e.isContextLost()) throw Error("program: " + e.getProgramInfoLog(n));
		this.prog = n, e.useProgram(n), e.uniform1i(e.getUniformLocation(n, "tex"), 0), this.vao = e.createVertexArray(), e.bindVertexArray(this.vao), this.buf = e.createBuffer(), e.bindBuffer(e.ARRAY_BUFFER, this.buf), this.bufSize = 0;
		for (let t = 0; t < 5; t++) e.enableVertexAttribArray(t), e.vertexAttribDivisor(t, 1);
		this.pointers(0), e.enable(e.BLEND), e.disable(e.DEPTH_TEST), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, !1), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.NONE), this.whiteTex = this.newTex(1, 1, !1), e.bindTexture(e.TEXTURE_2D, this.whiteTex.tex), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, 1, 1, 0, e.RGBA, e.UNSIGNED_BYTE, new Uint8Array([
			255,
			255,
			255,
			255
		]));
		for (let e of this.targets) this.allocTarget(e);
		this.bound = void 0;
	}
	pointers(e) {
		let t = this.gl, n = [
			0,
			2,
			4,
			6,
			10
		], r = [
			2,
			2,
			2,
			4,
			4
		];
		for (let i = 0; i < 5; i++) t.vertexAttribPointer(i, r[i], t.FLOAT, !1, 56, e + n[i] * 4);
	}
	newTex(e, t, n) {
		let r = this.gl, i = r.createTexture();
		return r.bindTexture(r.TEXTURE_2D, i), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.LINEAR), {
			tex: i,
			width: e,
			height: t,
			flipY: n,
			mips: !1,
			version: -1,
			uploads: 0,
			gen: this.gen
		};
	}
	screen() {
		return this.scr;
	}
	allocTarget(e) {
		let t = this.gl, n = this.newTex(e.width, e.height, !0);
		t.texImage2D(t.TEXTURE_2D, 0, t.RGBA8, e.width, e.height, 0, t.RGBA, t.UNSIGNED_BYTE, null), e.texture.tex = n.tex, e.texture.gen = this.gen, e.fb = t.createFramebuffer(), t.bindFramebuffer(t.FRAMEBUFFER, e.fb), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, e.texture.tex, 0), t.clearColor(0, 0, 0, 0), t.clear(t.COLOR_BUFFER_BIT), t.bindFramebuffer(t.FRAMEBUFFER, null), this.bound = void 0;
	}
	createTarget(e, t) {
		let n = {
			fb: null,
			width: Math.max(1, Math.min(e, this.maxTex)),
			height: Math.max(1, Math.min(t, this.maxTex)),
			texture: {
				tex: null,
				width: 0,
				height: 0,
				flipY: !0,
				mips: !1,
				version: 0,
				uploads: 0,
				gen: 0
			}
		};
		return n.texture.width = n.width, n.texture.height = n.height, this.targets.add(n), this.allocTarget(n), n;
	}
	resizeTarget(e, t, n) {
		let r = e, i = this.gl;
		r.width = r.texture.width = Math.max(1, Math.min(t, this.maxTex)), r.height = r.texture.height = Math.max(1, Math.min(n, this.maxTex)), i.deleteFramebuffer(r.fb), i.deleteTexture(r.texture.tex), this.allocTarget(r);
	}
	destroyTarget(e) {
		let t = e;
		this.gl.deleteFramebuffer(t.fb), this.gl.deleteTexture(t.texture.tex), this.targets.delete(t);
	}
	white() {
		return this.whiteTex;
	}
	texture(e, t, n) {
		let r = this.gl, i = e, a = this.cache.get(i);
		a && a.gen !== this.gen && (a = void 0);
		let o = i.videoWidth || i.naturalWidth || i.width || 0, s = i.videoHeight || i.naturalHeight || i.height || 0;
		if (!o || !s) return null;
		if (a && a.version === t && a.width === o && a.height === s) return a;
		a || (a = this.newTex(o, s, !1), this.cache.set(i, a)), r.bindTexture(r.TEXTURE_2D, a.tex);
		try {
			r.texImage2D(r.TEXTURE_2D, 0, r.RGBA, r.RGBA, r.UNSIGNED_BYTE, i);
		} catch {
			return null;
		}
		a.width = o, a.height = s, a.version = t, a.uploads++;
		let c = !n && a.uploads <= 2;
		return c && r.generateMipmap(r.TEXTURE_2D), a.mips = c, r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, c ? r.LINEAR_MIPMAP_LINEAR : r.LINEAR), a;
	}
	bind(e) {
		let t = this.gl, n = this.targets.has(e) ? e : null;
		this.bound !== n && (t.bindFramebuffer(t.FRAMEBUFFER, n ? n.fb : null), this.bound = n), t.viewport(0, 0, e.width, e.height);
	}
	draw(e, t, n, r, i, a, o) {
		if (this.lost) return;
		let s = this.gl, c = t;
		if (c.gen !== this.gen) return;
		this.bind(e), a ? (s.enable(s.SCISSOR_TEST), s.scissor(a.x, e.height - a.y - a.h, a.w, a.h)) : s.disable(s.SCISSOR_TEST), i === "over" ? s.blendFunc(s.ONE, s.ONE_MINUS_SRC_ALPHA) : i === "add" ? s.blendFunc(s.ONE, s.ONE) : s.blendFunc(s.ZERO, s.ZERO), s.activeTexture(s.TEXTURE0), s.bindTexture(s.TEXTURE_2D, c.tex);
		let l = o ? c.mips ? s.LINEAR_MIPMAP_LINEAR : s.LINEAR : s.NEAREST;
		s.texParameteri(s.TEXTURE_2D, s.TEXTURE_MIN_FILTER, l), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_MAG_FILTER, o ? s.LINEAR : s.NEAREST);
		let u = r * 14 * 4;
		s.bindBuffer(s.ARRAY_BUFFER, this.buf), u > this.bufSize ? (this.bufSize = Math.max(u * 2, this.bufSize * 2, 262144), s.bufferData(s.ARRAY_BUFFER, this.bufSize, s.STREAM_DRAW), this.ringOff = 0) : this.ringOff + u > this.bufSize && (s.bufferData(s.ARRAY_BUFFER, this.bufSize, s.STREAM_DRAW), this.ringOff = 0), s.bufferSubData(s.ARRAY_BUFFER, this.ringOff, n, 0, r * 14), this.pointers(this.ringOff), this.ringOff += u, s.drawArraysInstanced(s.TRIANGLE_STRIP, 0, 4, r);
	}
	beginFrame() {
		this.bound = void 0;
	}
	endFrame() {}
	destroy() {
		for (let e of [...this.targets]) this.destroyTarget(e);
		this.gl.getExtension("WEBGL_lose_context")?.loseContext();
	}
};
export { e as WebGL2Backend };
