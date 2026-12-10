(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/hooks/useActiveSection.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useActiveSection",
    ()=>useActiveSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function useActiveSection(ids) {
    _s();
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(ids[0]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useActiveSection.useEffect": ()=>{
            const els = ids.map({
                "useActiveSection.useEffect.els": (id)=>document.getElementById(id)
            }["useActiveSection.useEffect.els"]).filter(Boolean);
            const io = new IntersectionObserver({
                "useActiveSection.useEffect": (entries)=>entries.forEach({
                        "useActiveSection.useEffect": (e)=>e.isIntersecting && setActive(e.target.id)
                    }["useActiveSection.useEffect"])
            }["useActiveSection.useEffect"], {
                rootMargin: "-45% 0px -50% 0px"
            });
            els.forEach({
                "useActiveSection.useEffect": (el)=>io.observe(el)
            }["useActiveSection.useEffect"]);
            return ({
                "useActiveSection.useEffect": ()=>io.disconnect()
            })["useActiveSection.useEffect"];
        }
    }["useActiveSection.useEffect"], [
        ids
    ]);
    return active;
}
_s(useActiveSection, "c7xX/KmgYyp/4BaRS5yQ5fK1KzU=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/useCompact.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "COMPACT_QUERY",
    ()=>COMPACT_QUERY,
    "useCompact",
    ()=>useCompact
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
const COMPACT_QUERY = "(max-width: 639px)";
function useCompact() {
    _s();
    const [compact, setCompact] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "useCompact.useState": ()=>("TURBOPACK compile-time value", "object") !== "undefined" && window.matchMedia(COMPACT_QUERY).matches
    }["useCompact.useState"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useCompact.useEffect": ()=>{
            const m = window.matchMedia(COMPACT_QUERY);
            const on = {
                "useCompact.useEffect.on": ()=>setCompact(m.matches)
            }["useCompact.useEffect.on"];
            on();
            m.addEventListener("change", on);
            return ({
                "useCompact.useEffect": ()=>m.removeEventListener("change", on)
            })["useCompact.useEffect"];
        }
    }["useCompact.useEffect"], []);
    return compact;
}
_s(useCompact, "8EG/gHG/lHHXgMgn45WZD0u9YIA=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/useParallax.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useParallax",
    ()=>useParallax
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function useParallax(ref, distance = 80, trigger) {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useParallax.useEffect": ()=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
            const el = ref.current;
            if (!el) return;
            const mm = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", {
                "useParallax.useEffect": ()=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(el, {
                        y: -distance / 2
                    }, {
                        y: distance / 2,
                        ease: "none",
                        scrollTrigger: {
                            trigger: trigger?.current ?? el,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 0.6
                        }
                    });
                }
            }["useParallax.useEffect"]);
            return ({
                "useParallax.useEffect": ()=>mm.revert()
            })["useParallax.useEffect"];
        }
    }["useParallax.useEffect"], [
        ref,
        trigger,
        distance
    ]);
}
_s(useParallax, "OD7bBpZva5O2jO+Puf00hKivP7c=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/useTypingAnimation.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useTypingAnimation",
    ()=>useTypingAnimation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function useTypingAnimation(text, { runId = 0, instant = false, startDelay = 650 } = {}) {
    _s();
    const [count, setCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useTypingAnimation.useEffect": ()=>{
            if (instant) {
                setCount(text.length);
                return;
            }
            setCount(0);
            let i = 0;
            let timer;
            const step = {
                "useTypingAnimation.useEffect.step": ()=>{
                    i += 1;
                    setCount(i);
                    if (i >= text.length) return;
                    const prev = text[i - 1];
                    let delay = 52 + Math.random() * 78; // base 52-130ms
                    if (prev === " ") delay += 45; // breath between words
                    if (Math.random() < 0.07) delay += 170; // the occasional hesitation
                    timer = window.setTimeout(step, delay);
                }
            }["useTypingAnimation.useEffect.step"];
            timer = window.setTimeout(step, startDelay);
            return ({
                "useTypingAnimation.useEffect": ()=>window.clearTimeout(timer)
            })["useTypingAnimation.useEffect"];
        }
    }["useTypingAnimation.useEffect"], [
        text,
        runId,
        instant,
        startDelay
    ]);
    return {
        typed: text.slice(0, count),
        done: text.length > 0 && count >= text.length
    };
}
_s(useTypingAnimation, "/xL7qdScToREtqzbt5GZ1kHtYjQ=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/animations.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EASE",
    ()=>EASE,
    "fadeUp",
    ()=>fadeUp,
    "lineMask",
    ()=>lineMask,
    "stagger",
    ()=>stagger,
    "viewportOnce",
    ()=>viewportOnce
]);
const EASE = [
    0.16,
    1,
    0.3,
    1
];
const fadeUp = {
    hidden: {
        opacity: 0,
        y: 36
    },
    show: (delay = 0)=>({
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.9,
                ease: EASE,
                delay
            }
        })
};
const stagger = (gap = 0.1, delayChildren = 0)=>({
        hidden: {},
        show: {
            transition: {
                staggerChildren: gap,
                delayChildren
            }
        }
    });
const lineMask = {
    hidden: {
        y: "112%"
    },
    show: {
        y: "0%",
        transition: {
            duration: 1.1,
            ease: EASE
        }
    }
};
const viewportOnce = {
    once: true,
    margin: "0px 0px -12% 0px"
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/cn.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
const cn = (...c)=>c.filter(Boolean).join(" ");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_1qkbml_-d67xt._.js.map