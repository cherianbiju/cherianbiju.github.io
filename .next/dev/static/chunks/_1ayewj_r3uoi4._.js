(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/components/about/about-statement.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AboutStatement",
    ()=>AboutStatement
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
const motionPreference = "(prefers-reduced-motion: no-preference)";
const compactViewport = "(max-width: 700px), (pointer: coarse)";
function AboutStatement({ text }) {
    _s();
    const statementRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AboutStatement.useEffect": ()=>{
            const statement = statementRef.current;
            const story = statement?.parentElement;
            if (!statement || !story || !("IntersectionObserver" in window)) return;
            const letters = statement.querySelectorAll(".statement-letter");
            const icons = story.querySelectorAll("[data-about-cue]");
            const motion = window.matchMedia(motionPreference);
            let disposed = false;
            let revert;
            const setup = {
                "AboutStatement.useEffect.setup": async ()=>{
                    try {
                        const { gsap } = await __turbopack_context__.A("[project]/node_modules/gsap/index.js [app-client] (ecmascript, async loader)");
                        if (disposed) return;
                        const media = gsap.matchMedia();
                        revert = ({
                            "AboutStatement.useEffect.setup": ()=>media.revert()
                        })["AboutStatement.useEffect.setup"];
                        media.add({
                            motion: motionPreference,
                            compact: compactViewport
                        }, {
                            "AboutStatement.useEffect.setup": ({ conditions })=>{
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
                                const observer = new IntersectionObserver({
                                    "AboutStatement.useEffect.setup": (entries)=>{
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
                                    }
                                }["AboutStatement.useEffect.setup"], {
                                    threshold: [
                                        0,
                                        0.25
                                    ]
                                });
                                observer.observe(story);
                                observer.observe(statement);
                                return ({
                                    "AboutStatement.useEffect.setup": ()=>observer.disconnect()
                                })["AboutStatement.useEffect.setup"];
                            }
                        }["AboutStatement.useEffect.setup"]);
                    } catch (error) {
                        revert?.();
                        console.error("Unable to initialize the About animation", error);
                    }
                }
            }["AboutStatement.useEffect.setup"];
            if (motion.matches) void setup();
            else motion.addEventListener("change", setup, {
                once: true
            });
            return ({
                "AboutStatement.useEffect": ()=>{
                    disposed = true;
                    motion.removeEventListener("change", setup);
                    revert?.();
                }
            })["AboutStatement.useEffect"];
        }
    }["AboutStatement.useEffect"], [
        text
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: "about-statement",
        "data-text-reveal": "copy",
        ref: statementRef,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: text
            }, void 0, false, {
                fileName: "[project]/components/about/about-statement.tsx",
                lineNumber: 120,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                children: text.split(" ").map((word, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            index > 0 && " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "statement-chunk",
                                children: [
                                    ...word
                                ].map((letter, offset)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "statement-letter",
                                        children: letter
                                    }, offset, false, {
                                        fileName: "[project]/components/about/about-statement.tsx",
                                        lineNumber: 126,
                                        columnNumber: 50
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/about/about-statement.tsx",
                                lineNumber: 125,
                                columnNumber: 13
                            }, this)
                        ]
                    }, index, true, {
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
_s(AboutStatement, "4YzAUam+EcKjvmFE7rpFH/SYz/0=");
_c = AboutStatement;
var _c;
__turbopack_context__.k.register(_c, "AboutStatement");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/contact/back-to-top.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BackToTop",
    ()=>BackToTop
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/icon.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function BackToTop() {
    _s();
    const stopScroll = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BackToTop.useEffect": ()=>({
                "BackToTop.useEffect": ()=>stopScroll.current?.()
            })["BackToTop.useEffect"]
    }["BackToTop.useEffect"], []);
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        className: "footer-top",
        href: "#top",
        onClick: scrollToHero,
        children: [
            "Back to top ",
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Icon"], {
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
_s(BackToTop, "iWcJYSQNNhQS3aFpwiZWLlxKPNk=");
_c = BackToTop;
var _c;
__turbopack_context__.k.register(_c, "BackToTop");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/contact/contact-link.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ContactNavLink",
    ()=>ContactNavLink
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        href: "#contact",
        onClick: scrollToContact,
        children: "Contact"
    }, void 0, false, {
        fileName: "[project]/components/contact/contact-link.tsx",
        lineNumber: 17,
        columnNumber: 10
    }, this);
}
_c = ContactNavLink;
var _c;
__turbopack_context__.k.register(_c, "ContactNavLink");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/descent/fall-artwork.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "baselineOffset",
    ()=>baselineOffset,
    "bendAt",
    ()=>bendAt,
    "canvasHeight",
    ()=>canvasHeight,
    "canvasPad",
    ()=>canvasPad,
    "canvasWidth",
    ()=>canvasWidth,
    "expressionScale",
    ()=>expressionScale,
    "paintPortrait",
    ()=>paintPortrait,
    "poseBlend",
    ()=>poseBlend,
    "poses",
    ()=>poses,
    "seatedCutout",
    ()=>seatedCutout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$portfolio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/portfolio.ts [app-client] (ecmascript)");
;
const canvasWidth = 520;
const canvasHeight = Math.round(canvasWidth * __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$portfolio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["portrait"].height / __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$portfolio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["portrait"].width);
const canvasPad = 46;
// Head and hand positions are normalized to each sprite. The yo-yo uses the same hand coordinates.
const release = {
    name: "release",
    src: "/images/cherian-fall.webp",
    head: 0.406,
    hand: [
        0.1669,
        0.7095
    ],
    string: 56,
    swing: -9
};
const spaceGlide = {
    name: "glide",
    src: "/images/cherian-fall.webp",
    head: 0.406,
    hand: [
        0.1669,
        0.7095
    ],
    string: 66,
    swing: 15
};
const poses = [
    {
        name: "seated",
        src: "",
        head: 0.557,
        hand: [
            0.235,
            0.3157
        ],
        string: 46,
        swing: 0
    },
    release,
    spaceGlide,
    {
        name: "roll",
        src: "/images/cherian-fallm.webp",
        head: 0.593,
        hand: [
            0.8322,
            0.7095
        ],
        string: 73,
        swing: -14
    },
    {
        ...spaceGlide,
        swing: 5
    },
    {
        ...release,
        swing: -16
    },
    {
        name: "bank",
        src: "/images/cherian-fall.webp",
        head: 0.406,
        hand: [
            0.1669,
            0.7095
        ],
        string: 61,
        swing: -16
    },
    {
        name: "tumble",
        src: "/images/cherian-fallm.webp",
        head: 0.593,
        hand: [
            0.8322,
            0.7095
        ],
        string: 50,
        swing: 15
    },
    {
        ...spaceGlide,
        swing: 9
    },
    {
        name: "landing",
        src: "/images/cherian-landing.webp",
        head: 0.535,
        hand: [
            0.24,
            0.558
        ],
        string: 34,
        swing: -20
    }
];
const expressionScale = {
    seated: 0,
    release: 0.10,
    glide: 0,
    roll: 0.13,
    bank: 0.15,
    tumble: 0.07,
    landing: 0
};
const baselineOffset = (index)=>poses[index].name === "landing" ? 0.064 : 0;
const clampUnit = (value)=>Math.max(0, Math.min(1, value));
function poseBlend(progress, height, bandWidth) {
    const mixture = clampUnit((progress - height * (1 - bandWidth)) / bandWidth);
    return mixture * mixture * (3 - 2 * mixture);
}
function bendAt(height, amount) {
    const weight = clampUnit((0.68 - height) / 0.58);
    return amount * weight * weight * (3 - 2 * weight);
}
const seatedCutout = "M0 0H1146V1372H0Z";
function paintPortrait(context, from, to, silhouette, cutSeated, progress, bend, bandWidth) {
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, canvasWidth + 2 * canvasPad, canvasHeight);
    function paint({ image, offsetY, headShift }, incoming) {
        context.save();
        if (cutSeated && !incoming) {
            context.setTransform(canvasWidth / __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$portfolio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["portrait"].width, 0, 0, canvasHeight / __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$portfolio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["portrait"].height, canvasPad, 0);
            context.clip(silhouette);
        }
        const shiftY = offsetY * canvasHeight;
        const flex = headShift + (cutSeated && !incoming ? 0 : bend);
        if (progress === 0 && flex === 0) {
            context.setTransform(1, 0, 0, 1, 0, 0);
            context.drawImage(image, canvasPad, shiftY, canvasWidth, canvasHeight);
            context.restore();
            return;
        }
        context.globalCompositeOperation = incoming ? "lighter" : "source-over";
        const ratio = image.naturalHeight / canvasHeight;
        // Horizontal bands let the silhouette bend and blend without stretching the whole sprite.
        const band = progress === 0 ? 28 : 10;
        for(let top = 0; top < canvasHeight; top += band){
            const height = Math.min(band, canvasHeight - top);
            const row = top / canvasHeight;
            const blend = poseBlend(progress, (top + height / 2) / canvasHeight, bandWidth);
            const alpha = incoming ? blend : 1 - blend;
            if (alpha < 0.004) continue;
            const sourceTop = Math.max(0, top - shiftY);
            const drawTop = Math.max(top, shiftY);
            const drawHeight = Math.min(top + height - drawTop, canvasHeight - sourceTop);
            if (drawHeight <= 0) continue;
            context.globalAlpha = alpha;
            const shift = bendAt(row, flex);
            const shear = (bendAt((top + height) / canvasHeight, flex) - shift) / height;
            context.setTransform(1, 0, shear, 1, canvasPad + shift - shear * top, 0);
            context.drawImage(image, 0, sourceTop * ratio, image.naturalWidth, drawHeight * ratio, 0, drawTop, canvasWidth, drawHeight);
        }
        context.restore();
    }
    paint(from, false);
    if (progress > 0) paint(to, true);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/descent/fall-trajectory.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "artworkAt",
    ()=>artworkAt,
    "clamp",
    ()=>clamp,
    "createFallTrajectory",
    ()=>createFallTrajectory,
    "glide",
    ()=>glide,
    "mix",
    ()=>mix,
    "smoothstep",
    ()=>smoothstep
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/descent/fall-artwork.ts [app-client] (ecmascript)");
;
const clamp = (value, min = 0, max = 1)=>Math.max(min, Math.min(max, value));
const mix = (start, end, time)=>start + (end - start) * time;
const smoothstep = (value)=>value * value * (3 - 2 * value);
function artworkAt(cues, scroll) {
    const from = cues.findIndex(({ end })=>scroll < end);
    if (from < 0) return {
        from: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["poses"].length - 1,
        to: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["poses"].length - 1,
        progress: 0
    };
    const { start, end } = cues[from];
    return {
        from,
        to: from + 1,
        progress: smoothstep(clamp((scroll - start) / (end - start)))
    };
}
function glide(beats, scroll) {
    const index = beats.findIndex((beat)=>beat.scroll >= scroll);
    if (index <= 0) return beats[index === 0 ? 0 : beats.length - 1];
    const from = beats[index - 1];
    const to = beats[index];
    const before = beats[index - 2] ?? from;
    const after = beats[index + 1] ?? to;
    const length = to.scroll - from.scroll;
    const t = clamp((scroll - from.scroll) / length);
    const smooth = smoothstep(t);
    function interpolate(key) {
        const startTangent = (to[key] - before[key]) / (to.scroll - before.scroll) * length;
        const endTangent = (after[key] - from[key]) / (after.scroll - from.scroll) * length;
        return mix(from[key], to[key], smooth) + t * (1 - t) * ((1 - t) * startTangent - t * endTangent);
    }
    return {
        x: interpolate("x"),
        y: interpolate("y"),
        scale: interpolate("scale"),
        angle: interpolate("angle")
    };
}
function createFallTrajectory({ rect, floor, sectionTops, routeBounds, viewportWidth, viewportHeight, documentHeight, scroll, coarsePointer }) {
    const mobile = viewportWidth <= 700;
    const floorY = floor.top + scroll;
    const floorX = floor.left + floor.width / 2;
    const airWidth = Math.min(mobile ? Math.min(116, viewportWidth * 0.36) : 198, viewportHeight * 0.3);
    const landingWidth = Math.min(mobile ? 124 : 194, viewportHeight * 0.4);
    const airScale = Math.min(0.54, airWidth / rect.width);
    const landingScale = Math.min(0.63, landingWidth / rect.width);
    const impactAt = Math.max(1, documentHeight - viewportHeight - clamp(viewportHeight * 0.1, 58, 98));
    const approachAt = Math.max(impactAt - clamp(viewportHeight * 0.32, 150, 295), Math.min((routeBounds?.end ?? 0) + 80, impactAt - 115));
    const aboutBeat = sectionTops.about - viewportHeight * 0.42;
    const workBeat = sectionTops.work - viewportHeight * 0.18;
    const experienceBeat = Math.min(sectionTops.experience - viewportHeight * 0.19, (routeBounds?.start ?? Infinity) - 70, approachAt - 170);
    const routeStart = routeBounds?.start ?? experienceBeat;
    const routeEnd = routeBounds?.end ?? approachAt;
    const contactBeat = Math.max(sectionTops.contact - viewportHeight * 0.52, (routeBounds?.end ?? -Infinity) + 45);
    const beats = [];
    const add = (at, x, y, scale, angle)=>{
        const previous = beats.at(-1)?.scroll ?? -1;
        beats.push({
            scroll: Math.max(previous + 1, at),
            x,
            y,
            scale,
            angle
        });
    };
    const seatBottom = rect.bottom + scroll;
    const seatX = rect.left + rect.width / 2;
    add(0, seatX, seatBottom, 1, 0);
    add(42, seatX, seatBottom - 42, 1, 0);
    add(118, seatX + viewportWidth * 0.055, seatBottom - 63, 0.88, -10);
    add(aboutBeat, viewportWidth * (mobile ? 0.87 : 0.81), viewportHeight * (mobile ? 0.57 : 0.69), airScale * 1.25, -13);
    add(workBeat, viewportWidth * 0.89, viewportHeight * (mobile ? 0.26 : 0.31), airScale * 1.1, 10);
    add(mix(workBeat, experienceBeat, 0.56), viewportWidth * 0.90, viewportHeight * (mobile ? 0.36 : 0.39), airScale * 1.07, -4);
    add(experienceBeat, viewportWidth * (mobile ? 0.91 : 0.87), viewportHeight * 0.53, airScale * 0.91, -12);
    add(Math.min(contactBeat, approachAt - 72), viewportWidth * (mobile ? 0.82 : 0.58), viewportHeight * 0.51, airScale * 1.08, 14);
    add(approachAt, floorX + (mobile ? 22 : 38), Math.min(viewportHeight * 0.53, floorY - impactAt - 54), landingScale * 0.92, -9);
    return {
        width: rect.width,
        height: rect.height,
        viewportWidth,
        viewportHeight,
        lightweightArtwork: mobile || coarsePointer,
        beats,
        floor: floorY,
        approach: beats[beats.length - 1],
        impact: {
            scroll: impactAt,
            x: floorX,
            y: floorY - impactAt,
            scale: landingScale,
            angle: 0
        },
        // Pose cues follow section positions on resize.
        cues: [
            {
                start: 42,
                end: 116
            },
            {
                start: Math.max(145, aboutBeat * 0.34),
                end: Math.max(210, aboutBeat * 0.70)
            },
            {
                start: mix(aboutBeat, workBeat, 0.62),
                end: mix(aboutBeat, workBeat, 0.78)
            },
            {
                start: mix(workBeat, experienceBeat, 0.21),
                end: mix(workBeat, experienceBeat, 0.39)
            },
            {
                start: mix(workBeat, experienceBeat, 0.64),
                end: mix(workBeat, experienceBeat, 0.83)
            },
            {
                start: mix(routeStart, routeEnd, 0.24),
                end: mix(routeStart, routeEnd, 0.35)
            },
            {
                start: mix(routeStart, routeEnd, 0.41),
                end: mix(routeStart, routeEnd, 0.49)
            },
            {
                start: mix(routeStart, routeEnd, 0.64),
                end: mix(routeStart, routeEnd, 0.75)
            },
            // Airborne poses switch at the midpoint of each cue.
            {
                start: impactAt - 9,
                end: impactAt + 9
            }
        ]
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/descent/falling-character.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "FallingCharacter",
    ()=>FallingCharacter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$portfolio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/portfolio.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$experience$2f$experience$2d$flight$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/experience/experience-flight.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/descent/fall-artwork.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$yoyo$2d$spool$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/yoyo-spool.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/descent/fall-trajectory.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function FallingCharacter() {
    _s();
    const layerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const airRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const figureRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FallingCharacter.useEffect": ()=>{
            const layer = layerRef.current;
            const air = airRef.current;
            const figure = figureRef.current;
            const context = canvasRef.current?.getContext("2d");
            const hero = document.querySelector(".hero-character");
            const seated = hero?.querySelector(".hero-seated-art");
            const chair = hero?.querySelector(".hero-empty-chair");
            const about = document.getElementById("about");
            const work = document.getElementById("work");
            const experience = document.getElementById("experience");
            const contact = document.getElementById("contact");
            const landing = contact?.querySelector(".fall-landing");
            const ground = landing?.querySelector(".fall-ground");
            if (!layer || !air || !figure || !context || !hero || !seated || !chair || !about || !work || !experience || !contact || !landing || !ground) return;
            const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
            const touch = window.matchMedia("(pointer: coarse)");
            const map = experience.querySelector(".experience-map");
            const route = map && (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$experience$2f$experience$2d$flight$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createExperienceFlight"])(map);
            const images = new Map();
            const art = __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["poses"].map({
                "FallingCharacter.useEffect.art": ({ src })=>{
                    if (!src) return seated;
                    const existing = images.get(src);
                    if (existing) return existing;
                    // The preloaded hero portrait has priority over the canvas-only poses.
                    const image = new Image();
                    image.fetchPriority = "low";
                    images.set(src, image);
                    return image;
                }
            }["FallingCharacter.useEffect.art"]);
            const artworkImages = [
                seated,
                ...images.values()
            ];
            const silhouette = new Path2D(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["seatedCutout"]);
            let routeBounds;
            let flight = null;
            let frame = 0;
            let measurementFrame = 0;
            let current = window.scrollY;
            let previousTime = 0;
            let previousTarget = current;
            let scrollSpeed = 0;
            let lastBend = Number.POSITIVE_INFINITY;
            let lastProgress = -1;
            let lastFrom = -1;
            let lastTo = -1;
            const reset = {
                "FallingCharacter.useEffect.reset": ()=>{
                    flight = null;
                    routeBounds = undefined;
                    route?.clear();
                    cancelAnimationFrame(frame);
                    frame = 0;
                    landing.hidden = false;
                    layer.hidden = true;
                    contact.removeAttribute("data-fall-ready");
                    contact.removeAttribute("data-fall-landed");
                    hero.removeAttribute("data-in-flight");
                }
            }["FallingCharacter.useEffect.reset"];
            const measure = {
                "FallingCharacter.useEffect.measure": ()=>{
                    if (!motion.matches) {
                        reset();
                        return;
                    }
                    const viewportHeight = window.innerHeight;
                    routeBounds = route?.measure(viewportHeight);
                    images.forEach({
                        "FallingCharacter.useEffect.measure": (image, src)=>{
                            if (!image.getAttribute("src")) image.src = src;
                        }
                    }["FallingCharacter.useEffect.measure"]);
                    if (!chair.naturalWidth || artworkImages.some({
                        "FallingCharacter.useEffect.measure": (image)=>!image.naturalWidth
                    }["FallingCharacter.useEffect.measure"])) {
                        schedule();
                        return;
                    }
                    landing.hidden = false;
                    const rect = seated.getBoundingClientRect();
                    const floor = ground.getBoundingClientRect();
                    const viewportWidth = document.documentElement.clientWidth;
                    const scroll = window.scrollY;
                    const documentTop = {
                        "FallingCharacter.useEffect.measure.documentTop": (element)=>element.getBoundingClientRect().top + scroll
                    }["FallingCharacter.useEffect.measure.documentTop"];
                    flight = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createFallTrajectory"])({
                        rect,
                        floor,
                        sectionTops: {
                            about: documentTop(about),
                            work: documentTop(work),
                            experience: documentTop(experience),
                            contact: documentTop(contact)
                        },
                        routeBounds,
                        viewportWidth,
                        viewportHeight,
                        documentHeight: document.documentElement.scrollHeight,
                        scroll,
                        coarsePointer: touch.matches
                    });
                    contact.setAttribute("data-fall-ready", "");
                    figure.style.width = `${rect.width}px`;
                    current = window.scrollY;
                    previousTarget = current;
                    scrollSpeed = 0;
                    previousTime = 0;
                    schedule();
                }
            }["FallingCharacter.useEffect.measure"];
            // Images and resize observers can notify together. Read layout once per frame.
            function scheduleMeasurement() {
                if (measurementFrame) return;
                measurementFrame = requestAnimationFrame({
                    "FallingCharacter.useEffect.scheduleMeasurement": ()=>{
                        measurementFrame = 0;
                        measure();
                    }
                }["FallingCharacter.useEffect.scheduleMeasurement"]);
            }
            function schedule() {
                if (!frame && (flight || routeBounds)) frame = requestAnimationFrame(render);
            }
            function render(now) {
                frame = 0;
                if (!figure || !layer || !air || !hero || !landing || !context) return;
                const target = window.scrollY;
                const elapsed = previousTime ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])((now - previousTime) / 16.67, 0.6, 3) : 1;
                previousTime = now;
                scrollSpeed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(scrollSpeed, (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])((target - previousTarget) / (40 * elapsed), -1, 1), 0.44);
                previousTarget = target;
                const difference = target - current;
                current = Math.abs(difference) < 0.42 ? target : current + difference * (1 - 0.73 ** elapsed);
                const moving = Math.abs(target - current) >= 0.42 || Math.abs(scrollSpeed) > 0.015;
                const visible = target > 30;
                const routePoint = routeBounds ? route?.draw(visible ? current : target) : undefined;
                if (!flight) {
                    if (moving) schedule();
                    return;
                }
                const { width, height, viewportWidth, viewportHeight, lightweightArtwork, beats, approach, impact, floor, cues } = flight;
                layer.hidden = !visible;
                const experienceBounds = experience.getBoundingClientRect();
                const overExperience = experienceBounds.top < viewportHeight * 0.82 && experienceBounds.bottom > viewportHeight * 0.18;
                layer.toggleAttribute("data-over-experience", overExperience);
                hero.toggleAttribute("data-in-flight", visible);
                if (!visible) {
                    current = target;
                    contact?.removeAttribute("data-fall-landed");
                    return;
                }
                // Stay locked to the original art during the hero handoff and to the
                // document's floor once the shoes have reached it.
                const scroll = Math.min(current, target) < 100 ? target : current;
                const nearFloor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])((scroll - approach.scroll) / Math.max(1, impact.scroll - approach.scroll));
                const contacted = scroll >= impact.scroll;
                const rebound = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])((scroll - impact.scroll) / 68);
                const bounce = Math.sin(rebound * Math.PI) * (1 - rebound);
                const artwork = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["artworkAt"])(cues, scroll);
                const before = __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["poses"][artwork.from];
                const after = __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["poses"][artwork.to];
                const tumble = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(Number(before.name === "tumble"), Number(after.name === "tumble"), artwork.progress);
                let pose;
                if (contacted) {
                    pose = {
                        ...impact,
                        y: floor - target - bounce * 10,
                        angle: impact.angle + bounce * 5
                    };
                } else if (scroll >= approach.scroll) {
                    const drop = nearFloor * nearFloor;
                    pose = {
                        x: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(approach.x, impact.x, nearFloor),
                        y: Math.min((0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(approach.y, impact.y, drop), floor - target),
                        scale: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(approach.scale, impact.scale, drop),
                        angle: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(approach.angle, impact.angle, drop)
                    };
                } else {
                    pose = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["glide"])(beats, scroll);
                    if (routePoint && routeBounds && routePoint.progress > 0 && routePoint.progress < 1) {
                        const { progress, bank, x, crossTrack } = routePoint;
                        const blend = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smoothstep"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])(Math.min((scroll - routeBounds.start) / 140, (routeBounds.end - scroll) / 92, (approach.scroll - scroll) / 100)));
                        const lift = Math.sin(progress * Math.PI * 4);
                        const outsideTurn = Math.min(180, viewportWidth * 0.125) * (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])((crossTrack - 0.5) / 0.19, -1, 1);
                        pose = {
                            x: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(pose.x, x + outsideTurn, blend),
                            y: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(pose.y, viewportHeight * 0.52 + lift * 27, blend),
                            scale: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(pose.scale, pose.scale * (0.9 + lift * 0.09 + tumble * 0.18), blend),
                            angle: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(pose.angle, bank * 0.63 + lift * 8 + tumble * 12, blend)
                        };
                    }
                }
                const released = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])((scroll - 55) / 280);
                const drift = scrollSpeed * released * (1 - nearFloor);
                const angle = pose.angle - drift * 18;
                const turn = angle * Math.PI / 180;
                // A small scale boost makes the stronger expressions easier to read mid-fall.
                const emphasis = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["expressionScale"][before.name], __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["expressionScale"][after.name], artwork.progress);
                const scale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])(pose.scale * (1 + emphasis * released * (1 - nearFloor)), 0.14, 1);
                const squash = contacted ? (1 - rebound) ** 3 : 0;
                const stretch = Math.max(0, drift) * 0.055;
                const scaleX = scale * (1 + 0.08 * squash);
                const scaleY = scale * (1 - 0.095 * squash + stretch);
                const pivot = height * scale * 0.47;
                const sin = Math.sin(turn);
                const cos = Math.cos(turn);
                const pivotX = -sin * pivot;
                const pivotY = (cos - 1) * pivot;
                const artworkWidth = width * (1 + 2 * __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["canvasPad"] / __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["canvasWidth"]) * scaleX;
                const artworkHeight = height * scaleY;
                const airborneClearance = (Math.abs(cos) * artworkHeight + Math.abs(sin) * artworkWidth) / 2 - pivotY + cos * artworkHeight / 2 + 12;
                const freeY = pose.y + drift * Math.min(73, viewportHeight * 0.16);
                const keepInView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smoothstep"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])((scroll - 118) / 170)) * (1 - nearFloor);
                const y = Math.min((0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(freeY, Math.max(freeY, airborneClearance), keepInView), viewportHeight - 10);
                const turnedHalfWidth = (Math.abs(cos) * artworkWidth + Math.abs(sin) * artworkHeight) / 2;
                const centerShiftX = pivotX + sin * artworkHeight / 2;
                const fittedInset = turnedHalfWidth + Math.abs(centerShiftX) + 6;
                const normalInset = Math.hypot(width, height) * scale * 0.42 + 4;
                const inset = Math.min(viewportWidth / 2, (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(normalInset, fittedInset, keepInView));
                const x = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])(pose.x, inset, viewportWidth - inset);
                figure.style.transform = `translate3d(${x - width / 2 + pivotX}px, ${y - height + pivotY}px, 0) rotate(${angle}deg) scale(${scaleX}, ${scaleY})`;
                const landingMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smoothstep"])(nearFloor);
                const airborne = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smoothstep"])(released) * (1 - landingMotion);
                layer.toggleAttribute("data-airborne", airborne > 0);
                layer.style.setProperty("--fall-drift-strength", String(airborne));
                const windSpeed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])(scrollSpeed * 1.6 + Math.max(0, difference) / 160);
                const airflow = airborne * (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(0.43, 0.78, windSpeed);
                const streaming = airflow > 0.015;
                air.toggleAttribute("data-streaming", streaming);
                air.style.opacity = String(streaming ? airflow : 0);
                air.style.transform = `translate3d(${x}px, ${y - pivot}px, 0) translate(-50%, -50%) rotate(${angle * 0.22}deg) scale(${width * scale / 150})`;
                layer.toggleAttribute("data-near-floor", nearFloor > 0.3);
                // Blend the seated handoff on desktop. Touch screens keep complete poses on the canvas.
                const frameIndex = artwork.progress < 0.5 ? artwork.from : artwork.to;
                const { from, to, progress } = artwork.from === 0 && !lightweightArtwork ? artwork : {
                    from: frameIndex,
                    to: frameIndex,
                    progress: 0
                };
                const outgoing = __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["poses"][from];
                const incoming = __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["poses"][to];
                const beforeHandY = outgoing.hand[1] + (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baselineOffset"])(from);
                const afterHandY = incoming.hand[1] + (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baselineOffset"])(to);
                const lean = lightweightArtwork ? 0 : contacted ? bounce * 8 : (sin * 8 + drift * 9) * released;
                const bandWidth = 0.21;
                const head = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(outgoing.head, incoming.head, (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["poseBlend"])(progress, 0.12, bandWidth));
                const beforeHeadShift = (head - outgoing.head) * __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["canvasWidth"];
                const afterHeadShift = (head - incoming.head) * __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["canvasWidth"];
                const handBlend = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["poseBlend"])(progress, (beforeHandY + afterHandY) / 2, bandWidth);
                if (Math.abs(lean - lastBend) > 0.23 || progress !== lastProgress || from !== lastFrom || to !== lastTo) {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["paintPortrait"])(context, {
                        image: art[from],
                        offsetY: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baselineOffset"])(from),
                        headShift: beforeHeadShift
                    }, {
                        image: art[to],
                        offsetY: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baselineOffset"])(to),
                        headShift: afterHeadShift
                    }, silhouette, from === 0, progress, lean, bandWidth);
                    lastBend = lean;
                    lastProgress = progress;
                    lastFrom = from;
                    lastTo = to;
                    const beforeHandX = outgoing.hand[0] + (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bendAt"])(beforeHandY, beforeHeadShift + (from === 0 ? 0 : lean)) / __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["canvasWidth"];
                    const afterHandX = incoming.hand[0] + (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bendAt"])(afterHandY, afterHeadShift + lean) / __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["canvasWidth"];
                    figure.style.setProperty("--fall-hand-x", `${100 * (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(beforeHandX, afterHandX, handBlend)}%`);
                    figure.style.setProperty("--fall-hand-y", `${100 * (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(beforeHandY, afterHandY, handBlend)}%`);
                }
                const stringLength = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(outgoing.string, incoming.string, handBlend) + Math.abs(drift) * 18;
                const swing = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(outgoing.swing, incoming.swing, handBlend);
                figure.style.setProperty("--fall-string-length", `${contacted ? 49 + bounce * 28 : stringLength}%`);
                figure.style.setProperty("--fall-string-angle", `${contacted ? swing + bounce * 45 : swing - Math.sin(turn) * 24 - drift * 36 + Math.sin(scroll / 134) * 9}deg`);
                layer.toggleAttribute("data-yoyo-moving", airborne + landingMotion > 0.015);
                figure.style.setProperty("--fall-yoyo-sway", `${airborne * 14 + landingMotion * 10}deg`);
                figure.style.setProperty("--fall-yoyo-travel", `${airborne * 17 + landingMotion * 25}%`);
                contact?.toggleAttribute("data-fall-landed", contacted);
                const splashProgress = Math.max(contacted ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])(rebound * 1.8) : 0, (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smoothstep"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp"])((nearFloor - 0.28) / 0.72)));
                landing.style.setProperty("--splash-opacity", String((0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(0.72, 1, splashProgress)));
                landing.style.setProperty("--splash-scale", String((0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$trajectory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mix"])(0.95, 1, splashProgress)));
                if (moving) schedule();
            }
            artworkImages.forEach({
                "FallingCharacter.useEffect": (image)=>image.addEventListener("load", scheduleMeasurement)
            }["FallingCharacter.useEffect"]);
            const resize = new ResizeObserver(scheduleMeasurement);
            resize.observe(seated);
            resize.observe(contact);
            resize.observe(work);
            resize.observe(about);
            resize.observe(experience);
            window.addEventListener("scroll", schedule, {
                passive: true
            });
            window.addEventListener("resize", scheduleMeasurement);
            motion.addEventListener("change", measure);
            chair.addEventListener("load", scheduleMeasurement);
            touch.addEventListener("change", scheduleMeasurement);
            scheduleMeasurement();
            return ({
                "FallingCharacter.useEffect": ()=>{
                    cancelAnimationFrame(measurementFrame);
                    resize.disconnect();
                    window.removeEventListener("scroll", schedule);
                    window.removeEventListener("resize", scheduleMeasurement);
                    motion.removeEventListener("change", measure);
                    chair.removeEventListener("load", scheduleMeasurement);
                    touch.removeEventListener("change", scheduleMeasurement);
                    artworkImages.forEach({
                        "FallingCharacter.useEffect": (image)=>image.removeEventListener("load", scheduleMeasurement)
                    }["FallingCharacter.useEffect"]);
                    reset();
                }
            })["FallingCharacter.useEffect"];
        }
    }["FallingCharacter.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fall-layer",
        ref: layerRef,
        "aria-hidden": "true",
        hidden: true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                ref: airRef,
                className: "fall-air",
                viewBox: "0 0 200 220",
                fill: "none",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M26 85C22 69 18 61 19 44"
                    }, void 0, false, {
                        fileName: "[project]/components/descent/falling-character.tsx",
                        lineNumber: 339,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M42 139C36 123 37 110 32 100"
                    }, void 0, false, {
                        fileName: "[project]/components/descent/falling-character.tsx",
                        lineNumber: 340,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M17 175C14 168 12 161 12 154"
                    }, void 0, false, {
                        fileName: "[project]/components/descent/falling-character.tsx",
                        lineNumber: 341,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M170 79C173 64 180 55 180 36"
                    }, void 0, false, {
                        fileName: "[project]/components/descent/falling-character.tsx",
                        lineNumber: 342,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M183 152C188 139 189 127 190 115"
                    }, void 0, false, {
                        fileName: "[project]/components/descent/falling-character.tsx",
                        lineNumber: 343,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M157 192C160 185 163 176 164 166"
                    }, void 0, false, {
                        fileName: "[project]/components/descent/falling-character.tsx",
                        lineNumber: 344,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/descent/falling-character.tsx",
                lineNumber: 338,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fall-figure",
                ref: figureRef,
                style: {
                    aspectRatio: `${__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$portfolio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["portrait"].width} / ${__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$portfolio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["portrait"].height}`
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                        className: "fall-portrait",
                        ref: canvasRef,
                        width: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["canvasWidth"] + 2 * __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["canvasPad"],
                        height: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["canvasHeight"],
                        style: {
                            width: `${(1 + 2 * __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["canvasPad"] / __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["canvasWidth"]) * 100}%`,
                            left: `${-__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["canvasPad"] / __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$descent$2f$fall$2d$artwork$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["canvasWidth"] * 100}%`
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/descent/falling-character.tsx",
                        lineNumber: 347,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "character-yoyo fall-yoyo",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "yoyo-line",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "yoyo-string"
                                }, void 0, false, {
                                    fileName: "[project]/components/descent/falling-character.tsx",
                                    lineNumber: 356,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "yoyo-handle",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$yoyo$2d$spool$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["YoyoSpool"], {}, void 0, false, {
                                        fileName: "[project]/components/descent/falling-character.tsx",
                                        lineNumber: 357,
                                        columnNumber: 43
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/descent/falling-character.tsx",
                                    lineNumber: 357,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/descent/falling-character.tsx",
                            lineNumber: 355,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/descent/falling-character.tsx",
                        lineNumber: 354,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/descent/falling-character.tsx",
                lineNumber: 346,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/descent/falling-character.tsx",
        lineNumber: 337,
        columnNumber: 5
    }, this);
}
_s(FallingCharacter, "eDzHP9hNC6WQgGUnoaLkTQvxCCs=");
_c = FallingCharacter;
var _c;
__turbopack_context__.k.register(_c, "FallingCharacter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/experience/experience-flight.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createExperienceFlight",
    ()=>createExperienceFlight
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$experience$2f$experience$2d$path$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/experience/experience-path.ts [app-client] (ecmascript)");
;
function createExperienceFlight(map) {
    const svg = map.querySelector(".experience-map-svg");
    const track = svg?.querySelector(".experience-track");
    const reveal = svg?.querySelector(".experience-route-reveal");
    const mobileReveal = svg?.querySelector(".experience-mobile-reveal");
    const trace = svg?.querySelector(".experience-trace");
    const plane = map.querySelector(".experience-plane");
    if (!svg || !track || !reveal || !mobileReveal || !trace || !plane) return null;
    const stops = [
        ...map.querySelectorAll("[data-flight-stop]")
    ];
    const mobileLayout = window.matchMedia("(max-width: 760px)");
    const waypointProgress = __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$experience$2f$experience$2d$path$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["experienceWaypoints"].map(({ y })=>y / __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$experience$2f$experience$2d$path$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["experiencePathSize"].height);
    const routeProgress = [
        0,
        ...waypointProgress,
        1
    ];
    let width = 0;
    let height = 0;
    let left = 0;
    let mobile = false;
    let start = 0;
    let pathLength = 0;
    const sampleCount = 960;
    let samples = [];
    let stopDistances = [];
    const lastReveals = stops.map(()=>-1);
    let lastProgress = -1;
    let lastStop = -1;
    let point = {
        x: 0,
        crossTrack: 0,
        bank: 0,
        progress: 0
    };
    const measure = (viewportHeight)=>{
        const box = svg.getBoundingClientRect();
        start = box.top + window.scrollY - viewportHeight * 0.62;
        left = box.left;
        lastProgress = -1;
        if (box.width !== width || box.height !== height || mobile !== mobileLayout.matches) {
            width = box.width;
            height = box.height;
            // Draw in CSS pixels so the plane and stroke share the same arc length,
            // including around loops and when the route narrows on mobile.
            mobile = mobileLayout.matches;
            const path = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$experience$2f$experience$2d$path$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["experiencePath"])(width, height, mobile);
            svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
            track.setAttribute("d", path);
            trace.setAttribute("d", path);
            reveal.setAttribute("d", path);
            mobileReveal.setAttribute("width", String(width));
            pathLength = track.getTotalLength();
            reveal.style.strokeDasharray = `${pathLength} ${pathLength}`;
            // Sample the path during layout so scroll frames only interpolate points.
            samples = Array.from({
                length: sampleCount + 1
            }, (_, index)=>track.getPointAtLength(index * pathLength / sampleCount));
            stopDistances = __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$experience$2f$experience$2d$path$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["experienceWaypoints"].map((waypoint)=>{
                const x = mobile ? width - __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$experience$2f$experience$2d$path$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mobileRouteInset"] : waypoint.x * width / __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$experience$2f$experience$2d$path$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["experiencePathSize"].width;
                const y = waypoint.y * height / __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$experience$2f$experience$2d$path$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["experiencePathSize"].height;
                let closest = 0;
                let gap = Infinity;
                samples.forEach((sample, index)=>{
                    const distance = Math.hypot(sample.x - x, sample.y - y);
                    if (distance < gap) {
                        closest = index;
                        gap = distance;
                    }
                });
                return closest * pathLength / sampleCount;
            });
            stopDistances = [
                0,
                ...stopDistances,
                pathLength
            ];
        }
        return {
            start,
            end: start + height
        };
    };
    function pointAt(distance) {
        const sample = Math.max(0, Math.min(sampleCount, distance * sampleCount / pathLength));
        const index = Math.min(sampleCount - 1, Math.floor(sample));
        const fraction = sample - index;
        const from = samples[index];
        const to = samples[index + 1];
        return {
            x: from.x + (to.x - from.x) * fraction,
            y: from.y + (to.y - from.y) * fraction
        };
    }
    const draw = (scroll)=>{
        if (!pathLength) return point;
        const progress = Math.max(0, Math.min(1, (scroll - start) / height));
        if (progress === lastProgress) return point;
        const next = routeProgress.findIndex((stop, index)=>index > 0 && progress <= stop);
        const fraction = (progress - routeProgress[next - 1]) / (routeProgress[next] - routeProgress[next - 1]);
        const distance = stopDistances[next - 1] + (stopDistances[next] - stopDistances[next - 1]) * fraction;
        const tip = pointAt(distance);
        const before = pointAt(distance - 6);
        const after = pointAt(distance + 6);
        const dx = after.x - before.x;
        const dy = after.y - before.y;
        const heading = Math.atan2(dy, dx) * 180 / Math.PI;
        const bank = Math.atan2(dx, Math.hypot(4, dy)) * 180 / Math.PI;
        if (mobile) {
            mobileReveal.setAttribute("height", String(tip.y));
        } else {
            reveal.style.strokeDashoffset = String(pathLength - distance);
        }
        plane.style.transform = `translate3d(${tip.x}px, ${tip.y}px, 0) rotate(${heading}deg)`;
        const reached = waypointProgress.filter((stopProgress)=>progress >= stopProgress).length;
        if (reached !== lastStop) {
            stops.forEach((stop, index)=>stop.toggleAttribute("data-flight-arrived", index < reached));
            lastStop = reached;
        }
        stops.forEach((stop, index)=>{
            const distanceToStop = (progress - waypointProgress[index]) * height;
            const revealProgress = Math.max(0, Math.min(1, (distanceToStop + 112) / 220));
            if (stop instanceof HTMLElement && lastReveals[index] !== revealProgress) {
                stop.style.setProperty("--arrival", revealProgress.toFixed(4));
                lastReveals[index] = revealProgress;
            }
        });
        if (lastProgress === -1) map.setAttribute("data-flight-motion", "");
        lastProgress = progress;
        point = {
            x: left + tip.x,
            crossTrack: tip.x / width,
            bank,
            progress
        };
        return point;
    };
    const clear = ()=>{
        map.removeAttribute("data-flight-motion");
        stops.forEach((stop, index)=>{
            stop.removeAttribute("data-flight-arrived");
            if (stop instanceof HTMLElement) stop.style.removeProperty("--arrival");
            lastReveals[index] = -1;
        });
        plane.style.removeProperty("transform");
        lastProgress = lastStop = -1;
    };
    return {
        measure,
        draw,
        clear
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/experience/experience-link.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ExperienceNavLink",
    ()=>ExperienceNavLink
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        href: "#experience",
        onClick: scrollToExperience,
        children: "Experience"
    }, void 0, false, {
        fileName: "[project]/components/experience/experience-link.tsx",
        lineNumber: 20,
        columnNumber: 10
    }, this);
}
_c = ExperienceNavLink;
var _c;
__turbopack_context__.k.register(_c, "ExperienceNavLink");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/experience/experience-path.ts [app-client] (ecmascript)",((__turbopack_context__) => {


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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/hero/hero-yoyo.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "HeroYoyo",
    ()=>HeroYoyo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$yoyo$2d$spool$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/yoyo-spool.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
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
    _s();
    const anchorRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const lineRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const activePull = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeroYoyo.useEffect": ()=>({
                "HeroYoyo.useEffect": ()=>{
                    if (activePull.current) cancelAnimationFrame(activePull.current.frame);
                }
            })["HeroYoyo.useEffect"]
    }["HeroYoyo.useEffect"], []);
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "character-yoyo",
        ref: anchorRef,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "yoyo-line",
            ref: lineRef,
            "data-animated": true,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "yoyo-string",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/components/hero/hero-yoyo.tsx",
                    lineNumber: 152,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$yoyo$2d$spool$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["YoyoSpool"], {}, void 0, false, {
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
_s(HeroYoyo, "FdiGle9Z/dfpfpgDiY+RZs7QObY=");
_c = HeroYoyo;
var _c;
__turbopack_context__.k.register(_c, "HeroYoyo");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/shared/icon.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Icon",
    ()=>Icon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        "aria-hidden": "true",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.7",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
_c = Icon;
var _c;
__turbopack_context__.k.register(_c, "Icon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/shared/text-reveals.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "TextReveals",
    ()=>TextReveals
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function TextReveals() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TextReveals.useEffect": ()=>{
            if (!("IntersectionObserver" in window)) return;
            const scrollDriven = CSS.supports("(animation-timeline: view()) and (animation-range: entry 0% cover 35%)");
            const observer = new IntersectionObserver({
                "TextReveals.useEffect": (entries)=>{
                    for (const { isIntersecting, target } of entries){
                        if (target.getAttribute("data-text-reveal") === "replay") {
                            target.toggleAttribute("data-text-outside", !isIntersecting);
                            continue;
                        }
                        if (!isIntersecting) continue;
                        target.setAttribute("data-text-seen", "");
                        observer.unobserve(target);
                    }
                }
            }["TextReveals.useEffect"], {
                rootMargin: "0px 0px -3% 0px"
            });
            const targets = scrollDriven ? '[data-text-reveal="replay"], [data-text-reveal="heading"]' : "[data-text-reveal]";
            document.querySelectorAll(targets).forEach({
                "TextReveals.useEffect": (element)=>{
                    if (element.getAttribute("data-text-reveal") === "heading" && element.getBoundingClientRect().top >= window.innerHeight) {
                        element.setAttribute("data-heading-pending", "");
                    }
                    observer.observe(element);
                }
            }["TextReveals.useEffect"]);
            return ({
                "TextReveals.useEffect": ()=>observer.disconnect()
            })["TextReveals.useEffect"];
        }
    }["TextReveals.useEffect"], []);
    return null;
}
_s(TextReveals, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = TextReveals;
var _c;
__turbopack_context__.k.register(_c, "TextReveals");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/shared/yoyo-spool.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "YoyoSpool",
    ()=>YoyoSpool
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function YoyoSpool() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: "yoyo-spool",
        viewBox: "0 0 54 54",
        focusable: "false",
        "aria-hidden": "true",
        "data-animated": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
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
_c = YoyoSpool;
var _c;
__turbopack_context__.k.register(_c, "YoyoSpool");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/work/project-postcards.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ProjectPostcards",
    ()=>ProjectPostcards
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/icon.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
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
    _s();
    const dialogRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const flight = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [selection, setSelection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "ProjectPostcards.useLayoutEffect": ()=>{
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
            return ({
                "ProjectPostcards.useLayoutEffect": ()=>{
                    flight.current?.cancel();
                    if (dialog.open) dialog.close();
                }
            })["ProjectPostcards.useLayoutEffect"];
        }
    }["ProjectPostcards.useLayoutEffect"], [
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "project-postcards",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: "postcard-trail postcard-trail-wide",
                viewBox: "0 0 1200 440",
                preserveAspectRatio: "none",
                fill: "none",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M-24 340C168 434 274 342 330 258S438 98 654 154 944 378 1236 242"
                    }, void 0, false, {
                        fileName: "[project]/components/work/project-postcards.tsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: "postcard-trail postcard-trail-narrow",
                viewBox: "0 0 320 920",
                preserveAspectRatio: "none",
                fill: "none",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "postcard-grid",
                "aria-label": "Selected projects",
                children: projects.map((project)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "postcard-slot",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "postcard",
                            "data-color": project.color,
                            type: "button",
                            "aria-haspopup": "dialog",
                            onClick: (event)=>setSelection({
                                    project,
                                    trigger: event.currentTarget
                                }),
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "postcard-paper",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "postcard-picture",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "postcard-caption",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "postcard-category",
                                                children: project.category
                                            }, void 0, false, {
                                                fileName: "[project]/components/work/project-postcards.tsx",
                                                lineNumber: 91,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: project.name
                                            }, void 0, false, {
                                                fileName: "[project]/components/work/project-postcards.tsx",
                                                lineNumber: 92,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "postcard-arrow",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Icon"], {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dialog", {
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
                children: selection && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                    className: "project-detail",
                    "data-color": selection.project.color,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "project-close",
                            onClick: close,
                            "aria-label": `Close ${selection.project.name}`,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Icon"], {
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
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "project-detail-picture",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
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
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "project-detail-copy",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "postcard-category",
                                    children: selection.project.category
                                }, void 0, false, {
                                    fileName: "[project]/components/work/project-postcards.tsx",
                                    lineNumber: 127,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    id: "project-detail-title",
                                    children: selection.project.name
                                }, void 0, false, {
                                    fileName: "[project]/components/work/project-postcards.tsx",
                                    lineNumber: 128,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: selection.project.description
                                }, void 0, false, {
                                    fileName: "[project]/components/work/project-postcards.tsx",
                                    lineNumber: 129,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "project-links",
                                    children: [
                                        selection.project.links.map(({ label, href })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: href,
                                                target: "_blank",
                                                rel: "noreferrer",
                                                children: [
                                                    label,
                                                    " ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Icon"], {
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
                                        !selection.project.links.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("noscript", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "project-fallback",
                    children: projects.map((project)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    children: project.name
                                }, void 0, false, {
                                    fileName: "[project]/components/work/project-postcards.tsx",
                                    lineNumber: 145,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: project.description
                                }, void 0, false, {
                                    fileName: "[project]/components/work/project-postcards.tsx",
                                    lineNumber: 146,
                                    columnNumber: 15
                                }, this),
                                project.links.map(({ label, href })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: href,
                                        children: label
                                    }, href, false, {
                                        fileName: "[project]/components/work/project-postcards.tsx",
                                        lineNumber: 147,
                                        columnNumber: 55
                                    }, this)),
                                !project.links.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
_s(ProjectPostcards, "tmjki504AQosj7EyLN4DNr5T9wY=");
_c = ProjectPostcards;
var _c;
__turbopack_context__.k.register(_c, "ProjectPostcards");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/content/portfolio.ts [app-client] (ecmascript)",((__turbopack_context__) => {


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
        description: "Ask questions about PDF, DOCX and TXT files, including follow-ups. Built with LangChain, FAISS, Gemini and Groq, and deployed with Docker on AWS.",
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
        description: "Predicts 1 to 5 star ratings from review text. Benchmarked classical ML, LSTM and RoBERTa on 500K+ reviews.",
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
        id: "stockpilot",
        name: "StockPilot Inventory System",
        category: "React · FastAPI · PostgreSQL",
        color: "blue",
        description: "A full-stack inventory app with product management, stock-in and stock-out transactions, low-stock tracking, and searchable movement history. Built with React, JavaScript, Axios, Python, FastAPI, Pydantic, SQLAlchemy, and PostgreSQL.",
        image: {
            src: "/images/projects/stockpilot.svg",
            alt: "StockPilot inventory dashboard with stock levels and movement history",
            width: 960,
            height: 600
        },
        links: [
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
            "Docker"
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=_1ayewj_r3uoi4._.js.map