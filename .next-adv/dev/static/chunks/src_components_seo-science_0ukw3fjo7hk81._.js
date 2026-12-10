(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/seo-science/ProcessExplorer.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProcessExplorer",
    ()=>ProcessExplorer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/animations.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/cn.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/seo-science/stages.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$Visuals$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/seo-science/Visuals.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
const reduced = ()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Where the red wash sits in the frame for each stage: the environment shifts as the process moves on. */ const GLOW = [
    "14% 40%",
    "38% 50%",
    "62% 50%",
    "86% 38%"
];
function ProcessExplorer() {
    _s();
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const frame = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [ready, setReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const dir = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(1);
    const pin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cur = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const [motionOk, setMotionOk] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProcessExplorer.useEffect": ()=>{
            setReady(true);
            setMotionOk(!reduced());
        }
    }["ProcessExplorer.useEffect"], []);
    // scroll drives the stages: the explorer pins in place and each stretch of scrolling moves on one stage (1 to 2, 2 to 3, ...)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "ProcessExplorer.useLayoutEffect": ()=>{
            const el = root.current;
            if (!el || reduced()) return;
            const n = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"].length;
            const ctx = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].context({
                "ProcessExplorer.useLayoutEffect.ctx": ()=>{
                    pin.current = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                        trigger: el,
                        start: "top 96px",
                        end: {
                            "ProcessExplorer.useLayoutEffect.ctx": ()=>"+=" + Math.round(window.innerHeight * 0.65 * n)
                        }["ProcessExplorer.useLayoutEffect.ctx"],
                        pin: true,
                        anticipatePin: 1,
                        invalidateOnRefresh: true,
                        onUpdate: {
                            "ProcessExplorer.useLayoutEffect.ctx": (self)=>{
                                const i = Math.min(n - 1, Math.floor(self.progress * n));
                                if (i !== cur.current) {
                                    dir.current = i > cur.current ? 1 : -1;
                                    cur.current = i;
                                    setActive(i);
                                }
                            }
                        }["ProcessExplorer.useLayoutEffect.ctx"]
                    });
                }
            }["ProcessExplorer.useLayoutEffect.ctx"], el);
            return ({
                "ProcessExplorer.useLayoutEffect": ()=>{
                    pin.current = null;
                    ctx.revert();
                }
            })["ProcessExplorer.useLayoutEffect"];
        }
    }["ProcessExplorer.useLayoutEffect"], []);
    const go = (i)=>{
        dir.current = i >= active ? 1 : -1;
        const st = pin.current;
        if (st) window.scrollTo({
            top: st.start + (st.end - st.start) * ((i + 0.5) / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"].length),
            behavior: "smooth"
        });
        else {
            cur.current = i;
            setActive(i);
        }
    };
    // entrance: the frame opens from a centre line, with a scan across it; the grid drifts with scroll and pointer
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "ProcessExplorer.useLayoutEffect": ()=>{
            const el = frame.current;
            if (!el || reduced()) return;
            const ctx = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].context({
                "ProcessExplorer.useLayoutEffect.ctx": ()=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(el, {
                        clipPath: "inset(50% 0 50% 0)"
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(".sc-scan", {
                        yPercent: -100,
                        opacity: 1
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                        defaults: {
                            ease: "expo.out"
                        },
                        scrollTrigger: {
                            trigger: el,
                            start: "top 80%",
                            once: true
                        }
                    }).to(el, {
                        clipPath: "inset(0% 0 0% 0)",
                        duration: 1.5
                    }, 0).to(".sc-scan", {
                        yPercent: 1100,
                        duration: 1.8,
                        ease: "power2.inOut"
                    }, 0.5).to(".sc-scan", {
                        opacity: 0,
                        duration: 0.3
                    }, 2.1);
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(".sc-grid", {
                        yPercent: -3
                    }, {
                        yPercent: 3,
                        ease: "none",
                        scrollTrigger: {
                            trigger: el,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 0.8
                        }
                    });
                    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                        const qx = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(".sc-grid", "x", {
                            duration: 1.2,
                            ease: "power3.out"
                        });
                        const qd = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(".sc-depth", "x", {
                            duration: 1.2,
                            ease: "power3.out"
                        });
                        const qdy = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(".sc-depth", "y", {
                            duration: 1.2,
                            ease: "power3.out"
                        });
                        const move = {
                            "ProcessExplorer.useLayoutEffect.ctx.move": (e)=>{
                                const r = el.getBoundingClientRect();
                                const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
                                qx(-nx * 28);
                                qd(nx * 10);
                                qdy(ny * 8);
                            }
                        }["ProcessExplorer.useLayoutEffect.ctx.move"];
                        const leave = {
                            "ProcessExplorer.useLayoutEffect.ctx.leave": ()=>{
                                qx(0);
                                qd(0);
                                qdy(0);
                            }
                        }["ProcessExplorer.useLayoutEffect.ctx.leave"];
                        el.addEventListener("pointermove", move);
                        el.addEventListener("pointerleave", leave);
                        return ({
                            "ProcessExplorer.useLayoutEffect.ctx": ()=>{
                                el.removeEventListener("pointermove", move);
                                el.removeEventListener("pointerleave", leave);
                            }
                        })["ProcessExplorer.useLayoutEffect.ctx"];
                    }
                }
            }["ProcessExplorer.useLayoutEffect.ctx"], el);
            return ({
                "ProcessExplorer.useLayoutEffect": ()=>ctx.revert()
            })["ProcessExplorer.useLayoutEffect"];
        }
    }["ProcessExplorer.useLayoutEffect"], []);
    const s = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"][active];
    const Viz = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$Visuals$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VISUALS"][s.id];
    const next = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"][active + 1];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: root,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "tablist",
                "aria-label": "SEO process stages",
                className: "relative grid grid-cols-4 gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": true,
                        className: "absolute left-[12.5%] right-[12.5%] top-[1.4rem] h-px bg-white/15",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].span, {
                                className: "absolute inset-y-0 left-0 w-full origin-left bg-signal",
                                animate: {
                                    scaleX: active / (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"].length - 1)
                                },
                                transition: {
                                    duration: 1.1,
                                    ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE"]
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                lineNumber: 103,
                                columnNumber: 11
                            }, this),
                            active < __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"].length - 1 && motionOk && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].span, {
                                className: "absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white",
                                initial: {
                                    left: `${active / (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"].length - 1) * 100}%`,
                                    opacity: 0
                                },
                                animate: {
                                    left: [
                                        `${active / (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"].length - 1) * 100}%`,
                                        `${(active + 1) / (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"].length - 1) * 100}%`
                                    ],
                                    opacity: [
                                        0,
                                        1,
                                        1,
                                        0
                                    ]
                                },
                                transition: {
                                    duration: 2.6,
                                    ease: "easeInOut",
                                    repeat: Infinity,
                                    repeatDelay: 1.2
                                }
                            }, active, false, {
                                fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                lineNumber: 105,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                        lineNumber: 102,
                        columnNumber: 9
                    }, this),
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"].map((st, i)=>{
                        const on = i === active;
                        const done = i < active;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            id: `stage-tab-${st.id}`,
                            role: "tab",
                            type: "button",
                            "aria-selected": on,
                            "aria-controls": "stage-panel",
                            tabIndex: on ? 0 : -1,
                            onClick: ()=>go(i),
                            onKeyDown: (e)=>{
                                if (e.key === "ArrowRight") {
                                    e.preventDefault();
                                    go((i + 1) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"].length);
                                    document.getElementById(`stage-tab-${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"][(i + 1) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"].length].id}`)?.focus();
                                }
                                if (e.key === "ArrowLeft") {
                                    e.preventDefault();
                                    const p = (i + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"].length - 1) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"].length;
                                    go(p);
                                    document.getElementById(`stage-tab-${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"][p].id}`)?.focus();
                                }
                            },
                            className: "group relative flex flex-col items-center text-center outline-none",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative z-10 grid size-[2.9rem] place-items-center rounded-full border font-display text-sm font-extrabold transition-[background-color,border-color,color,box-shadow] duration-500 group-focus-visible:ring-2 group-focus-visible:ring-white", on ? "border-signal bg-signal text-white shadow-[0_14px_30px_-10px_rgba(230,57,63,0.85)]" : done ? "border-signal bg-void text-signal" : "border-white/25 bg-void text-mute group-hover:border-white/60"),
                                    children: st.n
                                }, void 0, false, {
                                    fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                    lineNumber: 133,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("label mt-4 transition-colors duration-500", on ? "text-white" : "text-white/55 group-hover:text-white"),
                                    children: st.name
                                }, void 0, false, {
                                    fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                    lineNumber: 137,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("mt-1 text-sm transition-colors duration-500", on ? "text-signal" : "text-mute"),
                                    children: st.verb
                                }, void 0, false, {
                                    fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                    lineNumber: 138,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, st.id, true, {
                            fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                            lineNumber: 118,
                            columnNumber: 13
                        }, this);
                    })
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                lineNumber: 101,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-12 grid grid-cols-12 gap-x-12 gap-y-10",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        id: "stage-panel",
                        role: "tabpanel",
                        "aria-labelledby": `stage-tab-${s.id}`,
                        className: "col-span-4 flex flex-col",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                mode: "wait",
                                initial: false,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                    initial: {
                                        opacity: 0,
                                        x: 30 * dir.current
                                    },
                                    animate: {
                                        opacity: 1,
                                        x: 0,
                                        transition: {
                                            duration: 0.8,
                                            ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE"],
                                            delay: 0.15
                                        }
                                    },
                                    exit: {
                                        opacity: 0,
                                        x: -30 * dir.current,
                                        transition: {
                                            duration: 0.3
                                        }
                                    },
                                    "aria-live": "polite",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "label flex items-center gap-3 text-mute",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "tnum text-signal",
                                                    children: s.n
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                                    lineNumber: 156,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    "aria-hidden": true,
                                                    className: "h-px w-8 bg-signal"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                                    lineNumber: 157,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: s.verb
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                                    lineNumber: 158,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                            lineNumber: 155,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "display mt-5 text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[0.95]",
                                            children: s.name.toUpperCase()
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                            lineNumber: 160,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-6 text-[1.02rem] leading-relaxed text-mute",
                                            children: s.body
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                            lineNumber: 161,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "mt-7 space-y-3 border-t border-white/10 pt-6",
                                            children: s.points.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    className: "flex gap-3 text-[0.95rem] leading-snug text-white/85",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            "aria-hidden": true,
                                                            className: "mt-[0.45rem] h-px w-4 shrink-0 bg-signal"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                                            lineNumber: 165,
                                                            columnNumber: 21
                                                        }, this),
                                                        p
                                                    ]
                                                }, p, true, {
                                                    fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                                    lineNumber: 164,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                            lineNumber: 162,
                                            columnNumber: 15
                                        }, this),
                                        s.leadsTo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-7 text-sm leading-relaxed text-mute",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "label mr-2 text-white/70",
                                                    children: "Next"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                                    lineNumber: 170,
                                                    columnNumber: 83
                                                }, this),
                                                s.leadsTo
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                            lineNumber: 170,
                                            columnNumber: 29
                                        }, this),
                                        s.id === "growth" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-7 text-sm leading-relaxed text-mute",
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GROWTH_NOTE"]
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                            lineNumber: 171,
                                            columnNumber: 37
                                        }, this)
                                    ]
                                }, s.id, true, {
                                    fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                    lineNumber: 148,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                lineNumber: 147,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>go(next ? active + 1 : 0),
                                className: "group mt-9 inline-flex min-h-12 w-fit items-center gap-4 border border-white/20 px-6 text-[0.78rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-500 hover:border-signal hover:bg-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
                                children: [
                                    next ? `Next: ${next.name}` : "Start again",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                        "aria-hidden": true,
                                        className: "size-4 transition-transform duration-500 ease-expo group-hover:translate-x-1"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                        lineNumber: 181,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                lineNumber: 175,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "col-span-8",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            ref: frame,
                            className: "relative aspect-[16/10] overflow-hidden bg-deep shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] ring-1 ring-white/10",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    "aria-hidden": true,
                                    className: "sc-grid absolute -inset-x-10 -inset-y-6 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:44px_44px]"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                    lineNumber: 188,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                    "aria-hidden": true,
                                    className: "absolute inset-0",
                                    animate: {
                                        background: `radial-gradient(48% 55% at ${GLOW[active]}, rgba(230,57,63,0.2), transparent 70%)`
                                    },
                                    transition: {
                                        duration: 1.4,
                                        ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE"]
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                    lineNumber: 189,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": true,
                                    className: "sc-scan absolute inset-x-0 top-0 h-px bg-signal shadow-[0_0_18px_2px_rgba(230,57,63,0.7)]"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                    lineNumber: 195,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "label absolute left-5 top-4 z-10 flex items-center gap-3 text-[0.7rem] text-white/70",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "tnum text-signal",
                                            children: s.n
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                            lineNumber: 198,
                                            columnNumber: 15
                                        }, this),
                                        s.name
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                    lineNumber: 197,
                                    columnNumber: 13
                                }, this),
                                next && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "label absolute bottom-4 right-5 z-10 flex items-center gap-2 text-[0.7rem] text-mute",
                                    children: [
                                        "Feeds into ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-white/80",
                                            children: next.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                            lineNumber: 202,
                                            columnNumber: 28
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                            "aria-hidden": true,
                                            className: "size-3 text-signal"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                            lineNumber: 202,
                                            columnNumber: 78
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                    lineNumber: 201,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "sc-depth absolute inset-0 px-8 pb-10 pt-12",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                        mode: "wait",
                                        initial: false,
                                        children: ready && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                            initial: {
                                                opacity: 0,
                                                scale: 1.05
                                            },
                                            animate: {
                                                opacity: 1,
                                                scale: 1,
                                                transition: {
                                                    duration: 0.8,
                                                    ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE"]
                                                }
                                            },
                                            exit: {
                                                opacity: 0,
                                                scale: 0.96,
                                                transition: {
                                                    duration: 0.35
                                                }
                                            },
                                            className: "h-full w-full",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Viz, {}, void 0, false, {
                                                fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                                lineNumber: 215,
                                                columnNumber: 21
                                            }, this)
                                        }, s.id, false, {
                                            fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                            lineNumber: 208,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                        lineNumber: 206,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                    lineNumber: 205,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                            lineNumber: 187,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                        lineNumber: 186,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                lineNumber: 144,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                className: "sr-only",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"].map((st)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                children: [
                                    st.n,
                                    " ",
                                    st.name,
                                    ": ",
                                    st.verb
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                lineNumber: 227,
                                columnNumber: 27
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: st.body
                            }, void 0, false, {
                                fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                lineNumber: 227,
                                columnNumber: 63
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                children: st.points.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: p
                                    }, p, false, {
                                        fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                        lineNumber: 227,
                                        columnNumber: 105
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                                lineNumber: 227,
                                columnNumber: 79
                            }, this)
                        ]
                    }, st.id, true, {
                        fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                        lineNumber: 227,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
                lineNumber: 225,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/seo-science/ProcessExplorer.tsx",
        lineNumber: 99,
        columnNumber: 5
    }, this);
}
_s(ProcessExplorer, "xUHnyMQi9Lh0HJM+OBnODbrs2L0=");
_c = ProcessExplorer;
var _c;
__turbopack_context__.k.register(_c, "ProcessExplorer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/seo-science/ProcessStack.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProcessStack",
    ()=>ProcessStack
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$use$2d$in$2d$view$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/use-in-view.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/animations.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/seo-science/stages.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$Visuals$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/seo-science/Visuals.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$ProcessStepper$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/seo-science/ProcessStepper.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
/** The diagram is mounted only once its stage scrolls into view, so its animation starts when it can be seen. */ function InlineViz({ stage }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const seen = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$use$2d$in$2d$view$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"])(ref, {
        once: true,
        margin: "0px 0px -15% 0px"
    });
    const Viz = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$Visuals$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VISUALS"][stage.id];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: "relative mt-6 aspect-[16/10] overflow-hidden bg-deep ring-1 ring-white/10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": true,
                className: "absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]"
            }, void 0, false, {
                fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 p-3",
                children: seen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Viz, {}, void 0, false, {
                    fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
                    lineNumber: 21,
                    columnNumber: 54
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_s(InlineViz, "RGm5zGIM/JgMfeQdpRgz8y+bqUY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$use$2d$in$2d$view$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"]
    ];
});
_c = InlineViz;
function ProcessStack() {
    _s1();
    // scroll-stepped version unless the visitor prefers reduced motion (then the plain vertical list below)
    const [stepped, setStepped] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProcessStack.useEffect": ()=>{
            setStepped(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
        }
    }["ProcessStack.useEffect"], []);
    return stepped ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$ProcessStepper$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProcessStepper"], {}, void 0, false, {
        fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
        lineNumber: 34,
        columnNumber: 20
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StaticStack, {}, void 0, false, {
        fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
        lineNumber: 34,
        columnNumber: 41
    }, this);
}
_s1(ProcessStack, "rOJCu4Bvm2lzsQ3EE+i5JCPqGGQ=");
_c1 = ProcessStack;
function StaticStack() {
    _s2();
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "StaticStack.useLayoutEffect": ()=>{
            const el = root.current;
            if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                el?.querySelectorAll(".ps-node").forEach({
                    "StaticStack.useLayoutEffect": (n)=>n.setAttribute("data-on", "true")
                }["StaticStack.useLayoutEffect"]);
                return;
            }
            const ctx = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].context({
                "StaticStack.useLayoutEffect.ctx": ()=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(".ps-line", {
                        scaleY: 0
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(".ps-line", {
                        scaleY: 1,
                        ease: "none",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 70%",
                            end: "bottom 60%",
                            scrub: 0.5
                        }
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray(".ps-node").forEach({
                        "StaticStack.useLayoutEffect.ctx": (n)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                                trigger: n,
                                start: "top 70%",
                                onEnter: {
                                    "StaticStack.useLayoutEffect.ctx": ()=>n.setAttribute("data-on", "true")
                                }["StaticStack.useLayoutEffect.ctx"],
                                onLeaveBack: {
                                    "StaticStack.useLayoutEffect.ctx": ()=>n.setAttribute("data-on", "false")
                                }["StaticStack.useLayoutEffect.ctx"]
                            });
                        }
                    }["StaticStack.useLayoutEffect.ctx"]);
                }
            }["StaticStack.useLayoutEffect.ctx"], el);
            return ({
                "StaticStack.useLayoutEffect": ()=>ctx.revert()
            })["StaticStack.useLayoutEffect"];
        }
    }["StaticStack.useLayoutEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
        ref: root,
        className: "relative space-y-16",
        "aria-label": "The four SEO processes",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": true,
                className: "absolute bottom-0 left-[1.35rem] top-6 w-px bg-white/15",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "ps-line absolute inset-0 origin-top bg-signal"
                }, void 0, false, {
                    fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
                    lineNumber: 58,
                    columnNumber: 93
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"].map((st)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                    className: "relative pl-16",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            "data-on": "false",
                            className: "ps-node absolute left-0 top-0 grid size-[2.7rem] place-items-center rounded-full border border-white/25 bg-void font-display text-sm font-extrabold text-mute transition-[background-color,border-color,color] duration-500 data-[on=true]:border-signal data-[on=true]:bg-signal data-[on=true]:text-white",
                            children: st.n
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
                            lineNumber: 61,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                y: 28
                            },
                            whileInView: {
                                opacity: 1,
                                y: 0
                            },
                            viewport: {
                                once: true,
                                margin: "0px 0px -10% 0px"
                            },
                            transition: {
                                duration: 0.9,
                                ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE"]
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "label text-signal",
                                    children: st.verb
                                }, void 0, false, {
                                    fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
                                    lineNumber: 65,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "display mt-2 text-[clamp(1.9rem,7vw,2.8rem)] leading-[0.95]",
                                    children: st.name.toUpperCase()
                                }, void 0, false, {
                                    fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
                                    lineNumber: 66,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-4 leading-relaxed text-mute",
                                    children: st.body
                                }, void 0, false, {
                                    fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
                                    lineNumber: 67,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "mt-5 space-y-2.5",
                                    children: st.points.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "flex gap-3 text-[0.95rem] leading-snug text-white/85",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    "aria-hidden": true,
                                                    className: "mt-[0.5rem] h-px w-4 shrink-0 bg-signal"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
                                                    lineNumber: 71,
                                                    columnNumber: 19
                                                }, this),
                                                p
                                            ]
                                        }, p, true, {
                                            fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
                                            lineNumber: 70,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
                                    lineNumber: 68,
                                    columnNumber: 13
                                }, this),
                                st.id === "growth" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-5 text-sm leading-relaxed text-mute",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GROWTH_NOTE"]
                                }, void 0, false, {
                                    fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
                                    lineNumber: 75,
                                    columnNumber: 36
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
                            lineNumber: 64,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineViz, {
                            stage: st
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
                            lineNumber: 77,
                            columnNumber: 11
                        }, this),
                        st.leadsTo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-4 text-sm leading-relaxed text-mute",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "label mr-2 text-white/70",
                                    children: "Next"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
                                    lineNumber: 78,
                                    columnNumber: 80
                                }, this),
                                st.leadsTo
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
                            lineNumber: 78,
                            columnNumber: 26
                        }, this)
                    ]
                }, st.id, true, {
                    fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
                    lineNumber: 60,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/seo-science/ProcessStack.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
_s2(StaticStack, "YoCL37H/5OPo/CtGoUCx0iIgIUI=");
_c2 = StaticStack;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "InlineViz");
__turbopack_context__.k.register(_c1, "ProcessStack");
__turbopack_context__.k.register(_c2, "StaticStack");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/seo-science/ProcessStepper.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProcessStepper",
    ()=>ProcessStepper
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/animations.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/cn.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/seo-science/stages.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$Visuals$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/seo-science/Visuals.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
function ProcessStepper() {
    _s();
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cur = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const dir = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(1);
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "ProcessStepper.useLayoutEffect": ()=>{
            const el = root.current;
            if (!el) return;
            const n = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"].length;
            const ctx = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].context({
                "ProcessStepper.useLayoutEffect.ctx": ()=>{
                    pin.current = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                        trigger: el,
                        start: "top 72px",
                        end: {
                            "ProcessStepper.useLayoutEffect.ctx": ()=>"+=" + Math.round(window.innerHeight * 0.55 * n)
                        }["ProcessStepper.useLayoutEffect.ctx"],
                        pin: true,
                        anticipatePin: 1,
                        invalidateOnRefresh: true,
                        onUpdate: {
                            "ProcessStepper.useLayoutEffect.ctx": (self)=>{
                                const i = Math.min(n - 1, Math.floor(self.progress * n));
                                if (i !== cur.current) {
                                    dir.current = i > cur.current ? 1 : -1;
                                    cur.current = i;
                                    setActive(i);
                                }
                            }
                        }["ProcessStepper.useLayoutEffect.ctx"]
                    });
                }
            }["ProcessStepper.useLayoutEffect.ctx"], el);
            return ({
                "ProcessStepper.useLayoutEffect": ()=>{
                    pin.current = null;
                    ctx.revert();
                }
            })["ProcessStepper.useLayoutEffect"];
        }
    }["ProcessStepper.useLayoutEffect"], []);
    const go = (i)=>{
        dir.current = i >= active ? 1 : -1;
        const st = pin.current;
        if (st) window.scrollTo({
            top: st.start + (st.end - st.start) * ((i + 0.5) / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"].length),
            behavior: "smooth"
        });
    };
    const s = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"][active];
    const Viz = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$Visuals$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VISUALS"][s.id];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: root,
        className: "flex h-[calc(100svh-5rem)] min-h-[34rem] flex-col overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "group",
                "aria-label": "SEO process stages",
                className: "relative grid shrink-0 grid-cols-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": true,
                        className: "absolute left-[12.5%] right-[12.5%] top-[1.1rem] h-px bg-white/15",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].span, {
                            className: "absolute inset-0 origin-left bg-signal",
                            animate: {
                                scaleX: active / (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"].length - 1)
                            },
                            transition: {
                                duration: 0.8,
                                ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE"]
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                            lineNumber: 58,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this),
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"].map((st, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>go(i),
                            "aria-label": `${st.n} ${st.name}`,
                            "aria-current": i === active,
                            className: "relative flex flex-col items-center outline-none",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative z-10 grid size-9 place-items-center rounded-full border font-display text-xs font-extrabold transition-colors duration-500", i === active ? "border-signal bg-signal text-white" : i < active ? "border-signal bg-void text-signal" : "border-white/25 bg-void text-mute"),
                                    children: st.n
                                }, void 0, false, {
                                    fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                                    lineNumber: 62,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("label mt-2 text-[0.6rem] transition-colors duration-500", i === active ? "text-white" : "text-white/45"),
                                    children: st.verb
                                }, void 0, false, {
                                    fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                                    lineNumber: 64,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, st.id, true, {
                            fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                            lineNumber: 61,
                            columnNumber: 11
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": true,
                className: "relative mt-5 min-h-0 flex-1",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                    mode: "wait",
                    initial: false,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            opacity: 0,
                            y: 24 * dir.current
                        },
                        animate: {
                            opacity: 1,
                            y: 0,
                            transition: {
                                duration: 0.6,
                                ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE"]
                            }
                        },
                        exit: {
                            opacity: 0,
                            y: -16 * dir.current,
                            transition: {
                                duration: 0.2
                            }
                        },
                        className: "flex h-full flex-col",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "label flex items-center gap-3 text-mute",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "tnum text-signal",
                                        children: s.n
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                                        lineNumber: 78,
                                        columnNumber: 68
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "h-px w-8 bg-signal"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                                        lineNumber: 78,
                                        columnNumber: 115
                                    }, this),
                                    s.verb
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                                lineNumber: 78,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "display mt-2 text-[clamp(1.9rem,7vw,2.8rem)] leading-[0.95]",
                                children: s.name.toUpperCase()
                            }, void 0, false, {
                                fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                                lineNumber: 79,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 text-[0.95rem] leading-relaxed text-mute",
                                children: s.body
                            }, void 0, false, {
                                fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                                lineNumber: 80,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative mt-4 min-h-0 w-full flex-1 overflow-hidden bg-deep ring-1 ring-white/10 sm:mx-auto sm:max-w-xl",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                                        lineNumber: 82,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute inset-0 p-2",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Viz, {}, void 0, false, {
                                            fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                                            lineNumber: 83,
                                            columnNumber: 53
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                                        lineNumber: 83,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                                lineNumber: 81,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "mt-4 space-y-1.5 [@media(max-height:760px)]:hidden",
                                children: s.points.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "flex gap-3 text-[0.85rem] leading-snug text-white/85",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mt-[0.5rem] h-px w-4 shrink-0 bg-signal"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                                                lineNumber: 87,
                                                columnNumber: 94
                                            }, this),
                                            p
                                        ]
                                    }, p, true, {
                                        fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                                        lineNumber: 87,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                                lineNumber: 85,
                                columnNumber: 13
                            }, this),
                            s.id === "growth" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 text-xs leading-relaxed text-mute",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GROWTH_NOTE"]
                            }, void 0, false, {
                                fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                                lineNumber: 90,
                                columnNumber: 35
                            }, this)
                        ]
                    }, s.id, true, {
                        fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                        lineNumber: 71,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                    lineNumber: 70,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                className: "sr-only",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STAGES"].map((st)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                children: [
                                    st.n,
                                    " ",
                                    st.name,
                                    ": ",
                                    st.verb
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                                lineNumber: 97,
                                columnNumber: 27
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: st.body
                            }, void 0, false, {
                                fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                                lineNumber: 97,
                                columnNumber: 63
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                children: st.points.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: p
                                    }, p, false, {
                                        fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                                        lineNumber: 97,
                                        columnNumber: 105
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                                lineNumber: 97,
                                columnNumber: 79
                            }, this),
                            st.id === "growth" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seo$2d$science$2f$stages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GROWTH_NOTE"]
                            }, void 0, false, {
                                fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                                lineNumber: 97,
                                columnNumber: 155
                            }, this)
                        ]
                    }, st.id, true, {
                        fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                        lineNumber: 97,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
                lineNumber: 95,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/seo-science/ProcessStepper.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
_s(ProcessStepper, "joqZ+PzG8azRbkYVhZBkeICaiUw=");
_c = ProcessStepper;
var _c;
__turbopack_context__.k.register(_c, "ProcessStepper");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/seo-science/Visuals.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "VISUALS",
    ()=>VISUALS
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature();
"use client";
;
;
const RED = "#e6393f";
const reduced = ()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/**
 * Each visual builds one GSAP timeline when it mounts (the explorer remounts it on every stage change, and the
 * mobile stack mounts it when it scrolls into view). Initial states are applied before paint; under reduced
 * motion the timeline jumps to its end so the finished diagram is shown.
 */ function useTimeline(build) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "useTimeline.useLayoutEffect": ()=>{
            const el = ref.current;
            if (!el) return;
            const ctx = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].context({
                "useTimeline.useLayoutEffect.ctx": ()=>{
                    const tl = build(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.selector(el));
                    if (reduced()) tl.progress(1);
                }
            }["useTimeline.useLayoutEffect.ctx"], el);
            return ({
                "useTimeline.useLayoutEffect": ()=>ctx.revert()
            })["useTimeline.useLayoutEffect"];
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["useTimeline.useLayoutEffect"], []);
    return ref;
}
_s(useTimeline, "JkctLsMDw5W2MbVlMaFRM76c/8g=");
const Svg = ({ r, label, children })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ref: r,
        viewBox: "0 0 800 450",
        role: "img",
        "aria-label": label,
        className: "h-full w-full",
        fill: "none",
        fontFamily: "inherit",
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/seo-science/Visuals.tsx",
        lineNumber: 30,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = Svg;
/* ───────────────────────── 01 CRAWLING: a scan sweeps a page network ───────────────────────── */ // x, y, parent
const PAGES = [
    [
        110,
        225,
        -1
    ],
    [
        250,
        130,
        0
    ],
    [
        250,
        320,
        0
    ],
    [
        400,
        70,
        1
    ],
    [
        400,
        190,
        1
    ],
    [
        400,
        290,
        2
    ],
    [
        400,
        390,
        2
    ],
    [
        560,
        120,
        4
    ],
    [
        560,
        240,
        5
    ],
    [
        560,
        350,
        6
    ],
    [
        700,
        70,
        7
    ],
    [
        700,
        180,
        8
    ],
    [
        700,
        290,
        8
    ],
    [
        700,
        390,
        9
    ]
];
const SWEEP_FROM = 50, SWEEP_TO = 770, SWEEP_S = 5.4;
function CrawlViz() {
    _s1();
    const r = useTimeline({
        "CrawlViz.useTimeline[r]": (q)=>{
            const tl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline();
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(q(".cr-edge"), {
                strokeDashoffset: 1
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(q(".cr-node"), {
                opacity: 0.4
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(q(".cr-sweep"), {
                x: SWEEP_FROM,
                opacity: 0
            });
            tl.to(q(".cr-sweep"), {
                opacity: 1,
                duration: 0.4
            }, 0.2).to(q(".cr-sweep"), {
                x: SWEEP_TO,
                duration: SWEEP_S,
                ease: "none"
            }, 0.2);
            PAGES.forEach({
                "CrawlViz.useTimeline[r]": ([x], i)=>{
                    const t = 0.2 + (x - SWEEP_FROM) / (SWEEP_TO - SWEEP_FROM) * SWEEP_S;
                    tl.to(q(`.cr-node-${i}`), {
                        opacity: 1,
                        duration: 0.3
                    }, t).to(q(`.cr-box-${i}`), {
                        stroke: RED,
                        fill: "rgba(230,57,63,0.12)",
                        duration: 0.35
                    }, t).fromTo(q(`.cr-ring-${i}`), {
                        opacity: 0.95,
                        scale: 0.55,
                        transformOrigin: "50% 50%"
                    }, {
                        opacity: 0,
                        scale: 1.7,
                        duration: 0.9,
                        ease: "power2.out"
                    }, t);
                    if (i > 0) tl.to(q(`.cr-edge-${i}`), {
                        strokeDashoffset: 0,
                        duration: 0.7,
                        ease: "power2.out"
                    }, t - 0.15);
                }
            }["CrawlViz.useTimeline[r]"]);
            tl.to(q(".cr-sweep"), {
                opacity: 0,
                duration: 0.6
            }, 0.2 + SWEEP_S);
            return tl;
        }
    }["CrawlViz.useTimeline[r]"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Svg, {
        r: r,
        label: "A crawler sweeps across a network of website pages, discovering and highlighting each one by following links.",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                    id: "cr-g",
                    x1: "0",
                    x2: "1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                            offset: "0",
                            stopColor: RED,
                            stopOpacity: "0"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 65,
                            columnNumber: 49
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                            offset: "1",
                            stopColor: RED,
                            stopOpacity: "0.2"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 65,
                            columnNumber: 100
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/seo-science/Visuals.tsx",
                    lineNumber: 65,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/seo-science/Visuals.tsx",
                lineNumber: 64,
                columnNumber: 7
            }, this),
            PAGES.map(([x, y, p], i)=>p >= 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: PAGES[p][0],
                            y1: PAGES[p][1],
                            x2: x,
                            y2: y,
                            stroke: "rgba(255,255,255,0.12)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 69,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            className: `cr-edge cr-edge-${i}`,
                            x1: PAGES[p][0],
                            y1: PAGES[p][1],
                            x2: x,
                            y2: y,
                            stroke: RED,
                            strokeWidth: "1.8",
                            pathLength: 1,
                            strokeDasharray: "1"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 70,
                            columnNumber: 11
                        }, this)
                    ]
                }, i, true, {
                    fileName: "[project]/src/components/seo-science/Visuals.tsx",
                    lineNumber: 68,
                    columnNumber: 9
                }, this)),
            PAGES.map(([x, y], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    className: `cr-node cr-node-${i}`,
                    transform: `translate(${x - 17} ${y - 21})`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                            className: `cr-ring-${i}`,
                            cx: "17",
                            cy: "21",
                            r: "26",
                            stroke: RED,
                            strokeWidth: "1.5",
                            opacity: "0"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 75,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            className: `cr-box-${i}`,
                            width: "34",
                            height: "42",
                            rx: "3",
                            fill: "#101010",
                            stroke: "rgba(255,255,255,0.3)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 76,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "6",
                            y: "8",
                            width: "22",
                            height: "3",
                            fill: "rgba(255,255,255,0.55)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 77,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "6",
                            y: "16",
                            width: "16",
                            height: "2",
                            fill: "rgba(255,255,255,0.3)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 78,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "6",
                            y: "22",
                            width: "22",
                            height: "2",
                            fill: "rgba(255,255,255,0.3)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 79,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "6",
                            y: "28",
                            width: "12",
                            height: "2",
                            fill: "rgba(255,255,255,0.3)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 80,
                            columnNumber: 11
                        }, this)
                    ]
                }, i, true, {
                    fileName: "[project]/src/components/seo-science/Visuals.tsx",
                    lineNumber: 74,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "110",
                y: "268",
                textAnchor: "middle",
                fill: "rgba(255,255,255,0.55)",
                fontSize: "15",
                letterSpacing: "2",
                children: "HOME"
            }, void 0, false, {
                fileName: "[project]/src/components/seo-science/Visuals.tsx",
                lineNumber: 83,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                className: "cr-sweep",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "-90",
                        y: "22",
                        width: "90",
                        height: "410",
                        fill: "url(#cr-g)"
                    }, void 0, false, {
                        fileName: "[project]/src/components/seo-science/Visuals.tsx",
                        lineNumber: 85,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "0",
                        y1: "22",
                        x2: "0",
                        y2: "432",
                        stroke: RED,
                        strokeWidth: "1.6"
                    }, void 0, false, {
                        fileName: "[project]/src/components/seo-science/Visuals.tsx",
                        lineNumber: 86,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "0",
                        cy: "22",
                        r: "7",
                        fill: RED
                    }, void 0, false, {
                        fileName: "[project]/src/components/seo-science/Visuals.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "0",
                        cy: "22",
                        r: "15",
                        stroke: RED,
                        opacity: "0.5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/seo-science/Visuals.tsx",
                        lineNumber: 88,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                        x: "14",
                        y: "18",
                        fill: RED,
                        fontSize: "14",
                        letterSpacing: "3",
                        children: "CRAWLER"
                    }, void 0, false, {
                        fileName: "[project]/src/components/seo-science/Visuals.tsx",
                        lineNumber: 89,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/seo-science/Visuals.tsx",
                lineNumber: 84,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/seo-science/Visuals.tsx",
        lineNumber: 63,
        columnNumber: 5
    }, this);
}
_s1(CrawlViz, "+zo0t/GKfC9ttyaqf267lRa+Rjg=", false, function() {
    return [
        useTimeline
    ];
});
_c1 = CrawlViz;
/* ───────────────────────── 02 INDEXING: pages are analysed in layers, then filed ───────────────────────── */ const SLOT_X = 604, SLOT_Y = (k)=>92 + k * 76;
const LAYERS = [
    "Title",
    "Meta",
    "Headings",
    "Content"
];
function IndexViz() {
    _s2();
    const r = useTimeline({
        "IndexViz.useTimeline[r]": (q)=>{
            const tl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline();
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(q(".ix-card"), {
                "IndexViz.useTimeline[r]": (i)=>({
                        x: 46,
                        y: 60 + i * 92,
                        opacity: 0,
                        transformOrigin: "0 0"
                    })
            }["IndexViz.useTimeline[r]"]);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(q(".ix-bar"), {
                scaleX: 0,
                transformOrigin: "0 50%"
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(q(".ix-label"), {
                opacity: 0,
                x: -8
            });
            tl.to(q(".ix-card"), {
                opacity: 1,
                duration: 0.6,
                stagger: 0.12
            }, 0.1);
            let s = 0.9;
            for(let k = 0; k < 4; k++){
                const slow = k === 0;
                const card = q(`.ix-card-${k}`);
                tl.to(card, {
                    x: 250,
                    y: 150,
                    scale: 1.5,
                    duration: 0.7,
                    ease: "power3.inOut"
                }, s);
                LAYERS.forEach({
                    "IndexViz.useTimeline[r]": (_, j)=>{
                        const at = s + 0.8 + j * (slow ? 0.5 : 0.16);
                        tl.to(q(`.ix-card-${k} .ix-p${j}`), {
                            fill: RED,
                            duration: 0.25
                        }, at);
                        if (slow) tl.to(q(`.ix-label-${j}`), {
                            opacity: 1,
                            x: 0,
                            duration: 0.4
                        }, at);
                    }
                }["IndexViz.useTimeline[r]"]);
                const fly = s + 0.8 + 4 * (slow ? 0.5 : 0.16) + (slow ? 0.7 : 0.2);
                if (slow) tl.to(q(".ix-label"), {
                    opacity: 0,
                    duration: 0.3
                }, fly - 0.35);
                tl.to(card, {
                    x: SLOT_X,
                    y: SLOT_Y(k),
                    scale: 0.55,
                    duration: 0.75,
                    ease: "power3.inOut"
                }, fly).to(q(`.ix-slot-${k}`), {
                    stroke: RED,
                    duration: 0.3
                }, fly + 0.6).to(q(`.ix-bar-${k}`), {
                    scaleX: 1,
                    duration: 0.6,
                    stagger: 0.08,
                    ease: "power3.out"
                }, fly + 0.6);
                s = fly + 0.55;
            }
            return tl;
        }
    }["IndexViz.useTimeline[r]"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Svg, {
        r: r,
        label: "Pages are analysed layer by layer (title, meta, headings, content) and then filed into an organised index.",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "590",
                y: "46",
                width: "180",
                height: "350",
                stroke: "rgba(255,255,255,0.22)"
            }, void 0, false, {
                fileName: "[project]/src/components/seo-science/Visuals.tsx",
                lineNumber: 128,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "602",
                y: "68",
                fill: "rgba(255,255,255,0.6)",
                fontSize: "14",
                letterSpacing: "3",
                children: "INDEX"
            }, void 0, false, {
                fileName: "[project]/src/components/seo-science/Visuals.tsx",
                lineNumber: 129,
                columnNumber: 7
            }, this),
            [
                0,
                1,
                2,
                3
            ].map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            className: `ix-slot-${k}`,
                            x: "598",
                            y: SLOT_Y(k) - 6,
                            width: "164",
                            height: "58",
                            stroke: "rgba(255,255,255,0.15)",
                            strokeDasharray: "4 4"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 132,
                            columnNumber: 11
                        }, this),
                        [
                            0,
                            1,
                            2
                        ].map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                className: `ix-bar ix-bar-${k}`,
                                x: "684",
                                y: SLOT_Y(k) + 6 + b * 14,
                                width: [
                                    70,
                                    56,
                                    64
                                ][b],
                                height: "3",
                                fill: b === 0 ? RED : "rgba(255,255,255,0.4)"
                            }, b, false, {
                                fileName: "[project]/src/components/seo-science/Visuals.tsx",
                                lineNumber: 134,
                                columnNumber: 13
                            }, this))
                    ]
                }, k, true, {
                    fileName: "[project]/src/components/seo-science/Visuals.tsx",
                    lineNumber: 131,
                    columnNumber: 9
                }, this)),
            LAYERS.map((l, j)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    className: `ix-label ix-label-${j}`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: "452",
                            y1: 170 + j * 22,
                            x2: "466",
                            y2: 170 + j * 22,
                            stroke: RED
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 140,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "474",
                            y: 175 + j * 22,
                            fill: "rgba(255,255,255,0.85)",
                            fontSize: "16",
                            children: l
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 141,
                            columnNumber: 11
                        }, this)
                    ]
                }, l, true, {
                    fileName: "[project]/src/components/seo-science/Visuals.tsx",
                    lineNumber: 139,
                    columnNumber: 9
                }, this)),
            [
                0,
                1,
                2,
                3
            ].map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    className: `ix-card ix-card-${k}`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            width: "130",
                            height: "78",
                            rx: "4",
                            fill: "#101010",
                            stroke: "rgba(255,255,255,0.32)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 146,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            className: "ix-p0",
                            x: "10",
                            y: "10",
                            width: "70",
                            height: "7",
                            fill: "rgba(255,255,255,0.7)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 147,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            className: "ix-p1",
                            x: "10",
                            y: "24",
                            width: "100",
                            height: "4",
                            fill: "rgba(255,255,255,0.4)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 148,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            className: "ix-p2",
                            x: "10",
                            y: "35",
                            width: "52",
                            height: "6",
                            fill: "rgba(255,255,255,0.55)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 149,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                            className: "ix-p3",
                            fill: "rgba(255,255,255,0.3)",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                    x: "10",
                                    y: "48",
                                    width: "110",
                                    height: "3"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/seo-science/Visuals.tsx",
                                    lineNumber: 151,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                    x: "10",
                                    y: "56",
                                    width: "96",
                                    height: "3"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/seo-science/Visuals.tsx",
                                    lineNumber: 151,
                                    columnNumber: 58
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                    x: "10",
                                    y: "64",
                                    width: "104",
                                    height: "3"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/seo-science/Visuals.tsx",
                                    lineNumber: 151,
                                    columnNumber: 102
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 150,
                            columnNumber: 11
                        }, this)
                    ]
                }, k, true, {
                    fileName: "[project]/src/components/seo-science/Visuals.tsx",
                    lineNumber: 145,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/seo-science/Visuals.tsx",
        lineNumber: 127,
        columnNumber: 5
    }, this);
}
_s2(IndexViz, "+zo0t/GKfC9ttyaqf267lRa+Rjg=", false, function() {
    return [
        useTimeline
    ];
});
_c2 = IndexViz;
/* ───────────────────────── 03 KEYWORD STRATEGY: intent → keywords → pages ───────────────────────── */ const INTENTS = [
    "Learn",
    "Compare",
    "Buy"
];
const KEYWORDS = [
    {
        t: "how to…",
        intent: 0,
        page: 0
    },
    {
        t: "best … for",
        intent: 1,
        page: 1
    },
    {
        t: "… near me",
        intent: 2,
        page: 2
    },
    {
        t: "… vs …",
        intent: 1,
        page: 1
    },
    {
        t: "pricing",
        intent: 2,
        page: 1
    },
    {
        t: "reviews",
        intent: 0,
        page: 0
    },
    {
        t: "unrelated term",
        intent: -1,
        page: -1
    }
];
const PAGE_NAMES = [
    "Guide",
    "Service page",
    "Location page"
];
const IY = [
    90,
    225,
    360
], KY = (i)=>52 + i * 57, PY = [
    100,
    225,
    350
];
const curve = (x1, y1, x2, y2)=>`M${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`;
function KeywordViz() {
    _s3();
    const r = useTimeline({
        "KeywordViz.useTimeline[r]": (q)=>{
            const tl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline();
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(q(".kw-e"), {
                strokeDashoffset: 1
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(q(".kw-intent"), {
                opacity: 0,
                scale: 0.6,
                transformOrigin: "50% 50%"
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(q(".kw-chip"), {
                opacity: 0,
                scale: 0.6,
                transformOrigin: "50% 50%"
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(q(".kw-page"), {
                opacity: 0.35
            });
            tl.to(q(".kw-intent"), {
                opacity: 1,
                scale: 1,
                duration: 0.7,
                stagger: 0.15,
                ease: "back.out(1.4)"
            }, 0.2).to(q(".kw-chip"), {
                opacity: 1,
                scale: 1,
                duration: 0.55,
                stagger: 0.12,
                ease: "power3.out"
            }, 0.9).to(q(".kw-e1"), {
                strokeDashoffset: 0,
                duration: 0.8,
                stagger: 0.07,
                ease: "power2.out"
            }, 1.6).to(q(".kw-page"), {
                opacity: 1,
                duration: 0.5,
                stagger: 0.12
            }, 3.0);
            KEYWORDS.forEach({
                "KeywordViz.useTimeline[r]": (k, i)=>{
                    if (k.page < 0) return;
                    tl.to(q(`.kw-chip-${i} rect`), {
                        stroke: RED,
                        fill: "rgba(230,57,63,0.14)",
                        duration: 0.35
                    }, 3.2 + i * 0.1).to(q(`.kw-e2-${i}`), {
                        strokeDashoffset: 0,
                        duration: 0.8,
                        ease: "power2.inOut"
                    }, 3.2 + i * 0.1).to(q(`.kw-page-${k.page} rect`), {
                        stroke: RED,
                        fill: "rgba(230,57,63,0.12)",
                        duration: 0.4
                    }, 3.9 + i * 0.1);
                }
            }["KeywordViz.useTimeline[r]"]);
            tl.to(q(".kw-chip-6"), {
                opacity: 0.3,
                duration: 0.6
            }, 4.4);
            return tl;
        }
    }["KeywordViz.useTimeline[r]"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Svg, {
        r: r,
        label: "Search intents connect to relevant keywords, and relevant keywords connect to the website pages that should answer them. An unrelated term stays unconnected.",
        children: [
            KEYWORDS.map((k, i)=>k.intent >= 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    className: "kw-e kw-e1",
                    d: curve(170, IY[k.intent], 320, KY(i) + 18),
                    stroke: "rgba(255,255,255,0.3)",
                    pathLength: 1,
                    strokeDasharray: "1"
                }, `a${i}`, false, {
                    fileName: "[project]/src/components/seo-science/Visuals.tsx",
                    lineNumber: 198,
                    columnNumber: 9
                }, this)),
            KEYWORDS.map((k, i)=>k.page >= 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    className: `kw-e kw-e2-${i}`,
                    d: curve(480, KY(i) + 18, 620, PY[k.page] + 25),
                    stroke: RED,
                    strokeWidth: "1.8",
                    pathLength: 1,
                    strokeDasharray: "1"
                }, `b${i}`, false, {
                    fileName: "[project]/src/components/seo-science/Visuals.tsx",
                    lineNumber: 201,
                    columnNumber: 9
                }, this)),
            INTENTS.map((t, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    className: "kw-intent",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "50",
                            y: IY[i] - 22,
                            width: "120",
                            height: "44",
                            rx: "22",
                            fill: "#101010",
                            stroke: "rgba(255,255,255,0.45)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 205,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "110",
                            y: IY[i] + 6,
                            textAnchor: "middle",
                            fill: "white",
                            fontSize: "19",
                            fontWeight: "600",
                            children: t
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 206,
                            columnNumber: 11
                        }, this)
                    ]
                }, t, true, {
                    fileName: "[project]/src/components/seo-science/Visuals.tsx",
                    lineNumber: 204,
                    columnNumber: 9
                }, this)),
            KEYWORDS.map((k, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    className: `kw-chip kw-chip-${i}`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "320",
                            y: KY(i),
                            width: "160",
                            height: "36",
                            rx: "4",
                            fill: "#101010",
                            stroke: "rgba(255,255,255,0.3)",
                            strokeDasharray: k.page < 0 ? "4 4" : undefined
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 211,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "400",
                            y: KY(i) + 24,
                            textAnchor: "middle",
                            fill: "rgba(255,255,255,0.9)",
                            fontSize: "17",
                            children: k.t
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 212,
                            columnNumber: 11
                        }, this)
                    ]
                }, k.t, true, {
                    fileName: "[project]/src/components/seo-science/Visuals.tsx",
                    lineNumber: 210,
                    columnNumber: 9
                }, this)),
            PAGE_NAMES.map((t, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    className: `kw-page kw-page-${i}`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "620",
                            y: PY[i],
                            width: "140",
                            height: "50",
                            rx: "4",
                            fill: "#101010",
                            stroke: "rgba(255,255,255,0.35)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 217,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "632",
                            y: PY[i] + 11,
                            width: "44",
                            height: "4",
                            fill: "rgba(255,255,255,0.6)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 218,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "632",
                            y: PY[i] + 36,
                            fill: "white",
                            fontSize: "16",
                            fontWeight: "600",
                            children: t
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 219,
                            columnNumber: 11
                        }, this)
                    ]
                }, t, true, {
                    fileName: "[project]/src/components/seo-science/Visuals.tsx",
                    lineNumber: 216,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/seo-science/Visuals.tsx",
        lineNumber: 196,
        columnNumber: 5
    }, this);
}
_s3(KeywordViz, "+zo0t/GKfC9ttyaqf267lRa+Rjg=", false, function() {
    return [
        useTimeline
    ];
});
_c3 = KeywordViz;
/* ───────────────────────── 04 ORGANIC GROWTH: discovery paths expand, a result climbs ───────────────────────── */ const BRANCHES = [
    "M90 400 C 150 330, 190 300, 260 260",
    "M90 400 C 130 300, 210 220, 300 170",
    "M260 260 C 300 250, 340 230, 390 180",
    "M300 170 C 340 140, 380 120, 440 96",
    "M300 170 C 330 190, 370 215, 430 232",
    "M260 260 C 290 300, 340 320, 410 316",
    "M390 180 C 420 160, 450 150, 500 140",
    "M430 232 C 460 230, 490 210, 520 196"
];
const ENDS = [
    [
        260,
        260
    ],
    [
        300,
        170
    ],
    [
        390,
        180
    ],
    [
        440,
        96
    ],
    [
        430,
        232
    ],
    [
        410,
        316
    ],
    [
        500,
        140
    ],
    [
        520,
        196
    ]
];
const ROW_Y = (i)=>64 + i * 72;
_c4 = ROW_Y;
function GrowthViz() {
    _s4();
    const r = useTimeline({
        "GrowthViz.useTimeline[r]": (q)=>{
            const tl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline();
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(q(".gr-branch"), {
                strokeDashoffset: 1
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(q(".gr-end"), {
                scale: 0,
                transformOrigin: "50% 50%"
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(q(".gr-arc"), {
                strokeDashoffset: 1
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(q(".gr-row"), {
                opacity: 0,
                x: 24
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(q(".gr-up"), {
                opacity: 0,
                y: 14
            });
            tl.to(q(".gr-branch"), {
                strokeDashoffset: 0,
                duration: 1.1,
                stagger: 0.32,
                ease: "power2.out"
            }, 0.2).to(q(".gr-end"), {
                scale: 1,
                duration: 0.5,
                stagger: 0.32,
                ease: "back.out(2)"
            }, 0.9).to(q(".gr-arc"), {
                strokeDashoffset: 0,
                duration: 2.2,
                ease: "power2.inOut"
            }, 1.6).to(q(".gr-row"), {
                opacity: 1,
                x: 0,
                duration: 0.6,
                stagger: 0.1,
                ease: "power3.out"
            }, 3.0)// the highlighted result rises from fourth place to first; the ones above it step down
            .to(q(".gr-row-hot"), {
                y: ROW_Y(0) - ROW_Y(3),
                duration: 1.3,
                ease: "power3.inOut"
            }, 4.4).to(q(".gr-row-0, .gr-row-1, .gr-row-2"), {
                y: 72,
                duration: 1.3,
                ease: "power3.inOut"
            }, 4.4).to(q(".gr-hot-box"), {
                stroke: RED,
                fill: "rgba(230,57,63,0.12)",
                duration: 0.5
            }, 4.4).to(q(".gr-up"), {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power3.out"
            }, 5.1);
            return tl;
        }
    }["GrowthViz.useTimeline[r]"]);
    const rows = [
        0,
        1,
        2,
        3,
        4
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Svg, {
        r: r,
        label: "Organic discovery paths branch outward and upward, and one search result climbs from lower in the list to the top.",
        children: [
            [
                0,
                1,
                2,
                3
            ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                    x1: "40",
                    x2: "520",
                    y1: 110 + i * 90,
                    y2: 110 + i * 90,
                    stroke: "rgba(255,255,255,0.05)"
                }, i, false, {
                    fileName: "[project]/src/components/seo-science/Visuals.tsx",
                    lineNumber: 263,
                    columnNumber: 32
                }, this)),
            BRANCHES.map((d, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    className: "gr-branch",
                    d: d,
                    stroke: "rgba(255,255,255,0.55)",
                    strokeWidth: "1.4",
                    pathLength: 1,
                    strokeDasharray: "1"
                }, i, false, {
                    fileName: "[project]/src/components/seo-science/Visuals.tsx",
                    lineNumber: 264,
                    columnNumber: 31
                }, this)),
            ENDS.map(([x, y], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    className: "gr-end",
                    cx: x,
                    cy: y,
                    r: "6",
                    fill: "#050505",
                    stroke: "rgba(255,255,255,0.75)",
                    strokeWidth: "1.5"
                }, i, false, {
                    fileName: "[project]/src/components/seo-science/Visuals.tsx",
                    lineNumber: 265,
                    columnNumber: 32
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                className: "gr-arc",
                d: "M90 400 C 200 390, 330 330, 430 200 S 520 80, 540 70",
                stroke: RED,
                strokeWidth: "2.4",
                strokeLinecap: "round",
                pathLength: 1,
                strokeDasharray: "1"
            }, void 0, false, {
                fileName: "[project]/src/components/seo-science/Visuals.tsx",
                lineNumber: 266,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "90",
                cy: "400",
                r: "7",
                fill: RED
            }, void 0, false, {
                fileName: "[project]/src/components/seo-science/Visuals.tsx",
                lineNumber: 267,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                className: "gr-up",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M600 36 l-9 12 h6 v14 h6 v-14 h6 z",
                    fill: RED,
                    transform: "translate(-4 -8)"
                }, void 0, false, {
                    fileName: "[project]/src/components/seo-science/Visuals.tsx",
                    lineNumber: 269,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/seo-science/Visuals.tsx",
                lineNumber: 268,
                columnNumber: 7
            }, this),
            rows.map((i)=>{
                const hot = i === 3;
                const y = ROW_Y(i);
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    className: `gr-row ${hot ? "gr-row-hot" : `gr-row-${i > 3 ? "x" : i}`}`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            className: hot ? "gr-hot-box" : undefined,
                            x: "568",
                            y: y,
                            width: "200",
                            height: "58",
                            rx: "4",
                            fill: "#101010",
                            stroke: "rgba(255,255,255,0.25)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 277,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                            cx: "586",
                            cy: y + 18,
                            r: "6",
                            fill: hot ? RED : "rgba(255,255,255,0.4)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 278,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "600",
                            y: y + 13,
                            width: hot ? 120 : 96,
                            height: "6",
                            fill: "rgba(255,255,255,0.75)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 279,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "584",
                            y: y + 33,
                            width: "164",
                            height: "3",
                            fill: "rgba(255,255,255,0.28)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 280,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "584",
                            y: y + 42,
                            width: "126",
                            height: "3",
                            fill: "rgba(255,255,255,0.28)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/seo-science/Visuals.tsx",
                            lineNumber: 281,
                            columnNumber: 13
                        }, this)
                    ]
                }, i, true, {
                    fileName: "[project]/src/components/seo-science/Visuals.tsx",
                    lineNumber: 276,
                    columnNumber: 11
                }, this);
            })
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/seo-science/Visuals.tsx",
        lineNumber: 262,
        columnNumber: 5
    }, this);
}
_s4(GrowthViz, "+zo0t/GKfC9ttyaqf267lRa+Rjg=", false, function() {
    return [
        useTimeline
    ];
});
_c5 = GrowthViz;
const VISUALS = {
    crawl: CrawlViz,
    index: IndexViz,
    keywords: KeywordViz,
    growth: GrowthViz
};
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "Svg");
__turbopack_context__.k.register(_c1, "CrawlViz");
__turbopack_context__.k.register(_c2, "IndexViz");
__turbopack_context__.k.register(_c3, "KeywordViz");
__turbopack_context__.k.register(_c4, "ROW_Y");
__turbopack_context__.k.register(_c5, "GrowthViz");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/seo-science/stages.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GROWTH_NOTE",
    ()=>GROWTH_NOTE,
    "STAGES",
    ()=>STAGES
]);
const STAGES = [
    {
        id: "crawl",
        n: "01",
        name: "Crawling",
        verb: "Discover",
        short: "Search engines find pages by following links.",
        body: "Search engines discover websites by following links and exploring their pages. A site that is easy to follow is a site that can be found.",
        points: [
            "Internal links search engines can follow",
            "Clean site architecture and XML sitemaps",
            "Crawl errors and blocked pages resolved"
        ],
        leadsTo: "Discovered pages move on to be understood: Indexing."
    },
    {
        id: "index",
        n: "02",
        name: "Indexing",
        verb: "Understand",
        short: "Pages are analysed and organised.",
        body: "Search engines analyze and organize content so that relevant pages can be considered for search results. Clear structure and metadata help each page be understood.",
        points: [
            "Titles, descriptions and headings that describe each page",
            "Canonical tags and structured data",
            "Pages worth indexing kept in, duplicates kept out"
        ],
        leadsTo: "Understood pages are matched to what people search for: Keyword strategy."
    },
    {
        id: "keywords",
        n: "03",
        name: "Keyword strategy",
        verb: "Connect",
        short: "Search intent is matched to the right pages.",
        body: "We connect search intent with relevant keywords and useful website content, so every page has a clear job and a clear audience.",
        points: [
            "Search intent researched before content is written",
            "Keywords grouped by topic and mapped to pages",
            "One clear purpose for every page"
        ],
        leadsTo: "Mapped pages are improved over time: Organic growth."
    },
    {
        id: "growth",
        n: "04",
        name: "Organic growth",
        verb: "Evolve",
        short: "Continuous optimisation builds visibility.",
        body: "Through continuous optimization, technical improvements, and relevant content, we work toward stronger organic search visibility.",
        points: [
            "Technical fixes that keep the site healthy",
            "Content that answers real questions",
            "Ongoing measurement and refinement"
        ]
    }
];
const GROWTH_NOTE = "Results depend on competition, content and time. SEO has no guaranteed rankings.";
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_seo-science_0ukw3fjo7hk81._.js.map