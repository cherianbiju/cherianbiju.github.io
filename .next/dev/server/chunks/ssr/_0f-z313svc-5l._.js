(()=>{"use strict";module.exports=["[project]/components/about/about-statement.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AboutStatement",
    ()=>AboutStatement
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
const motionPreference = "(prefers-reduced-motion: no-preference)";
const compactViewport = "(max-width: 700px), (pointer: coarse)";
function AboutStatement({ text }) {
    const statementRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const statement = statementRef.current;
        const story = statement?.parentElement;
        if (!statement || !story || !("IntersectionObserver" in window)) return;
        const letters = statement.querySelectorAll(".statement-letter");
        const icons = story.querySelectorAll("[data-about-cue]");
        const motion = window.matchMedia(motionPreference);
        let disposed = false;
        let revert;
        const setup = async ()=>{
            try {
                const { gsap } = await __turbopack_context__.A("[project]/node_modules/gsap/index.js [app-ssr] (ecmascript, async loader)");
                if (disposed) return;
                const media = gsap.matchMedia();
                revert = ()=>media.revert();
                media.add({
                    motion: motionPreference,
                    compact: compactViewport
                }, ({ conditions })=>{
                    if (!conditions?.motion) return;
                    const styles = getComputedStyle(statement);
                    const accent = styles.getPropertyValue("--about-accent").trim();
                    const restColor = styles.color;
                    // Animate whole words on touch screens to keep scroll-time paint work small.
                    const textTargets = conditions.compact ? statement.querySelectorAll(".statement-chunk") : letters;
                    const accentMotion = conditions.compact ? {} : {
                        scale: 1.12,
                        rotation: gsap.utils.wrap([
                            -4,
                            2,
                            -2,
                            4,
                            1,
                            -3,
                            3
                        ]),
                        textShadow: `0 0 0.045em ${accent}`
                    };
                    const resetMotion = conditions.compact ? {} : {
                        scale: 1,
                        rotation: 0,
                        textShadow: "0 0 0 transparent"
                    };
                    const sweep = 1.6;
                    const pulse = 0.12;
                    const stagger = {
                        amount: sweep,
                        from: "start"
                    };
                    const timeline = gsap.timeline({
                        paused: true
                    });
                    timeline.fromTo(textTargets, {
                        color: "#4a6572"
                    }, {
                        color: accent,
                        ...accentMotion,
                        duration: pulse,
                        ease: "power1.out",
                        stagger
                    }, 0).to(textTargets, {
                        color: restColor,
                        ...resetMotion,
                        duration: 0.16,
                        ease: "power1.inOut",
                        stagger
                    }, pulse);
                    const compactText = text.replace(/\s+/g, "");
                    for (const icon of icons){
                        const phrase = icon.dataset.aboutCue?.replace(/\s+/g, "");
                        if (!phrase) continue;
                        const start = compactText.indexOf(phrase);
                        if (start < 0 || letters.length < 2) continue;
                        const midpoint = start + phrase.length / 2;
                        timeline.fromTo(icon, {
                            opacity: 0,
                            scale: 0.7,
                            y: 10
                        }, {
                            opacity: 1,
                            scale: 1,
                            y: 0,
                            ease: "back.out(1.7)",
                            duration: 0.42
                        }, midpoint / (letters.length - 1) * sweep + pulse);
                    }
                    let entered = false;
                    const observer = new IntersectionObserver((entries)=>{
                        for (const entry of entries){
                            if (entry.target === story) {
                                if (!entry.isIntersecting && entered) {
                                    timeline.pause(0);
                                    entered = false;
                                }
                                continue;
                            }
                            if (entered || entry.intersectionRatio < 0.25) continue;
                            entered = true;
                            timeline.restart();
                        }
                    }, {
                        threshold: [
                            0,
                            0.25
                        ]
                    });
                    observer.observe(story);
                    observer.observe(statement);
                    return ()=>observer.disconnect();
                });
            } catch (error) {
                revert?.();
                console.error("Unable to initialize the About animation", error);
            }
        };
        if (motion.matches) void setup();
        else motion.addEventListener("change", setup, {
            once: true
        });
        return ()=>{
            disposed = true;
            motion.removeEventListener("change", setup);
            revert?.();
        };
    }, [
        text
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: "about-statement",
        "data-text-reveal": "copy",
        ref: statementRef,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: text
            }, void 0, false, {
                fileName: "[project]/components/about/about-statement.tsx",
                lineNumber: 120,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                children: text.split("\n").map((line, lineIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            lineIndex > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                fileName: "[project]/components/about/about-statement.tsx",
                                lineNumber: 124,
                                columnNumber: 31
                            }, this),
                            line.split(" ").map((word, wordIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        wordIndex > 0 && " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "statement-chunk",
                                            children: [
                                                ...word
                                            ].map((letter, offset)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "statement-letter",
                                                    children: letter
                                                }, offset, false, {
                                                    fileName: "[project]/components/about/about-statement.tsx",
                                                    lineNumber: 129,
                                                    columnNumber: 54
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/about/about-statement.tsx",
                                            lineNumber: 128,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, `${lineIndex}-${wordIndex}`, true, {
                                    fileName: "[project]/components/about/about-statement.tsx",
                                    lineNumber: 126,
                                    columnNumber: 15
                                }, this))
                        ]
                    }, `line-${lineIndex}`, true, {
                        fileName: "[project]/components/about/about-statement.tsx",
                        lineNumber: 123,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/about/about-statement.tsx",
                lineNumber: 121,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/about/about-statement.tsx",
        lineNumber: 119,
        columnNumber: 5
    }, this);
}
}),"[project]/components/contact/back-to-top.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BackToTop",
    ()=>BackToTop
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/icon.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
function BackToTop() {
    const stopScroll = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>()=>stopScroll.current?.(), []);
    function scrollToHero(event) {
        if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const hero = document.getElementById("top");
        const distance = window.scrollY;
        if (!hero || distance <= 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        event.preventDefault();
        stopScroll.current?.();
        if (window.location.hash !== "#top") window.history.pushState(null, "", "#top");
        const duration = Math.min(2000, 850 + distance * 0.22);
        const startedAt = performance.now();
        const controller = new AbortController();
        const options = {
            passive: true,
            signal: controller.signal
        };
        let frame;
        function stop() {
            cancelAnimationFrame(frame);
            controller.abort();
            stopScroll.current = null;
        }
        function step(now) {
            const progress = Math.min(1, (now - startedAt) / duration);
            const eased = progress * progress * (3 - 2 * progress);
            window.scrollTo({
                top: distance * (1 - eased),
                behavior: "instant"
            });
            if (progress < 1) {
                frame = requestAnimationFrame(step);
            } else {
                stop();
                hero?.focus({
                    preventScroll: true
                });
            }
        }
        stopScroll.current = stop;
        window.addEventListener("wheel", stop, options);
        window.addEventListener("pointerdown", stop, options);
        window.addEventListener("keydown", stop, options);
        window.addEventListener("popstate", stop, options);
        frame = requestAnimationFrame(step);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        className: "footer-top",
        href: "#top",
        onClick: scrollToHero,
        children: [
            "Back to top ",
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                name: "up"
            }, void 0, false, {
                fileName: "[project]/components/contact/back-to-top.tsx",
                lineNumber: 54,
                columnNumber: 83
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/contact/back-to-top.tsx",
        lineNumber: 54,
        columnNumber: 10
    }, this);
}
}),"[project]/components/contact/contact-link.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ContactNavLink",
    ()=>ContactNavLink
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
"use client";
;
function ContactNavLink() {
    function scrollToContact(event) {
        if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        if (window.location.hash !== "#contact") window.history.pushState(null, "", "#contact");
        const target = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        window.scrollTo({
            top: target,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        href: "#contact",
        onClick: scrollToContact,
        children: "Contact"
    }, void 0, false, {
        fileName: "[project]/components/contact/contact-link.tsx",
        lineNumber: 17,
        columnNumber: 10
    }, this);
}
}),"[project]/components/experience/experience-link.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ExperienceNavLink",
    ()=>ExperienceNavLink
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
"use client";
;
function ExperienceNavLink() {
    function scrollToExperience(event) {
        if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const target = document.getElementById("experience");
        if (!target) return;
        event.preventDefault();
        if (window.location.hash !== "#experience") window.history.pushState(null, "", "#experience");
        const top = target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
            top,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        href: "#experience",
        onClick: scrollToExperience,
        children: "Experience"
    }, void 0, false, {
        fileName: "[project]/components/experience/experience-link.tsx",
        lineNumber: 20,
        columnNumber: 10
    }, this);
}
}),"[project]/components/experience/experience-path.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "experiencePath",
    ()=>experiencePath,
    "experiencePathSize",
    ()=>experiencePathSize,
    "experienceWaypoints",
    ()=>experienceWaypoints,
    "mobileRouteInset",
    ()=>mobileRouteInset
]);
const experiencePathSize = {
    width: 1000,
    height: 1080
};
const experienceWaypoints = [
    {
        x: 790,
        y: 180
    },
    {
        x: 230,
        y: 540
    },
    {
        x: 730,
        y: 900
    }
];
const curves = [
    [
        690,
        70,
        790,
        94,
        790,
        180
    ],
    [
        790,
        350,
        230,
        370,
        230,
        540
    ],
    [
        230,
        710,
        730,
        730,
        730,
        900
    ],
    [
        730,
        978,
        640,
        1030,
        520,
        1080
    ]
];
const mobileRouteInset = 23;
function experiencePath(width, height, mobile = false) {
    if (mobile) {
        const x = width - mobileRouteInset;
        const row = height / experienceWaypoints.length;
        return `M${x + 7} 0 C${x + 7} ${row * .2} ${x} ${row * .3} ${x} ${row * .5}` + experienceWaypoints.map((_, index)=>{
            const from = row * (index + .5);
            const to = Math.min(height, from + row);
            const bend = x + (index === 1 ? 17 : -30);
            return `C${bend} ${from + (to - from) / 3} ${bend} ${to - (to - from) / 3} ${x} ${to}`;
        }).join("");
    }
    const scaleX = width / experiencePathSize.width;
    const scaleY = height / experiencePathSize.height;
    return `M${650 * scaleX} 0` + curves.map(([x1, y1, x2, y2, x, y])=>`C${x1 * scaleX} ${y1 * scaleY} ${x2 * scaleX} ${y2 * scaleY} ${x * scaleX} ${y * scaleY}`).join("");
}
}),"[project]/components/experience/experience-route.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ExperienceRoute",
    ()=>ExperienceRoute
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$portfolio$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/portfolio.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$experience$2f$experience$2d$path$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/experience/experience-path.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$section$2d$title$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/section-title.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
const { width, height } = __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$experience$2f$experience$2d$path$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["experiencePathSize"];
const route = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$experience$2f$experience$2d$path$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["experiencePath"])(width, height);
const skillIcons = {
    TypeScript: {
        color: "#38bdf8",
        art: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
            x: "2",
            y: "17",
            fill: "currentColor",
            stroke: "none",
            fontSize: "16",
            fontWeight: "800",
            letterSpacing: "-1",
            children: "TS"
        }, void 0, false, {
            fileName: "[project]/components/experience/experience-route.tsx",
            lineNumber: 13,
            columnNumber: 40
        }, ("TURBOPACK compile-time value", void 0))
    },
    React: {
        color: "#22d3ee",
        art: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                    cx: "12",
                    cy: "12",
                    rx: "10.5",
                    ry: "4.1"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 14,
                    columnNumber: 37
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                    cx: "12",
                    cy: "12",
                    rx: "10.5",
                    ry: "4.1",
                    transform: "rotate(60 12 12)"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 14,
                    columnNumber: 83
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                    cx: "12",
                    cy: "12",
                    rx: "10.5",
                    ry: "4.1",
                    transform: "rotate(120 12 12)"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 14,
                    columnNumber: 158
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "12",
                    cy: "12",
                    r: "1.6",
                    fill: "currentColor",
                    stroke: "none"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 14,
                    columnNumber: 234
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/components/experience/experience-route.tsx",
            lineNumber: 14,
            columnNumber: 35
        }, ("TURBOPACK compile-time value", void 0))
    },
    "Next.js": {
        color: "#e2f1f5",
        art: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "12",
                    cy: "12",
                    r: "9.5"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 15,
                    columnNumber: 41
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M8 16V8l9 11m-2-6V8"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 15,
                    columnNumber: 75
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/components/experience/experience-route.tsx",
            lineNumber: 15,
            columnNumber: 39
        }, ("TURBOPACK compile-time value", void 0))
    },
    Python: {
        color: "#38bdf8",
        art: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    fill: "currentColor",
                    stroke: "none",
                    d: "M12 2c-3.8 0-4.8 1-4.8 3.3v2.1h5v1H5.1C3 8.4 2 10 2 12.1s1 3.6 3.2 3.6h1.6v-2.4c0-1.8 1.4-3.1 3.3-3.1h4.3c1.6 0 2.5-.9 2.5-2.5V5.3C16.9 3 15.8 2 12 2Zm-2.4 2.1a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 16,
                    columnNumber: 38
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    fill: "#34d399",
                    stroke: "none",
                    d: "M12 22c3.8 0 4.8-1 4.8-3.3v-2.1h-5v-1h7.1c2.1 0 3.1-1.6 3.1-3.7s-1-3.6-3.2-3.6h-1.6v2.4c0 1.8-1.4 3.1-3.3 3.1H9.6c-1.6 0-2.5.9-2.5 2.5v2.4C7.1 21 8.2 22 12 22Zm2.4-2.1a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 16,
                    columnNumber: 278
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/components/experience/experience-route.tsx",
            lineNumber: 16,
            columnNumber: 36
        }, ("TURBOPACK compile-time value", void 0))
    },
    FastAPI: {
        color: "#10b981",
        art: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "12",
                    cy: "12",
                    r: "9.5",
                    fill: "currentColor",
                    stroke: "none"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 17,
                    columnNumber: 39
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "m13.3 5.5-5 7h3.5l-1 6 5-8h-3.5z",
                    fill: "#031014",
                    stroke: "none"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 17,
                    columnNumber: 107
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/components/experience/experience-route.tsx",
            lineNumber: 17,
            columnNumber: 37
        }, ("TURBOPACK compile-time value", void 0))
    },
    Docker: {
        color: "#60a5fa",
        art: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M3 12h16c0 5-4 8-9 8s-7-3-7-8zm3 0V9h3v3m0 0V9h3v3m0 0V9h3v3m-6-3V6h3v3"
        }, void 0, false, {
            fileName: "[project]/components/experience/experience-route.tsx",
            lineNumber: 18,
            columnNumber: 36
        }, ("TURBOPACK compile-time value", void 0))
    },
    SQL: {
        color: "#2dd4bf",
        art: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                    cx: "12",
                    cy: "5.5",
                    rx: "7",
                    ry: "3"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 19,
                    columnNumber: 35
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M5 5.5v13c0 4 14 4 14 0v-13M5 12c0 4 14 4 14 0"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 19,
                    columnNumber: 77
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/components/experience/experience-route.tsx",
            lineNumber: 19,
            columnNumber: 33
        }, ("TURBOPACK compile-time value", void 0))
    },
    PostgreSQL: {
        color: "#60a5fa",
        art: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                    cx: "12",
                    cy: "5.5",
                    rx: "7",
                    ry: "3"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 20,
                    columnNumber: 42
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M5 5.5v13c0 4 14 4 14 0v-13M5 12c0 4 14 4 14 0"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 20,
                    columnNumber: 84
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/components/experience/experience-route.tsx",
            lineNumber: 20,
            columnNumber: 40
        }, ("TURBOPACK compile-time value", void 0))
    },
    SQLAlchemy: {
        color: "#f97316",
        art: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M4 7h5l3 5-3 5H4m16-10h-5l-3 5 3 5h5"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 21,
                    columnNumber: 42
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M9 12h6"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 21,
                    columnNumber: 91
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/components/experience/experience-route.tsx",
            lineNumber: 21,
            columnNumber: 40
        }, ("TURBOPACK compile-time value", void 0))
    },
    RAG: {
        color: "#34d399",
        art: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "m3 7 9-4 9 4-9 4-9-4zm0 5 9 4 9-4m-18 5 9 4 9-4"
        }, void 0, false, {
            fileName: "[project]/components/experience/experience-route.tsx",
            lineNumber: 22,
            columnNumber: 33
        }, ("TURBOPACK compile-time value", void 0))
    },
    AWS: {
        color: "#38bdf8",
        art: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M6.5 14.5A4 4 0 0 1 7 6.6a5.2 5.2 0 0 1 10 1.4 3.5 3.5 0 0 1 .5 6.5Z"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 23,
                    columnNumber: 35
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M4.5 18.2q7.5 3.6 15 0m-2-1.4 2.2 1.2-1 2.2"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 23,
                    columnNumber: 116
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/components/experience/experience-route.tsx",
            lineNumber: 23,
            columnNumber: 33
        }, ("TURBOPACK compile-time value", void 0))
    },
    ML: {
        color: "#10b981",
        art: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "5.5",
                    cy: "7",
                    r: "2"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 24,
                    columnNumber: 34
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "5.5",
                    cy: "17",
                    r: "2"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 24,
                    columnNumber: 66
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "12",
                    cy: "12",
                    r: "2"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 24,
                    columnNumber: 99
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "18.5",
                    cy: "7",
                    r: "2"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 24,
                    columnNumber: 131
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "18.5",
                    cy: "17",
                    r: "2"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 24,
                    columnNumber: 164
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "m7.3 8.1 3 2.6m-3 5.2 3-2.6m3.4-2.6 3-2.6m-3 5.2 3 2.6"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 24,
                    columnNumber: 198
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/components/experience/experience-route.tsx",
            lineNumber: 24,
            columnNumber: 32
        }, ("TURBOPACK compile-time value", void 0))
    },
    "Fine-tuning": {
        color: "#2dd4bf",
        art: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M4 7h16M4 12h16M4 17h16"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 25,
                    columnNumber: 45
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "9",
                    cy: "7",
                    r: "2",
                    fill: "#071923"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 25,
                    columnNumber: 81
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "15",
                    cy: "12",
                    r: "2",
                    fill: "#071923"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 25,
                    columnNumber: 126
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "10",
                    cy: "17",
                    r: "2",
                    fill: "#071923"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 25,
                    columnNumber: 173
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/components/experience/experience-route.tsx",
            lineNumber: 25,
            columnNumber: 43
        }, ("TURBOPACK compile-time value", void 0))
    },
    AI: {
        color: "#38bdf8",
        art: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: "6",
                    y: "6",
                    width: "12",
                    height: "12",
                    rx: "2"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 26,
                    columnNumber: 34
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 26,
                    columnNumber: 84
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                    x: "12",
                    y: "14.5",
                    textAnchor: "middle",
                    fill: "currentColor",
                    stroke: "none",
                    fontSize: "7.5",
                    fontWeight: "800",
                    children: "AI"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 26,
                    columnNumber: 149
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/components/experience/experience-route.tsx",
            lineNumber: 26,
            columnNumber: 32
        }, ("TURBOPACK compile-time value", void 0))
    },
    DL: {
        color: "#34d399",
        art: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "5",
                    cy: "6",
                    r: "1.7"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 27,
                    columnNumber: 34
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "5",
                    cy: "12",
                    r: "1.7"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 27,
                    columnNumber: 66
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "5",
                    cy: "18",
                    r: "1.7"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 27,
                    columnNumber: 99
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "12",
                    cy: "8.5",
                    r: "1.7"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 27,
                    columnNumber: 132
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "12",
                    cy: "15.5",
                    r: "1.7"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 27,
                    columnNumber: 167
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "19",
                    cy: "12",
                    r: "1.7"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 27,
                    columnNumber: 203
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "m6.7 6.6 3.6 1.4m-3.6 4 3.6-2.5m-3.6 2.5 3.6 2.5m-3.6 3 3.6-1.4m3.4-6.4 3.6 2.5m-3.6 1.5 3.6-1.5"
                }, void 0, false, {
                    fileName: "[project]/components/experience/experience-route.tsx",
                    lineNumber: 27,
                    columnNumber: 237
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/components/experience/experience-route.tsx",
            lineNumber: 27,
            columnNumber: 32
        }, ("TURBOPACK compile-time value", void 0))
    }
};
function ExperienceRoute() {
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const section = sectionRef.current;
        const map = section?.querySelector(".experience-map");
        if (!map || !("IntersectionObserver" in window)) return;
        if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
        map.setAttribute("data-experience-motion", "");
        const observer = new IntersectionObserver((entries)=>{
            for (const entry of entries){
                if (!entry.isIntersecting) continue;
                entry.target.setAttribute("data-experience-visible", "");
                observer.unobserve(entry.target);
            }
        }, {
            threshold: 0.2,
            rootMargin: "0px 0px -5% 0px"
        });
        map.querySelectorAll(".experience-stop").forEach((stop)=>observer.observe(stop));
        return ()=>{
            observer.disconnect();
            map.removeAttribute("data-experience-motion");
            map.querySelectorAll("[data-experience-visible]").forEach((stop)=>stop.removeAttribute("data-experience-visible"));
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: sectionRef,
        className: "experience wrap",
        id: "experience",
        "aria-labelledby": "experience-title",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "section-label",
                        "data-text-reveal": "copy",
                        children: "Work & study"
                    }, void 0, false, {
                        fileName: "[project]/components/experience/experience-route.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$section$2d$title$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SectionTitle"], {
                        id: "experience-title",
                        lines: [
                            {
                                text: "Experience",
                                accent: "."
                            }
                        ]
                    }, void 0, false, {
                        fileName: "[project]/components/experience/experience-route.tsx",
                        lineNumber: 60,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/experience/experience-route.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "experience-map",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        className: "experience-map-svg",
                        viewBox: `0 0 ${width} ${height}`,
                        preserveAspectRatio: "none",
                        "aria-hidden": "true",
                        fill: "none",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("mask", {
                                        id: "experience-route-mask",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            className: "experience-route-reveal",
                                            d: route
                                        }, void 0, false, {
                                            fileName: "[project]/components/experience/experience-route.tsx",
                                            lineNumber: 67,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/experience/experience-route.tsx",
                                        lineNumber: 66,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("clipPath", {
                                        id: "experience-mobile-clip",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                            className: "experience-mobile-reveal"
                                        }, void 0, false, {
                                            fileName: "[project]/components/experience/experience-route.tsx",
                                            lineNumber: 70,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/experience/experience-route.tsx",
                                        lineNumber: 69,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/experience/experience-route.tsx",
                                lineNumber: 65,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                className: "experience-track",
                                d: route,
                                vectorEffect: "non-scaling-stroke"
                            }, void 0, false, {
                                fileName: "[project]/components/experience/experience-route.tsx",
                                lineNumber: 73,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                className: "experience-trace",
                                d: route,
                                vectorEffect: "non-scaling-stroke",
                                mask: "url(#experience-route-mask)"
                            }, void 0, false, {
                                fileName: "[project]/components/experience/experience-route.tsx",
                                lineNumber: 74,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/experience/experience-route.tsx",
                        lineNumber: 64,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "experience-plane",
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 32 32",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    fill: "#071b24",
                                    d: "M29 14.2a2 2 0 0 1 0 3.6l-8 .5-7 11.2h-3l3.8-11-7-.4-3.3 4.4H2l1.8-6.5L2 9.5h2.5l3.3 4.4 7-.4-3.8-11h3l7 11.2Z"
                                }, void 0, false, {
                                    fileName: "[project]/components/experience/experience-route.tsx",
                                    lineNumber: 78,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    fill: "none",
                                    d: "M26.3 15.3v1.4"
                                }, void 0, false, {
                                    fileName: "[project]/components/experience/experience-route.tsx",
                                    lineNumber: 79,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/experience/experience-route.tsx",
                            lineNumber: 77,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/experience/experience-route.tsx",
                        lineNumber: 76,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                        className: "experience-stops",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$portfolio$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["experience"].map(({ period, title, place, detail, skills }, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "experience-stop",
                                "data-flight-stop": true,
                                style: {
                                    "--stop-offset": 1 - __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$experience$2f$experience$2d$path$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["experienceWaypoints"][index].x / width,
                                    "--entry-index": index
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                    className: "experience-entry",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "experience-period",
                                            children: period
                                        }, void 0, false, {
                                            fileName: "[project]/components/experience/experience-route.tsx",
                                            lineNumber: 92,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            "aria-label": title,
                                            children: title.split(" ").map((word, wordIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "experience-word",
                                                    "aria-hidden": "true",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            "--word-index": wordIndex
                                                        },
                                                        children: [
                                                            word,
                                                            " "
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/experience/experience-route.tsx",
                                                        lineNumber: 96,
                                                        columnNumber: 23
                                                    }, this)
                                                }, wordIndex, false, {
                                                    fileName: "[project]/components/experience/experience-route.tsx",
                                                    lineNumber: 95,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/experience/experience-route.tsx",
                                            lineNumber: 93,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "experience-place",
                                            children: place
                                        }, void 0, false, {
                                            fileName: "[project]/components/experience/experience-route.tsx",
                                            lineNumber: 100,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "experience-detail",
                                            children: detail
                                        }, void 0, false, {
                                            fileName: "[project]/components/experience/experience-route.tsx",
                                            lineNumber: 101,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "experience-skills",
                                            "aria-label": "Skills",
                                            children: skills.map((name, skillIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    style: {
                                                        "--skill-index": skillIndex
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "experience-skill",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                style: {
                                                                    color: skillIcons[name].color
                                                                },
                                                                viewBox: "0 0 24 24",
                                                                "aria-hidden": "true",
                                                                fill: "none",
                                                                stroke: "currentColor",
                                                                strokeWidth: "1.5",
                                                                strokeLinecap: "round",
                                                                strokeLinejoin: "round",
                                                                children: skillIcons[name].art
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/experience/experience-route.tsx",
                                                                lineNumber: 106,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: name
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/experience/experience-route.tsx",
                                                                lineNumber: 109,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/experience/experience-route.tsx",
                                                        lineNumber: 105,
                                                        columnNumber: 23
                                                    }, this)
                                                }, name, false, {
                                                    fileName: "[project]/components/experience/experience-route.tsx",
                                                    lineNumber: 104,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/experience/experience-route.tsx",
                                            lineNumber: 102,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/experience/experience-route.tsx",
                                    lineNumber: 91,
                                    columnNumber: 15
                                }, this)
                            }, title, false, {
                                fileName: "[project]/components/experience/experience-route.tsx",
                                lineNumber: 85,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/experience/experience-route.tsx",
                        lineNumber: 83,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/experience/experience-route.tsx",
                lineNumber: 63,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/experience/experience-route.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
}),"[project]/components/hero/hero-yoyo.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "HeroYoyo",
    ()=>HeroYoyo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$yoyo$2d$spool$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/yoyo-spool.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
const minLength = 0.04;
const maxLength = 1.22;
const maxAngle = 55;
const radians = Math.PI / 180;
function clamp(value, low, high) {
    return Math.min(high, Math.max(low, value));
}
function HeroYoyo() {
    const anchorRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const lineRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const activePull = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>()=>{
            if (activePull.current) cancelAnimationFrame(activePull.current.frame);
        }, []);
    function paint(pull, pose) {
        pull.current = pose;
        lineRef.current?.style.setProperty("--pull-angle", `${pose.angle}deg`);
        lineRef.current?.style.setProperty("--pull-length", `${pose.length * 100}%`);
    }
    function takeHold() {
        const line = lineRef.current;
        if (!line) return null;
        const current = activePull.current;
        if (current) {
            cancelAnimationFrame(current.frame);
            return current;
        }
        const style = getComputedStyle(line);
        const rest = {
            angle: Number.parseFloat(style.rotate) || 0,
            length: Number.parseFloat(style.getPropertyValue("--yoyo-extension")) / 100 || 0.28
        };
        const pull = {
            rest,
            current: rest,
            frame: 0
        };
        activePull.current = pull;
        paint(pull, rest);
        return pull;
    }
    function springBack(pull) {
        const line = lineRef.current;
        if (!line) return;
        line.dataset.pull = "return";
        const from = pull.current;
        const { rest } = pull;
        const started = performance.now();
        const resumeIdle = ()=>{
            delete line.dataset.pull;
            line.style.removeProperty("--pull-angle");
            line.style.removeProperty("--pull-length");
            activePull.current = null;
        };
        if (from === rest || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            resumeIdle();
            return;
        }
        function spring(now) {
            const elapsed = (now - started) / 620;
            if (elapsed >= 1) {
                resumeIdle();
                return;
            }
            const damping = 5.7;
            const frequency = 11;
            const oscillation = frequency * elapsed;
            const displacement = Math.exp(-damping * elapsed) * (Math.cos(oscillation) + damping / frequency * Math.sin(oscillation));
            paint(pull, {
                angle: clamp(rest.angle + (from.angle - rest.angle) * displacement, -maxAngle, maxAngle),
                length: clamp(rest.length + (from.length - rest.length) * displacement, minLength, maxLength)
            });
            pull.frame = requestAnimationFrame(spring);
        }
        pull.frame = requestAnimationFrame(spring);
    }
    function startDrag(event) {
        if (event.button !== 0 || !event.isPrimary || activePull.current?.grab) return;
        const anchor = anchorRef.current;
        const line = lineRef.current;
        if (!anchor || !line) return;
        const pull = takeHold();
        if (!pull) return;
        const bounds = anchor.getBoundingClientRect();
        const angle = pull.current.angle * radians;
        const distance = pull.current.length * bounds.height;
        pull.grab = {
            pointerId: event.pointerId,
            offsetX: event.clientX - (bounds.left + bounds.width / 2 - Math.sin(angle) * distance),
            offsetY: event.clientY - (bounds.top + Math.cos(angle) * distance)
        };
        line.dataset.pull = "drag";
        event.currentTarget.setPointerCapture(event.pointerId);
    }
    function updateDrag(event) {
        const pull = activePull.current;
        const anchor = anchorRef.current;
        if (!pull?.grab || pull.grab.pointerId !== event.pointerId || !anchor) return;
        const bounds = anchor.getBoundingClientRect();
        const centerX = bounds.left + bounds.width / 2;
        const edgePadding = bounds.width / 2 + 8;
        const x = clamp(event.clientX - centerX - pull.grab.offsetX, edgePadding - centerX, innerWidth - edgePadding - centerX);
        const y = Math.max(0, event.clientY - bounds.top - pull.grab.offsetY);
        paint(pull, {
            angle: clamp(Math.atan2(-x, y) / radians, -maxAngle, maxAngle),
            length: clamp(Math.hypot(x, y) / bounds.height, minLength, maxLength)
        });
    }
    function finishDrag(event) {
        const pull = activePull.current;
        if (!pull?.grab || pull.grab.pointerId !== event.pointerId) return;
        pull.grab = undefined;
        springBack(pull);
    }
    function pluck() {
        if (activePull.current?.grab || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const pull = takeHold();
        if (!pull) return;
        paint(pull, {
            angle: pull.current.angle,
            length: Math.min(maxLength, pull.current.length + 0.35)
        });
        springBack(pull);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "character-yoyo",
        ref: anchorRef,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "yoyo-line",
            ref: lineRef,
            "data-animated": true,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "yoyo-string",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/components/hero/hero-yoyo.tsx",
                    lineNumber: 152,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "yoyo-handle",
                    "aria-label": "Play with the yo-yo",
                    onPointerDown: startDrag,
                    onPointerMove: updateDrag,
                    onPointerUp: finishDrag,
                    onPointerCancel: finishDrag,
                    onLostPointerCapture: finishDrag,
                    onClick: (event)=>{
                        if (event.detail === 0) pluck();
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$yoyo$2d$spool$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["YoyoSpool"], {}, void 0, false, {
                        fileName: "[project]/components/hero/hero-yoyo.tsx",
                        lineNumber: 166,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/hero/hero-yoyo.tsx",
                    lineNumber: 153,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/hero/hero-yoyo.tsx",
            lineNumber: 151,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/hero/hero-yoyo.tsx",
        lineNumber: 150,
        columnNumber: 5
    }, this);
}
}),"[project]/components/shared/icon.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Icon",
    ()=>Icon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
const paths = {
    code: "m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
    diagonal: "M6 18 18 6M7 6h11v11",
    down: "M12 4v15m-6-6 6 6 6-6",
    download: "M12 3v12m-5-5 5 5 5-5M5 17v4h14v-4",
    up: "M12 20V5m-6 6 6-6 6 6",
    close: "m6 6 12 12M18 6 6 18",
    mail: "M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm0 2 8 5 8-5",
    github: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4m0-3c-5 1.5-5-2.5-7-3",
    linkedin: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2zM4 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z",
    phone: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"
};
function Icon({ name }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        "aria-hidden": "true",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.7",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: paths[name]
        }, void 0, false, {
            fileName: "[project]/components/shared/icon.tsx",
            lineNumber: 17,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/shared/icon.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
}),"[project]/components/shared/section-title.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SectionTitle",
    ()=>SectionTitle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
function SectionTitle({ id, lines }) {
    const lineTexts = lines.map(({ text, accent = "" })=>text + accent);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
        id: id,
        "data-text-reveal": "heading",
        "aria-label": lineTexts.join(" "),
        children: lines.map(({ text, className }, lineIndex)=>{
            const lineStart = lineTexts.slice(0, lineIndex).reduce((offset, line)=>offset + line.length + 1, 0);
            const words = Array.from(lineTexts[lineIndex].matchAll(/\S+/g));
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    lineIndex > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                        fileName: "[project]/components/shared/section-title.tsx",
                        lineNumber: 20,
                        columnNumber: 31
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: className,
                        "aria-hidden": "true",
                        children: words.map((word, wordIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    wordIndex > 0 && " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "heading-word",
                                        children: Array.from(word[0].matchAll(/./gu), (letter)=>{
                                            const offset = word.index + letter.index;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: offset >= text.length ? "heading-letter heading-accent" : "heading-letter",
                                                style: {
                                                    "--letter-index": lineStart + offset
                                                },
                                                children: letter[0]
                                            }, offset, false, {
                                                fileName: "[project]/components/shared/section-title.tsx",
                                                lineNumber: 30,
                                                columnNumber: 25
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/components/shared/section-title.tsx",
                                        lineNumber: 25,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, wordIndex, true, {
                                fileName: "[project]/components/shared/section-title.tsx",
                                lineNumber: 23,
                                columnNumber: 17
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/shared/section-title.tsx",
                        lineNumber: 21,
                        columnNumber: 13
                    }, this)
                ]
            }, lineIndex, true, {
                fileName: "[project]/components/shared/section-title.tsx",
                lineNumber: 19,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/components/shared/section-title.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
}),"[project]/components/shared/text-reveals.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "TextReveals",
    ()=>TextReveals
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
function TextReveals() {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!("IntersectionObserver" in window)) return;
        const scrollDriven = CSS.supports("(animation-timeline: view()) and (animation-range: entry 0% cover 35%)");
        const observer = new IntersectionObserver((entries)=>{
            for (const { isIntersecting, target } of entries){
                if (target.getAttribute("data-text-reveal") === "replay") {
                    target.toggleAttribute("data-text-outside", !isIntersecting);
                    continue;
                }
                if (!isIntersecting) continue;
                target.setAttribute("data-text-seen", "");
                observer.unobserve(target);
            }
        }, {
            rootMargin: "0px 0px -3% 0px"
        });
        const targets = scrollDriven ? '[data-text-reveal="replay"], [data-text-reveal="heading"]' : "[data-text-reveal]";
        document.querySelectorAll(targets).forEach((element)=>{
            if (element.getAttribute("data-text-reveal") === "heading" && element.getBoundingClientRect().top >= window.innerHeight) {
                element.setAttribute("data-heading-pending", "");
            }
            observer.observe(element);
        });
        return ()=>observer.disconnect();
    }, []);
    return null;
}
}),"[project]/components/shared/yoyo-spool.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "YoyoSpool",
    ()=>YoyoSpool
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
function YoyoSpool() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: "yoyo-spool",
        viewBox: "0 0 54 54",
        focusable: "false",
        "aria-hidden": "true",
        "data-animated": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "27",
                cy: "27",
                r: "24",
                fill: "#050d14",
                stroke: "#34d399",
                strokeWidth: "2.5"
            }, void 0, false, {
                fileName: "[project]/components/shared/yoyo-spool.tsx",
                lineNumber: 4,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "27",
                cy: "27",
                r: "18",
                fill: "#0e4f63",
                stroke: "#38bdf8",
                strokeWidth: "3"
            }, void 0, false, {
                fileName: "[project]/components/shared/yoyo-spool.tsx",
                lineNumber: 5,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M27 13v7m12 14-6-3m-19 3 6-3",
                fill: "none",
                stroke: "#6ee7b7",
                strokeWidth: "3",
                strokeLinecap: "round"
            }, void 0, false, {
                fileName: "[project]/components/shared/yoyo-spool.tsx",
                lineNumber: 6,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "27",
                cy: "27",
                r: "4",
                fill: "#031217",
                stroke: "#6ee7b7",
                strokeWidth: "2"
            }, void 0, false, {
                fileName: "[project]/components/shared/yoyo-spool.tsx",
                lineNumber: 7,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/shared/yoyo-spool.tsx",
        lineNumber: 3,
        columnNumber: 5
    }, this);
}
}),"[project]/components/work/project-postcards.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ProjectPostcards",
    ()=>ProjectPostcards
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/icon.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
// Match the three-column, stacked, and short landscape layouts in projects.css.
const postcardSizes = "(min-width: 540px) and (max-height: 480px) 30vw, (max-width: 520px) 85vw, (max-width: 700px) 440px, (max-width: 1300px) 32vw, 420px";
const detailSizes = "(max-width: 539px) calc(100vw - 56px), (max-width: 620px) and (min-height: 481px) calc(100vw - 56px), (max-width: 992px) 54vw, 505px";
function postcardTransform(dialog, trigger) {
    const panel = dialog.getBoundingClientRect();
    const card = (trigger.querySelector(".postcard-paper") ?? trigger).getBoundingClientRect();
    const x = card.left + card.width / 2 - (panel.left + panel.width / 2);
    const y = card.top + card.height / 2 - (panel.top + panel.height / 2);
    const scale = Math.min(card.width / panel.width, card.height / panel.height);
    return `translate(${x}px, ${y}px) scale(${scale})`;
}
function ProjectPostcards({ projects }) {
    const dialogRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const flight = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [selection, setSelection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLayoutEffect"])(()=>{
        const dialog = dialogRef.current;
        if (!dialog || !selection) return;
        dialog.showModal();
        if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
            flight.current = dialog.animate([
                {
                    transform: postcardTransform(dialog, selection.trigger),
                    opacity: 0
                },
                {
                    transform: "none",
                    opacity: 1
                }
            ], {
                duration: 420,
                easing: "cubic-bezier(.2,.75,.23,1)"
            });
        }
        return ()=>{
            flight.current?.cancel();
            if (dialog.open) dialog.close();
        };
    }, [
        selection
    ]);
    function close() {
        const dialog = dialogRef.current;
        if (!dialog?.open || !selection || dialog.hasAttribute("data-closing")) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            dialog.close();
            return;
        }
        dialog.setAttribute("data-closing", "");
        const { transform, opacity } = getComputedStyle(dialog);
        flight.current?.cancel();
        flight.current = dialog.animate([
            {
                transform,
                opacity
            },
            {
                transform: postcardTransform(dialog, selection.trigger),
                opacity: 0
            }
        ], {
            duration: 280,
            easing: "cubic-bezier(.4,0,.55,1)",
            fill: "forwards"
        });
        flight.current.onfinish = ()=>dialog.close();
    }
    function closeOnBackdrop(event) {
        if (event.target !== event.currentTarget) return;
        const box = event.currentTarget.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) close();
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "project-postcards",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: "postcard-trail postcard-trail-wide",
                viewBox: "0 0 1200 440",
                preserveAspectRatio: "none",
                fill: "none",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M-24 340C168 434 274 342 330 258S438 98 654 154 944 378 1236 242"
                    }, void 0, false, {
                        fileName: "[project]/components/work/project-postcards.tsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M866 96c73-54 169-65 257-39"
                    }, void 0, false, {
                        fileName: "[project]/components/work/project-postcards.tsx",
                        lineNumber: 71,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/work/project-postcards.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: "postcard-trail postcard-trail-narrow",
                viewBox: "0 0 320 920",
                preserveAspectRatio: "none",
                fill: "none",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M2 125c92-82 307-31 307 119S5 383 7 520s321 132 301 290c-7 43-48 65-106 84"
                }, void 0, false, {
                    fileName: "[project]/components/work/project-postcards.tsx",
                    lineNumber: 74,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/work/project-postcards.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "postcard-grid",
                "aria-label": "Selected projects",
                children: projects.map((project)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "postcard-slot",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "postcard",
                            "data-color": project.color,
                            type: "button",
                            "aria-haspopup": "dialog",
                            onClick: (event)=>setSelection({
                                    project,
                                    trigger: event.currentTarget
                                }),
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "postcard-paper",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "postcard-picture",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                            ...project.image,
                                            alt: "",
                                            sizes: postcardSizes
                                        }, void 0, false, {
                                            fileName: "[project]/components/work/project-postcards.tsx",
                                            lineNumber: 88,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/work/project-postcards.tsx",
                                        lineNumber: 87,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "postcard-caption",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "postcard-category",
                                                children: project.category
                                            }, void 0, false, {
                                                fileName: "[project]/components/work/project-postcards.tsx",
                                                lineNumber: 91,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: project.name
                                            }, void 0, false, {
                                                fileName: "[project]/components/work/project-postcards.tsx",
                                                lineNumber: 92,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "postcard-arrow",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                                                    name: "diagonal"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/work/project-postcards.tsx",
                                                    lineNumber: 93,
                                                    columnNumber: 52
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/work/project-postcards.tsx",
                                                lineNumber: 93,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/work/project-postcards.tsx",
                                        lineNumber: 90,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/work/project-postcards.tsx",
                                lineNumber: 86,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/work/project-postcards.tsx",
                            lineNumber: 79,
                            columnNumber: 13
                        }, this)
                    }, project.id, false, {
                        fileName: "[project]/components/work/project-postcards.tsx",
                        lineNumber: 78,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/work/project-postcards.tsx",
                lineNumber: 76,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dialog", {
                className: "project-dialog",
                ref: dialogRef,
                "aria-labelledby": "project-detail-title",
                onCancel: (event)=>{
                    event.preventDefault();
                    close();
                },
                onClick: closeOnBackdrop,
                onClose: ()=>{
                    if (dialogRef.current?.open) return;
                    flight.current?.cancel();
                    dialogRef.current?.removeAttribute("data-closing");
                    selection?.trigger.focus({
                        preventScroll: true
                    });
                    setSelection(null);
                },
                children: selection && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                    className: "project-detail",
                    "data-color": selection.project.color,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "project-close",
                            onClick: close,
                            "aria-label": `Close ${selection.project.name}`,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                                name: "close"
                            }, void 0, false, {
                                fileName: "[project]/components/work/project-postcards.tsx",
                                lineNumber: 121,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/work/project-postcards.tsx",
                            lineNumber: 120,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "project-detail-picture",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                ...selection.project.image,
                                alt: selection.project.image.alt,
                                sizes: detailSizes
                            }, void 0, false, {
                                fileName: "[project]/components/work/project-postcards.tsx",
                                lineNumber: 124,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/work/project-postcards.tsx",
                            lineNumber: 123,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "project-detail-copy",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "postcard-category",
                                    children: selection.project.category
                                }, void 0, false, {
                                    fileName: "[project]/components/work/project-postcards.tsx",
                                    lineNumber: 127,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    id: "project-detail-title",
                                    children: selection.project.name
                                }, void 0, false, {
                                    fileName: "[project]/components/work/project-postcards.tsx",
                                    lineNumber: 128,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: selection.project.description
                                }, void 0, false, {
                                    fileName: "[project]/components/work/project-postcards.tsx",
                                    lineNumber: 129,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "project-links",
                                    children: [
                                        selection.project.links.map(({ label, href })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: href,
                                                target: "_blank",
                                                rel: "noreferrer",
                                                children: [
                                                    label,
                                                    " ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                                                        name: "diagonal"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/work/project-postcards.tsx",
                                                        lineNumber: 132,
                                                        columnNumber: 86
                                                    }, this)
                                                ]
                                            }, href, true, {
                                                fileName: "[project]/components/work/project-postcards.tsx",
                                                lineNumber: 132,
                                                columnNumber: 19
                                            }, this)),
                                        !selection.project.links.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Private project"
                                        }, void 0, false, {
                                            fileName: "[project]/components/work/project-postcards.tsx",
                                            lineNumber: 134,
                                            columnNumber: 53
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/work/project-postcards.tsx",
                                    lineNumber: 130,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/work/project-postcards.tsx",
                            lineNumber: 126,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/work/project-postcards.tsx",
                    lineNumber: 119,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/work/project-postcards.tsx",
                lineNumber: 101,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("noscript", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "project-fallback",
                    children: projects.map((project)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    children: project.name
                                }, void 0, false, {
                                    fileName: "[project]/components/work/project-postcards.tsx",
                                    lineNumber: 145,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: project.description
                                }, void 0, false, {
                                    fileName: "[project]/components/work/project-postcards.tsx",
                                    lineNumber: 146,
                                    columnNumber: 15
                                }, this),
                                project.links.map(({ label, href })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: href,
                                        children: label
                                    }, href, false, {
                                        fileName: "[project]/components/work/project-postcards.tsx",
                                        lineNumber: 147,
                                        columnNumber: 55
                                    }, this)),
                                !project.links.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Private project"
                                }, void 0, false, {
                                    fileName: "[project]/components/work/project-postcards.tsx",
                                    lineNumber: 148,
                                    columnNumber: 41
                                }, this)
                            ]
                        }, project.id, true, {
                            fileName: "[project]/components/work/project-postcards.tsx",
                            lineNumber: 144,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/components/work/project-postcards.tsx",
                    lineNumber: 142,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/work/project-postcards.tsx",
                lineNumber: 141,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/work/project-postcards.tsx",
        lineNumber: 68,
        columnNumber: 5
    }, this);
}
}),"[project]/content/portfolio.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "experience",
    ()=>experience,
    "portrait",
    ()=>portrait,
    "profile",
    ()=>profile,
    "projects",
    ()=>projects
]);
const profile = {
    name: "Cherian Biju",
    email: "cherianbiju52@gmail.com",
    phone: "+91 9656049581",
    github: "https://github.com/cherianbiju",
    linkedin: "https://www.linkedin.com/in/cherian-biju"
};
const portrait = {
    src: "/images/cherian-seated.webp",
    alt: "Illustration of Cherian Biju sitting in an office chair, playing with a yo-yo",
    width: 1146,
    height: 1372
};
const projects = [
    {
        id: "rag",
        name: "AI Document Assistant",
        category: "RAG",
        color: "yellow",
        description: "A multi-document assistant for PDF, DOCX, and TXT files, served through FastAPI REST endpoints and a Jinja2 interface. LangChain, Gemini, embeddings, and session-isolated FAISS indexes power semantic search and multi-turn follow-up questions. Retrieval uses Maximal Marginal Relevance with history-aware query rewriting; LangSmith evaluations compare chunk sizes and retrieval settings. Docker images are prepared for AWS ECS deployment.",
        image: {
            src: "/images/projects/rag.svg",
            alt: "Cover reading RAG, ask your documents",
            width: 960,
            height: 600
        },
        links: [
            {
                label: "Source",
                href: "https://github.com/cherianbiju/Context-Aware-AI-Document-Assistant-Using-RAG"
            }
        ]
    },
    {
        id: "reviews",
        name: "Review Rating Prediction",
        category: "NLP",
        color: "blue",
        description: "A five-class NLP system that predicts one-to-five-star ratings from product reviews. The project cleans and balances review data, engineers TF-IDF, Word2Vec, and GloVe features, and compares Logistic Regression, Random Forest, XGBoost, LSTM, BiLSTM, and fine-tuned RoBERTa. Cross-validation, class-wise metrics, confusion matrices, and error analysis support model comparison; predictions are exposed through a CORS-enabled REST API.",
        image: {
            src: "/images/projects/reviews.svg",
            alt: "Cover showing five stars",
            width: 960,
            height: 600
        },
        links: [
            {
                label: "Source",
                href: "https://github.com/cherianbiju/Full-Stack-Automated-Review-Rating-System-"
            }
        ]
    },
    {
        id: "classic-cars",
        name: "Classic Cars Listings Scraper",
        category: "Python · Scrapy · XPath",
        color: "accent",
        description: "A modular Scrapy spider that follows paginated ClassicCars.com listing pages into individual vehicle detail pages. XPath selectors collect 18 structured fields, including price, location, year, make, model, mileage, condition, description, and image URLs. The cleaned records are exported as JSON and CSV.",
        image: {
            src: "/images/projects/classic-cars.svg",
            alt: "Classic car listing scraper project",
            width: 960,
            height: 600
        },
        links: [
            {
                label: "GitHub profile",
                href: "https://github.com/cherianbiju"
            }
        ]
    },
    {
        id: "stockpilot",
        name: "StockPilot Inventory System",
        category: "React · FastAPI · PostgreSQL",
        color: "blue",
        description: "A full-stack inventory application with product management, stock-in and stock-out transactions, low-stock tracking, and searchable stock movement history. The React interface calls a Python FastAPI backend with validated Pydantic schemas; SQLAlchemy and PostgreSQL persist products and transactions. Explore the deployed demo or inspect the source repository.",
        image: {
            src: "/images/projects/stockpilot.svg",
            alt: "StockPilot inventory dashboard with stock levels and movement history",
            width: 960,
            height: 600
        },
        links: [
            {
                label: "Demo",
                href: "https://stockpilot-inventory-system.vercel.app/"
            },
            {
                label: "Source",
                href: "https://github.com/cherianbiju/stockpilot-inventory-system"
            }
        ]
    }
];
const experience = [
    {
        period: "Aug 2025 – Mar 2026",
        title: "Data Science Intern",
        place: "Luminar Technolab",
        detail: "ML pipelines and RAG workflows",
        skills: [
            "Python",
            "SQL",
            "RAG",
            "Docker",
            "AWS",
            "ML",
            "Fine-tuning"
        ]
    },
    {
        period: "Sep 2025 – Nov 2025",
        title: "AI Developer Intern",
        place: "Zecser Business LLP",
        detail: "Medical RAG chatbot",
        skills: [
            "Python",
            "RAG",
            "FastAPI",
            "Docker",
            "PostgreSQL",
            "SQLAlchemy"
        ]
    },
    {
        period: "2021 – 2025",
        title: "B.Tech in AI and Data Science",
        place: "Viswajyothi College of Engineering",
        detail: "Undergraduate study",
        skills: [
            "Python",
            "SQL",
            "ML",
            "AI",
            "DL"
        ]
    }
];
})];})()

//# sourceMappingURL=_0f-z313svc-5l._.js.map