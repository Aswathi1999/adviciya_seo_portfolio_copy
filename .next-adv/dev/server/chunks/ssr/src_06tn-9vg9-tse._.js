module.exports = [
"[project]/src/hooks/useActiveSection.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useActiveSection",
    ()=>useActiveSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
function useActiveSection(ids) {
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(ids[0]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const els = ids.map((id)=>document.getElementById(id)).filter(Boolean);
        const io = new IntersectionObserver((entries)=>entries.forEach((e)=>e.isIntersecting && setActive(e.target.id)), {
            rootMargin: "-45% 0px -50% 0px"
        });
        els.forEach((el)=>io.observe(el));
        return ()=>io.disconnect();
    }, [
        ids
    ]);
    return active;
}
}),
"[project]/src/hooks/useCompact.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "COMPACT_QUERY",
    ()=>COMPACT_QUERY,
    "useCompact",
    ()=>useCompact
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
const COMPACT_QUERY = "(max-width: 639px)";
function useCompact() {
    const [compact, setCompact] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>("TURBOPACK compile-time value", "undefined") !== "undefined" && window.matchMedia(COMPACT_QUERY).matches);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const m = window.matchMedia(COMPACT_QUERY);
        const on = ()=>setCompact(m.matches);
        on();
        m.addEventListener("change", on);
        return ()=>m.removeEventListener("change", on);
    }, []);
    return compact;
}
}),
"[project]/src/hooks/useParallax.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useParallax",
    ()=>useParallax
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-ssr] (ecmascript)");
"use client";
;
;
;
function useParallax(ref, distance = 80, trigger) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
        const el = ref.current;
        if (!el) return;
        const mm = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", ()=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(el, {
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
        });
        return ()=>mm.revert();
    }, [
        ref,
        trigger,
        distance
    ]);
}
}),
"[project]/src/hooks/useTypingAnimation.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useTypingAnimation",
    ()=>useTypingAnimation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
function useTypingAnimation(text, { runId = 0, instant = false, startDelay = 650 } = {}) {
    const [count, setCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (instant) {
            setCount(text.length);
            return;
        }
        setCount(0);
        let i = 0;
        let timer;
        const step = ()=>{
            i += 1;
            setCount(i);
            if (i >= text.length) return;
            const prev = text[i - 1];
            let delay = 52 + Math.random() * 78; // base 52-130ms
            if (prev === " ") delay += 45; // breath between words
            if (Math.random() < 0.07) delay += 170; // the occasional hesitation
            timer = window.setTimeout(step, delay);
        };
        timer = window.setTimeout(step, startDelay);
        return ()=>window.clearTimeout(timer);
    }, [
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
}),
"[project]/src/lib/animations.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
}),
"[project]/src/lib/cn.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
const cn = (...c)=>c.filter(Boolean).join(" ");
}),
];

//# sourceMappingURL=src_06tn-9vg9-tse._.js.map