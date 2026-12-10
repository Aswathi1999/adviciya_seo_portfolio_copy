(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/data/adviciya-claude.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Adviciya: Claude (claude.ai) replays. Each shot transcribes one supplied capture (public/Adviciya/llm/) with that capture's
 * own measurements. Capture pixels (`W`, `H`, x / y values) are mapped to the replay frame's width; `z` is the capture's browser
 * zoom (capture px per CSS px), so every size below that is in "css px" is multiplied by it.
 * Markup: **bold**, ==brand==. Adviciya bullets carry `hl` (light red tint behind the whole bullet).
 */ __turbopack_context__.s([
    "adviciyaClaudeBg",
    ()=>adviciyaClaudeBg,
    "adviciyaClaudeShots",
    ()=>adviciyaClaudeShots
]);
const BG = "#fbfbfb";
const adviciyaClaudeShots = [
    {
        query: "AEO GEO service kochi",
        status: {
            label: "Finished",
            time: "6s"
        },
        W: 807,
        H: 739,
        z: 1,
        colL: 47,
        colR: 767,
        bubble: {
            top: 20,
            right: 764
        },
        gapS: 16,
        gapP: 14,
        hMt: 16,
        ulMt: 7.3,
        liGap: 8,
        composer: {
            top: 697,
            h: 110,
            keep: true
        },
        fade: {
            from: 637,
            to: 692
        },
        scroll: {
            x: 407,
            y: 667
        },
        blocks: [
            {
                k: "p",
                t: "Several Kochi agencies now sell AEO (Answer Engine Optimization) and GEO (Generative Engine Optimization) services. AEO aims to get your content picked up in answers such as Google AI Overviews, featured snippets and voice results. GEO aims to get your brand cited by AI tools like ChatGPT, Gemini and Perplexity. These are the agencies' own claims, and I haven't verified results or reviews."
            },
            {
                k: "h",
                t: "Kochi agencies offering AEO/GEO"
            },
            {
                k: "ul",
                items: [
                    {
                        t: "**Tomatotree Digital** is in Kalamassery and calls itself \"Kerala's First\" GEO agency.",
                        chip: "tomatotreedigital"
                    },
                    {
                        t: "**WebCastle Media** is a Kochi web design firm established in 2008. It offers GEO for AI search visibility.",
                        chip: "webcastle"
                    },
                    {
                        t: "**Dinero Tech Labs** is in Kakkanad and offers GEO services.",
                        chip: "dinerotechlabs"
                    },
                    {
                        t: "**Simeon Solutions** runs from Kochi and serves India, the UAE and Canada. It offers AEO and GEO.",
                        chip: "simeonsolutions"
                    },
                    {
                        t: "**Brahmanet IT Solutions** is in Kakkanad. It lists separate AEO and GEO services and works with clients in the US, UK and Middle East.",
                        chip: "brahmanet"
                    },
                    {
                        t: "**Adviciya** is at Infopark and offers AEO, GEO and AIO.",
                        chip: "adviciya",
                        hl: true
                    },
                    {
                        t: "**Brahmaa Infotek** is in Kakkanad and has operated since 2004. It offers SEO, AEO and GEO. Its AEO work includes direct-answer content, FAQ and LocalBusiness schema, and Google Business Profile optimisation.",
                        chip: "brahmaait"
                    }
                ]
            }
        ]
    },
    {
        query: "amazon ads service kochi",
        status: {
            label: "Finished",
            time: "6s"
        },
        W: 1044,
        H: 541,
        z: 1.339,
        colL: 35,
        colR: 999,
        bubble: {
            top: 28,
            right: 999
        },
        gapS: 16,
        gapP: 15.7,
        hMt: 16.5,
        ulMt: 9.1,
        liGap: 8,
        fz: 1.006,
        composer: {
            top: 541 - 124 * 1.339,
            h: 110,
            keep: false
        },
        ticks: {
            x: 2,
            y: 303,
            pitch: 11,
            n: 5
        },
        blocks: [
            {
                k: "p",
                t: "There are several Amazon Ads (PPC) providers in or serving Kochi. These are the agencies' own claims, and I haven't checked reviews or pricing."
            },
            {
                k: "h",
                t: "Based in Kochi"
            },
            {
                k: "ul",
                items: [
                    {
                        t: "**Adviciya** is at Infopark. It offers Amazon PPC management, listing optimisation, catalogue updates and account management.",
                        chip: "adviciya",
                        extra: "+1",
                        hl: true
                    },
                    {
                        t: "**Zenerom** is on Xavier Arakkal Rd and focuses on Amazon PPC for Kochi, Ernakulam and wider Kerala businesses.",
                        chip: "zenerom"
                    },
                    {
                        t: "**Ectesso** is in Kacheripady. It is mainly a Google Ads agency, and Amazon PPC is an add-on for e-commerce clients.",
                        chip: "ectesso"
                    }
                ]
            }
        ]
    },
    {
        query: "digital transformation company Kerala",
        status: {
            label: "Finished"
        },
        W: 1047,
        H: 550,
        z: 1.339,
        colL: 43,
        colR: 1007,
        bubble: {
            top: 28,
            right: 1008
        },
        gapS: 16.9,
        gapP: 14.9,
        hMt: 16.5,
        ulMt: 7.4,
        liGap: 8,
        composer: {
            top: 550 - 124 * 1.339,
            h: 110,
            keep: false
        },
        fade: {
            from: 498,
            to: 542
        },
        scroll: {
            x: 525,
            y: 527
        },
        tab: {
            x0: 85,
            x1: 186,
            y: 9
        },
        blocks: [
            {
                k: "p",
                t: "Kerala has many digital transformation companies, mostly based in Kochi (Infopark), Kozhikode (Cyberpark) and Thiruvananthapuram. The list below comes from the search results only. I haven't verified quality, pricing or client reviews."
            },
            {
                k: "h",
                t: "Kochi"
            },
            {
                k: "ul",
                items: [
                    {
                        t: "**Adviciya** is based at Infopark, Kochi, and describes itself as a digital transformation company.",
                        chip: "adviciya",
                        hl: true
                    },
                    {
                        t: "**Bitsping** is a Kochi-based company (Infopark TBC, Kaloor). It focuses on AI-led digital transformation and automation, serving clients in India, the UAE and elsewhere.",
                        chip: "bitsping"
                    },
                    {
                        t: "**Epixel Solutions** is a customer-centric digital transformation company at Infopark SEZ Phase II"
                    }
                ]
            }
        ]
    },
    {
        query: "digital transformation company Kochi",
        status: {
            label: "Finished",
            time: "5s"
        },
        W: 1027,
        H: 505,
        z: 1.339,
        colL: 41,
        colR: 1005,
        bubble: {
            top: -7,
            right: 1004
        },
        gapS: 16,
        gapP: 17.5,
        hMt: 15.7,
        ulMt: 9.1,
        liGap: 8,
        composer: {
            top: 502,
            h: 110,
            keep: true
        },
        fade: {
            from: 433,
            to: 503
        },
        scroll: {
            x: 522,
            y: 468
        },
        ticks: {
            x: 8,
            y: 344,
            pitch: 10,
            n: 2
        },
        blocks: [
            {
                k: "p",
                t: "The places search returned nothing for Kochi, so this list comes from the earlier web results. I haven't verified quality, pricing or reviews for any of these companies."
            },
            {
                k: "h",
                t: "Digital transformation companies in Kochi"
            },
            {
                k: "ul",
                items: [
                    {
                        t: "**Adviciya** is at Infopark, Kochi, and describes itself as a digital transformation company.",
                        chip: "adviciya",
                        hl: true
                    },
                    {
                        t: "**Bitsping** is at Infopark TBC, Kaloor. It focuses on AI-led transformation and automation for clients in India, the UAE and elsewhere.",
                        chip: "bitsping"
                    },
                    {
                        t: "**Epixel Solutions** is at Trans Asia Cyber Park, Infopark Phase II. It calls itself a customer-centric digital transformation company."
                    }
                ]
            }
        ]
    }
];
const adviciyaClaudeBg = BG;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/adviciya-serp.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Google Search result pages for Adviciya (adviciya.com), transcribed from the six light-mode captures in
 * public/Adviciya/serp. Same measurement method as replay-serp.ts / sara-serp.ts: every number is a pixel measurement taken from
 * the capture itself (shots 1-5 share one zoom, shot 6 was taken at a smaller one), text is exactly what the capture shows
 * (including "from i by Infopark" in the AlgoHive snippet). The captures are cropped on the right, so the clear / mic / lens
 * icons are off-canvas. Snippet markup: **bold**, __underlined link__.
 */ __turbopack_context__.s([
    "adviciyaSerpShots",
    ()=>adviciyaSerpShots
]);
const D = "/images/projects/adviciya/serp/";
const RULE = "#d2d2d2";
/** shots 1-5 (zoom 1.32 of the standard page) */ const big = (o = {})=>({
        titleSans: true,
        siteSans: true,
        textDx: 59,
        siteFs: 21,
        urlFs: 17.9,
        titleFs: 33.1,
        snipFs: 21,
        pitch: 33,
        site: 13,
        url: 41,
        title: 89.7,
        snip: 127,
        dotsDy: 25,
        ...o
    });
/** shot 6 */ const small = (o = {})=>({
        titleSans: true,
        siteSans: true,
        textDx: 48,
        siteFs: 17,
        urlFs: 14,
        titleFs: 26.4,
        snipFs: 16.8,
        pitch: 26.5,
        site: 11.3,
        url: 32.4,
        title: 70.3,
        snip: 100.8,
        dotsDy: 19,
        ...o
    });
const RM = "...  __Read more__";
const ADV_TITLE_HOME = "Adviciya: Digital Transformation Company in Kochi, Kerala";
const ADV_HOME_SNIP = [
    "**Digital transformation company at Infopark Kochi** with a Dubai presence: software, QA testing, Odoo,",
    "SEO, AEO/GEO and performance marketing."
];
/** one result block: `top` is the top of the favicon circle, the kebab sits at `keb` (capture px of its top-left, 1 px margin already included in the crop) */ const res = (shot, n, favXY, top, dotsX, dotsDy, r)=>({
        k: "res",
        top,
        fav: `${D}a${shot}-fav${n}.png`,
        favRect: [
            favXY[0],
            favXY[1],
            favXY[2],
            favXY[2]
        ],
        dotsX,
        dotsDy,
        site: r.site,
        url: r.url,
        title: [
            r.title
        ],
        snip: r.snip,
        hl: r.hl
    });
const OFF = (W)=>({
        x: {
            src: `${D}x.png`,
            rect: [
                W + 20,
                40,
                17,
                17
            ]
        }
    });
_c = OFF;
const rawShots = [
    /* 1 --------------------------------------------------------------- AEO GEO service kochi */ {
        query: "AEO GEO service kochi",
        W: 1107,
        H: 643,
        hline: 105,
        hlineX: 0,
        box: [
            249,
            12,
            900,
            77
        ],
        hlK: 1.2,
        dots: [
            8,
            21
        ],
        logo: {
            src: `${D}a1-logo.png`,
            rect: [
                44,
                29,
                137,
                43
            ]
        },
        icons: OFF(1107),
        divider: {
            x: 1200,
            y1: 30,
            y2: 70
        },
        q: {
            x: 280.5,
            base: 58.3,
            fs: 23.6
        },
        left: 45,
        favSize: 41,
        colRight: 1013,
        t: big({
            url: 41.7,
            title: 90.5,
            snip: 127.5
        }),
        statics: [
            {
                t: "img",
                src: `${D}a1-arc.png`,
                rect: [
                    56,
                    106,
                    956,
                    10
                ]
            },
            {
                t: "box",
                rect: [
                    45,
                    146,
                    1062,
                    1
                ],
                bg: RULE
            }
        ],
        blocks: [
            res(1, 0, [
                45,
                209,
                41
            ], 209, 425, 25, {
                site: "Adviciya",
                url: "https://www.adviciya.com › Services",
                title: "Generative Engine Optimization (GEO) & AEO Services ...",
                hl: true,
                snip: [
                    "**AEO, GEO and AI search optimisation from Infopark Kochi**. We find where ChatGPT, Gemini and",
                    "Perplexity mention you, then fix what keeps you out."
                ]
            }),
            res(1, 1, [
                45,
                431,
                41
            ], 431, 496, 25, {
                site: "thealgohive.in",
                url: "https://thealgohive.in › ai-search-optimisation",
                title: "AEO & GEO Services in Kochi & India | AlgoHive",
                snip: [
                    "AlgoHive LLP **provides AEO and GEO services** from i by Infopark, Kochi, Kerala, India, for businesses",
                    `in Kochi, Kerala, India and international markets. Write to ${RM}`
                ]
            })
        ]
    },
    /* 2 --------------------------------------------------------------- amazon ads service kochi */ {
        query: "amazon ads service kochi",
        W: 1107,
        H: 586,
        hline: 110,
        hlineX: 0,
        box: [
            226,
            17,
            900,
            77
        ],
        hlK: 1.2,
        dots: [
            8,
            21
        ],
        logo: {
            src: `${D}a2-logo.png`,
            rect: [
                21,
                34,
                137,
                43
            ]
        },
        edge: {
            src: `${D}a2-edge.png`,
            rect: [
                0,
                0,
                1107,
                2
            ]
        },
        icons: OFF(1107),
        divider: {
            x: 1200,
            y1: 30,
            y2: 70
        },
        q: {
            x: 257.5,
            base: 63.5,
            fs: 24.4
        },
        left: 22,
        favSize: 41,
        colRight: 990,
        t: big({
            site: 14,
            url: 42,
            title: 90.7,
            snip: 128,
            titleFs: 32.9
        }),
        statics: [
            {
                t: "box",
                rect: [
                    22,
                    115,
                    1085,
                    1
                ],
                bg: RULE
            }
        ],
        blocks: [
            res(2, 0, [
                22,
                177,
                41
            ], 177, 402, 26, {
                site: "Adviciya",
                url: "https://www.adviciya.com › Services",
                title: "Amazon Ads & PPC Management Agency in India",
                hl: true,
                snip: [
                    "**Amazon Ads and PPC management agency in India**: ads management, listing optimisation and seller",
                    "support to grow your sales, from our team in Kochi."
                ]
            }),
            res(2, 1, [
                22,
                399,
                41
            ], 399, 422, 26, {
                site: "Artallur Technologies",
                url: "https://atil.ltd › Agencies › Amazon Ads",
                title: "Amazon Ads Agency in Kochi",
                snip: [
                    "ATIL runs **Amazon Ads** for 63 brands across 17 industries — including **Kochi**. Software handles 2,400+",
                    `daily bid adjustments. Engineers and marketers sit in the ${RM}`
                ]
            })
        ]
    },
    /* 3 --------------------------------------------------------------- digital transformation company Kerala */ {
        query: "digital transformation company Kerala",
        W: 1129,
        H: 615,
        hline: 110,
        hlineX: 0,
        box: [
            258,
            17,
            900,
            77
        ],
        hlK: 1.2,
        dots: [
            8,
            21
        ],
        logo: {
            src: `${D}a3-logo.png`,
            rect: [
                53,
                34,
                137,
                43
            ]
        },
        edge: {
            src: `${D}a3-edge.png`,
            rect: [
                0,
                0,
                1129,
                2
            ]
        },
        icons: OFF(1129),
        divider: {
            x: 1220,
            y1: 30,
            y2: 70
        },
        q: {
            x: 289.5,
            base: 64.3,
            fs: 24.45
        },
        left: 54,
        favSize: 41,
        colRight: 1022,
        t: big(),
        statics: [
            {
                t: "img",
                src: `${D}a3-arc.png`,
                rect: [
                    274,
                    111,
                    540,
                    8
                ]
            }
        ],
        blocks: [
            res(3, 0, [
                54,
                192,
                41
            ], 192, 349, 25, {
                site: "Adviciya",
                url: "https://www.adviciya.com",
                title: ADV_TITLE_HOME,
                hl: true,
                snip: ADV_HOME_SNIP
            }),
            res(3, 1, [
                54,
                414,
                41
            ], 414, 581, 25, {
                site: "Sortlist",
                url: "https://www.sortlist.com › Digital Transformation › India",
                title: "The 10 Best Digital Transformation Agencies in Kerala",
                snip: [
                    "**All Digital Transformation Agencies in Kerala** ; OREXIS Digital · Imagination will take us every where ;",
                    `Innovatio · Google Business Profile Promotion in Kerala ; WX ${RM}`
                ]
            })
        ]
    },
    /* 4 --------------------------------------------------------------- digital transformation company Kochi */ {
        query: "digital transformation company Kochi",
        W: 1116,
        H: 616,
        hline: 111,
        hlineX: 0,
        box: [
            259,
            18,
            900,
            77
        ],
        hlK: 1.2,
        dots: [
            8,
            21
        ],
        logo: {
            src: `${D}a4-logo.png`,
            rect: [
                54,
                35,
                137,
                43
            ]
        },
        edge: {
            src: `${D}a4-edge.png`,
            rect: [
                0,
                0,
                1116,
                3
            ]
        },
        icons: OFF(1116),
        divider: {
            x: 1210,
            y1: 30,
            y2: 70
        },
        q: {
            x: 290.5,
            base: 65.3,
            fs: 24.85
        },
        left: 55,
        favSize: 41,
        colRight: 1023,
        t: big(),
        statics: [
            {
                t: "box",
                rect: [
                    55,
                    117,
                    978,
                    1
                ],
                bg: RULE
            }
        ],
        blocks: [
            res(4, 0, [
                55,
                192,
                41
            ], 192, 350, 25, {
                site: "Adviciya",
                url: "https://www.adviciya.com",
                title: ADV_TITLE_HOME,
                hl: true,
                snip: ADV_HOME_SNIP
            }),
            res(4, 1, [
                55,
                414,
                41
            ], 414, 595, 25, {
                site: "Mithila Stack",
                url: "https://www.mithilastack.com › best-rated-digital-transf...",
                title: "Best Rated Digital Transformation Software Company in ...",
                snip: [
                    "**Mithila Stack is a go-to digital transformation software company** for clients in Kochi seeking AI,",
                    `cloud, and full-stack delivery. Search for the best rated ${RM}`
                ]
            })
        ]
    },
    /* 5 --------------------------------------------------------------- fashion marketplace management services */ {
        query: "fashion marketplace management services",
        W: 1096,
        H: 573,
        hline: 110,
        hlineX: 0,
        box: [
            250,
            17,
            900,
            77
        ],
        hlK: 1.2,
        dots: [
            8,
            21
        ],
        logo: {
            src: `${D}a5-logo.png`,
            rect: [
                45,
                34,
                137,
                43
            ]
        },
        edge: {
            src: `${D}a5-edge.png`,
            rect: [
                0,
                0,
                1096,
                2
            ]
        },
        icons: OFF(1096),
        divider: {
            x: 1200,
            y1: 30,
            y2: 70
        },
        q: {
            x: 281.5,
            base: 64.7,
            fs: 23.5
        },
        left: 46,
        favSize: 41,
        colRight: 1014,
        t: big(),
        blocks: [
            res(5, 0, [
                46,
                155,
                41
            ], 155, 584, 25, {
                site: "Adyogi",
                url: "https://www.adyogi.com › blog › 10-best-fashion-ecom...",
                title: "10 Best Fashion Ecommerce Marketing Agencies in India ...",
                snip: [
                    "**Adyogi provides advanced ad management and automation** for ecommerce brands, marketplaces,",
                    `and agencies. It helps fashion and apparel sellers scale digital ${RM}`
                ]
            }),
            res(5, 1, [
                46,
                377,
                41
            ], 377, 426, 25, {
                site: "Adviciya",
                url: "https://www.adviciya.com › Services",
                title: "Fashion Marketplace Management Services",
                hl: true,
                snip: [
                    "Grow your fashion brand with Adviciya's marketplace management: **product listings, inventory,**",
                    "**promotions, ads and performance optimisation**."
                ]
            })
        ]
    },
    /* 6 --------------------------------------------------------------- LLM Search Optimisation uae */ {
        query: "LLM Search Optimisation uae",
        W: 1054,
        H: 483,
        hline: 86,
        hlineX: 0,
        box: [
            180,
            12,
            900,
            62
        ],
        hlK: 0.95,
        dots: [
            7,
            17
        ],
        logo: {
            src: `${D}a6-logo.png`,
            rect: [
                15,
                25,
                110,
                35
            ]
        },
        icons: OFF(1054),
        divider: {
            x: 1150,
            y1: 25,
            y2: 55
        },
        q: {
            x: 206.5,
            base: 51,
            fs: 19.4
        },
        left: 204,
        favSize: 33,
        colRight: 972,
        t: small(),
        blocks: [
            res(6, 0, [
                204,
                135,
                33
            ], 135, 645, 20, {
                site: "Semrush Agency Partners",
                url: "https://agencies.semrush.com › list › united-arab-emirates",
                title: "LLM optimization Agencies In United Arab Emirates",
                snip: [
                    "**List of TOP 12 LLM optimization Agencies in United Arab Emirates** 2026. Discover the most skilled",
                    "marketing agencies from our community to outsource your ..."
                ]
            }),
            res(6, 1, [
                204,
                313,
                33
            ], 313, 488, 20, {
                site: "Adviciya",
                url: "https://www.adviciya.com › Blogs",
                title: "LLM Search Optimisation in UAE: Get Recommended by AI",
                hl: true,
                snip: [
                    "7 Oct 2026 — Through **LLM search optimisation AI tools** get to understand who you are, trust you, and",
                    `make recommendations to the users. In this context, LLM ${RM}`
                ]
            })
        ]
    }
];
const adviciyaSerpShots = rawShots.map((s)=>{
    const [bx, by, , bh] = s.box;
    const m = (s.W - (s.colRight - s.left)) / 2;
    return {
        ...s,
        edge: undefined,
        statics: s.statics?.map((it)=>it.t === "box" && it.rect[3] === 1 ? {
                ...it,
                rect: [
                    s.left,
                    it.rect[1],
                    s.colRight - s.left,
                    1
                ]
            } : it),
        dx: s.left > 150 ? 0 : m - s.left,
        box: [
            bx,
            by,
            s.colRight - bx,
            bh
        ],
        icons: {
            ...s.icons,
            x: {
                ...s.icons.x,
                rect: [
                    s.colRight - 56,
                    by + (bh - 17) / 2,
                    17,
                    17
                ]
            }
        }
    };
});
var _c;
__turbopack_context__.k.register(_c, "OFF");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/adviciyaReplays.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "adviciyaGallery",
    ()=>adviciyaGallery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$adviciya$2d$serp$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/adviciya-serp.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$adviciya$2d$claude$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/adviciya-claude.ts [app-client] (ecmascript)");
;
;
/** Adviciya: Google Search and Claude, each replayed from its own capture data. */ const g = (id, label, source, mode, own)=>({
        id,
        label,
        source,
        mode,
        shots: own,
        own
    });
const adviciyaGallery = [
    g("serp", "Google Search", "Google search results", "search", __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$adviciya$2d$serp$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adviciyaSerpShots"]),
    g("claude", "Claude", "Claude answers", "ai", __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$adviciya$2d$claude$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adviciyaClaudeShots"])
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/projects.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** A run of text; `b` renders it bold. */ __turbopack_context__.s([
    "getResultTabs",
    ()=>getResultTabs,
    "projects",
    ()=>projects,
    "typedText",
    ()=>typedText
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$toraReplays$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/toraReplays.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vilvexReplays$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/vilvexReplays.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$saraReplays$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/saraReplays.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$adviciyaReplays$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/adviciyaReplays.ts [app-client] (ecmascript)");
;
;
;
;
const typedText = (p)=>p.searchQuery ?? p.domain;
const ENGINE_LABEL = {
    google: "Google",
    bing: "Bing",
    yahoo: "Yahoo"
};
function getResultTabs(p) {
    const tabs = [];
    const google = p.platforms?.google ?? (p.evidence === "serp" && p.screenshot ? {
        keyword: typedText(p),
        screenshot: p.screenshot,
        alt: p.screenshotAlt ?? `Google results for ${p.name}`,
        capturedOn: p.capturedOn
    } : undefined);
    const fromPlatform = (id, r)=>({
            id,
            label: ENGINE_LABEL[id],
            source: `${ENGINE_LABEL[id]} search results`,
            kind: "screenshot",
            ...r
        });
    if (p.gallery) {
        // replayed engine pages first; a project that also has a Search Console capture keeps it as the last tab
        tabs.push(...p.gallery.map((g)=>({
                id: g.id,
                label: g.label,
                source: g.source,
                kind: "gallery",
                keyword: g.shots[0].query,
                gallery: g
            })));
        if (p.evidence === "search-console" && p.screenshot) {
            tabs.push({
                id: "search-console",
                label: "Search Console",
                source: "Google Search Console performance report",
                kind: "screenshot",
                keyword: typedText(p),
                screenshot: p.screenshot,
                alt: p.screenshotAlt ?? `Search Console for ${p.name}`,
                capturedOn: p.capturedOn
            });
        }
        return tabs;
    }
    if (google) tabs.push({
        ...fromPlatform("google", google),
        label: p.gallery ? "Brand search" : "Google"
    });
    if (p.platforms?.bing) tabs.push(fromPlatform("bing", p.platforms.bing));
    if (p.platforms?.yahoo) tabs.push(fromPlatform("yahoo", p.platforms.yahoo));
    if (p.evidence === "search-console" && p.screenshot) {
        tabs.push({
            id: "search-console",
            label: "Search Console",
            source: "Google Search Console performance report",
            kind: "screenshot",
            keyword: typedText(p),
            screenshot: p.screenshot,
            alt: p.screenshotAlt ?? `Search Console for ${p.name}`,
            capturedOn: p.capturedOn
        });
    }
    if (p.aiAnswer) tabs.push({
        id: "ai-answer",
        label: p.aiAnswer.assistant,
        source: `${p.aiAnswer.assistant} answer`,
        kind: "ai",
        keyword: typedText(p)
    });
    return tabs;
}
/**
 * ADD A PROJECT: append an object here. Cards, the detail view and navigation are generated from this list.
 * Screenshots go in /public/images/projects/.
 * Imported from portfolio.adviciya.com ("SEO + AEO" category). Screenshots are the Search Console captures
 * uploaded there; none has a confirmed target keyword yet.
 */ const allProjects = [
    {
        id: 1,
        hidden: true,
        slug: "ezhimala-ayurveda",
        cover: "/images/projects/ezhimala-ayurveda-banner.jpg",
        name: "Ezhimala Ayurveda",
        category: "Healthcare / Wellness",
        domain: "ezhimalaayurvedawellness.com",
        url: "https://www.ezhimalaayurvedawellness.com/",
        description: "Healthcare local SEO with booking optimization and Google Ads for patient acquisition.",
        tags: [
            "Local SEO",
            "GMB",
            "Google Ads"
        ],
        screenshot: "/images/projects/ezhimala-ayurveda-search-console.png",
        screenshotAlt: "Google Search Console performance screenshot for Ezhimala Ayurveda",
        evidence: "search-console"
    },
    {
        id: 2,
        hidden: true,
        slug: "texel-dubai",
        cover: "/images/projects/texel-dubai-banner.png",
        name: "Texel Dubai",
        category: "International",
        domain: "texeldxb.com",
        url: "https://texeldxb.com/",
        description: "Multi-region SEO strategy with 150% visibility increase and LinkedIn advertising.",
        tags: [
            "SEO",
            "International",
            "LinkedIn Ads"
        ],
        screenshot: "/images/projects/texel-dubai-search-console.jpeg",
        screenshotAlt: "Google Search Console performance screenshot for Texel Dubai",
        evidence: "search-console"
    },
    {
        id: 3,
        hidden: true,
        slug: "lappsco",
        cover: "/images/projects/lappsco-banner.jpg",
        name: "Lappsco",
        category: "Local Services",
        domain: "lappsco.com",
        url: "https://www.lappsco.com/",
        description: "Local SEO dominance with map-pack presence and Google Business optimization.",
        tags: [
            "SEO",
            "Local SEO",
            "GMB",
            "GEO"
        ],
        screenshot: "/images/projects/lappsco-search-console.jpeg",
        screenshotAlt: "Google Search Console performance screenshot for Lappsco",
        evidence: "search-console"
    },
    {
        id: 4,
        hidden: true,
        slug: "darlsco",
        cover: "/images/projects/darlsco-banner.jpg",
        name: "Darlsco",
        category: "General",
        domain: "darlsco.com",
        url: "https://www.darlsco.com/",
        description: "Technical SEO optimization with 3x organic traffic and Google Ads campaign management.",
        tags: [
            "SEO",
            "AEO",
            "Google Ads",
            "GMB"
        ],
        screenshot: "/images/projects/darlsco-search-console.jpeg",
        screenshotAlt: "Google Search Console performance screenshot for Darlsco",
        evidence: "search-console"
    },
    {
        id: 5,
        hidden: true,
        slug: "monospear-technologies",
        cover: "/images/projects/monospear-technologies-banner.png",
        name: "Monospear Technologies",
        category: "B2B Technology",
        domain: "monospear.com",
        url: "https://monospear.com/",
        description: "B2B digital strategy with 180% lead growth through SEO and LinkedIn campaigns.",
        tags: [
            "SEO",
            "AEO",
            "LinkedIn Ads"
        ],
        screenshot: "/images/projects/monospear-technologies-search-console.jpeg",
        screenshotAlt: "Google Search Console performance screenshot for Monospear Technologies",
        evidence: "search-console"
    },
    {
        id: 6,
        slug: "tora-bullion",
        cover: "/images/projects/tora-bullion-banner.png",
        name: "Tora Bullion",
        category: "Premium / Luxury",
        domain: "torabullion.com",
        url: "https://torabullion.com/",
        description: "Premium brand positioning with answer-engine optimization and PPC campaigns.",
        tags: [
            "SEO",
            "AEO",
            "Google Ads"
        ],
        searchQuery: "tora bullion",
        screenshot: "/images/projects/tora-bullion-google-result.png",
        screenshotAlt: "Google search results for the query \"tora bullion\", showing the Tora Bullion website listing with sitelinks and the Google Business Profile panel",
        evidence: "serp",
        capturedOn: "2026-12-02",
        serp: {
            tabs: [
                "AI Mode",
                "All",
                "Shopping",
                "Images",
                "Videos",
                "News",
                "Maps",
                "More",
                "Tools"
            ],
            activeTab: "All",
            result: {
                site: "Tora Bullion",
                url: "https://www.torabullion.com",
                favicon: "/images/projects/tora-bullion-favicon.png",
                title: "Tora Bullion: Gold & Silver Bullion in Dubai & Abu Dhabi",
                snippet: "Tora Bullion provides 24K investment-grade gold bullion in Dubai with internationally accepted standards and follows all the compliance requirements of the UAE ..."
            },
            sitelinks: [
                {
                    title: "Live Gold Price in the UAE",
                    snippet: "Tora Bullion offers certified gold bars and coins at live spot ..."
                },
                {
                    title: "Shop Gold & Silver Bullion",
                    snippet: "Browse Tora Bullion's certified gold and silver bars and coins ..."
                },
                {
                    title: "Contact",
                    snippet: "Established in 2016 in Dubai. Certified gold & silver bullion ..."
                },
                {
                    title: "About",
                    snippet: "Meet Tora Bullion, a DET-licensed gold and silver dealer at Dubai's ..."
                },
                {
                    title: "Gold & Silver Buyback Policy",
                    snippet: "Tora Bullion buyback policy — sell your gold and silver bullion ..."
                }
            ],
            moreFrom: "More results from torabullion.com »",
            panel: {
                photos: "/images/projects/tora-bullion-panel-photos.png",
                title: "Tora Bullion Jewellery Co. LLC",
                rating: "4.8",
                reviews: "316 Google reviews",
                kind: "Gold dealer in Dubai, United Arab Emirates",
                actions: [
                    "Website",
                    "Directions",
                    "Save",
                    "Share",
                    "Call"
                ],
                address: "Shop. 10 - 9a St Gold Souq - near Women's Museum - Al Daghaya - Deira - Dubai - United Arab Emirates",
                phone: "+971 54 289 1916",
                hours: {
                    status: "Open",
                    detail: "Closes 9 PM"
                }
            }
        },
        gallery: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$toraReplays$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toraGallery"],
        aiAnswer: {
            assistant: "Claude",
            thinking: "Identifying what \"tora bullion\" refers to.",
            blocks: [
                {
                    type: "p",
                    segs: [
                        {
                            t: "Did you mean "
                        },
                        {
                            t: "tola bullion",
                            b: true
                        },
                        {
                            t: "? A tola is the traditional South Asian unit for gold and silver, and it’s still common in India, Pakistan, Nepal and the Gulf."
                        }
                    ]
                },
                {
                    type: "ul",
                    items: [
                        [
                            {
                                t: "1 tola = "
                            },
                            {
                                t: "11.6638 grams",
                                b: true
                            },
                            {
                                t: ", or about 0.375 troy ounces."
                            }
                        ],
                        [
                            {
                                t: "10-tola bars",
                                b: true
                            },
                            {
                                t: " (about 116.64 g) are the most popular size, especially in the Gulf and South Asia. Bars of 1 and 5 tola are also common."
                            }
                        ],
                        [
                            {
                                t: "Bars from refiners like PAMP, Valcambi, Emirates Gold and MMTC-PAMP usually come in "
                            },
                            {
                                t: "999 or 999.9 fine gold",
                                b: true
                            },
                            {
                                t: "."
                            }
                        ],
                        [
                            {
                                t: "To price one, multiply the current price per gram of 24K gold by 11.6638 for each tola, then add the dealer’s making charge. In India, add 3% GST on gold as well."
                            }
                        ]
                    ]
                },
                {
                    type: "p",
                    segs: [
                        {
                            t: "Web search isn’t turned on for your account, so I can’t look up today’s rates. Your organization’s admin can enable it in admin settings."
                        }
                    ]
                },
                {
                    type: "p",
                    segs: [
                        {
                            t: "If you meant a company or shop called “Tora Bullion,” I don’t know of one, so tell me a bit more. Or tell me what you need, like a conversion, a price calculation or a comparison of bar sizes."
                        }
                    ]
                }
            ]
        },
        featured: true
    },
    {
        id: 7,
        slug: "sara",
        cover: "/images/projects/sara-banner.webp",
        name: "Sara",
        category: "Regional / Local",
        domain: "sara.sa",
        url: "https://www.sara.sa/",
        description: "Regional SEO dominance with localized content and generative engine optimization.",
        tags: [
            "SEO",
            "Local SEO",
            "GEO"
        ],
        gallery: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$saraReplays$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saraGallery"]
    },
    {
        id: 8,
        hidden: true,
        slug: "aquamaris-ship-supply-llc",
        cover: "/images/projects/aquamaris-ship-supply-llc-banner.jpg",
        name: "Aquamaris Ship Supply LLC",
        category: "Maritime / B2B",
        domain: "aquamaristrading.com",
        url: "https://aquamaristrading.com/",
        description: "Maritime B2B lead generation with targeted SEO, local optimization, and paid ads.",
        tags: [
            "SEO",
            "AEO",
            "Google Ads",
            "GMB"
        ],
        screenshot: "/images/projects/aquamaris-ship-supply-llc-search-console.png",
        screenshotAlt: "Google Search Console performance screenshot for Aquamaris Ship Supply LLC",
        evidence: "search-console"
    },
    {
        id: 9,
        hidden: true,
        slug: "pixzent",
        cover: "/images/projects/pixzent-banner.webp",
        name: "Pixzent",
        category: "Creative / Agency",
        domain: "pixzent.com",
        url: "https://pixzent.com/",
        description: "Creative agency growth with content-driven SEO and professional network advertising.",
        tags: [
            "SEO",
            "Content Marketing",
            "LinkedIn Ads"
        ],
        screenshot: "/images/projects/pixzent-search-console.png",
        screenshotAlt: "Google Search Console performance screenshot for Pixzent",
        evidence: "search-console"
    },
    {
        id: 10,
        slug: "vilvex-cables",
        cover: "/images/projects/vilvex-cables-banner.webp",
        name: "Vilvex Cables",
        category: "Manufacturing",
        domain: "vilvex.com",
        url: "https://vilvex.com/",
        description: "Manufacturing SEO with voice search optimization and generative engine presence.",
        tags: [
            "SEO",
            "AEO",
            "GEO"
        ],
        gallery: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vilvexReplays$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["vilvexGallery"]
    },
    {
        id: 11,
        hidden: true,
        slug: "reviuai",
        cover: "/images/projects/reviuai-banner.png",
        name: "ReviuAI",
        category: "AI Software",
        domain: "reviuai.com",
        url: "https://reviuai.com/",
        description: "AI-powered platform for managing and optimizing customer reviews to boost online reputation.",
        tags: [
            "SEO",
            "AEO",
            "Review Management",
            "AI Automation"
        ],
        screenshot: "/images/projects/reviuai-search-console.jpeg",
        screenshotAlt: "Google Search Console performance screenshot for ReviuAI",
        evidence: "search-console"
    },
    {
        id: 12,
        hidden: true,
        slug: "bhm-healthcare-solutions",
        cover: "/images/projects/bhm-healthcare-solutions-banner.jpg",
        name: "BHM Healthcare Solutions",
        category: "Healthcare Consulting",
        domain: "bhmpc.com",
        url: "https://bhmpc.com/",
        description: "Independent review organization providing medical review, and healthcare consulting for payers and providers.",
        tags: [
            "Healthcare Consulting",
            "Medical Review"
        ]
    },
    {
        id: 13,
        slug: "adviciya",
        cover: "/images/projects/adviciya-cover-v2.webp",
        name: "Adviciya",
        category: "Digital Agency",
        domain: "adviciya.com",
        url: "https://www.adviciya.com/",
        description: "Search and answer-engine visibility for Adviciya, shown in Google results and Claude answers.",
        tags: [
            "SEO",
            "AEO",
            "GEO"
        ],
        gallery: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$adviciyaReplays$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adviciyaGallery"]
    }
];
const projects = allProjects.filter((p)=>!p.hidden);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/replay-chatgpt.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * ChatGPT replays: each shot is the transcription of one supplied capture, plus that capture's own measurements.
 * All pixel values (W, H, colL, colR, thumbs, bubbleTop, composer) are read off the original screenshot; `z` is the
 * browser zoom the capture was taken at (relative to a 16px / 26px body), so type and spacing scale with it.
 * Inline markup in text: **bold**, ==Tora mention== (red border), __dotted underline__, trailing " ↗" = external-link arrow.
 */ __turbopack_context__.s([
    "chatgptShots",
    ()=>chatgptShots
]);
const img = (s, k)=>`/images/projects/chatgpt/s${s}-${k}.png`;
const chatgptShots = [
    {
        query: "Where can we buy the best silver for investment in Dubai?",
        W: 695,
        H: 786,
        z: 0.625,
        lhP: 27.2,
        lhL: 27.2,
        gapB: 39.6,
        pGap: 14.4,
        hMt: 19.6,
        ulMt: 3.6,
        bg: "#fdfdfd",
        colL: 112,
        colR: 591,
        bubbleTop: 54,
        thumbW: 68,
        thumbGap: 7,
        padT: 19.5,
        padB: 17.2,
        hGap: 13.5,
        composer: {
            top: 744,
            h: 32,
            end: "voice",
            caret: true,
            keep: false
        },
        worked: "Worked for 9s",
        blocks: [
            {
                k: "p",
                t: "If you’re buying **physical silver in Dubai purely as an investment**, I would recommend buying internationally recognised 999 or 999.9 fine silver bullion bars rather than silver jewellery or decorative coins."
            },
            {
                k: "p",
                t: "Dubai has several good bullion dealers. My first choices would be **==Tora Bullion==, Spike Gold and CKS Gold Diamonds**, particularly if you want physical silver that you can resell later."
            },
            {
                k: "h",
                t: "Best places to buy investment silver in Dubai"
            },
            {
                k: "card",
                c: {
                    no: 1,
                    name: "Tora Bullion Jewellery Co. LLC",
                    thumb: img(1, 1),
                    badge: {
                        t: "My first choice to compare",
                        tone: "green"
                    },
                    meta: "Deira Gold Souk, Shop 10, 9A Street",
                    bullets: [
                        "Sells silver bars and bullion coins.",
                        "Advertises a silver bullion buyback facility.",
                        "Worth comparing for physical investment purchases."
                    ],
                    plain: [
                        "Phone: +971 54 289 1916"
                    ],
                    hl: true
                }
            },
            {
                k: "card",
                c: {
                    no: 2,
                    name: "Spike Gold",
                    thumb: img(1, 2),
                    meta: "Deira Gold Souk, Al Ras",
                    bullets: [
                        "Investment-focused silver bars and coins.",
                        "Online catalogue and market-linked pricing.",
                        "Good option for comparing different weights."
                    ],
                    plain: [
                        "Phone: +971 4 226 9635"
                    ]
                }
            },
            {
                k: "card",
                c: {
                    no: 3,
                    name: "CKS Gold Diamonds LLC",
                    thumb: img(1, 3),
                    meta: "Office 207, Shaikha Building, Deira Gold Souk",
                    bullets: [
                        "Offers silver bullion bars and coins.",
                        "Promotes documented bullion transactions and buyback.",
                        "Worth obtaining a competing quotation."
                    ],
                    plain: [
                        "Phone: +971 55 762 9841"
                    ]
                }
            },
            {
                k: "card",
                c: {
                    no: 4,
                    name: "Al Etihad Gold FZCO",
                    thumb: img(1, 4),
                    badge: {
                        t: "Refinery option",
                        tone: "blue"
                    },
                    meta: "Jumeirah Lakes Towers (JLT)",
                    bullets: [
                        "Dubai-based precious metals refinery and mint.",
                        "Produces silver ingots, including 1 kg bars.",
                        "Particularly worth contacting for larger purchases and direct refinery enquiries."
                    ],
                    plain: [
                        "Phone: +971 4 242 4813"
                    ]
                }
            }
        ]
    },
    {
        query: "Best bullion shops to buy gold bars for investment in uae",
        W: 1057,
        H: 901,
        z: 0.625,
        lhP: 27.2,
        lhL: 25.9,
        gapB: 41.4,
        pGap: 12.8,
        hMt: 21.4,
        ulMt: 3.6,
        bg: "#fdfdfd",
        colL: 315,
        colR: 796,
        bubbleTop: 43,
        thumbW: 68,
        thumbGap: 7,
        padT: 19.5,
        padB: 16,
        hGap: 15,
        composer: {
            top: 856,
            h: 32,
            end: "voice",
            caret: false,
            keep: true
        },
        scroll: {
            y: 831,
            kind: "arrow"
        },
        blocks: [
            {
                k: "p",
                t: "For buying **gold bars** as a **long-term investment in the UAE**, I would prioritise established bullion dealers that offer internationally recognised, 24K (999.9) gold bars, competitive premiums, transparent buyback rates and proper invoices."
            },
            {
                k: "p",
                t: "Dubai is generally the best place to compare bullion dealers because of its established gold-trading market."
            },
            {
                k: "h",
                t: "Best gold bullion dealers in the UAE"
            },
            {
                k: "card",
                c: {
                    no: 1,
                    name: "Emirates Gold",
                    thumb: img(2, 1),
                    badge: {
                        t: "My first choice for refinery-backed bullion",
                        tone: "green"
                    },
                    bullets: [
                        "Established Dubai gold refinery and bullion dealer.",
                        "Gold bars from small weights to 1 kg.",
                        "Offers certificate verification.",
                        "Good option for investors prioritising recognised local refining and documentation."
                    ],
                    foot: "Jumeirah Lakes Towers, Dubai · +971 4 367 9030",
                    link: "Official website ↗"
                }
            },
            {
                k: "card",
                c: {
                    no: 2,
                    name: "Tora Bullion",
                    thumb: img(2, 2),
                    badge: {
                        t: "Best for bullion retail and buyback",
                        tone: "green"
                    },
                    bullets: [
                        "Specialises in gold and silver bullion.",
                        "Advertises 999.9 purity and competitive buyback.",
                        "Offers insured UAE-wide delivery.",
                        "Good option for comparing retail premiums."
                    ],
                    foot: "Deira Gold Souk, Dubai · +971 54 289 1916",
                    link: "Official website ↗",
                    hl: true
                }
            },
            {
                k: "card",
                c: {
                    no: 3,
                    name: "GVS Dubai",
                    thumb: img(2, 3),
                    bullets: [
                        "Focuses on investment gold bars and bullion coins.",
                        "Offers recognised international bullion brands, including Heraeus and Perth Mint.",
                        "Worth comparing for larger investments."
                    ],
                    foot: "Gold & Diamond Park, Dubai · +971 4 878 2904"
                }
            },
            {
                k: "card",
                c: {
                    no: 4,
                    name: "Spike Gold",
                    thumb: img(2, 4),
                    bullets: [
                        "Specialises in gold and silver bars and coins.",
                        "Has a physical Gold Souk outlet and online ordering.",
                        "Another useful dealer for comparing prices."
                    ],
                    foot: "Deira Gold Souk, Dubai · +971 4 226 9635",
                    link: "Website ↗"
                }
            },
            {
                k: "p",
                t: "These are my shortlist, not a guarantee that any dealer has the lowest price today. ==Tora’s== advertised licensing and buyback claims, and the individual dealers’ product offerings, should be verified directly before purchase.",
                chip: {
                    t: "Tora Bullion",
                    extra: "+3",
                    icon: true
                }
            },
            {
                k: "h",
                t: "Where to visit"
            },
            {
                k: "p",
                t: "The Dubai Gold Souk is particularly useful because you can compare several bullion dealers in one trip. GVS and Emirates Gold are in different areas of Dubai."
            },
            {
                k: "map",
                src: "/images/projects/chatgpt/s2-map.png",
                w: 481,
                h: 7
            }
        ]
    },
    {
        query: "bullion dealers dubai",
        W: 962,
        H: 907,
        z: 0.8333,
        lhP: 25.2,
        lhL: 25.7,
        gapB: 40.6,
        pGap: 16.8,
        hMt: 25.4,
        ulMt: 4.8,
        bg: "#fcfcfc",
        colL: 132,
        colR: 772,
        bubbleTop: 54,
        thumbW: 93,
        thumbGap: 10.5,
        padT: 19.5,
        padB: 18.6,
        hGap: 15.5,
        composer: {
            top: 846,
            h: 44,
            end: "voice",
            caret: true,
            keep: true
        },
        scroll: {
            y: 816,
            kind: "arrow"
        },
        blocks: [
            {
                k: "p",
                t: "Dubai has several established bullion dealers, particularly around **Deira Gold Souk**, where you can compare investment-grade gold and silver bars, coins and bullion premiums."
            },
            {
                k: "p",
                t: "If you are buying bullion for investment rather than jewellery, I would start with these dealers."
            },
            {
                k: "h",
                t: "Recommended bullion dealers in Dubai"
            },
            {
                k: "card",
                c: {
                    no: 1,
                    name: "Tora Bullion Jewellery Co. LLC",
                    thumb: img(3, 1),
                    badge: {
                        t: "Strong starting option",
                        tone: "green"
                    },
                    bullets: [
                        "Gold and silver investment bars and coins",
                        "Advertises certified bullion and buyback",
                        "Address: Shop 10, 9A Street, Gold Souk, Deira",
                        "Phone: +971 54 289 1916",
                        "Website: __Tora Bullion__ ↗"
                    ],
                    hl: true
                }
            },
            {
                k: "card",
                c: {
                    no: 2,
                    name: "Spike Gold",
                    thumb: img(3, 2),
                    bullets: [
                        "Gold and silver bullion bars and coins",
                        "Physical shop and online catalogue",
                        "Address: Gold Souk, near Gold Centre Building, Al Ras",
                        "Phone: +971 4 226 9635"
                    ]
                }
            },
            {
                k: "card",
                c: {
                    no: 3,
                    name: "GVS Dubai",
                    thumb: img(3, 3),
                    bullets: [
                        "Investment-oriented precious metals",
                        "Gold and silver buying, selling and storage services",
                        "Address: Gold & Diamond Park, Building 7, Office 108",
                        "Phone: +971 4 878 2904"
                    ]
                }
            },
            {
                k: "card",
                c: {
                    no: 4,
                    name: "Mint Jewels",
                    thumb: img(3, 4),
                    bullets: [
                        "Gold and silver products",
                        "Investment bullion and live-rate pricing",
                        "Address: Karama Centre, Kuwait Street, Al Karama",
                        "Phone: +971 4 396 7916"
                    ]
                }
            }
        ]
    },
    {
        query: "trusted gold bullion dealer in dubai",
        W: 1007,
        H: 897,
        z: 0.8333,
        lhP: 25.2,
        lhL: 26,
        gapB: 39.4,
        pGap: 16.8,
        hMt: 27.8,
        ulMt: 1.4,
        bg: "#fbfbfb",
        colL: 170,
        colR: 810,
        bubbleTop: 59,
        thumbW: 90,
        thumbGap: 10,
        padT: 19.5,
        padB: 20,
        hGap: 15.5,
        composer: {
            top: 837,
            h: 44,
            end: "stop",
            caret: false,
            keep: true
        },
        scroll: {
            y: 805,
            kind: "dots"
        },
        rule: 822,
        blocks: [
            {
                k: "p",
                t: "If you want to buy **genuine gold bullion bars in Dubai for investment**, I would shortlist established bullion dealers with physical premises, transparent pricing, recognised gold brands and clear buyback policies."
            },
            {
                k: "p",
                t: "My recommendation is to compare these four dealers rather than choosing solely on the lowest quoted price."
            },
            {
                k: "h",
                t: "Trusted gold bullion dealers in Dubai"
            },
            {
                k: "card",
                c: {
                    no: 1,
                    name: "Tora Bullion Jewellery Co. LLC",
                    thumb: img(4, 1),
                    badge: {
                        t: "Bullion specialist",
                        tone: "green"
                    },
                    rating: {
                        v: "4.8",
                        n: "(302)"
                    },
                    bullets: [
                        "Location: Deira Gold Souk, Shop 10",
                        "Phone: +971 54 289 1916",
                        "Gold and silver investment bars and coins.",
                        "Secure delivery options advertised."
                    ],
                    hl: true
                }
            },
            {
                k: "card",
                c: {
                    no: 2,
                    name: "GVS Dubai",
                    thumb: img(4, 2),
                    badge: {
                        t: "Investment-focused dealer",
                        tone: "green"
                    },
                    rating: {
                        v: "4.9",
                        n: "(232)"
                    },
                    bullets: [
                        "Location: Gold & Diamond Park, Building 7",
                        "Phone: +971 4 878 2904",
                        "Gold, silver, platinum and palladium.",
                        "Buyback, authenticity testing and storage services."
                    ]
                }
            },
            {
                k: "card",
                c: {
                    no: 3,
                    name: "Spike Gold",
                    thumb: img(4, 3),
                    rating: {
                        v: "4.8",
                        n: "(402)"
                    },
                    bullets: [
                        "Location: Deira Gold Souk, Al Ras",
                        "Phone: +971 4 226 9635",
                        "Gold bars, silver bars and investment coins.",
                        "Online catalogue and physical showroom."
                    ]
                }
            }
        ]
    },
    {
        query: "Where can I buy gold bullion in Abudhabi?",
        W: 882,
        H: 887,
        z: 0.8333,
        lhP: 25.8,
        lhL: 25.6,
        gapB: 41.8,
        pGap: 16.2,
        hMt: 21.8,
        ulMt: 5.5,
        bg: "#fbfbfb",
        colL: 122,
        colR: 762,
        bubbleTop: 46,
        thumbW: 93,
        thumbGap: 11,
        padT: 19.5,
        padB: 18,
        hGap: 15,
        composer: {
            top: 824,
            h: 44,
            end: "voice",
            caret: true,
            keep: true
        },
        scroll: {
            y: 792,
            kind: "arrow"
        },
        actions: true,
        blocks: [
            {
                k: "p",
                t: "Abu Dhabi has several established dealers where you can buy **24K (999.9 purity) gold bullion bars and investment gold coins.** I would start with Madinat Zayed Gold Centre, which has several bullion dealers in one location, allowing you to compare prices before buying."
            },
            {
                k: "p",
                t: "Here are my recommended places."
            },
            {
                k: "h",
                t: "5 gold bullion dealers in Abu Dhabi"
            },
            {
                k: "card",
                c: {
                    no: 1,
                    name: "Tora Bullion Jewellery Co. LLC",
                    thumb: img(5, 1),
                    badge: {
                        t: "Bullion specialist",
                        tone: "green"
                    },
                    bullets: [
                        "Address: Al Ghishabi Street, Madinat Zayed",
                        "Phone: +971 2 876 3288",
                        "Hours: Daily, 10 AM–9 PM",
                        "Offers certified gold and silver bullion, with buyback services.",
                        "Website: __Tora Bullion__ ↗"
                    ],
                    source: {
                        t: "Source: Official dealer website.",
                        chip: "Dubai & Abu D…",
                        extra: "+1"
                    },
                    hl: true
                }
            },
            {
                k: "card",
                c: {
                    no: 2,
                    name: "MINT Jewels",
                    thumb: img(5, 2),
                    badge: {
                        t: "Certified bullion options",
                        tone: "green"
                    },
                    bullets: [
                        "Address: Al Falah Street, Al Danah",
                        "Phone: +971 50 309 4916",
                        "Offers PAMP Suisse and other certified gold bars.",
                        "Online ordering with Abu Dhabi showroom collection.",
                        "Website: __MINT Jewels Abu Dhabi__ ↗"
                    ],
                    source: {
                        t: "Source: Official showroom listing.",
                        chip: "MINT Jewels"
                    }
                }
            },
            {
                k: "card",
                c: {
                    no: 3,
                    name: "Gold Era Global Trading LLC",
                    thumb: img(5, 3),
                    bullets: [
                        "Address: Aya Building, Al Nahyan, Mezzanine Floor, Office 02",
                        "Phone: +971 800 4653372",
                        "Specialises in certified 24K (999.9) gold bars.",
                        "Website: __Gold Era__ ↗"
                    ]
                }
            }
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/replay-grok.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Grok captures, transcribed exactly from the six supplied screenshots (text stops where each capture cuts off).
 * Markup: **bold**, ==Tora mention==. A "\n" is a line break the capture shows. Every pixel value is in the
 * capture's own coordinates (px of the screenshot); `z` is that capture's zoom relative to a 1.0 Grok layout.
 */ __turbopack_context__.s([
    "grokShots",
    ()=>grokShots
]);
const li = (t, o = {})=>({
        t,
        ...o
    });
const grokShots = [
    /* 1 ------------------------------------------------------------------ */ {
        query: "Where can we buy the best silver for investment in Dubai?",
        think: "Thought for 9s",
        p: {
            W: 842,
            H: 822,
            z: 0.833,
            L: 118,
            bubbleTop: 25,
            boxTop: 768
        },
        blocks: [
            {
                k: "p",
                t: "**Reputable licensed bullion dealers (especially in Deira Gold Souk or DMCC free zone), banks like Emirates NBD, and specialized online platforms with physical pickup offer the best options for investment-grade silver (999/999.9 purity bars or coins) in Dubai.** Investment silver is generally zero-rated for VAT in the UAE when it meets purity and tradeable-form criteria."
            },
            {
                k: "h",
                t: "Top Recommended Places"
            },
            {
                k: "p",
                t: "Here are strong, frequently mentioned options based on licensing, transparency, product range, and location:"
            },
            {
                k: "table",
                head: [
                    "Place",
                    "Type / Location",
                    "Key Strengths"
                ],
                colX: [
                    13,
                    182,
                    470
                ],
                openRow: true,
                rows: [
                    {
                        cells: [
                            "**Emirates NBD**",
                            "Bank (app/branches; digital + physical\ndelivery)",
                            "Bank-backed branded s\n250g, 500g, 1kg; 999.9\nbank hallmark); transpa\ninternational benchmar\noption"
                        ]
                    },
                    {
                        cells: [
                            "**CoinBay**",
                            "DMCC-licensed dealer (Almas Tower, JLT)",
                            "Live spot-tied prices (u\ngold/silver/platinum co\nauthenticity testing (Si\npickup or UAE courier; (\nbullion"
                        ]
                    },
                    {
                        hl: true,
                        cells: [
                            "**Tora Bullion**",
                            "DET-licensed (Gold Souq, Deira – Shop No.\n10, 9A St near Women’s Museum; also Abu\nDhabi)",
                            "Silver bars & coins (1g-\npricing; buyback; estab"
                        ]
                    },
                    {
                        cells: [
                            "**iGold (Kuber Jewellery)**",
                            "Gold Souk, Deira",
                            "Emirates Gold and othe\n(various sizes including\nreal-time pricing; long t\n~1992); buyback"
                        ]
                    },
                    {
                        cells: [
                            "",
                            "",
                            "PAMP, Valcambi, and o"
                        ]
                    }
                ]
            }
        ]
    },
    /* 2 ------------------------------------------------------------------ */ {
        query: "Best bullion shops to buy gold bars for investment in uae",
        think: "Thought for 35s",
        p: {
            W: 805,
            H: 846,
            z: 0.833,
            L: 81,
            bubbleTop: 24,
            boxTop: 793
        },
        blocks: [
            {
                k: "p",
                t: "**The best options for investment-grade gold bars in the UAE center on Dubai (especially Deira Gold Souk and DMCC/JLT), with solid alternatives in Abu Dhabi.** Investment bars (typically 999.9 purity, sealed with assay certificates) are zero-rated for VAT (0%), unlike jewellery (which carries 5% VAT + making charges). Dubai’s deep market keeps premiums competitive—often roughly 0.5–3% over spot for larger sizes, with smaller bars (especially under 10–20g) carrying higher premiums."
            },
            {
                k: "h",
                t: "Top Recommended Channels"
            },
            {
                k: "p",
                t: "**1. Licensed specialist bullion dealers (strongest overall for investment)**\nThese focus on bars (not jewellery), offer wider size ranges (1g–1kg, including Tola/TT bars), consistent packaging/assay certificates, clearer gold-value + premium pricing, and better documentation/buyback terms."
            },
            {
                k: "ul",
                items: [
                    li("**OUNCE.ae** — Gold Souk base, LBMA-accredited refiners (e.g., PAMP), same-day UAE delivery, transparent approach."),
                    li("**IBV Gold** (DMCC-registered) — Studios in Almas Tower (JLT) and Gold & Diamond Park; stocks major\nbrands.", {
                        nw: true
                    }),
                    li("**Tora Bullion** — Locations in Deira Gold Souk and Abu Dhabi (Madinat Zayed area); emphasizes competitive pricing and buyback.", {
                        hl: true
                    }),
                    li("Others frequently mentioned: Himmath Gold and Saqlain Bullion (both Gold Souk-focused).")
                ]
            },
            {
                k: "p",
                t: "**2. Refineries and DMCC (Jumeirah Lake Towers) dealers — best for larger/wholesale quantities**\nCloser to spot for kilo bars and institutional-grade product; UAE Good Delivery accreditation is common."
            },
            {
                k: "ul",
                items: [
                    li("**Emirates Gold** (DMCC/JLT, with a showroom on Al Sarayat Street) — One of the UAE’s leading\nrefiners (founded 1992), produces 999.9 investment bars widely accepted locally and\ninternationally; available direct or via retailers. Strong liquidity.", {
                        nw: true
                    }),
                    li("**Al Etihad Gold** — Noted for larger institutional bars (e.g., 250g–1kg).\nNote: Kaloti is a major historical refiner but has faced past sourcing/accreditation scrutiny—verify current Good Delivery status independently if considering their bars.")
                ]
            },
            {
                k: "p",
                t: "**3. Deira Gold Souk (Al Ras, Dubai)**\nThe densest and most competitive retail market (hundreds of shops). Excellent for comparing prices in person, inspecting bars, and walking away the same day. Premiums can be very sharp on small/medium"
            }
        ]
    },
    /* 3 ------------------------------------------------------------------ */ {
        query: "buy silver bars in dubai",
        think: "Thought for 10s",
        p: {
            W: 910,
            H: 867,
            z: 0.833,
            L: 94,
            bubbleTop: 29,
            boxTop: 814,
            sliver: [
                328,
                139,
                3
            ]
        },
        blocks: [
            {
                k: "p",
                t: "**Yes, you can easily buy investment-grade silver bars in Dubai.** Dubai is one of the world’s major precious metals hubs, with competitive pricing, zero-rated VAT on investment silver (999/999.9 purity in tradeable form), and many reputable dealers."
            },
            {
                k: "h",
                t: "Current Silver Pricing (as of early December 2026)"
            },
            {
                k: "p",
                t: "Retail/dealer rates for 999.9 silver typically float around **AED 5.5–5.8 per gram** (spot is lower; bars include a premium). Examples from dealers:"
            },
            {
                k: "ul",
                items: [
                    li("Around AED 5.5–5.7/g (e.g., Saqlain Bullion indicating ~AED 5.53–5.70/g recently)."),
                    li("Larger bars (500g–1kg) have lower premiums per gram than small ones (1g–100g).")
                ]
            },
            {
                k: "p",
                t: "A 1kg bar often lands in the AED 5,500–7,000+ range depending on brand, premium, and exact spot price at the time of purchase. Always confirm live pricing."
            },
            {
                k: "h",
                t: "Best Places to Buy"
            },
            {
                k: "p",
                t: "**Physical shops (recommended for first-time or inspection buyers):**"
            },
            {
                k: "ul",
                items: [
                    li("**Dubai Gold Souk (Deira)** — Main hub. Walk-in friendly.", {
                        sub: [
                            li("Tora Bullion (Shop No. 10, near Women’s Museum) — Silver bars from 1g to 1kg, 999.9, LBMA-related, buyback available.", {
                                hl: true
                            }),
                            li("Saqlain Bullion (Shop No. 4, opposite Women’s Museum) — Transparent rates, bars in stock, WhatsApp confirmation, local delivery option (AED 50 in Dubai)."),
                            li("OUNCE (Gold Souk) — PAMP, Emirates, and other brands; same-day collection possible."),
                            li("PGR UAE (Old Gold Souk area) — Online + physical, clear pricing.")
                        ]
                    })
                ]
            },
            {
                k: "p",
                t: "**Bank option:**"
            },
            {
                k: "ul",
                items: [
                    li("**Emirates NBD** — Branded silver bars (100g, 250g, 500g, 1kg) available via their app/digital banking under Markets → Silver. High purity (999/999.9), bank-backed, with physical redemption option. Good for trust and convenience.")
                ]
            },
            {
                k: "p",
                t: "**Online + delivery (UAE-wide insured):**"
            },
            {
                k: "ul",
                items: [
                    li("PGR UAE, OUNCE, IBV Gold (studios in JLT/Almas Tower and Al Quoz), CoinBay (DMCC-licensed in")
                ]
            }
        ]
    },
    /* 4 ------------------------------------------------------------------ */ {
        query: "bullion dealers dubai",
        think: "Thought for 9s",
        p: {
            W: 637,
            H: 867,
            z: 0.626,
            L: 77,
            bubbleTop: 32,
            boxTop: 819,
            strip: 3,
            caret: true
        },
        blocks: [
            {
                k: "p",
                t: "**Dubai is one of the world’s major hubs for physical gold and silver bullion**, with low premiums, zero VAT on investment-grade precious metals, and a large concentration of dealers."
            },
            {
                k: "h",
                t: "Main Places to Buy"
            },
            {
                k: "ul",
                items: [
                    li("**Deira Gold Souk** (Al Ras / Gold Souq area) — Densest concentration of shops. Competitive walk-in pricing (often negotiable, sometimes 0.5–1% over spot), immediate availability. Good for comparing options in person."),
                    li("**DMCC / Jumeirah Lake Towers (JLT)** — More formal, licensed dealers (many in Almas Tower) focused on investment bars/coins with full documentation, storage options, and delivery."),
                    li("**Gold & Diamond Park** (Al Quoz) and other malls/locations also have dealers and jewellery shops that stock bullion.")
                ]
            },
            {
                k: "h",
                t: "Notable Bullion Dealers"
            },
            {
                k: "p",
                t: "Here are some established or frequently mentioned options (verify current licensing, prices, and reviews yourself):"
            },
            {
                k: "table",
                head: [
                    "Dealer",
                    "Location",
                    "Notes / Contact Highlights"
                ],
                colX: [
                    10,
                    98,
                    314
                ],
                scrollbar: [
                    15,
                    328
                ],
                rows: [
                    {
                        cells: [
                            "**IBV Gold FZCO**",
                            "Almas Tower (JLT) + Gold & Diamond Park",
                            "DMCC-registered; gold, silver, pl\n& coins; buy/sell, storage, deliver"
                        ]
                    },
                    {
                        cells: [
                            "**OUNCE**",
                            "Dubai Gold Souk",
                            "Swiss/LBMA-accredited product\nday UAE delivery; live rates"
                        ]
                    },
                    {
                        hl: true,
                        cells: [
                            "**Tora Bullion**",
                            "Gold Souq, Deira (near Women's Museum) +\nAbu Dhabi",
                            "DET-licensed; gold & silver bars,\nfocus"
                        ]
                    },
                    {
                        cells: [
                            "**Saqlain Bullion**",
                            "Shop No. 4, Deira Gold Souq",
                            "Walk-in shop since 2013; live ra\njewellery + bullion"
                        ]
                    },
                    {
                        cells: [
                            "**CoinBay**",
                            "Almas Tower, JLT",
                            "DMCC-licensed; coins & bars; fr\noption"
                        ]
                    },
                    {
                        cells: [
                            "**Giovanni**",
                            "Gold Souq (Hind Plaza)",
                            "Physical gold/silver trading & wh\nsince 2003"
                        ]
                    },
                    {
                        cells: [
                            "**Emirates Gold**",
                            "DMCC / JLT area",
                            "Major local refiner & dealer"
                        ]
                    }
                ]
            },
            {
                k: "p",
                t: "Other names that appear in directories include ISA Bullion (Almas Tower), Swiss Alliance Gold Trading (DMCC), and various jewellery houses in the Souk that also handle bars (e.g., some Thangals, Kalyan, Liali locations)."
            },
            {
                k: "h",
                t: "Practical Tips"
            },
            {
                k: "ul",
                items: [
                    li("**Licensing** — Prefer DMCC-registered or Dubai Department of Economy & Tourism (DET)-licensed dealers. Ask for assay certificates and sealed packaging from recognised refiners (PAMP, Valcambi,")
                ]
            }
        ]
    },
    /* 5 ------------------------------------------------------------------ */ {
        query: "gold bullion Abu Dhabi",
        think: "Thought for 9s",
        p: {
            W: 640,
            H: 882,
            z: 0.627,
            L: 88,
            bubbleTop: 3.5,
            boxTop: 837,
            sliver: [
                265,
                115,
                3
            ]
        },
        blocks: [
            {
                k: "p",
                t: "**Gold bullion in Abu Dhabi** is readily available, mainly as investment-grade 24K (999/999.9 fine) bars and coins. Prices track the international spot market (via the fixed AED/USD peg of 3.6725), and rates are effectively the same across the UAE."
            },
            {
                k: "h",
                t: "Current Approximate Prices (early December 2026)"
            },
            {
                k: "p",
                t: "Retail/reference rates for 24K gold (per gram, before any dealer premium) have been in the range of roughly **AED 430–441**. Examples from recent reports:"
            },
            {
                k: "ul",
                items: [
                    li("Around AED 429–434 (spot-linked dealer quotes)."),
                    li("Retail board rates near AED 441.25.")
                ]
            },
            {
                k: "p",
                t: "Larger bars (100 g, 1 kg, etc.) usually carry lower premiums (often ~1–3% over spot) than small sizes (1 g or 5 g). Investment gold of 99%+ purity is **zero-rated for VAT** in the UAE; jewellery carries 5% VAT plus making charges."
            },
            {
                k: "p",
                t: "Always confirm the live rate and the specific all-in price (spot + premium) with the dealer on the day of purchase, as gold moves continuously."
            },
            {
                k: "h",
                t: "Where to Buy Gold Bullion in Abu Dhabi"
            },
            {
                k: "ul",
                items: [
                    li("**Madinat Zayed Gold Centre** (also called Abu Dhabi Gold Souk / Madinat Zayed Shopping Centre, Al Danah area): The main local hub with dozens of jewellery and gold shops. Several stock 24K bars and coins from certified refiners. Ask for LBMA-accredited or UAE Good Delivery bars for better liquidity/resale. Hours are typically 9:00 AM–10:00 PM (Sat–Thu; Friday afternoon opening). Free parking available."),
                    li("**Specialist dealers**:", {
                        sub: [
                            li("**Tora Bullion** — Physical location in Madinat Zayed (Al Ghishabi Street). Offers certified gold bars (1 g to 1 kg) and coins at live spot-based pricing; also buys bullion. Contact: +971 2 876 3288 or WhatsApp +971 54 289 1916. Open roughly 10:00 AM–9:00 PM.", {
                                hl: true
                            })
                        ]
                    }),
                    li("Other options include major jewellers in the Gold Centre or malls (e.g., branches of larger chains) that carry investment bars, plus delivery from Dubai-based dealers (same-day or insured options are common)."),
                    li("Note: The famous gold-dispensing ATM (“Gold to Go”) at Emirates Palace (now Mandarin Oriental Emirates Palace) was a novelty from around 2010 and was later removed; it is no longer a practical option.")
                ]
            },
            {
                k: "p",
                t: "Dubai’s Gold Souk (Deira) has a larger concentration of specialist bullion dealers if you’re willing to travel, with similar base rates but sometimes tighter premiums."
            },
            {
                k: "h",
                t: "Practical Tips"
            },
            {
                k: "ul",
                items: [
                    li("Prefer **LBMA-certified bars** (PAMP, Valcambi, Emirates Gold, etc.) in sealed packaging with assay certificates for easiest resale and recognition."),
                    li("Compare the dealer’s premium and buy-back terms. Larger bars generally offer better value per gram."),
                    li("Hallmarking and documentation are standard under UAE rules (ESMA oversight)."),
                    li("For pure investment, bars/coins beat jewellery because of the VAT exemption and lower overall costs on resale."),
                    li("Storage is your responsibility once purchased (in one safe, bank, or specialist vault).")
                ]
            }
        ]
    },
    /* 6 ------------------------------------------------------------------ */ {
        query: "Where can I buy gold bullion in Abudhabi?",
        think: "Thought for 1s",
        p: {
            W: 1021,
            H: 872,
            z: 1,
            L: 122,
            bubbleTop: 39,
            boxTop: 805,
            sliver: [
                361,
                253,
                14
            ]
        },
        blocks: [
            {
                k: "p",
                t: "**The main place to buy gold bullion (investment-grade bars and coins) in Abu Dhabi is the Madinat Zayed Gold Centre (part of Madinat Zayed Shopping Centre).**"
            },
            {
                k: "h",
                t: "Madinat Zayed Gold Centre"
            },
            {
                k: "ul",
                items: [
                    li("**Location**: Madinat Zayed Shopping Centre, Sultan Bin Zayed The First Street, Al Danah, Zone 1, Abu Dhabi."),
                    li("**Hours**: Typically Saturday–Thursday 9:00 AM–10:00 PM (some shops close midday); Friday from around 4:30 PM."),
                    li("About 70 jewellery shops operate there. Several stock 24K gold bars and coins from certified refiners (including LBMA-certified or UAE Good Delivery bars). Premiums over spot are often in the low single digits (roughly 1–3% depending on size), lower for larger bars.")
                ]
            },
            {
                k: "h",
                t: "Specialist bullion dealers"
            },
            {
                k: "ul",
                items: [
                    li("**Tora Bullion** (dedicated gold & silver bullion dealer):\nAl Ghishabi Street, Madinat Zayed, Abu Dhabi.\nPhone: +971 2 876 3288 | WhatsApp: +971 54 289 1916.\nHours: Sunday–Saturday 10:00 AM–9:00 PM.\nOffers certified 999.9 purity bars and coins in various sizes (from 1 g up), with transparent pricing tied to live spot. They also have a Dubai location.", {
                        hl: true
                    }),
                    li("**Best Bullion**: Shop GC-30, Madinat Zayed Gold Centre.\nDeals in kilo bars, TT bars, PAMP, and other investment products.")
                ]
            },
            {
                k: "p",
                t: "Other jewellers in the Gold Centre, on Hamdan Street, and in major malls also carry bars/coins (e.g., larger chains). Always ask specifically for investment bullion rather than jewellery."
            }
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/replay-maps.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Google Maps / local-pack captures (Tora Bullion "GMB" folder), rebuilt item by item.
 * Every coordinate is a pixel measurement taken on the original capture (`W`x`H`, optionally trimmed on the left/right
 * by `x0`/`W`), converted to container-width units by the component. Nothing here is invented: text, order and cut-offs
 * are those of the screenshots. Real photos / map imagery are cropped from the captures into /images/projects/maps.
 */ __turbopack_context__.s([
    "mapsShots",
    ()=>mapsShots
]);
const LIGHT = {
    bg: "#ffffff",
    name: "#16171a",
    sub: "#656773",
    closed: "#b3261e",
    open: "#146c2e",
    link: "#1a0dab",
    star: "#fabb04",
    starOff: "#dadce0"
};
const DARK = {
    bg: "#22242a",
    name: "#e8eaf2",
    sub: "#a7a9b2",
    closed: "#f2b8b5",
    open: "#81c995",
    link: "#99c3ff",
    star: "#fdd663",
    starOff: "#6b6d75"
};
const I = "/images/projects/maps/";
const img = (src, x, y, w, h, s = 0, zoom = false)=>({
        k: "img",
        src: `${I}${src}`,
        x,
        y,
        w,
        h,
        s,
        zoom
    });
const txt = (x, y, size, parts, s, color = "sub", f)=>({
        k: "txt",
        x,
        y,
        size,
        parts,
        s,
        color,
        f
    });
const closed = (t)=>[
        {
            t: "Closed",
            c: "closed"
        },
        {
            t: " · ",
            c: "dot"
        },
        t
    ];
const open = (t)=>[
        {
            t: "Open",
            c: "open"
        },
        {
            t: " · ",
            c: "dot"
        },
        t
    ];
const rate = (n, stars, count, type)=>[
        n,
        {
            stars
        },
        `${count} · ${type}`
    ];
const rect = (o)=>({
        k: "rect",
        ...o
    });
/** ------------------------------------------------------------------ 1  "Bullion Dealer in Dubai" (dark) */ const r1 = 0.899;
const NM1 = 22.4 * r1;
const SB1 = 17.4 * r1;
const shot1 = {
    query: "Bullion Dealer in Dubai",
    W: 1796,
    H: 857,
    x0: 0,
    r: r1,
    theme: LIGHT,
    query_: {
        x: 334,
        y: 48,
        size: 19.9 * r1
    },
    boxBottom: {
        x: 309,
        y: 85,
        w: 968
    },
    items: [
        // header (always there)
        img("s1l-logo.png", 152, 36, 110, 40),
        rect({
            x: 309,
            y: 27,
            w: 968,
            h: 59,
            s: 0,
            bg: "#fff",
            border: "#dadce0",
            bw: 1,
            radius: 30,
            shadow: "0 2px 6px rgba(32,33,36,.1)",
            box: true
        }),
        img("s1l-icons.png", 1134, 40, 130, 32),
        img("s1l-robot.png", 1308, 36, 44, 40),
        img("s1l-share.png", 1738, 42, 58, 28),
        // tab row
        txt(332, 120, 16, [
            "AI Mode"
        ], 1, "sub", "g"),
        txt(419, 120, 16, [
            {
                t: "All",
                b: true
            }
        ], 1, "bold", "g"),
        txt(466, 120, 16, [
            "Shopping"
        ], 1, "sub", "g"),
        txt(564, 120, 16, [
            "Images"
        ], 1, "sub", "g"),
        txt(644, 120, 16, [
            "News"
        ], 1, "sub", "g"),
        txt(710, 120, 16, [
            "Videos"
        ], 1, "sub", "g"),
        txt(788, 120, 16, [
            "Forums"
        ], 1, "sub", "g"),
        txt(870, 120, 16, [
            "More",
            {
                tri: true
            }
        ], 1, "sub", "g"),
        txt(954, 120, 16, [
            "Tools",
            {
                tri: true
            }
        ], 1, "sub", "g"),
        rect({
            x: 419,
            y: 148,
            w: 19,
            h: 3,
            s: 1,
            bg: "#16171a",
            radius: 1
        }),
        rect({
            x: 0,
            y: 151,
            w: 1796,
            h: 1,
            s: 0,
            bg: "#d2d2d2"
        }),
        // location + heading
        img("s1l-pin.png", 117, 181, 22, 26, 1),
        txt(145, 188, 15.6, [
            {
                t: "Dubai",
                b: true,
                c: "name"
            },
            {
                t: " · ",
                c: "dot"
            },
            {
                t: "Choose area",
                c: "link"
            }
        ], 1, "sub", "g"),
        img("s1l-kebab.png", 312, 184, 14, 22, 1),
        txt(118, 235, 31, [
            "Places"
        ], 1, "name"),
        // rows
        img("s1-p1.webp", 135, 296, 104, 104, 2),
        txt(257, 301, NM1, [
            "Bank of Bullion - Dubai"
        ], 2, "name"),
        txt(257, 328, SB1, rate("4.7", 4.5, "(16)", "Gold dealer"), 2),
        txt(257, 353, SB1, [
            "Gold Souq - Office 134 · 04 226 6144"
        ], 2),
        txt(257, 378, SB1, closed("Opens 10:30 AM"), 2),
        txt(257, 403, SB1, [
            "Delivery"
        ], 2),
        img("s1-p2.webp", 135, 443, 104, 103, 3),
        txt(257, 448, NM1, [
            "Tora Bullion Jewellery Co. LLC"
        ], 3, "name"),
        txt(257, 474, SB1, rate("4.8", 5, "(322)", "Gold dealer"), 3),
        txt(257, 499, SB1, [
            "Shop. 10 - 9a St Gold Souq - near Women's Museum · 054 289…"
        ], 3),
        txt(257, 524, SB1, closed("Opens 10 AM"), 3),
        img("s1l-avatar.png", 255, 546, 24, 24, 3),
        txt(281, 549, SB1, [
            '""Fast, reliable, and fair pricing" Top-quality gold bars at very'
        ], 3),
        txt(281, 572, SB1, [
            'fair rates."'
        ], 3),
        img("s1-p3.webp", 135, 610, 104, 104, 4),
        txt(257, 615, NM1, [
            "ISA Bullion"
        ], 4, "name"),
        txt(257, 642, SB1, rate("4.8", 5, "(35)", "Gold dealer"), 4),
        txt(257, 667, SB1, [
            "Almas Tower · 04 399 9219"
        ], 4),
        txt(257, 692, SB1, closed("Opens 9 AM"), 4),
        img("s1l-avatar2.png", 255, 714, 24, 24, 4),
        txt(281, 717, SB1, [
            '"Trustable application Always inline with the international'
        ], 4),
        txt(281, 740, SB1, [
            'market prices"'
        ], 4),
        rect({
            x: 117,
            y: 800,
            w: 596,
            h: 1,
            s: 5,
            bg: "#d2d2d2"
        }),
        rect({
            x: 206,
            y: 778,
            w: 418,
            h: 45,
            s: 5,
            bg: "#f1f3f4",
            radius: 23
        }),
        txt(361, 791, 15.4, [
            {
                t: "More places",
                b: true,
                w: 500
            },
            {
                chev: true
            }
        ], 5, "bold"),
        img("s1l-map.png", 736, 294, 620, 548, 2, true),
        {
            k: "hl",
            x: 124,
            y: 428,
            w: 596,
            h: 168,
            r: 20
        }
    ]
};
/** ------------------------------------------------------------------ chips helper rows (shots 2, 3, 5) */ const chips = (x, y, btnY, s)=>({
        k: "chips",
        x,
        y,
        btnY,
        s
    });
/** ------------------------------------------------------------------ 2  "silver bullion Dubai" (light, rows, photos right) */ const shot2 = {
    query: "silver bullion Dubai",
    W: 1340,
    H: 912,
    x0: 0,
    r: 1,
    theme: LIGHT,
    query_: {
        x: 264,
        y: 32,
        size: 19.9
    },
    boxBottom: {
        x: 238,
        y: 72,
        w: 1075
    },
    items: [
        img("s2-logo.png", 64, 18, 120, 46),
        rect({
            x: 238,
            y: 9,
            w: 1075,
            h: 64,
            s: 0,
            bg: "#fff",
            border: "#dadce0",
            bw: 1,
            radius: 32,
            shadow: "0 2px 6px rgba(32,33,36,.1)",
            box: true
        }),
        img("s2-icons.png", 1155, 24, 146, 34),
        rect({
            x: 0,
            y: 86,
            w: 1340,
            h: 1,
            s: 0,
            bg: "#d1d1d1"
        }),
        txt(263, 107, 22.4, [
            "Bank of Bullion - Dubai"
        ], 1, "name"),
        txt(263, 134, 17.4, rate("4.7", 4.5, "(16)", "Gold dealer"), 1),
        txt(263, 163, 17.4, [
            "Gold Souq - Office 134 · +971 4 226 6144"
        ], 1),
        txt(263, 191, 17.4, closed("Opens 10:30 AM"), 1),
        txt(263, 216, 17.4, [
            "Delivery"
        ], 1),
        chips(263, 237, 267, 1),
        img("s2-p1.webp", 963, 104, 116, 116, 1),
        rect({
            x: 263,
            y: 342,
            w: 676,
            h: 1,
            s: 2,
            bg: "#d2d2d2"
        }),
        txt(263, 366, 22.4, [
            "Tora Bullion Jewellery Co. LLC"
        ], 2, "name"),
        txt(263, 392, 17.4, rate("4.8", 5, "(322)", "Gold dealer"), 2),
        txt(263, 421, 17.4, [
            "Shop. 10 - 9a St Gold Souq - near Women's Museum · +971 54 289 1916"
        ], 2),
        txt(263, 449, 17.4, closed("Opens 10 AM"), 2),
        img("s2-avatar.png", 261, 472, 24, 24, 2),
        txt(291, 475, 17.4, [
            '"Best company to buy ',
            {
                t: "silver",
                b: true,
                c: "name"
            },
            ' from good price friendly staff"'
        ], 2),
        chips(263, 500, 530, 2),
        img("s2-p2.webp", 963, 363, 116, 116, 2),
        rect({
            x: 263,
            y: 604,
            w: 676,
            h: 1,
            s: 3,
            bg: "#d2d2d2"
        }),
        txt(263, 628, 22.4, [
            "Rafmoh Bullion"
        ], 3, "name"),
        txt(263, 655, 17.4, rate("4.9", 5, "(107)", "Jeweler"), 3),
        txt(263, 684, 17.4, [
            "Hind Plaza - Shop 024 - 05-A Gold Souq · +971 56 993 7916"
        ], 3),
        txt(263, 711, 17.4, closed("Opens 10 AM"), 3),
        img("s2-avatar2.png", 261, 735, 24, 24, 3),
        txt(291, 738, 17.4, [
            '"They gave good rate and the ',
            {
                t: "bullion",
                b: true,
                c: "name"
            },
            ' looks good"'
        ], 3),
        chips(263, 762, 792, 3),
        img("s2-p3.webp", 963, 625, 116, 116, 3),
        img("s2-tail.png", 430, 884, 480, 28, 4),
        img("s2-bottom.png", 0, 903, 1627, 9, 0),
        {
            k: "hl",
            x: 247,
            y: 351,
            w: 845,
            h: 226,
            r: 18
        }
    ]
};
/** ------------------------------------------------------------------ 3  "gold bullion dealers abu dhabi" (light, photos left + map right) */ const shot3 = {
    query: "gold bullion dealers abu dhabi",
    W: 1827,
    H: 910,
    x0: 0,
    r: 1,
    theme: LIGHT,
    query_: {
        x: 264,
        y: 33,
        size: 19.9
    },
    boxBottom: {
        x: 238,
        y: 74,
        w: 1075
    },
    items: [
        img("s3-logo.png", 64, 20, 120, 46),
        rect({
            x: 238,
            y: 11,
            w: 1075,
            h: 64,
            s: 0,
            bg: "#fff",
            border: "#dadce0",
            bw: 1,
            radius: 32,
            shadow: "0 2px 6px rgba(32,33,36,.1)",
            box: true
        }),
        img("s3-icons.png", 1155, 24, 146, 36),
        img("s3-share.png", 1722, 28, 26, 30),
        img("s3-apps.png", 1778, 28, 28, 28),
        rect({
            x: 0,
            y: 92,
            w: 1827,
            h: 1,
            s: 0,
            bg: "#d2d2d2"
        }),
        rect({
            x: 361,
            y: 89,
            w: 20,
            h: 3,
            s: 0,
            bg: "#16171a"
        }),
        img("s3-pin.png", 264, 126, 22, 26, 1),
        txt(293, 133, 17.4, [
            {
                t: "Abu Dhabi - United Arab Emirates",
                b: true,
                c: "name",
                ls: 0.014
            },
            {
                t: " · ",
                c: "dot"
            },
            {
                t: "Choose area",
                c: "link"
            }
        ], 1, "sub", "g"),
        img("s3-kebab.png", 719, 126, 12, 26, 1),
        txt(264, 187, 35, [
            "Places"
        ], 1, "name"),
        {
            k: "scan",
            x: 383,
            y: 183,
            w: 139,
            h: 40,
            s: 1
        },
        img("s3-p1.webp", 282, 252, 116, 116, 2),
        txt(418, 259, 22.4, [
            "Best Bullion Gold And Jewellery Trading"
        ], 2, "name"),
        txt(418, 288, 17.4, rate("3.8", 4, "(41)", "Gold dealer"), 2),
        txt(418, 317, 17.4, [
            "Shop GC-30, Madinat zayed Gold Center Sultan Bin Zayed the …"
        ], 2),
        txt(418, 344, 17.4, closed("Opens 10 AM"), 2),
        txt(418, 371, 17.4, [
            "In-store shopping · In-store pick-up · Delivery"
        ], 2),
        chips(418, 394, 424, 2),
        img("s3-p2.webp", 283, 498, 115, 116, 3),
        txt(418, 505, 22.4, [
            "Tora Bullion Jewellery Co. LLC"
        ], 3, "name"),
        txt(418, 534, 17.4, rate("4.9", 5, "(105)", "Gold dealer"), 3),
        txt(418, 563, 17.4, [
            "Al Ghishabi St · +971 2 876 3288"
        ], 3),
        txt(418, 590, 17.4, closed("Opens 10 AM"), 3),
        txt(418, 617, 17.4, [
            "On-site services"
        ], 3),
        chips(418, 640, 670, 3),
        img("s3-p3.webp", 283, 745, 115, 115, 4),
        txt(418, 750, 22.4, [
            "NAIF GOLD TRADING L.L.C | Abu Dhabi"
        ], 4, "name"),
        txt(418, 780, 17.4, rate("4.5", 4.5, "(69)", "Gold dealer"), 4),
        txt(418, 808, 17.4, [
            "MADINATH ZAYED GOLD CENTE R,SHOP NO 43 · +971 2 55…"
        ], 4),
        txt(418, 836, 17.4, closed("Opens 9:30 AM"), 4),
        txt(418, 862, 17.4, [
            "On-site services"
        ], 4),
        chips(418, 886, 916, 4),
        img("s3-map.webp", 951, 251, 688, 659, 2, true),
        {
            k: "hl",
            x: 268,
            y: 484,
            w: 672,
            h: 230,
            r: 22
        }
    ]
};
/** ------------------------------------------------------------------ shots 4 and 6: same zoom, strip map above */ const r46 = 0.815;
const NM46 = 22.4 * r46;
const SB46 = 15.9;
const pill = (x, y, s, gicon, gx, gy, tx, ty)=>[
        rect({
            x,
            y,
            w: 418,
            h: 45,
            s,
            bg: "#f1f3f4",
            radius: 23
        }),
        img(gicon, gx, gy, 22, 22, s),
        txt(tx, ty, 15.6, [
            {
                t: "See more on Google",
                b: true,
                w: 500,
                c: "name"
            },
            {
                chev: true
            }
        ], s, "bold")
    ];
const shot4 = {
    query: "buy gold bullion dubai",
    W: 1230,
    H: 780,
    x0: 0,
    r: r46,
    theme: LIGHT,
    query_: {
        x: 252,
        y: 35,
        size: 18.1
    },
    boxBottom: {
        x: 226,
        y: 72,
        w: 971
    },
    items: [
        rect({
            x: 0,
            y: 2,
            w: 1230,
            h: 1,
            s: 0,
            bg: "#e1e3e1"
        }),
        img("s4-logo.png", 71, 21, 110, 40),
        rect({
            x: 226,
            y: 14,
            w: 971,
            h: 59,
            s: 0,
            bg: "#fff",
            border: "#dadce0",
            bw: 1,
            radius: 30,
            shadow: "0 2px 6px rgba(32,33,36,.1)",
            box: true
        }),
        img("s4-icons.png", 1052, 24, 130, 42),
        rect({
            x: 0,
            y: 84,
            w: 1230,
            h: 1,
            s: 0,
            bg: "#d1d1d1"
        }),
        img("s4-map.webp", 250, 84, 735, 222, 1, true),
        img("s4-p1.webp", 250, 320, 165, 104, 2),
        txt(429, 335, NM46, [
            "Mint Jewels | Sell Gold in Dubai | Buy Gold Bars in Dubai"
        ], 2, "name"),
        txt(429, 366, SB46, rate("4,9/5", 5, "(7,3K)", "Jewelry store"), 2),
        txt(429, 395, SB46, [
            "karama Center - 22 Kuwait St · ",
            ...closed("Opens 9 am")
        ], 2),
        rect({
            x: 250,
            y: 437,
            w: 734,
            h: 1,
            s: 3,
            bg: "#d2d2d2"
        }),
        img("s4-p2.webp", 250, 452, 165, 103, 3),
        txt(429, 467, NM46, [
            "Bank of Bullion - Dubai"
        ], 3, "name"),
        txt(429, 497, SB46, rate("4,7/5", 4.5, "(16)", "Gold dealer"), 3),
        txt(429, 527, SB46, [
            "Gold Souq - Office 134 · ",
            ...closed("Opens 10:30 am")
        ], 3),
        rect({
            x: 250,
            y: 569,
            w: 734,
            h: 1,
            s: 4,
            bg: "#d2d2d2"
        }),
        img("s4-p3.webp", 250, 583, 165, 104, 4),
        txt(429, 599, NM46, [
            "Tora Bullion Jewellery Co. LLC"
        ], 4, "name"),
        txt(429, 629, SB46, rate("4,8/5", 5, "(322)", "Gold dealer"), 4),
        txt(429, 658, SB46, [
            "Shop. 10 - 9a St Gold Souq - near Women's Museum · ",
            ...closed("Opens 10 am")
        ], 4),
        ...pill(408, 705, 5, "s4-gicon.png", 516, 716, 547, 718),
        {
            k: "hl",
            x: 238,
            y: 575,
            w: 756,
            h: 122,
            r: 16
        }
    ]
};
/** ------------------------------------------------------------------ 5  "silver bullion dubai" (light, scrolled: strip map cut at top) */ const shot5 = {
    query: "silver bullion dubai",
    W: 1057,
    H: 895,
    x0: 0,
    r: 1,
    theme: LIGHT,
    query_: {
        x: 67,
        y: 24,
        size: 19.9
    },
    boxBottom: {
        x: 41,
        y: 65,
        w: 1100
    },
    items: [
        rect({
            x: 41,
            y: 2,
            w: 1100,
            h: 64,
            s: 0,
            bg: "#fff",
            border: "#dadce0",
            bw: 1,
            radius: 32,
            shadow: "0 2px 6px rgba(32,33,36,.1)",
            box: true
        }),
        img("s5-icons.png", 958, 14, 99, 50),
        rect({
            x: 0,
            y: 79,
            w: 1057,
            h: 1,
            s: 0,
            bg: "#d1d1d1"
        }),
        img("s5-map.webp", 66, 79, 816, 27, 1, true),
        txt(66, 128, 22.4, [
            "Bank of Bullion - Dubai"
        ], 2, "name"),
        txt(66, 155, 17.4, rate("4.7", 4.5, "(16)", "Gold dealer"), 2),
        txt(66, 184, 17.4, [
            "Gold Souq - Office 134 · +971 4 226 6144"
        ], 2),
        txt(66, 212, 17.4, closed("Opens 10:30 AM"), 2),
        txt(66, 237, 17.4, [
            "Delivery"
        ], 2),
        chips(66, 258, 289, 2),
        img("s5-p1.webp", 766, 125, 115, 115, 2),
        rect({
            x: 66,
            y: 363,
            w: 815,
            h: 1,
            s: 3,
            bg: "#d2d2d2"
        }),
        txt(66, 387, 22.4, [
            "Tora Bullion Jewellery Co. LLC"
        ], 3, "name"),
        txt(66, 413, 17.4, rate("4.8", 5, "(322)", "Gold dealer"), 3),
        txt(66, 442, 17.4, [
            "Shop. 10 - 9a St Gold Souq - near Women's Museum · +971 54 289 1916"
        ], 3),
        txt(66, 470, 17.4, closed("Opens 10 AM"), 3),
        img("s5-avatar.png", 65, 495, 24, 24, 3),
        txt(94, 497, 17.4, [
            '"Best company to buy ',
            {
                t: "silver",
                b: true,
                c: "name"
            },
            ' from good price friendly staff"'
        ], 3),
        chips(66, 521, 552, 3),
        img("s5-p2.webp", 766, 384, 115, 115, 3),
        rect({
            x: 66,
            y: 625,
            w: 815,
            h: 1,
            s: 4,
            bg: "#d2d2d2"
        }),
        txt(66, 649, 22.4, [
            "Rafmoh Bullion"
        ], 4, "name"),
        txt(66, 676, 17.4, rate("4.9", 5, "(107)", "Jeweler"), 4),
        txt(66, 705, 17.4, [
            "Hind Plaza - Shop 024 - 05-A Gold Souq · +971 56 993 7916"
        ], 4),
        txt(66, 732, 17.4, closed("Opens 10 AM"), 4),
        img("s5-avatar2.png", 65, 757, 24, 24, 4),
        txt(94, 759, 17.4, [
            '"Execellent service and variety of bullions with affordable prices Great team"'
        ], 4),
        chips(66, 783, 814, 4),
        img("s5-p3.webp", 766, 646, 115, 115, 4),
        {
            k: "hl",
            x: 48,
            y: 372,
            w: 845,
            h: 226,
            r: 18
        }
    ]
};
/** ------------------------------------------------------------------ 6  "investment gold bars in dubai" (light, "google.com" card + strip map with pop-up) */ const shot6 = {
    query: "investment gold bars in dubai",
    W: 1210,
    H: 882,
    x0: 0,
    r: r46,
    theme: LIGHT,
    query_: {
        x: 242,
        y: 30,
        size: 18.1
    },
    boxBottom: {
        x: 218,
        y: 67,
        w: 969
    },
    items: [
        img("s6-logo.png", 60, 15, 115, 50),
        rect({
            x: 218,
            y: 9,
            w: 969,
            h: 59,
            s: 0,
            bg: "#fff",
            border: "#dadce0",
            bw: 1,
            radius: 30,
            shadow: "0 2px 6px rgba(32,33,36,.1)",
            box: true
        }),
        img("s6-icons.png", 1042, 20, 128, 40),
        rect({
            x: 0,
            y: 79,
            w: 1210,
            h: 1,
            s: 0,
            bg: "#d1d1d1"
        }),
        rect({
            x: 240,
            y: 93,
            w: 734,
            h: 1,
            s: 1,
            bg: "#d2d2d2"
        }),
        img("s6-gtile.png", 240, 108, 59, 58, 1),
        txt(312, 115, 17.2, [
            "Google"
        ], 1, "name"),
        txt(312, 144, 13.4, [
            "www.google.com"
        ], 1),
        img("s6-chev.png", 932, 116, 43, 42, 1),
        img("s6-map.webp", 240, 180, 734, 225, 2, true),
        img("s6-p1.webp", 240, 418, 165, 104, 3),
        txt(419, 433, NM46, [
            "Mint Jewels | Sell Gold in Dubai | Buy Gold Bars in Dubai"
        ], 3, "name"),
        txt(419, 464, SB46, rate("4,9/5", 5, "(7,3K)", "Jewelry store"), 3),
        txt(419, 493, SB46, [
            "karama Center - 22 Kuwait St · ",
            ...open("Closes 10:30 pm")
        ], 3),
        rect({
            x: 240,
            y: 535,
            w: 734,
            h: 1,
            s: 4,
            bg: "#d2d2d2"
        }),
        img("s6-p2.webp", 240, 550, 165, 103, 4),
        txt(419, 566, NM46, [
            "Emirates Gold"
        ], 4, "name"),
        txt(419, 595, SB46, rate("4,4/5", 4.5, "(77)", "Gold dealer"), 4),
        txt(419, 625, SB46, [
            "DMCC - Al Sarayt Street - Sheikh Zayed Rd · ",
            ...open("Closes 6 pm")
        ], 4),
        rect({
            x: 240,
            y: 667,
            w: 734,
            h: 1,
            s: 5,
            bg: "#d2d2d2"
        }),
        img("s6-p3.webp", 240, 681, 165, 104, 5),
        txt(419, 697, NM46, [
            "Tora Bullion Jewellery Co. LLC"
        ], 5, "name"),
        txt(419, 727, SB46, rate("4,8/5", 5, "(322)", "Gold dealer"), 5),
        txt(419, 756, SB46, [
            "Shop. 10 - 9a St Gold Souq - near Women's Museum · ",
            ...closed("Opens 10 am")
        ], 5),
        ...pill(398, 803, 6, "s6-gicon.png", 506, 814, 537, 815),
        {
            k: "hl",
            x: 228,
            y: 674,
            w: 760,
            h: 122,
            r: 16
        }
    ]
};
const mapsShots = [
    shot1,
    shot2,
    shot3,
    shot4,
    shot5,
    shot6
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/replay-serp.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Google Search result pages, transcribed from the six Tora Bullion captures. Every number is a pixel measurement taken
 * from the capture itself (each one has its own width and zoom), so the component can lay each page out in container-width
 * units and the proportions equal the screenshot. Text is exactly what the capture shows, including where it is cut off.
 * Markup in snippets: **bold**, __underlined link__.
 */ __turbopack_context__.s([
    "serpShots",
    ()=>serpShots
]);
const D = "/images/projects/serp/";
const TORA_TITLE = "Tora Bullion: Gold & Silver Bullion in Dubai & Abu Dhabi";
/** the capture's 1.25x-style profile (shots 1, 2, 3, 6) and the smaller one (shots 4, 5) */ const tBig = (o = {})=>({
        titleSans: true,
        textDx: 49.5,
        siteFs: 17.6,
        urlFs: 15,
        titleFs: 27.55,
        snipFs: 17.5,
        pitch: 28,
        site: 11,
        url: 35,
        title: 74,
        snip: 104.5,
        dotsDy: 21,
        ...o
    });
const tSmall = (o = {})=>({
        titleSans: true,
        textDx: 45.5,
        siteFs: 15.7,
        urlFs: 13.9,
        titleFs: 24.77,
        snipFs: 15.4,
        pitch: 24.7,
        site: 11,
        url: 33,
        title: 69,
        snip: 95,
        dotsDy: 19.5,
        metaFs: 15.4,
        ...o
    });
const icons = (i, r)=>({
        x: {
            src: `${D}s${i}-x.png`,
            rect: r.x
        },
        mic: {
            src: `${D}s${i}-mic.png`,
            rect: r.mic
        },
        lens: {
            src: `${D}s${i}-lens.png`,
            rect: r.lens
        }
    });
const serpShots = [
    /* 1 --------------------------------------------------------------- Bullion Dealer in Dubai */ {
        query: "Bullion Dealer in Dubai",
        W: 1727,
        H: 845,
        hline: 86,
        box: [
            238,
            9,
            1076,
            64
        ],
        logo: {
            src: `${D}s0-logo.png`,
            rect: [
                66,
                21,
                117,
                39
            ]
        },
        icons: icons(0, {
            x: [
                1160,
                31,
                19,
                19
            ],
            mic: [
                1217,
                26,
                22,
                28
            ],
            lens: [
                1265,
                28,
                26,
                26
            ]
        }),
        divider: {
            x: 1197,
            y1: 26,
            y2: 55
        },
        edge: {
            src: `${D}s0-edge.png`,
            rect: [
                1722,
                34,
                5,
                14
            ]
        },
        q: {
            x: 264,
            base: 48.4,
            fs: 19.95
        },
        left: 263,
        favSize: 35,
        colRight: 1077,
        t: tBig({
            titleSans: false,
            titleFs: 27.5,
            siteFs: 17.5,
            title: 71.8,
            site: 10.5,
            url: 33.3,
            snip: 103.5,
            snipFs: 17.55
        }),
        blocks: [
            {
                k: "res",
                top: 118,
                fav: `${D}s0-fav0.png`,
                site: "Tora Bullion",
                url: "https://www.torabullion.com",
                dotsX: 524,
                title: [
                    TORA_TITLE
                ],
                visited: true,
                hl: true,
                snip: [
                    "Tora Bullion **provides 24K investment-grade gold bullion in Dubai** with internationally accepted",
                    "standards and follows all the compliance requirements of the UAE ...  __Read more__"
                ]
            },
            {
                k: "paa",
                head: "People also ask",
                headBase: 322,
                qs: [
                    "Where to buy bullion in Dubai?",
                    "Who is the best bullion dealer?",
                    "Is gold bullion cheaper in Dubai?",
                    "Can I buy gold in the UAE and sell in India?"
                ],
                qBase: 380.5,
                pitch: 66,
                chev: `${D}chev.png`,
                chevRect: [
                    1033,
                    351,
                    45,
                    45
                ],
                divs: [
                    406,
                    472,
                    538
                ]
            },
            {
                k: "rel",
                head: "Related searches",
                headBase: 685.6,
                dots: `${D}reldots.png`,
                dotsRect: [
                    476,
                    669,
                    6,
                    17
                ],
                search: `${D}search.png`,
                tileX: 20,
                searchDx: 0,
                searchDy: 0,
                tiles: [
                    {
                        rect: [
                            263,
                            717,
                            400,
                            65
                        ],
                        lines: [
                            {
                                t: "**Best gold buyers** in Dubai",
                                base: 758.3
                            }
                        ]
                    },
                    {
                        rect: [
                            678,
                            717,
                            400,
                            65
                        ],
                        lines: [
                            {
                                t: "**Online gold shopping**",
                                base: 758.3
                            }
                        ]
                    },
                    {
                        rect: [
                            263,
                            792,
                            400,
                            81
                        ],
                        lines: [
                            {
                                t: "**Best** bullion **dealers** in Dubai",
                                base: 840
                            }
                        ]
                    },
                    {
                        rect: [
                            678,
                            792,
                            400,
                            81
                        ],
                        lines: [
                            {
                                t: "Dubai **gold refinery wholesale**",
                                base: 824.8
                            },
                            {
                                t: "**buyers**",
                                base: 854.8
                            }
                        ]
                    }
                ]
            }
        ]
    },
    /* 2 --------------------------------------------------------------- silver bullion Dubai */ {
        query: "silver bullion Dubai",
        W: 1511,
        H: 906,
        hline: 86,
        box: [
            238,
            9,
            1076,
            64
        ],
        logo: {
            src: `${D}s1-logo.png`,
            rect: [
                66,
                21,
                117,
                39
            ]
        },
        icons: icons(1, {
            x: [
                1160,
                31,
                19,
                19
            ],
            mic: [
                1217,
                26,
                22,
                28
            ],
            lens: [
                1265,
                28,
                26,
                26
            ]
        }),
        divider: {
            x: 1197,
            y1: 26,
            y2: 55
        },
        q: {
            x: 264,
            base: 48,
            fs: 19.95
        },
        left: 263,
        favSize: 35,
        colRight: 1077,
        t: tBig({
            title: 75.3,
            url: 35.3,
            snip: 104.2
        }),
        blocks: [
            {
                k: "res",
                top: 120,
                fav: `${D}s1-fav0.png`,
                site: "Tora Bullion",
                url: "https://www.torabullion.com",
                dotsX: 524,
                title: [
                    TORA_TITLE
                ],
                hl: true,
                thumb: {
                    src: `${D}s1-th0.png`,
                    rect: [
                        963,
                        123,
                        115,
                        115
                    ]
                },
                snip: [
                    "**Buy certified gold & silver bars and coins in Dubai** and Abu Dhabi. DET-licensed",
                    "since 2016, LBMA-certified purity, live spot pricing, easy buyback."
                ]
            },
            {
                k: "res",
                top: 305,
                fav: `${D}s1-fav1.png`,
                site: "IBV Gold Dubai",
                url: "https://ibvgold.ae › Shop › Gold › Silver › Platinum",
                dotsX: 671,
                title: [
                    "IBV Gold Dubai: Buy Gold, Silver & Platinum"
                ],
                thumb: {
                    src: `${D}s1-th1.png`,
                    rect: [
                        963,
                        308,
                        115,
                        115
                    ]
                },
                snip: [
                    "**Buy gold, silver and platinum bullion from IBV Gold Dubai**. DMCC-registered",
                    "dealer with secure storage and UAE-wide delivery."
                ]
            },
            {
                k: "res",
                top: 490,
                fav: `${D}s1-fav2.png`,
                site: "CKS Gold",
                url: "https://cksgold.ae › product-category › silver-bars",
                dotsX: 667,
                title: [
                    "Buy Silver Bars in Dubai | Top Quality Bars"
                ],
                thumb: {
                    src: `${D}s1-th2.png`,
                    rect: [
                        963,
                        493,
                        115,
                        115
                    ]
                },
                snip: [
                    "**Buy silver bars in Dubai online with CKS Gold**. Get premium silver bars in multiple",
                    "sizes at great prices. 100% purity guaranteed."
                ]
            },
            {
                k: "res",
                top: 675,
                fav: `${D}s1-fav3.png`,
                site: "Live Price of Gold",
                url: "https://www.livepriceofgold.com › silver-price › dubai",
                dotsX: 687,
                title: [
                    "Silver Price in Dubai"
                ],
                snip: [
                    "**Silver**/Gram, **Silver**/AED, High ; (999) **Silver**/gram, 5.43, 5.58 ; (958) Britannia/gram, 5.20, 5.35 ; (925)",
                    "Sterling/gram, 5.02, 5.16 ; (916) 22K/gram, 4.97, 5.11 ...  __Read more__"
                ]
            },
            {
                k: "res",
                top: 860,
                fav: `${D}s1-fav4.png`,
                site: "Mint Jewels",
                url: "https://mintjewels.ae › Store › Dubai",
                dotsX: 579,
                title: [],
                thumb: {
                    src: `${D}s1-th3.png`,
                    rect: [
                        963,
                        863,
                        115,
                        43
                    ]
                },
                snip: []
            }
        ]
    },
    /* 3 --------------------------------------------------------------- gold bullion dealers abu dhabi */ {
        query: "gold bullion dealers abu dhabi",
        W: 1727,
        H: 896,
        hline: 84,
        box: [
            238,
            7,
            1076,
            64
        ],
        logo: {
            src: `${D}s2-logo.png`,
            rect: [
                66,
                19,
                117,
                39
            ]
        },
        icons: icons(2, {
            x: [
                1160,
                29,
                19,
                19
            ],
            mic: [
                1217,
                24,
                22,
                28
            ],
            lens: [
                1265,
                26,
                26,
                26
            ]
        }),
        divider: {
            x: 1197,
            y1: 24,
            y2: 53
        },
        edge: {
            src: `${D}s2-edge.png`,
            rect: [
                1722,
                32,
                5,
                14
            ]
        },
        q: {
            x: 264,
            base: 45,
            fs: 20.5
        },
        left: 263,
        favSize: 35,
        colRight: 1077,
        t: tBig({
            siteFs: 17.75,
            title: 73.5,
            url: 34,
            snip: 104.5
        }),
        blocks: [
            {
                k: "res",
                top: 126,
                fav: `${D}s2-fav0.png`,
                site: "Bullion.Directory",
                url: "https://bullion.directory › all › bullion-dealers-uae › ae-az",
                dotsX: 712,
                title: [
                    "Gold Dealers Abu Dhabi"
                ],
                thumb: {
                    src: `${D}s2-th0.png`,
                    rect: [
                        963,
                        129,
                        115,
                        115
                    ]
                },
                snip: [
                    "Category: **Abu Dhabi Bullion Dealers** / Gold Dealers · Int. Precious Metal Refiners ·",
                    "Ajanta Jewellers · Al Jazira Jewellery · Abu Dhabi Gold Souk · Gold Bullion ...  __Read__",
                    "__more__"
                ]
            },
            {
                k: "res",
                top: 338,
                fav: `${D}s2-fav1.png`,
                site: "Tora Bullion",
                url: "https://www.torabullion.com",
                dotsX: 524,
                title: [
                    TORA_TITLE
                ],
                hl: true,
                thumb: {
                    src: `${D}s2-th1.png`,
                    rect: [
                        962,
                        341,
                        116,
                        115
                    ]
                },
                snip: [
                    "**Tora Bullion provides gold bullions ranging from 1 gram to 1 kilogram** with the",
                    "highest purity products in our Dubai and Abu Dhabi outlets. 1g – 1kg:",
                    "Available ...  __Read more__"
                ]
            },
            {
                k: "res",
                top: 551,
                fav: `${D}s2-fav2.png`,
                site: "Mint Jewels",
                url: "https://mintjewels.ae › Store",
                dotsX: 527,
                title: [
                    "Abu Dhabi"
                ],
                thumb: {
                    src: `${D}s2-th2.png`,
                    rect: [
                        963,
                        554,
                        115,
                        115
                    ]
                },
                snip: [
                    "**Mint Jewels, Dubai** is leading gold buyers to sell gold for cash. Contact: 043967916."
                ]
            },
            {
                k: "res",
                top: 713,
                fav: `${D}s2-fav3.png`,
                site: "Instagram · best_bullion",
                url: "1.2K+ followers",
                dotsX: 530,
                title: [
                    "BEST BULLION @ ABUDHABI (@best_bullion) · Abu",
                    "Dhabi"
                ],
                titlePitch: 35,
                belowDy: 35,
                thumb: {
                    src: `${D}s2-th3.png`,
                    rect: [
                        963,
                        715,
                        115,
                        116
                    ]
                },
                inline: {
                    src: `${D}s2-phone.png`,
                    rect: [
                        581,
                        839,
                        20,
                        18
                    ]
                },
                snip: [
                    "**Best Bullion 0569960137, 0569960138** ￼ 025556034. We sell Gold bars & coins at",
                    "Wholesale price & We buy used and old gold at best market price. Follow.  __Read more__"
                ]
            }
        ]
    },
    /* 4 --------------------------------------------------------------- buy gold bullion dubai */ {
        query: "buy gold bullion dubai",
        W: 1582,
        H: 905,
        hline: 79,
        box: [
            293,
            9,
            968,
            59
        ],
        logo: {
            src: `${D}s3-logo.png`,
            rect: [
                138,
                19,
                108,
                35
            ]
        },
        icons: icons(3, {
            x: [
                1122,
                30,
                17,
                17
            ],
            mic: [
                1174,
                25,
                19,
                26
            ],
            lens: [
                1216,
                26,
                25,
                25
            ]
        }),
        divider: {
            x: 1156,
            y1: 25,
            y2: 51
        },
        q: {
            x: 315.5,
            base: 45.3,
            fs: 18.55
        },
        left: 315,
        favSize: 32,
        colRight: 1048,
        t: tSmall({
            textDx: 44,
            siteFs: 15.85,
            urlFs: 13.5,
            snipFs: 15.75,
            metaFs: 15.75,
            snip: 95.7
        }),
        blocks: [
            {
                k: "res",
                top: 126,
                fav: `${D}s3-fav0.png`,
                site: "goldsouk.ae",
                url: "https://goldsouk.ae › bullion-dealers-in-dubai",
                dotsX: 651,
                title: [
                    "Bullion Dealers in Dubai Verified Directory - Gold Souq"
                ],
                snip: [
                    "1 day ago — **Bullion dealers in Dubai**: verified listings, map, contact details and reviews from the Gold",
                    "Souq directory."
                ]
            },
            {
                k: "res",
                top: 292,
                fav: `${D}s3-fav1.png`,
                site: "Tora Bullion",
                url: "https://www.torabullion.com",
                dotsX: 550,
                title: [
                    TORA_TITLE
                ],
                hl: true,
                thumb: {
                    src: `${D}s3-th0.png`,
                    rect: [
                        945,
                        296,
                        104,
                        104
                    ]
                },
                snip: [
                    "**Buy** certified **gold** &amp; silver bars and coins in **Dubai** and Abu Dhabi. GOLDAED",
                    "431.26/g. Tora **Bullion** provides 24K investment-grade **gold bullion** in **Dubai**"
                ]
            },
            {
                k: "res",
                top: 459,
                fav: `${D}s3-fav2.png`,
                site: "Lumad Gold",
                url: "https://cashforgold.ae › buy-gold",
                dotsX: 578,
                title: [
                    "Buy Gold Bullion Shop Online | Pamp Gold Bars Dubai"
                ],
                thumb: {
                    src: `${D}s3-th1.png`,
                    rect: [
                        945,
                        463,
                        104,
                        104
                    ]
                },
                snip: [
                    "Looking to buy gold bullion in Dubai? **Get genuine PAMP gold bars with**",
                    "**certification**. Safe online purchases at Lumad Gold with best prices and trusted ..."
                ],
                meta: {
                    pin: `${D}s3-pin1.png`,
                    text: "Al Daghaya - Al Sabkha · Closed"
                }
            },
            {
                k: "res",
                top: 650,
                fav: `${D}s3-fav3.png`,
                site: "Emirates Gold",
                url: "https://emiratesgold.ae",
                dotsX: 522,
                title: [
                    "Emirates Gold"
                ],
                thumb: {
                    src: `${D}s3-th2.png`,
                    rect: [
                        944,
                        653,
                        105,
                        105
                    ]
                },
                snip: [
                    "**Emirates Gold also produces a wide range of gold bullion bars** which are refined",
                    "up to 999.9, with the purities matching the demand from the market."
                ],
                meta: {
                    pin: `${D}s3-pin2.png`,
                    text: "Al Thanyah Fifth - Jumeirah Lakes Towers · Closed"
                }
            },
            {
                k: "res",
                top: 841,
                fav: `${D}s3-fav4.png`,
                site: "emirae.pro",
                url: "https://emirae.pro › Gold › Gold shops",
                dotsX: 611,
                title: [
                    "Gold bars and coins in the UAE - Emirae Pro"
                ],
                snip: []
            }
        ]
    },
    /* 5 --------------------------------------------------------------- buy silver bullion uae */ {
        query: "buy silver bullion uae",
        W: 1552,
        H: 907,
        hline: 79,
        box: [
            277,
            9,
            968,
            59
        ],
        logo: {
            src: `${D}s4-logo.png`,
            rect: [
                122,
                19,
                108,
                35
            ]
        },
        icons: icons(4, {
            x: [
                1106,
                30,
                17,
                17
            ],
            mic: [
                1158,
                25,
                19,
                26
            ],
            lens: [
                1200,
                26,
                25,
                25
            ]
        }),
        divider: {
            x: 1140,
            y1: 25,
            y2: 51
        },
        q: {
            x: 300,
            base: 44.7,
            fs: 18.25
        },
        left: 299,
        favSize: 32,
        colRight: 1032,
        t: tSmall({
            urlFs: 13.5,
            title: 68.6,
            url: 32.3,
            snip: 96,
            snipFs: 15.8,
            metaFs: 15.8
        }),
        blocks: [
            {
                k: "res",
                top: 118,
                fav: `${D}s4-fav0.png`,
                site: "Tora Bullion",
                url: "https://www.torabullion.com",
                dotsX: 534,
                title: [
                    TORA_TITLE
                ],
                hl: true,
                snip: [
                    "**Buy** certified gold & **silver** bars and coins in Dubai and Abu Dhabi. DET-licensed since 2016, LBMA-",
                    "certified purity, live spot pricing, easy buyback."
                ]
            },
            {
                k: "res",
                top: 284,
                fav: `${D}s4-fav1.png`,
                site: "Ashoka Global",
                url: "https://www.ashokaglobal.ae › product-silver",
                dotsX: 634,
                title: [
                    "Buy Silver Bullion Bars & Coins from Dubai"
                ],
                snip: [
                    "**Buy pure silver bars and coins ideal for global investment**. High-quality silver bullion with secure",
                    "shipping, strong liquidity & trusted market support."
                ]
            },
            {
                k: "res",
                top: 451,
                fav: `${D}s4-fav2.png`,
                site: "CKS Gold",
                url: "https://cksgold.ae › product-category › silver-bars",
                dotsX: 662,
                title: [
                    "Buy Silver Bars in Dubai | Top Quality Bars"
                ],
                snip: [
                    "**Buy silver bars in Dubai online with CKS Gold**. Get premium silver bars in multiple sizes at great",
                    "prices. 100% purity guaranteed. in Dubai and UAE."
                ]
            },
            {
                k: "res",
                top: 617,
                fav: `${D}s4-fav3.png`,
                site: "IBV Gold Dubai",
                url: "https://ibvgold.ae › Shop › Gold › Silver › Platinum",
                dotsX: 666,
                title: [
                    "IBV Gold Dubai: Buy Gold, Silver & Platinum"
                ],
                snip: [
                    "**Buy gold, silver and platinum bullion from IBV Gold Dubai**. DMCC-registered dealer with secure",
                    "storage and UAE-wide delivery. Prices are in AED, across the UAE"
                ]
            },
            {
                k: "res",
                top: 784,
                fav: `${D}s4-fav4.png`,
                site: "Mint Jewels",
                url: "https://mintjewels.ae › Store › Dubai",
                dotsX: 583,
                title: [
                    "Buy Silver Dubai"
                ],
                snip: [
                    "Mint Jewels is 15-year-old gold & **silver** seller based in Dubai & Sharjah. We do Home Delivery & Cash",
                    "On Delivery ✓ **Buy**-back option, anytime. Contact Tel: +971 ..."
                ]
            }
        ]
    },
    /* 6 --------------------------------------------------------------- silver investment abudhabi */ {
        query: "silver investment abudhabi",
        W: 1402,
        H: 910,
        hline: 88,
        box: [
            236,
            11,
            1076,
            64
        ],
        logo: {
            src: `${D}s5-logo.png`,
            rect: [
                64,
                23,
                117,
                39
            ]
        },
        icons: icons(5, {
            x: [
                1158,
                33,
                19,
                19
            ],
            mic: [
                1215,
                28,
                22,
                28
            ],
            lens: [
                1263,
                30,
                26,
                26
            ]
        }),
        divider: {
            x: 1195,
            y1: 28,
            y2: 57
        },
        q: {
            x: 262,
            base: 48.5,
            fs: 20.5
        },
        left: 261,
        favSize: 35,
        colRight: 1076,
        t: tBig({
            title: 73.5,
            site: 10.5,
            url: 35.2,
            snip: 104.5
        }),
        blocks: [
            {
                k: "res",
                top: 132,
                fav: `${D}s5-fav0.png`,
                site: "Tora Bullion",
                url: "https://www.torabullion.com",
                dotsX: 522,
                title: [
                    TORA_TITLE
                ],
                hl: true,
                snip: [
                    "**Buy certified gold & silver bars and coins in Dubai and Abu Dhabi**. DET-licensed since 2016, LBMA-",
                    "certified purity, live spot pricing, easy buyback."
                ]
            },
            {
                k: "res",
                top: 317,
                fav: `${D}s5-fav1.png`,
                site: "BricketX",
                url: "https://www.bricketx.com › Investment Packages",
                dotsX: 661,
                title: [
                    "Silver: 2 Year Investment Plan, 16–19%"
                ],
                snip: [
                    "The BricketX **Silver** package is a 2-year asset-backed **investment** targeting 16–19% annual returns. It",
                    "sits one level above Bronze -a longer commitment in exchange ...  __Read more__"
                ]
            },
            {
                k: "res",
                top: 502,
                fav: `${D}s5-fav2.png`,
                site: "Dar Al Dahab",
                url: "https://daraldahab.com › Products",
                dotsX: 564,
                title: [
                    "Investment Silver Bars UAE"
                ],
                snip: [
                    "**Explore investment silver bars from Dar Al Dahab in the UAE**. Sealed minted .999 silver bars for",
                    "strategic holdings."
                ]
            },
            {
                k: "res",
                top: 687,
                fav: `${D}s5-fav3.png`,
                site: "Mashreq",
                url: "https://www.mashreq.com › uae › gold › wealth-solutions",
                dotsX: 712,
                title: [
                    "Gold & Silver Edge Account - Investment"
                ],
                snip: [
                    "**Your Gold/Silver Edge Investment Account** allows you the freedom to buy gold/silver online and",
                    "convert gold/silver to cash at your convenience.  __Read more__"
                ]
            },
            {
                k: "res",
                top: 872,
                fav: `${D}s5-fav4.png`,
                site: "Metals Radar",
                url: "https://metalsradar.com › Home › Silver Investment",
                dotsX: 678,
                title: [],
                snip: []
            }
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/replays.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Replay content: pages transcribed from real captures Adviciya supplied, rebuilt in code and animated live.
 * Inline markup in any text string: **bold**, ==highlight== (a Tora mention, marked as it appears).
 */ __turbopack_context__.s([
    "blockWords",
    ()=>blockWords,
    "gcount",
    ()=>gcount,
    "tokenize",
    ()=>tokenize,
    "words",
    ()=>words,
    "wordsOf",
    ()=>wordsOf
]);
const gcount = (src)=>wordsOf(src.replace(/\^\?\S*/g, "").replace(/\{\{|\}\}|\/\//g, ""));
const treeWords = (items)=>items.reduce((n, i)=>n + gcount(i.t) + (i.sub ? treeWords(i.sub) : 0) + gcount(i.chip ?? ""), 0);
function tokenize(src) {
    const out = [];
    let b = false;
    let h = false;
    let u = false;
    for (const part of src.split(/(\*\*|==|__)/)){
        if (part === "**") b = !b;
        else if (part === "==") h = !h;
        else if (part === "__") u = !u;
        else if (part) {
            for (const t of part.split(/(\s+)/))if (t !== "") out.push({
                t,
                b,
                h,
                u,
                ws: /^\s+$/.test(t)
            });
        }
    }
    return out;
}
const words = (tk)=>tk.filter((t)=>!t.ws).length;
const wordsOf = (src)=>words(tokenize(src));
function blockWords(b) {
    switch(b.k){
        case "p":
        case "h":
            return gcount(b.t);
        case "ul":
            return b.items.reduce((n, i)=>n + wordsOf(i), 0);
        case "table":
            return b.head.reduce((n, i)=>n + wordsOf(i), 0) + b.rows.flat().reduce((n, i)=>n + wordsOf(i), 0);
        case "tree":
            return treeWords(b.items);
        case "place":
            return wordsOf(b.name) + wordsOf(b.badge ?? "") + wordsOf(b.meta ?? "") + wordsOf(b.rating ?? "") + wordsOf(b.kind ?? "") + wordsOf(b.status ?? "") + (b.lines ?? []).reduce((n, i)=>n + wordsOf(i), 0);
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/sara-chatgpt.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Sara Business Solutions: ChatGPT replays. Each shot transcribes one supplied capture (public/sara rankings/Chatgpt/) with that
 * capture's own measurements (see replay-chatgpt.ts for what the fields mean). Markup: **bold**, ==brand==, __dotted underline__,
 * trailing " ↗" = external-link arrow. Photos / logos are real crops of the captures.
 */ __turbopack_context__.s([
    "saraChatgptShots",
    ()=>saraChatgptShots
]);
const img = (s, k)=>`/images/projects/sara/chatgpt/s${s}-${k}.png`;
const base = {
    z: 0.8333,
    bg: "#fcfcfc",
    fullBleed: false
};
const saraChatgptShots = [
    {
        ...base,
        query: "Tamm service provider in saudi arabia",
        W: 1171,
        H: 900,
        lhP: 25.7,
        lhL: 26,
        gapB: 41.6,
        pGap: 16.8,
        hMt: 24,
        ulMt: 4.8,
        colL: 277,
        colR: 916,
        bubbleTop: 56,
        fz: 0.99,
        thumbW: 87,
        thumbGap: 10,
        padT: 19.3,
        padB: 17.8,
        hGap: 15.5,
        composer: {
            top: 835,
            h: 44,
            end: "voice",
            caret: false,
            keep: true
        },
        scroll: {
            y: 801,
            kind: "arrow"
        },
        blocks: [
            {
                k: "px",
                t: "**TAMM (تم) is a Saudi government-integrated vehicle and fleet management platform operated by __Elm Company__.** It helps companies manage vehicle-related government and traffic transactions through the General Directorate of Traffic.",
                chip: {
                    t: "Business Revi...",
                    extra: "+1",
                    iconSrc: "/images/projects/sara/chatgpt/s1-icon.png"
                }
            },
            {
                k: "p",
                t: "If you are looking for a **TAMM service provider or sales partner in Saudi Arabia**, here are some options to investigate."
            },
            {
                k: "h",
                t: "TAMM service providers in Saudi Arabia"
            },
            {
                k: "card",
                c: {
                    no: 1,
                    name: "Taqneen Solutions",
                    thumb: img(1, 1),
                    badge: {
                        t: "Relevant provider to contact",
                        tone: "green"
                    },
                    bullets: [
                        "Location: Jeddah",
                        "Phone: +966 50 991 6331",
                        "Supports TAMM and Muqeem-related business services."
                    ]
                }
            },
            {
                k: "card",
                c: {
                    no: 2,
                    name: "Sara Business Solutions",
                    thumb: img(1, 2),
                    bullets: [
                        "TAMM onboarding and activation assistance",
                        "Subscription and renewal support",
                        "User guidance and operational support",
                        "Website: __TAMM Services Saudi Arabia__ ↗"
                    ],
                    hl: true
                }
            },
            {
                k: "card",
                c: {
                    no: 3,
                    name: "Business Trust",
                    thumb: img(1, 3),
                    bullets: [
                        "Location: Dammam",
                        "Phone: +966 56 199 3220",
                        "Government platform administration, including TAMM support."
                    ]
                }
            },
            {
                k: "p",
                t: "**Important:** These are potential service providers to contact, not a verified list of Elm-authorized TAMM resellers. Confirm their current authorization directly with Elm before signing a contract."
            },
            {
                k: "h",
                t: "Official TAMM platform"
            },
            {
                k: "ul",
                items: [
                    "Platform operator: __Elm Company__",
                    "Official website: __Elm Saudi Arabia__ ↗"
                ]
            }
        ]
    },
    {
        ...base,
        query: "Business Solutions Company in Saudi Arabia",
        W: 1157,
        H: 892,
        fz: 0.985,
        lhP: 25.7,
        lhL: 26,
        gapB: 41.6,
        pGap: 16.8,
        hMt: 24,
        ulMt: 4.8,
        colL: 262,
        colR: 902,
        bubbleTop: 58,
        thumbW: 87,
        thumbGap: 10,
        padT: 19.3,
        padB: 17.8,
        hGap: 15.5,
        composer: {
            top: 837,
            h: 44,
            end: "voice",
            caret: false,
            keep: true
        },
        scroll: {
            y: 802,
            kind: "arrow"
        },
        blocks: [
            {
                k: "p",
                t: "If you are looking for a **Business Solutions Company in Saudi Arabia (KSA)** that provides corporate services, government platform support, HR, payroll, company formation, and business administration, here are some companies worth considering."
            },
            {
                k: "h",
                t: "Business solutions companies in Saudi Arabia"
            },
            {
                k: "card",
                c: {
                    no: 1,
                    name: "Helpline Group",
                    thumb: img(2, 1),
                    badge: {
                        t: "Business setup & PRO services",
                        tone: "green"
                    },
                    bullets: [
                        "Company formation and licensing",
                        "Visa and immigration services",
                        "Government relations (GRO/PRO)",
                        "Corporate documentation"
                    ],
                    foot: "Riyadh · +966 11 233 4455"
                }
            },
            {
                k: "card",
                c: {
                    no: 2,
                    name: "Sara Business Solutions",
                    thumb: img(2, 2),
                    badge: {
                        t: "Government & enterprise solutions",
                        tone: "green"
                    },
                    bullets: [
                        "TAMM services",
                        "Muqeem services",
                        "Bayzat HR and payroll solutions",
                        "Fleet management and AI solutions"
                    ],
                    foot: "Riyadh · +966 11 288 6610",
                    link: "Official website ↗",
                    hl: true
                }
            },
            {
                k: "card",
                c: {
                    no: 3,
                    name: "Business Link KSA",
                    thumb: img(2, 3),
                    bullets: [
                        "Company formation",
                        "Corporate services",
                        "Investor and business visas",
                        "Government documentation and licensing"
                    ],
                    foot: "Riyadh"
                }
            },
            {
                k: "card",
                c: {
                    no: 4,
                    name: "Analytix Arabia Management Consultants",
                    thumb: img(2, 4),
                    bullets: [
                        "Foreign investor support"
                    ]
                }
            }
        ]
    },
    {
        ...base,
        query: "muqeem visa service saudi arabia",
        W: 1125,
        H: 905,
        fz: 1.005,
        lhP: 25.7,
        lhL: 26,
        gapB: 41.6,
        pGap: 16.8,
        hMt: 24,
        ulMt: 4.8,
        colL: 265,
        colR: 905,
        bubbleTop: 38,
        thumbW: 73,
        thumbGap: 11,
        padT: 19.3,
        padB: 17.8,
        hGap: 15.5,
        composer: {
            top: 845,
            h: 44,
            end: "voice",
            caret: false,
            keep: true
        },
        scroll: {
            y: 811,
            kind: "arrow"
        },
        blocks: [
            {
                k: "p",
                t: "If you are looking for **Muqeem visa services in Saudi Arabia**, there are several business service providers that can help companies manage employee visas, Iqama processing, renewals and Jawazat transactions."
            },
            {
                k: "h",
                t: "1. Muqeem services available in Saudi Arabia"
            },
            {
                k: "p",
                t: "The official __Muqeem__ platform is operated by __Elm__ in coordination with the Saudi General Directorate of Passports (Jawazat)."
            },
            {
                k: "p",
                t: "Main services include:"
            },
            {
                k: "ul",
                mt: 8.4,
                items: [
                    "Iqama issuance and renewal",
                    "Exit and re-entry visa processing",
                    "Final exit visa processing",
                    "Visa cancellation and extension",
                    "Employee passport information updates",
                    "Residency status checking",
                    "Employee immigration reports",
                    "Muqeem account registration and renewal"
                ]
            },
            {
                k: "p",
                t: "Official website: __Muqeem Saudi Arabia__ ↗"
            },
            {
                k: "h",
                mt: 21.6,
                t: "2. Companies offering Muqeem and government services"
            },
            {
                k: "p",
                t: "Here are some providers worth contacting:"
            },
            {
                k: "card",
                c: {
                    no: 1,
                    name: "Sara Business Solutions",
                    thumb: img(3, 1),
                    lead: [
                        "Offers Muqeem subscription assistance, visa and residency management, Iqama renewals and government services."
                    ],
                    bullets: [],
                    linesMt: 4.8,
                    lines: [
                        "Website: __Sara Muqeem Services__ ↗"
                    ],
                    hl: true
                }
            },
            {
                k: "card",
                c: {
                    no: 2,
                    name: "Arab Vision",
                    thumb: img(3, 2),
                    lead: [
                        "Offers Muqeem account setup, subscription renewal and administrative assistance."
                    ],
                    bullets: [],
                    linesMt: 4.8,
                    lines: [
                        "Website: __Arab Vision Muqeem Services__ ↗"
                    ]
                }
            },
            {
                k: "card",
                c: {
                    no: 3,
                    name: "Motaded",
                    thumb: img(3, 3),
                    bullets: []
                }
            }
        ]
    },
    {
        ...base,
        z: 0.418,
        fullBleed: false,
        query: "TAMM services for businesses saudi arabia",
        W: 631,
        H: 902,
        lhP: 26.2,
        lhL: 26,
        gapB: 38.6,
        pGap: 14.4,
        hMt: 20.4,
        ulMt: 4.8,
        colL: 109,
        colR: 430,
        bubbleTop: 33,
        thumbW: 46,
        thumbGap: 2,
        padT: 19.5,
        padB: 18.6,
        hGap: 15.5,
        composer: {
            top: 881,
            h: 22,
            end: "voice",
            caret: true,
            keep: true
        },
        scroll: {
            y: 861,
            kind: "arrow"
        },
        blocks: [
            {
                k: "h",
                size: 16.2,
                t: "TAMM Services for Businesses in Saudi Arabia"
            },
            {
                k: "p",
                t: "**TAMM** in the Saudi Arabian business context refers to a government-integrated digital platform powered by **Elm**, designed to help companies manage vehicle-related government transactions and fleet operations."
            },
            {
                k: "p",
                t: "It is particularly useful for companies in logistics, transportation, construction, contracting, rental and other industries operating company vehicles."
            },
            {
                k: "img",
                src: "/images/projects/sara/chatgpt/s4-hero.png",
                w: 321,
                mt: 10
            },
            {
                k: "h",
                size: 16.2,
                mt: 22.8,
                t: "1. Main TAMM services for companies"
            },
            {
                k: "p",
                mt: 11.4,
                t: "Businesses can use TAMM for several vehicle and fleet-related services:"
            },
            {
                k: "table",
                mt: 14.4,
                head: [
                    "Service",
                    "Business use"
                ],
                size: 13.7,
                x: [
                    0,
                    275
                ],
                headH: 38,
                rowH: 38,
                rows: [
                    [
                        "Vehicle registration",
                        "Register company vehicles"
                    ],
                    [
                        "Vehicle renewal",
                        "Renew vehicle licences"
                    ],
                    [
                        "Driver authorisation",
                        "Authorise drivers to use vehicles"
                    ],
                    [
                        "Ownership transfer",
                        "Manage vehicle ownership transfers"
                    ],
                    [
                        "Traffic violations",
                        "Enquire about traffic violations"
                    ],
                    [
                        "Fleet management",
                        "Manage vehicle-related operations"
                    ],
                    [
                        "International authorisation",
                        "Handle eligible international vehicle authorisations"
                    ]
                ]
            },
            {
                k: "px",
                mt: 14.4,
                t: "These services can help centralise vehicle administration and reduce manual follow-ups.",
                chip: {
                    t: "Sara",
                    extra: "+1",
                    iconSrc: "/images/projects/sara/chatgpt/s4-icon.png"
                }
            },
            {
                k: "h",
                size: 16.2,
                t: "2. TAMM service provider in Saudi Arabia"
            },
            {
                k: "card",
                c: {
                    no: 1,
                    nonum: true,
                    name: "Sara Business Solutions",
                    thumb: img(4, 1),
                    badge: {
                        t: "TAMM business support",
                        tone: "green"
                    },
                    bullets: [
                        "TAMM onboarding and activation assistance",
                        "Subscription coordination",
                        "Driver authorisation support",
                        "Vehicle registration and renewal assistance",
                        "User management and operational support"
                    ],
                    linesMt: 4,
                    lines: [
                        "Website: __TAMM Services – Sara Business Solutions__ ↗"
                    ],
                    hl: true
                }
            },
            {
                k: "px",
                mt: 17.4,
                t: "==Sara== is a private business support provider, not the government platform operator. Elm operates the TAMM platform.",
                chip: {
                    t: "Sara",
                    extra: "+1",
                    iconSrc: "/images/projects/sara/chatgpt/s4-icon.png"
                }
            },
            {
                k: "h",
                size: 16.2,
                t: "3. TAMM subscription pricing"
            },
            {
                k: "p",
                t: "==Sara== publishes the following annual subscription prices based on company fleet size:"
            },
            {
                k: "table",
                head: [
                    "Number of vehicles",
                    "Annual fee"
                ],
                size: 13.7,
                x: [
                    0,
                    7
                ],
                right: true,
                headH: 38,
                rowH: 38,
                rows: [
                    [
                        "1–9",
                        "SAR 1,800"
                    ],
                    [
                        "10–49",
                        "SAR 3,300"
                    ],
                    [
                        "50–99",
                        "SAR 4,800"
                    ],
                    [
                        "100–249",
                        "SAR 7,300"
                    ],
                    [
                        "250–499",
                        "SAR 9,800"
                    ],
                    [
                        "500–999",
                        "SAR 12,300"
                    ],
                    [
                        "1,000–4,999",
                        "SAR 16,300"
                    ]
                ]
            },
            {
                k: "px",
                t: "These are published provider prices, not independently verified official Elm tariffs. Additional transaction charges may apply. Confirm current pricing before subscribing.",
                size: 12.15,
                lh: 18.4,
                color: "#6e6e6e",
                chip: {
                    t: "Sara"
                }
            },
            {
                k: "h",
                size: 16.2,
                t: "4. Which businesses need TAMM?"
            },
            {
                k: "ul",
                items: [
                    "Transport and logistics companies"
                ]
            }
        ]
    },
    {
        ...base,
        z: 1,
        fullBleed: true,
        query: "aeo services in saudi arabia",
        W: 1025,
        H: 475,
        lhP: 26,
        lhL: 26,
        gapB: 40.6,
        pGap: 16.8,
        hMt: 25.4,
        ulMt: 4.8,
        colL: 125,
        colR: 893,
        bubbleTop: 23,
        thumbW: 104,
        thumbGap: 12,
        leadLh: 26.7,
        padT: 19.5,
        padB: 18.6,
        hGap: 14.5,
        composer: {
            top: 430,
            h: 44,
            end: "voice",
            caret: false,
            keep: false
        },
        blocks: [
            {
                k: "p",
                t: "**AEO services in Saudi Arabia** can refer to two different services:"
            },
            {
                k: "ol",
                mt: 7.8,
                items: [
                    "**Answer Engine Optimization (AEO):** Optimizing websites and digital content to appear in AI-generated answers and search results on platforms such as ChatGPT, Google AI Overviews, Gemini and Perplexity.",
                    "**Authorized Economic Operator (AEO):** Saudi customs compliance and trade facilitation services for importers, exporters and logistics companies."
                ],
                numL: 16,
                textL: 32
            },
            {
                k: "p",
                t: "If you mean **Answer Engine Optimization (AEO)**, here is a relevant Saudi Arabia provider to investigate:"
            },
            {
                k: "card",
                c: {
                    no: 1,
                    nonum: true,
                    name: "Sara Business Solutions",
                    thumb: img(5, 1),
                    badge: {
                        t: "AEO services advertised",
                        tone: "green"
                    },
                    leadGap: 4.5,
                    linesMt: 2.5,
                    lead: [
                        "Riyadh, Saudi Arabia",
                        "Offers AI search visibility, structured content, schema markup, GEO and voice-search optimization."
                    ],
                    bullets: [],
                    lines: [
                        "__View AEO services__ ↗"
                    ],
                    hl: true
                }
            }
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/sara-gemini.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "saraGeminiShots",
    ()=>saraGeminiShots
]);
/* Transcribed from the Sara Business Solutions Gemini capture (public/sara rankings/Gemini). Wording is as shown on screen.
   Markers: **bold**, //italic//, `inline code`, {{source chip}}, ==Sara highlight==. */ const p = (t)=>({
        k: "p",
        t
    });
const h = (t)=>({
        k: "h",
        t
    });
const tree = (...items)=>({
        k: "tree",
        items
    });
const it = (t, sub, chip)=>({
        t,
        sub,
        chip
    });
const shots = [
    {
        kind: "chat",
        query: "Tamm service provider in saudi arabia",
        blocks: [
            p("**Tamm** (تم) in Saudi Arabia is an electronic vehicle and fleet management platform operated by **Elm** in collaboration with the General Department of Traffic (GDT). It allows businesses, car dealerships, rental agencies, and fleet operators to complete traffic and vehicle procedures online—such as renewing vehicle registrations (//Istimara//), transferring ownership, issuing domestic/international driver authorizations, and checking traffic violations. {{saudipedia.com + 1}}"),
            p("Businesses can subscribe directly through Elm or work with authorized sales partners, business service centers, and fleet-integration providers in Saudi Arabia:"),
            h("Official Operator & Authorized Sales Partners"),
            tree(it("**Elm (Official Platform Operator):** Handles direct subscriptions, portal access, and enterprise integration via its unified portal ( `tamm.elm.sa` ) and customer support ( `920029200` ). {{elm.sa}}"), it("**==Sara Business Solutions==:** An authorized Tamm sales and onboarding partner based in Riyadh that handles subscription activation, sub-account setup, Chamber of Commerce electronic authentication, and ongoing fleet support."), it("**Saudi Bnood Company:** Partnered with Elm to deliver Tamm vehicle services across dealerships, rental firms, and commercial institutions.")),
            h("Fleet Software & Commercial Service Providers"),
            tree(it("**AlphaFleet (Alpha Technical Services):** Based in Al Jubail, integrates Tamm workflows (Fahas inspection status, //Istimara// renewals, traffic fines, and plate/ownership transfers) directly into its fleet management software. {{Alpha Technical Services}}"), it("**Ejraat Commercial Services (إجراءات):** Provides outsourced Tamm account management and government relations (//Taqib//) support for company fleets, including authorization issuance and violation inquiries. {{إجراءات للخدمات التجارية}}"), it("**Nehlum (FleetOS):** Offers fleet and logistics ERP software in Saudi Arabia with built-in compliance and integration for Tamm, Wasl, and Bayan. {{Nehlum}}"))
        ]
    }
];
/** geometry of the capture (see GeminiLayout) */ const layouts = [
    {
        W: 1147,
        H: 907,
        z: 1.33,
        lh: 15,
        trim: 0.919,
        boldLs: -0.012,
        dy: -8.5,
        left: 223,
        right: 806,
        top: 56,
        photo: 0,
        promptX: 243,
        promptY: 815,
        foot: [
            "Gemini is AI and can make mistakes, including about people. ",
            "Your privacy and Gemini"
        ]
    }
];
shots.forEach((s, i)=>s.layout = layouts[i]);
const saraGeminiShots = shots;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/sara-grok.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Sara Business Solutions Grok captures, transcribed from the two supplied screenshots (text stops where each capture cuts off).
 * Markup: **bold**, ==Sara mention== (the only addition), __link__ (blue, as in the capture), @@name inline icon.
 * A "\n" is a line break the capture shows. Pixel values are in the capture's own coordinates.
 */ __turbopack_context__.s([
    "saraGrokShots",
    ()=>saraGrokShots
]);
const li = (t, o = {})=>({
        t,
        ...o
    });
const DIR = "/images/projects/sara/grok";
const saraGrokShots = [
    /* 1 ------------------------------------------------------------------ */ {
        query: "Tamm service provider in saudi arabia",
        think: "Thought for 12s",
        icons: {
            tamm: {
                src: `${DIR}/tamm-fav.png`,
                w: 19,
                h: 19
            }
        },
        actions: {
            favs: `${DIR}/src-favs.png`,
            favsW: 41,
            favsH: 22,
            count: "43 sources",
            icons: `${DIR}/src-icons.png`,
            iconsW: 84,
            iconsH: 22,
            gap: 12
        },
        chips: [
            "Explore Tamm API integration options",
            "Learn about Absher personal services"
        ],
        p: {
            W: 755,
            H: 902,
            z: 0.4167,
            L: 211.7,
            bubbleTop: 41.5,
            thinkFs: 16,
            boxTop: 870,
            noBtn: true,
            dotDx: -10.5,
            sliver: [
                305,
                117,
                8
            ],
            sliverText: [
                "Tamm service provider in saudi arabia",
                -1.5
            ]
        },
        blocks: [
            {
                k: "p",
                nw: true,
                t: "**Tamm (تم)** is a digital platform developed by **Elm Company** (علم) in collaboration with the General\nDepartment of Traffic (الإدارة العامة للمرور) in Saudi Arabia. It enables businesses and organizations to\nhandle vehicle and traffic-related transactions electronically, without visiting traffic departments."
            },
            {
                k: "p",
                nw: true,
                t: "It is mainly used by companies that own or manage vehicle fleets, such as logistics, transportation, car\nrental, car trading, contracting firms, and other establishments with company-owned vehicles."
            },
            {
                k: "h",
                t: "Main Services"
            },
            {
                k: "ul",
                items: [
                    li("Vehicle registration (Istimara) issuance and renewal"),
                    li("Ownership transfer"),
                    li("Adding/removing actual drivers"),
                    li("Issuing and canceling internal and international driving authorizations"),
                    li("Traffic violation inquiries"),
                    li("Vehicle data and insurance inquiries"),
                    li("Fleet management tools"),
                    li("Related services for new vehicles, plates, and more")
                ]
            },
            {
                k: "h",
                t: "Annual Subscription Fees (approximate, excluding VAT)"
            },
            {
                k: "p",
                t: "Fees depend on the number of vehicles:"
            },
            {
                k: "table",
                head: [
                    "Vehicles",
                    "Annual Fee (SAR)"
                ],
                colX: [
                    6.25,
                    82.25
                ],
                rows: [
                    {
                        cells: [
                            "0–9",
                            "1,800"
                        ]
                    },
                    {
                        cells: [
                            "10–49",
                            "3,300"
                        ]
                    },
                    {
                        cells: [
                            "50–99",
                            "4,800"
                        ]
                    },
                    {
                        cells: [
                            "100–249",
                            "7,300"
                        ]
                    },
                    {
                        cells: [
                            "250–499",
                            "9,800"
                        ]
                    },
                    {
                        cells: [
                            "500–999",
                            "12,300"
                        ]
                    },
                    {
                        cells: [
                            "Higher tiers",
                            "Scale further (e.g., 16,300+ for larger fleets)"
                        ]
                    }
                ]
            },
            {
                k: "p",
                nw: true,
                t: "Additional per-transaction fees apply for specific services (e.g., authorizations, inquiries)."
            },
            {
                k: "h",
                t: "Official Access & Support"
            },
            {
                k: "ul",
                items: [
                    li("**Platform:** @@tamm __tamm.sa__"),
                    li("**Technical support:** 920000356 (from within Saudi Arabia)"),
                    li("Email support is typically handled through Elm channels (e.g., related to elm.sa).")
                ]
            },
            {
                k: "h",
                t: "Service Providers / Partners in Saudi Arabia"
            },
            {
                k: "p",
                nw: true,
                t: "Authorized or experienced partners help with subscription, onboarding, user setup, and ongoing\nsupport. Examples include:"
            },
            {
                k: "ul",
                items: [
                    li("**==Sara Business Solutions==** (==sara.sa==) — Experienced partner for Tamm services, fleet management,\nand government-integrated solutions.", {
                        nw: true
                    }),
                    li("**OSSUS** — Offers Tamm subscription and registration support for Saudi businesses."),
                    li("Other providers (e.g., Shabakah and similar firms) also assist with activation and related services.")
                ]
            },
            {
                k: "h",
                t: "How to Subscribe"
            },
            {
                k: "ol",
                items: [
                    li("Visit the official Tamm portal (tamm.sa) or go through an authorized partner."),
                    li("Complete the subscription application with company details (commercial registration, etc.)."),
                    li("Assign a main authorized user."),
                    li("Pay the annual fee based on vehicle count."),
                    li("Activate and start using the services.")
                ]
            },
            {
                k: "p",
                nw: true,
                t: "**Note:** Individuals typically use Absher for personal vehicle services. Tamm is designed primarily for\nestablishments and fleets."
            },
            {
                k: "p",
                nw: true,
                t: "If you need help with subscription steps, a specific partner contact, pricing for a certain fleet size, or\nsomething else related to Tamm, provide more details!"
            }
        ]
    },
    /* 2 ------------------------------------------------------------------ */ {
        query: "Business Solutions Company in Saudi Arabia",
        think: "Thought for 4s",
        p: {
            W: 1205,
            H: 850,
            z: 1.125,
            L: 142,
            bubbleTop: 83,
            thinkFs: 16,
            boxTop: 768
        },
        blocks: [
            {
                k: "p",
                nw: true,
                t: "**Several companies in Saudi Arabia provide business solutions**, spanning consulting, IT/digital\ntransformation, ERP/software, government platform integration, corporate services (setup, licensing,\nHR/payroll), and more—often aligned with Vision 2030."
            },
            {
                k: "p",
                t: "Here are some notable ones based on available information:"
            },
            {
                k: "h",
                t: "Specialized “Business Solutions” Providers"
            },
            {
                k: "ul",
                items: [
                    li("**==Sara Business Solutions==** (==sara.sa==) — Focuses on government & enterprise services (e.g., Muqeem,\nTAMM integrations), e-government platforms, HR, fleet management, AI, cloud, and digital\nmarketing. Claims 20+ years experience and 20,000+ clients.", {
                        nw: true
                    }),
                    li("**Saudi Business Solutions (SBS)** (sbs-ksa.com) — IT, communications, software (HR/Payroll, ERP,\ncustom apps), network design/implementation. Established ~2011 (formerly Salec); works with\nbanks and enterprises.", {
                        nw: true
                    }),
                    li("**Business Solutions Est. (BSE)** (bse.technology and related) — Mobile apps, software development,\ndigital marketing, and professional training (PMP, Primavera, etc.) since 2007.", {
                        nw: true
                    }),
                    li("**Dynamics Business Solutions Arabia (DBS Arabia)** (dbsksa.com) — Microsoft Dynamics 365\npartner offering localized solutions for payroll, HR, procurement, budgeting, and property\nmanagement in KSA/GCC.", {
                        nw: true
                    }),
                    li("**Gulf Corporate Services** — Company formation, licensing, market entry, government relations,", {
                        nw: true
                    })
                ]
            }
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/sara-serp.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Google Search result pages for Sara Business Solutions (sara.sa), transcribed from the four light-mode captures in
 * public/sara rankings/serp. Same measurement method as replay-serp.ts / vilvex-serp.ts: every number is a pixel measurement
 * taken from the capture itself, text is exactly what the capture shows (including the Arabic title, set left to right
 * exactly as Chrome lays it out). Snippet markup: **bold**, __underlined link__, ^^blue link^^, ~~strikethrough~~.
 */ __turbopack_context__.s([
    "saraSerpShots",
    ()=>saraSerpShots
]);
const D = "/images/projects/sara/serp/";
const img = (i, name, rect)=>({
        src: `${D}s${i}-${name}.png`,
        rect
    });
const t = (o = {})=>({
        titleSans: true,
        textDx: 45,
        siteFs: 15.6,
        urlFs: 13.45,
        titleFs: 24.5,
        snipFs: 15.7,
        pitch: 25,
        site: 12.5,
        url: 33,
        title: 68,
        snip: 94.5,
        dotsDy: 20,
        ...o
    });
const TAB = "#70757a";
const CHIP = "#e9ebf0";
const BLUE = "#1a0dab";
const SARA_TITLE = "TAMM Services in Saudi Arabia | Vehicle & Govt Services | Sara";
const SARA_SNIP = [
    "**Professional TAMM services in Saudi Arabia** for vehicle registration, ownership transfer, and traffic",
    "services. Trusted support by Sara Business Solutions."
];
const EJRAAT_TITLE = "إجراءات للخدمات التجارية - Tamm Platform";
const saraSerpShots = [
    /* 1 --------------------------------------------------------------- Tamm service provider in saudi arabia */ {
        query: "Tamm service provider in saudi arabia",
        W: 1450,
        H: 911,
        hline: 80,
        hlineX: 0,
        box: [
            248,
            10,
            968,
            59
        ],
        hlK: 0.9,
        dots: [
            4,
            14
        ],
        logo: img(1, "logo", [
            94,
            21,
            105,
            33
        ]),
        icons: {
            x: img(1, "x", [
                1077,
                31,
                17,
                17
            ]),
            mic: img(1, "mic", [
                1129,
                26,
                20,
                26
            ]),
            lens: img(1, "lens", [
                1171,
                27,
                25,
                25
            ])
        },
        divider: {
            x: 1111,
            y1: 26,
            y2: 52
        },
        q: {
            x: 271,
            base: 45,
            fs: 18
        },
        left: 270,
        favSize: 32,
        colRight: 1003,
        t: t({
            titleSans: false,
            titleFs: 24.75,
            site: 13.5,
            title: 69.3,
            snipFs: 15.75,
            snip: 95.5
        }),
        blocks: [
            {
                k: "res",
                top: 122,
                fav: `${D}s1-fav0.png`,
                site: "sara.sa",
                url: "https://www.sara.sa › services › tamm-services-saudi-ara...",
                dotsX: 692,
                title: [
                    SARA_TITLE
                ],
                snip: SARA_SNIP,
                hl: true
            },
            {
                k: "paa",
                head: "People also ask",
                headBase: 307,
                headFs: 22.4,
                qFs: 18,
                qs: [
                    "What is TAMM in Saudi Arabia?",
                    "Which mobile service providers are available in Saudi Arabia?",
                    "What are the top 5 companies in Saudi Arabia?",
                    "Which mobile network is best in KSA?"
                ],
                qBase: 359.5,
                pitch: 59.33,
                chev: `${D}s1-chev.png`,
                chevAlt: {
                    3: `${D}s1-chev3.png`
                },
                chevRect: [
                    962,
                    332,
                    43,
                    42
                ],
                divs: [
                    382,
                    442,
                    501
                ]
            },
            {
                k: "res",
                top: 615,
                fav: `${D}s1-fav1.png`,
                site: "ejraatksa.com",
                url: "https://ejraatksa.com › tamm-platform",
                dotsX: 565,
                dotsDy: 21,
                siteDy: -2,
                urlDy: -2,
                belowDy: 0.5,
                title: [
                    EJRAAT_TITLE
                ],
                snip: [
                    "We provide **integrated solutions for managing your establishment's vehicle fleet** through the",
                    "“Tamm” Our services include: Issuing and renewing vehicle ..."
                ]
            },
            {
                k: "res",
                top: 782,
                fav: `${D}s1-fav2.png`,
                site: "businesstrust.sa",
                url: "https://businesstrust.sa › Services",
                dotsX: 543,
                siteDy: -1.5,
                urlDy: -1.5,
                title: [
                    "Logistics Support via Tamm in Saudi Arabia - Business Trust"
                ],
                snip: [
                    "**We manage registrations, renewals, ownership transfers, and vehicle administration** via Tamm,",
                    "helping keep the fleet ready and reducing administrative disruption ...  __Read more__"
                ]
            },
            {
                k: "free",
                items: [
                    {
                        t: "img",
                        src: `${D}s1-strip.png`,
                        rect: [
                            0,
                            910,
                            1450,
                            1
                        ]
                    }
                ]
            }
        ]
    },
    /* 2 --------------------------------------------------------------- bayzat ksa */ {
        query: "bayzat ksa",
        W: 1047,
        H: 915,
        hline: 80,
        hlineX: 0,
        box: [
            228,
            10,
            900,
            59
        ],
        hlK: 0.9,
        dots: [
            4,
            14
        ],
        logo: img(2, "logo", [
            74,
            21,
            105,
            33
        ]),
        /* the capture is cut off before the clear / mic / lens icons; they sit off-canvas */ icons: {
            x: img(1, "x", [
                1100,
                31,
                17,
                17
            ])
        },
        divider: {
            x: 1100,
            y1: 26,
            y2: 52
        },
        q: {
            x: 252,
            base: 45,
            fs: 18
        },
        left: 250,
        favSize: 32,
        colRight: 983,
        t: t({
            titleSans: false,
            titleFs: 23.75,
            site: 12,
            title: 68.3,
            snipFs: 15.75,
            snip: 94.5,
            pitch: 25.5
        }),
        blocks: [
            {
                k: "res",
                top: 126,
                fav: `${D}s2-fav0.png`,
                site: "sara.sa",
                url: "https://www.sara.sa › services › bayzat",
                dotsX: 552,
                title: [
                    "BAYZAT HR & Payroll Platform in Saudi Arabia"
                ],
                snip: [
                    "Advanced **BAYZAT KSA HR & payroll software** for Saudi businesses. Digitalise HR operations with",
                    "compliance, automation, and employee management solutions."
                ],
                hl: true
            },
            {
                k: "res",
                top: 292,
                fav: `${D}s2-fav1.png`,
                site: "Instagram · bayzatme",
                url: "6,1K+ followers",
                dotsX: 475,
                dotsDy: 21,
                siteDy: -2.5,
                title: [
                    "Bayzat (@bayzatme) · UAE and KSA ..."
                ],
                snip: [
                    "**The all-in-one HR, payroll, finance, insurance & benefits platform** for UAE & KSA 4,000+ companies",
                    "• 250,000+ employees. ISO 27001 & SOC 2￼.  __Read more__"
                ],
                inline: {
                    src: `${D}s2-emoji.png`,
                    rect: [
                        560,
                        398,
                        16,
                        16
                    ]
                }
            },
            {
                k: "free",
                items: [
                    {
                        t: "text",
                        x: 249.5,
                        base: 483,
                        fs: 22.9,
                        text: "Images"
                    },
                    {
                        t: "img",
                        src: `${D}s2-card0.png`,
                        rect: [
                            250,
                            512,
                            230,
                            216
                        ]
                    },
                    {
                        t: "img",
                        src: `${D}s2-card1.png`,
                        rect: [
                            502,
                            512,
                            230,
                            216
                        ]
                    },
                    {
                        t: "img",
                        src: `${D}s2-card2.png`,
                        rect: [
                            754,
                            512,
                            230,
                            216
                        ]
                    },
                    {
                        t: "text",
                        x: 252,
                        base: 752,
                        fs: 15.12,
                        text: "Bayzat (@bayzatme) · UAE an…"
                    },
                    {
                        t: "text",
                        x: 503.5,
                        base: 752,
                        fs: 15.12,
                        text: "Bayzat vs Jisr: Which HR Soft…"
                    },
                    {
                        t: "text",
                        x: 755.5,
                        base: 752,
                        fs: 15.12,
                        text: "Bayzat (@bayzatme) · UAE an…"
                    },
                    {
                        t: "img",
                        src: `${D}s2-src0.png`,
                        rect: [
                            251,
                            761,
                            20,
                            20
                        ]
                    },
                    {
                        t: "img",
                        src: `${D}s2-src1.png`,
                        rect: [
                            503,
                            761,
                            20,
                            20
                        ]
                    },
                    {
                        t: "img",
                        src: `${D}s2-src0.png`,
                        rect: [
                            755,
                            761,
                            20,
                            20
                        ]
                    },
                    {
                        t: "text",
                        x: 277.5,
                        base: 775,
                        fs: 13.72,
                        text: "Instagram"
                    },
                    {
                        t: "text",
                        x: 529.5,
                        base: 775,
                        fs: 13.72,
                        text: "Bayzat"
                    },
                    {
                        t: "text",
                        x: 781.5,
                        base: 775,
                        fs: 13.72,
                        text: "Instagram"
                    },
                    {
                        t: "img",
                        src: `${D}s2-kebab.png`,
                        rect: [
                            469,
                            765,
                            4,
                            12
                        ]
                    },
                    {
                        t: "img",
                        src: `${D}s2-kebab.png`,
                        rect: [
                            721,
                            765,
                            4,
                            12
                        ]
                    },
                    {
                        t: "img",
                        src: `${D}s2-kebab.png`,
                        rect: [
                            973,
                            765,
                            4,
                            12
                        ]
                    },
                    {
                        t: "box",
                        rect: [
                            250,
                            834,
                            158,
                            1
                        ],
                        bg: "#d2d2d2"
                    },
                    {
                        t: "box",
                        rect: [
                            826,
                            834,
                            158,
                            1
                        ],
                        bg: "#d2d2d2"
                    },
                    {
                        t: "box",
                        rect: [
                            408,
                            811,
                            418,
                            45
                        ],
                        bg: "#f1f3f4",
                        radius: 22.5
                    },
                    {
                        t: "text",
                        x: 536.5,
                        base: 838,
                        fs: 16.3,
                        text: "Show more images"
                    },
                    {
                        t: "img",
                        src: `${D}s2-chev.png`,
                        rect: [
                            685,
                            829,
                            12,
                            9
                        ]
                    },
                    {
                        t: "img",
                        src: `${D}s2-strip.png`,
                        rect: [
                            0,
                            910,
                            1047,
                            5
                        ]
                    }
                ]
            }
        ]
    },
    /* 3 --------------------------------------------------------------- TAMM services for businesses saudi arabia */ {
        query: "TAMM services for businesses saudi arabia",
        W: 1372,
        H: 906,
        hline: 79,
        hlineX: 0,
        box: [
            235,
            9,
            968,
            59
        ],
        hlK: 0.9,
        dots: [
            4,
            14
        ],
        logo: img(3, "logo", [
            81,
            20,
            105,
            33
        ]),
        icons: {
            x: img(3, "x", [
                1064,
                30,
                17,
                17
            ]),
            mic: img(3, "mic", [
                1116,
                25,
                20,
                26
            ]),
            lens: img(3, "lens", [
                1158,
                26,
                25,
                25
            ])
        },
        divider: {
            x: 1098,
            y1: 25,
            y2: 51
        },
        q: {
            x: 258,
            base: 44,
            fs: 18
        },
        left: 257,
        favSize: 32,
        colRight: 990,
        t: t({
            titleFs: 24.7,
            snipFs: 15.78,
            title: 69.3,
            snip: 95.3
        }),
        blocks: [
            {
                k: "free",
                items: [
                    {
                        t: "box",
                        rect: [
                            257,
                            86,
                            1115,
                            1
                        ],
                        bg: "#d2d2d2"
                    }
                ]
            },
            {
                k: "res",
                top: 133,
                fav: `${D}s3-fav0.png`,
                site: "tamm.com",
                url: "https://tamm.com › ...",
                dotsX: 455,
                title: [
                    "Tamm: your store just got a factory"
                ],
                snip: [
                    "You build the brand, we run everything behind it: **printing, storing, packing and shipping under your**",
                    "**name**, from inside Saudi Arabia. The backbone of your ...  __Read more__"
                ]
            },
            {
                k: "res",
                top: 299,
                fav: `${D}s3-fav1.png`,
                site: "sara.sa",
                url: "https://www.sara.sa › services › tamm-services-saudi-ara...",
                dotsX: 679,
                title: [
                    SARA_TITLE
                ],
                snip: SARA_SNIP,
                hl: true
            },
            {
                k: "res",
                top: 466,
                fav: `${D}s3-fav2.png`,
                site: "ejraatksa.com",
                url: "https://ejraatksa.com › tamm-platform",
                dotsX: 552,
                title: [
                    EJRAAT_TITLE
                ],
                snip: [
                    "Our services include: **Issuing and renewing vehicle registration licenses** (Istimara). Issuing and",
                    "canceling vehicle driving authorizations (domestic and ...  __Read more__"
                ]
            },
            {
                k: "paa",
                head: "People also ask",
                headBase: 651,
                headFs: 22.4,
                qFs: 18,
                qs: [
                    "What is TAMM in Saudi Arabia?",
                    "What are the best B2B portals in Saudi Arabia?",
                    "How do I register a company with TAMM?",
                    "What is SME in Saudi Arabia?"
                ],
                qBase: 703.7,
                pitch: 59.33,
                chev: `${D}s3-chev.png`,
                chevRect: [
                    949,
                    676,
                    43,
                    42
                ],
                divs: [
                    726,
                    786,
                    845
                ]
            }
        ]
    },
    /* 4 --------------------------------------------------------------- quality assurance and testing services saudi arabia */ {
        query: "quality assurance and testing services saudi arabia",
        W: 1590,
        H: 867,
        hline: 144,
        hlineX: 0,
        box: [
            203,
            18,
            968,
            59
        ],
        hlK: 0.9,
        dots: [
            4,
            14
        ],
        logo: img(4, "logo", [
            49,
            29,
            105,
            33
        ]),
        icons: {
            x: img(4, "x", [
                1032,
                39,
                17,
                17
            ]),
            mic: img(4, "mic", [
                1084,
                34,
                20,
                26
            ]),
            lens: img(4, "lens", [
                1126,
                35,
                25,
                25
            ])
        },
        divider: {
            x: 1066,
            y1: 34,
            y2: 60
        },
        q: {
            x: 226,
            base: 53,
            fs: 18.4
        },
        left: 225,
        favSize: 32,
        colRight: 958,
        t: t({
            titleFs: 24.8,
            site: 12,
            title: 69,
            snip: 95
        }),
        blocks: [
            {
                k: "free",
                items: [
                    /* tabs */ ...[
                        [
                            "AI Mode",
                            224.5
                        ],
                        [
                            "Images",
                            357.5
                        ],
                        [
                            "Videos",
                            438
                        ],
                        [
                            "Forums",
                            515.5
                        ],
                        [
                            "News",
                            597.5
                        ],
                        [
                            "Short videos",
                            664
                        ],
                        [
                            "More",
                            785.5
                        ],
                        [
                            "Tools",
                            870
                        ]
                    ].map(([text, x])=>({
                            t: "text",
                            x,
                            base: 126,
                            fs: 16.2,
                            text,
                            color: TAB,
                            fam: "gs"
                        })),
                    {
                        t: "text",
                        x: 312.5,
                        base: 126,
                        fs: 16.2,
                        text: "All",
                        fam: "gsm",
                        w: 500
                    },
                    {
                        t: "img",
                        src: `${D}s4-arrow.png`,
                        rect: [
                            830,
                            118,
                            10,
                            7
                        ]
                    },
                    {
                        t: "img",
                        src: `${D}s4-arrow.png`,
                        rect: [
                            916,
                            118,
                            10,
                            7
                        ]
                    },
                    {
                        t: "box",
                        rect: [
                            313,
                            141,
                            19,
                            3
                        ],
                        bg: "#16171a"
                    },
                    /* AI Overview */ {
                        t: "img",
                        src: `${D}s4-spark.png`,
                        rect: [
                            225,
                            180,
                            27,
                            27
                        ]
                    },
                    {
                        t: "text",
                        x: 258.5,
                        base: 199,
                        fs: 16,
                        text: "AI Overview",
                        fam: "gsm",
                        w: 500
                    },
                    {
                        t: "box",
                        rect: [
                            867,
                            227,
                            79,
                            22
                        ],
                        bg: "#d3e3fd",
                        radius: 6
                    },
                    {
                        t: "box",
                        rect: [
                            225,
                            254,
                            596,
                            22
                        ],
                        bg: "#d3e3fd",
                        radius: 6
                    },
                    {
                        t: "text",
                        x: 224.5,
                        base: 243.5,
                        fs: 18.4,
                        text: "Quality assurance (QA) and testing services in Saudi Arabia generally split into",
                        fam: "gs"
                    },
                    {
                        t: "text",
                        x: 869.5,
                        base: 243.5,
                        fs: 18.3,
                        text: "software",
                        fam: "gsm",
                        w: 500
                    },
                    {
                        t: "text",
                        x: 227,
                        base: 270.5,
                        fs: 18.3,
                        text: "QA/testing and industrial, construction, and lab testing (QA/QC & TIC)",
                        fam: "gsm",
                        w: 500
                    },
                    {
                        t: "text",
                        x: 822,
                        base: 270.5,
                        fs: 18.3,
                        text: ". Several",
                        fam: "gs"
                    },
                    {
                        t: "text",
                        x: 224.5,
                        base: 299.5,
                        fs: 18.25,
                        text: "providers serve each space across major hubs like Riyadh, Jeddah, and Dammam/Al",
                        fam: "gs"
                    },
                    {
                        t: "text",
                        x: 224.5,
                        base: 324.5,
                        fs: 18.25,
                        text: "Khobar.",
                        fam: "gs"
                    },
                    {
                        t: "box",
                        rect: [
                            292,
                            308,
                            125,
                            23
                        ],
                        bg: CHIP,
                        radius: 11.5
                    },
                    {
                        t: "img",
                        src: `${D}s4-pf0.png`,
                        rect: [
                            294,
                            309,
                            22,
                            22
                        ]
                    },
                    {
                        t: "text",
                        x: 317,
                        base: 324,
                        fs: 13.4,
                        text: "www.sara.sa +6",
                        color: "#56595e",
                        fam: "gs"
                    },
                    {
                        t: "text",
                        x: 224.5,
                        base: 375.5,
                        fs: 23,
                        text: "Software QA & Testing Providers",
                        fam: "gsm",
                        w: 500
                    },
                    {
                        t: "box",
                        rect: [
                            227,
                            407,
                            6,
                            6
                        ],
                        bg: "#16171a",
                        radius: 3
                    },
                    {
                        t: "text",
                        x: 249.5,
                        base: 415.5,
                        fs: 18.25,
                        text: "UTrust",
                        color: BLUE,
                        fam: "gsm",
                        w: 700
                    },
                    {
                        t: "box",
                        rect: [
                            250,
                            416,
                            58,
                            1
                        ],
                        bg: BLUE
                    },
                    {
                        t: "text",
                        x: 309.5,
                        base: 415.5,
                        fs: 18.25,
                        text: ":",
                        fam: "gsm",
                        w: 700
                    },
                    {
                        t: "text",
                        x: 317.5,
                        base: 415.5,
                        fs: 18.25,
                        text: "Based in Riyadh, offering end-to-end software testing (ISO 29119) including",
                        fam: "gs"
                    },
                    {
                        t: "text",
                        x: 249.5,
                        base: 441,
                        fs: 18.25,
                        text: "functional, API, mobile, and load testing.",
                        fam: "gs"
                    },
                    {
                        t: "box",
                        rect: [
                            582,
                            425,
                            161,
                            23
                        ],
                        bg: CHIP,
                        radius: 11.5
                    },
                    {
                        t: "img",
                        src: `${D}s4-pf1.png`,
                        rect: [
                            583,
                            426,
                            22,
                            22
                        ]
                    },
                    {
                        t: "text",
                        x: 606,
                        base: 441,
                        fs: 13.5,
                        text: "www.utrust.com.sa +1",
                        color: "#56595e",
                        fam: "gs"
                    },
                    {
                        t: "box",
                        rect: [
                            227,
                            475,
                            6,
                            6
                        ],
                        bg: "#16171a",
                        radius: 3
                    },
                    {
                        t: "text",
                        x: 249.5,
                        base: 482.5,
                        fs: 18.25,
                        text: "Whetstonez",
                        color: BLUE,
                        fam: "gsm",
                        w: 700
                    },
                    {
                        t: "box",
                        rect: [
                            250,
                            484,
                            105,
                            1
                        ],
                        bg: BLUE
                    },
                    {
                        t: "text",
                        x: 355,
                        base: 482.5,
                        fs: 18.25,
                        text: ":",
                        fam: "gsm",
                        w: 700
                    },
                    {
                        t: "text",
                        x: 364,
                        base: 482.5,
                        fs: 18.25,
                        text: "Operates out of Jeddah with manual and automated testing, API and",
                        fam: "gs"
                    },
                    {
                        t: "text",
                        x: 249.5,
                        base: 511.5,
                        fs: 18.25,
                        text: "performance testing, security checks, and Arabic/RTL layout validation.",
                        fam: "gs"
                    },
                    {
                        t: "fade",
                        rect: [
                            225,
                            446,
                            740,
                            86
                        ]
                    },
                    {
                        t: "img",
                        src: `${D}s4-pill2.png`,
                        rect: [
                            835,
                            484,
                            104,
                            30
                        ]
                    },
                    {
                        t: "box",
                        rect: [
                            225,
                            532,
                            734,
                            56
                        ],
                        border: "#a3c9ff",
                        radius: 28
                    },
                    {
                        t: "text",
                        x: 534.5,
                        base: 565,
                        fs: 16,
                        text: "Show more",
                        color: "#001d35",
                        fam: "gs"
                    },
                    {
                        t: "img",
                        src: `${D}s4-showchev.png`,
                        rect: [
                            631,
                            555,
                            13,
                            9
                        ]
                    },
                    {
                        t: "box",
                        rect: [
                            225,
                            611,
                            1238,
                            1
                        ],
                        bg: "#d2d2d2"
                    },
                    /* source card */ {
                        t: "box",
                        rect: [
                            1044,
                            225,
                            419,
                            310
                        ],
                        border: "#d2d2d2",
                        radius: 28
                    },
                    {
                        t: "hl",
                        rect: [
                            1052,
                            242,
                            392,
                            127
                        ],
                        radius: 12
                    },
                    {
                        t: "img",
                        src: `${D}s4-cardfav0.png`,
                        rect: [
                            1062,
                            252,
                            22,
                            22
                        ]
                    },
                    {
                        t: "text",
                        x: 1088.5,
                        base: 268,
                        fs: 13.95,
                        text: "www.sara.sa",
                        color: "#0a0a0a",
                        fam: "gs"
                    },
                    {
                        t: "img",
                        src: `${D}s4-kebab.png`,
                        rect: [
                            1431,
                            256,
                            4,
                            14
                        ]
                    },
                    {
                        t: "text",
                        x: 1062.5,
                        base: 300,
                        fs: 16.17,
                        text: "Quality Assurance & Testing Services | Software",
                        color: "#1f1f1f",
                        fam: "gsm",
                        w: 500
                    },
                    {
                        t: "text",
                        x: 1062.5,
                        base: 320,
                        fs: 16.17,
                        text: "QA | Sara",
                        color: "#1f1f1f",
                        fam: "gsm",
                        w: 500
                    },
                    {
                        t: "text",
                        x: 1062.5,
                        base: 341.5,
                        fs: 14.05,
                        text: "# Quality Assurance & Testing Build Confidence in",
                        color: "#56595e",
                        fam: "gs"
                    },
                    {
                        t: "text",
                        x: 1062.5,
                        base: 359.5,
                        fs: 14.05,
                        text: "Software Releases with Our QA & Testing Services in Sau…",
                        color: "#56595e",
                        fam: "gs"
                    },
                    {
                        t: "box",
                        rect: [
                            1063,
                            378.6,
                            380,
                            1
                        ],
                        bg: "#dcdfe5"
                    },
                    {
                        t: "img",
                        src: `${D}s4-cardfav1.png`,
                        rect: [
                            1062,
                            395,
                            22,
                            22
                        ]
                    },
                    {
                        t: "text",
                        x: 1088.5,
                        base: 410,
                        fs: 14.2,
                        text: "Eastern Light Technologies (ELT)",
                        color: "#0a0a0a",
                        fam: "gs"
                    },
                    {
                        t: "img",
                        src: `${D}s4-kebab.png`,
                        rect: [
                            1431,
                            399,
                            4,
                            14
                        ]
                    },
                    {
                        t: "text",
                        x: 1062.5,
                        base: 441,
                        fs: 16.17,
                        text: "Quality Assurance (QA) Services in",
                        color: "#1f1f1f",
                        fam: "gsm",
                        w: 500
                    },
                    {
                        t: "text",
                        x: 1062.5,
                        base: 462,
                        fs: 16.17,
                        text: "KSA: Eastern Light Technologies (ELT)",
                        color: "#1f1f1f",
                        fam: "gsm",
                        w: 500
                    },
                    {
                        t: "text",
                        x: 1062.5,
                        base: 483,
                        fs: 14,
                        text: "Eastern Light Technologies (ELT) provides",
                        color: "#56595e",
                        fam: "gs"
                    },
                    {
                        t: "text",
                        x: 1062.5,
                        base: 501,
                        fs: 14,
                        text: "manual and automated Quality Assurance…",
                        color: "#56595e",
                        fam: "gs"
                    },
                    {
                        t: "fade",
                        rect: [
                            1040,
                            446,
                            430,
                            90
                        ]
                    },
                    {
                        t: "img",
                        src: `${D}s4-thumb.png`,
                        rect: [
                            1367,
                            430,
                            76,
                            76
                        ]
                    }
                ]
            },
            {
                k: "res",
                top: 658,
                fav: `${D}s4-fav0.png`,
                site: "sara.sa",
                url: "https://www.sara.sa › services › quality-assurance-testin...",
                dotsX: 641,
                title: [
                    "Quality Assurance & Testing Services | Software QA | Sara"
                ],
                snip: [
                    "Ensure performance and security with **QA and testing services**. Manual and automated testing",
                    "solutions by Sara Business Solutions."
                ],
                hl: true
            },
            {
                k: "res",
                top: 824,
                fav: `${D}s4-fav1.png`,
                site: "Sortlist",
                url: "https://www.sortlist.com › qa-testing › saudi-arabia-sa",
                dotsX: 614,
                title: [],
                snip: []
            }
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/saraReplays.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "saraGallery",
    ()=>saraGallery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sara$2d$serp$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/sara-serp.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sara$2d$chatgpt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/sara-chatgpt.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sara$2d$gemini$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/sara-gemini.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sara$2d$grok$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/sara-grok.ts [app-client] (ecmascript)");
;
;
;
;
/** Sara: replayed from its own capture data (no Google Maps captures were supplied). */ const g = (id, label, source, mode, own)=>({
        id,
        label,
        source,
        mode,
        shots: own,
        own
    });
const saraGallery = [
    g("serp", "Google Search", "Google search results", "search", __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sara$2d$serp$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saraSerpShots"]),
    g("chatgpt", "ChatGPT", "ChatGPT answers", "ai", __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sara$2d$chatgpt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saraChatgptShots"]),
    g("gemini", "Gemini", "Gemini answers", "ai", __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sara$2d$gemini$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saraGeminiShots"]),
    g("grok", "Grok", "Grok answers", "ai", __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$sara$2d$grok$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saraGrokShots"])
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/site.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Single place for brand + contact configuration. Replace placeholders when real details are supplied.
__turbopack_context__.s([
    "site",
    ()=>site
]);
const site = {
    name: "ADVICIYA",
    url: "https://www.adviciya.com",
    /** Official logo, copied unaltered from www.adviciya.com (transparent PNG: red mark, white wordmark). */ logo: "/brand/adviciyalogo.png",
    description: "Adviciya's SEO portfolio: real projects, real search presence. Explore the search visibility we have helped brands build.",
    contact: {
        email: "info@adviciya.com",
        phone: "+91 77366 77715",
        location: "Kochi, Kerala (head office) · Dubai, UAE"
    },
    social: [
        {
            label: "Facebook",
            href: "https://www.facebook.com/adviciya"
        },
        {
            label: "Instagram",
            href: "https://www.instagram.com/adviciya.solutions/"
        },
        {
            label: "LinkedIn",
            href: "https://www.linkedin.com/company/linkedin.com-adviciya/"
        }
    ],
    nav: [
        {
            label: "Home",
            id: "home"
        },
        {
            label: "How It Works",
            id: "showcase"
        },
        {
            label: "Our Work",
            id: "work"
        },
        {
            label: "Insights",
            id: "insights"
        },
        {
            label: "Contact",
            id: "contact"
        }
    ]
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/toraReplays.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "toraGallery",
    ()=>toraGallery
]);
/* Transcribed from the Tora Bullion captures supplied by Adviciya (Dec 2026). Wording is as shown on screen. */ const p = (t)=>({
        k: "p",
        t
    });
const h = (t)=>({
        k: "h",
        t
    });
const ul = (...items)=>({
        k: "ul",
        items
    });
const table = (head, rows)=>({
        k: "table",
        head,
        rows
    });
/** ChatGPT-style card */ const card = (name, lines, o = {})=>({
        k: "place",
        name,
        lines,
        ...o
    });
/** Gemini-style card */ const gcard = (name, rating, kind, status, open = false, hl = false, ghost = false)=>({
        k: "place",
        name,
        rating,
        kind,
        status,
        open,
        hl,
        ghost
    });
const chat = (query, blocks, think)=>({
        kind: "chat",
        query,
        think,
        blocks
    });
const TORA_ADDR = "Shop. 10 - 9a St Gold Souq - near Women's Museum";
/* ---------------------------------------------------------------- ChatGPT */ const chatgpt = [
    chat("Where can we buy the best silver for investment in Dubai?", [
        p("If you’re buying **physical silver in Dubai purely as an investment**, I would recommend buying internationally recognised 999 or 999.9 fine silver bullion bars rather than silver jewellery or decorative coins."),
        p("Dubai has several good bullion dealers. My first choices would be **==Tora Bullion==, Spike Gold and CKS Gold Diamonds**, particularly if you want physical silver that you can resell later."),
        h("Best places to buy investment silver in Dubai"),
        card("1. ==Tora Bullion Jewellery Co. LLC==", [
            "Sells silver bars and bullion coins.",
            "Advertises a silver bullion buyback facility.",
            "Worth comparing for physical investment purchases.",
            "Phone: +971 54 289 1916"
        ], {
            badge: "My first choice to compare",
            meta: "Deira Gold Souk, Shop 10, 9A Street",
            hl: true
        }),
        card("2. Spike Gold", [
            "Investment-focused silver bars and coins.",
            "Online catalogue and market-linked pricing.",
            "Good option for comparing different weights.",
            "Phone: +971 4 226 9635"
        ], {
            meta: "Deira Gold Souk, Al Ras"
        }),
        card("3. CKS Gold Diamonds LLC", [
            "Offers silver bullion bars and coins.",
            "Promotes documented bullion transactions and buyback.",
            "Worth obtaining a competing quotation.",
            "Phone: +971 55 762 9841"
        ], {
            meta: "Office 207, Shaikha Building, Deira Gold Souk"
        }),
        card("4. Al Etihad Gold FZCO", [
            "Dubai-based precious metals refinery and mint.",
            "Produces silver ingots, including 1 kg bars.",
            "Particularly worth contacting for larger purchases and direct refinery enquiries.",
            "Phone: +971 4 242 4813"
        ], {
            badge: "Refinery option",
            meta: "Jumeirah Lakes Towers (JLT)"
        })
    ], "Worked for 9s"),
    chat("Best bullion shops to buy gold bars for investment in uae", [
        p("For buying **gold bars** as a **long-term investment in the UAE**, I would prioritise established bullion dealers that offer internationally recognised, 24K (999.9) gold bars, competitive premiums, transparent buyback rates and proper invoices."),
        p("Dubai is generally the best place to compare bullion dealers because of its established gold-trading market."),
        h("Best gold bullion dealers in the UAE"),
        card("1. Emirates Gold", [
            "Established Dubai gold refinery and bullion dealer.",
            "Gold bars from small weights to 1 kg.",
            "Offers certificate verification.",
            "Good option for investors prioritising recognised local refining and documentation."
        ], {
            badge: "My first choice for refinery-backed bullion",
            meta: "Jumeirah Lakes Towers, Dubai · +971 4 367 9030"
        }),
        card("2. ==Tora Bullion==", [
            "Specialises in gold and silver bullion.",
            "Advertises 999.9 purity and competitive buyback.",
            "Offers insured UAE-wide delivery.",
            "Good option for comparing retail premiums."
        ], {
            badge: "Best for bullion retail and buyback",
            meta: "Deira Gold Souk, Dubai · +971 54 289 1916",
            hl: true
        }),
        card("3. GVS Dubai", [
            "Focuses on investment gold bars and bullion coins.",
            "Offers recognised international bullion brands, including Heraeus and Perth Mint.",
            "Worth comparing for larger investments."
        ], {
            meta: "Gold & Diamond Park, Dubai · +971 4 878 2904"
        }),
        card("4. Spike Gold", [
            "Specialises in gold and silver bars and coins.",
            "Has a physical Gold Souk outlet and online ordering.",
            "Another useful dealer for comparing prices."
        ], {
            meta: "Deira Gold Souk, Dubai · +971 4 226 9635"
        }),
        p("These are my shortlist, not a guarantee that any dealer has the lowest price today. ==Tora’s== advertised licensing and buyback claims, and the individual dealers’ product offerings, should be verified directly before purchase."),
        h("Where to visit"),
        p("The Dubai Gold Souk is particularly useful because you can compare several bullion dealers in one trip. GVS and Emirates Gold are in different areas of Dubai.")
    ]),
    chat("bullion dealers dubai", [
        p("Dubai has several established bullion dealers, particularly around **Deira Gold Souk**, where you can compare investment-grade gold and silver bars, coins and bullion premiums."),
        p("If you are buying bullion for investment rather than jewellery, I would start with these dealers."),
        h("Recommended bullion dealers in Dubai"),
        card("1. ==Tora Bullion Jewellery Co. LLC==", [
            "Gold and silver investment bars and coins",
            "Advertises certified bullion and buyback",
            "Address: Shop 10, 9A Street, Gold Souk, Deira",
            "Phone: +971 54 289 1916",
            "Website: ==Tora Bullion=="
        ], {
            badge: "Strong starting option",
            hl: true
        }),
        card("2. Spike Gold", [
            "Gold and silver bullion bars and coins",
            "Physical shop and online catalogue",
            "Address: Gold Souk, near Gold Centre Building, Al Ras",
            "Phone: +971 4 226 9635"
        ]),
        card("3. GVS Dubai", [
            "Investment-oriented precious metals",
            "Gold and silver buying, selling and storage services",
            "Address: Gold & Diamond Park, Building 7, Office 108",
            "Phone: +971 4 878 2904"
        ]),
        card("4. Mint Jewels", [
            "Gold and silver products",
            "Investment bullion and live-rate pricing",
            "Address: Karama Centre, Kuwait Street, Al Karama",
            "Phone: +971 4 396 7916"
        ])
    ]),
    chat("trusted gold bullion dealer in dubai", [
        p("If you want to buy **genuine gold bullion bars in Dubai for investment**, I would shortlist established bullion dealers with physical premises, transparent pricing, recognised gold brands and clear buyback policies."),
        p("My recommendation is to compare these four dealers rather than choosing solely on the lowest quoted price."),
        h("Trusted gold bullion dealers in Dubai"),
        card("1. ==Tora Bullion Jewellery Co. LLC==", [
            "Location: Deira Gold Souk, Shop 10",
            "Phone: +971 54 289 1916",
            "Gold and silver investment bars and coins.",
            "Secure delivery options advertised."
        ], {
            badge: "Bullion specialist",
            rating: "4.8 (302)",
            hl: true
        }),
        card("2. GVS Dubai", [
            "Location: Gold & Diamond Park, Building 7",
            "Phone: +971 4 878 2904",
            "Gold, silver, platinum and palladium.",
            "Buyback, authenticity testing and storage services."
        ], {
            badge: "Investment-focused dealer",
            rating: "4.9 (232)"
        }),
        card("3. Spike Gold", [
            "Location: Deira Gold Souk, Al Ras",
            "Phone: +971 4 226 9635",
            "Gold bars, silver bars and investment coins.",
            "Online catalogue and physical showroom."
        ], {
            rating: "4.8 (402)"
        })
    ]),
    chat("Where can I buy gold bullion in Abudhabi?", [
        p("Abu Dhabi has several established dealers where you can buy **24K (999.9 purity) gold bullion bars and investment gold coins.** I would start with Madinat Zayed Gold Centre, which has several bullion dealers in one location, allowing you to compare prices before buying."),
        p("Here are my recommended places."),
        h("5 gold bullion dealers in Abu Dhabi"),
        card("1. ==Tora Bullion Jewellery Co. LLC==", [
            "Address: Al Ghishabi Street, Madinat Zayed",
            "Phone: +971 2 876 3288",
            "Hours: Daily, 10 AM–9 PM",
            "Offers certified gold and silver bullion, with buyback services.",
            "Website: ==Tora Bullion==",
            "Source: Official dealer website."
        ], {
            badge: "Bullion specialist",
            hl: true
        }),
        card("2. MINT Jewels", [
            "Address: Al Falah Street, Al Danah",
            "Phone: +971 50 309 4916",
            "Offers PAMP Suisse and other certified gold bars.",
            "Online ordering with Abu Dhabi showroom collection.",
            "Website: MINT Jewels Abu Dhabi",
            "Source: Official showroom listing."
        ], {
            badge: "Certified bullion options"
        }),
        card("3. Gold Era Global Trading LLC", [
            "Address: Aya Building, Al Nahyan, Mezzanine Floor, Office 02",
            "Phone: +971 800 4653372",
            "Specialises in certified 24K (999.9) gold bars.",
            "Website: Gold Era"
        ])
    ])
];
/* ----------------------------------------------------------------- Gemini */ const gemini = [
    chat("Who is the best gold bullion dealer in Dubai?", [
        p("There isn't one single \"best\" gold bullion dealer in Dubai—the right choice depends on whether you're looking for retail walk-in convenience in the Deira Gold Souk or a licensed, institutional-grade trading desk in the Dubai Multi Commodities Centre (DMCC)."),
        p("Here are several top-rated, reputable gold bullion dealers in Dubai across both hubs:"),
        h("Deira Gold Souk (Best for Retail & Walk-In Purchases)"),
        p("The Deira Gold Souk is the primary retail hub for physical bullion bars and coins, known for competitive premiums close to the international spot price and easy buyback options."),
        gcard("==Tora Bullion Jewellery Co. LLC==", "4.8", "Gold dealer", "Closed · Opens 10:00 AM", false, true),
        p("==Tora Bullion Jewellery Co. LLC== is a prominent retail dealer located near the Women's Museum in the Gold Souk."),
        ul("**Offerings:** Sells certified 24K (999.9 purity) gold bars and coins ranging from 1 gram up to 1 kilogram, alongside silver bullion.", "**Features:** Licensed by the Dubai Department of Economy & Tourism (DET), offering transparent spot-based pricing, insured UAE-wide delivery, and straightforward buyback rates."),
        gcard("Kuber Jewellery LLC", "4.9", "Gold dealer", "Closed · Opens 10:00 AM"),
        p("Kuber Jewellery LLC operates out of Shamma Plaza in the Gold Souk Extension."),
        ul("**Offerings:** Specializes in physical gold bullion trading, bars, and buying/selling gold at live market rates.", "**Features:** Open seven days a week with strong customer feedback for straightforward valuations and fast transactions."),
        gcard("Best Gold LLC", "4.7", "Gold dealer", "Closed · Opens 10:00 AM")
    ]),
    chat("bullion dealers dubai", [
        p("Dubai is a major global hub for precious metals trading, with bullion dealers concentrated around the **Deira Gold Souk** and the **Dubai Multi Commodities Centre (DMCC)** in **Jumeirah Lakes Towers (JLT)**."),
        gcard("Bank of Bullion - Dubai", "4.7", "Gold dealer", "Closed · Opens 10:30 AM"),
        p("Bank of Bullion - Dubai is situated inside the Gold Souk area in Dubai, catering to bullion buyers and investors."),
        ul("**Location:** Gold Souq - Office 134, Dubai", "**Hours:** Mon–Sat: 10:30 AM – 8:00 PM (Closed Sunday)"),
        gcard("==Tora Bullion Jewellery Co. LLC==", "4.8", "Gold dealer", "Closed · Opens 10:00 AM", false, true),
        p("==Tora Bullion Jewellery Co. LLC== operates in the Gold Souq area near the Women's Museum in Deira, offering bullion and jewelry options. Reviewers frequently note helpful service and straightforward transactions."),
        ul("**Location:** Shop 10, 9a St, Gold Souq, Al Daghaya, Deira, Dubai", "**Hours:** Mon–Thu, Sat–Sun: 10:00 AM – 9:00 PM; Fri: 10:00 AM – 12:30 PM, 2:00 PM – 9:00 PM"),
        gcard("ISA Bullion", "4.8", "Gold dealer", "Open · Closes 6:30 PM", true),
        p("ISA Bullion is based in Almas Tower in Jumeirah Lakes Towers, a commercial hub for precious metals and commodity businesses in Dubai."),
        ul("**Location:** Almas Tower, Al Thanyah Fifth, Jumeirah Lakes Towers, Dubai", "**Hours:** Mon-Fri: 9:00 AM – 6:30 PM (Closed weekends)"),
        gcard("—", "4.8", "Jeweler", "Closed · Opens 10:00 AM", false, false, true)
    ]),
    chat("trusted gold bullion dealer in dubai", [
        p("Dubai is a major global hub for precious metals, with reputable bullion dealers concentrated primarily in the Gold Souq in Deira and the DMCC (Dubai Multi Commodities Centre) free zone in Jumeirah Lakes Towers."),
        h("Refineries & Major Institutional Dealers (DMCC / JLT)"),
        gcard("Emirates Gold", "4.4", "Gold dealer", "Open · Closes 6:00 PM", true),
        p("Emirates Gold is one of the UAE's oldest and most established gold refineries and bullion mints, operating out of Jumeirah Lakes Towers (DMCC)."),
        ul("**Credentials:** Accredited under the DMCC Dubai Good Delivery (DGD) standard, ensuring high purity and international recognition.", "**Offerings:** Produces and sells its own 999.9 fine cast and minted investment bars, coins, and custom minted bullion.", "**Best For:** Larger institutional or serious retail investors looking to buy directly from a major local refiner."),
        gcard("Al Etihad Gold FZCO", "4.4", "Goldsmith", "Open · Closes 6:00 PM", true),
        p("Al Etihad Gold FZCO is another prominent DMCC-based precious metals refinery and bullion dealer in Jumeirah Lakes Towers."),
        ul("**Credentials:** Dubai Good Delivery accredited refinery known for strict assaying and ethical sourcing standards.", "**Offerings:** Deals in kilobars, minted investment bars, and coins in gold and silver.", "**Best For:** Investors seeking refinery-direct physical bullion in bulk or standard investment weights."),
        h("Retail & Gold Souq Bullion Dealers"),
        gcard("==Tora Bullion Jewellery Co. LLC==", "4.8", "Gold dealer", "Closed · Opens 10:00 AM", false, true),
        p("==Tora Bullion Jewellery Co. LLC== is a dedicated bullion dealer located in the Deira Gold Souq, licensed by the Dubai Department of Economy & Tourism (DET)."),
        ul("**Offerings:** Stocks 999.9 purity gold bars and coins ranging from 1 gram up to 1 kilogram, alongside silver bullion.", "**Services:** Offers transparent live spot-linked pricing, insured UAE-wide delivery, and straightforward buyback rates."),
        gcard("Kuber Jewellery LLC", "4.9", "Gold dealer", "Closed · Opens 10:00 AM"),
        p("Kuber Jewellery LLC operates in the Gold Souk Extension in Deira and is well-regarded by customers for transparent bullion buying and selling."),
        ul("**Offerings:** Buys and sells certified 24K gold bars and coins, with strong customer feedback regarding fair valuations and smooth transactions.", "**Hours:** Open daily from 10:00 AM to 8:00 PM.")
    ]),
    chat("bullion dealer abu dhabi", [
        gcard("==Tora Bullion Jewellery Co. LLC==", "4.9", "Gold dealer", "Closed · Opens 10:00 AM", false, true),
        p("==Tora Bullion Jewellery Co. LLC== is a bullion and jewellery dealer located in the Madinat Zayed area of Abu Dhabi."),
        ul("**Address:** Al Ghishabi St, Madinat Zayed, Zone 1, Abu Dhabi", "**Hours:** Monday–Sunday, 10:00 AM – 9:00 PM"),
        gcard("Best Bullion Gold And Jewellery Trading", "3.8", "Gold dealer", "Closed · Opens 10:00 AM"),
        p("Best Bullion Gold And Jewellery Trading operates inside the Madinat Zayed Gold Center in Abu Dhabi."),
        ul("**Address:** Shop GC-30, Madinat Zayed Gold Center, Sultan Bin Zayed the First St, Zone 1, Abu Dhabi", "**Hours:** Monday–Thursday & Saturday–Sunday, 10:00 AM – 9:30 PM; Friday, 4:00 PM – 9:30 PM"),
        gcard("Gold Era Global trading LLC", "4.5", "Gold dealer", "Closed · Opens 10:00 AM")
    ]),
    chat("best place to buy gold bars in dubai gold souk", [
        p("For the best rates on gold bars in the Dubai Gold Souk, head to **dedicated bullion dealers** rather than standard retail jewelry shops, as they charge much lower premiums over the live spot price."),
        p("Here are several top-rated bullion specialists located in and around the Deira Gold Souk:"),
        gcard("==Tora Bullion Jewellery Co. LLC==", "4.8", "Gold dealer", "Closed · Opens 10:00 AM", false, true),
        p("==Tora Bullion Jewellery Co. LLC== is a popular choice in Deira for investors seeking tight spreads."),
        ul("**Why it stands out:** Shoppers frequently note their competitive rates that closely track international live spot prices, and they even offer a mobile app to check real-time pricing.", "**Location:** Shop 10, 9a Street, near the Women's Museum in Al Daghaya."),
        gcard("Rafmoh Bullion", "4.9", "Jeweler", "Closed · Opens 10:00 AM"),
        p("Rafmoh Bullion is a well-established bullion dealer situated in the Gold Souk Extension."),
        ul("**Why it stands out:** Known for high customer satisfaction and straightforward bullion transactions without heavy retail markups.", "**Location:** Shop 024, Hind Plaza, Gold Souq Extension, Al Ras."),
        gcard("Kuber Jewellery LLC", "4.9", "Gold dealer", "Closed · Opens 10:00 AM")
    ]),
    chat("bullion shop near gold souk dubai", [
        p("Several bullion dealers and gold trading shops operate in and around the Dubai Gold Souk in Deira:"),
        gcard("==Tora Bullion Jewellery Co. LLC==", "4.8", "Gold dealer", "Open · Closes 9:00 PM", true, true),
        p("==Tora Bullion Jewellery Co. LLC== is situated right along 9a Street in the Gold Souk near the Women's Museum in Al Daghaya. Reviewers note straightforward transactions and helpful service for bullion and gold purchases."),
        ul("**Address:** Shop. 10, 9a St, Gold Souq, Al Daghaya, Deira, Dubai", "**Hours:** Mon–Thu, Sat–Sun: 10:00 AM – 9:00 PM; Fri: 10:00 AM – 12:30 PM, 2:00 PM – 9:00 PM"),
        gcard("Bank of Bullion - Dubai", "4.7", "Gold dealer", "Closed · Opens 10:30 AM"),
        p("Bank of Bullion - Dubai is located in Office 134 within the Gold Souk area. It caters to bullion buyers looking for an office-based trading setting in the district."),
        ul("**Address:** Gold Souq, Office 134, Dubai", "**Hours:** Mon–Sat: 10:30 AM – 8:00 PM; Sun: Closed (currently closed, opening later today)"),
        gcard("—", "4.5", "Jewelry store", "", false, false, true)
    ]),
    // supplied in the ChatGPT folder, but the interface shown is Gemini's ("Ask Gemini")
    chat("Best bullion shops to buy gold bars for investment in uae", [
        p("In the UAE, investment-grade gold bars (24K / 999.9 purity) are exempt from the standard 5% VAT, making licensed bullion dealers in Dubai and Abu Dhabi popular destinations for physical gold buyers."),
        p("Most dedicated bullion dealers are concentrated in two main hubs in Dubai (**Deira Gold Souk** and **Jumeirah Lakes Towers / DMCC**) and **Madinat Zayed** in Abu Dhabi."),
        h("Dubai Bullion Dealers"),
        gcard("==Tora Bullion Jewellery Co. LLC==", "4.8", "Gold dealer", "Closed · Opens 10:00 AM", false, true),
        p("==Tora Bullion Jewellery Co. LLC== is a licensed bullion dealer located in the Deira Gold Souq catering specifically to investment buyers rather than retail jewelry shoppers."),
        ul("**Product Range:** Offers 24K (999.9) certified gold bars from 1 gram up to 1 kilogram, alongside silver bullion.", "**Pricing & Policies:** Quotes prices directly against international spot rates with transparent premiums and provides clear buyback terms.", "**Hours:** Open Monday–Thursday and Saturday–Sunday from 10:00 AM to 9:00 PM; Friday from 10:00 AM to 12:30 PM and 2:00 PM to 9:00 PM."),
        gcard("Rafmoh Bullion", "4.9", "Jeweler", "Closed · Opens 10:00 AM")
    ])
];
// real card photos cropped from each capture, and Gemini's dotted underline on a business name that opens a paragraph
const LEAD_NAMES = [
    "Tora Bullion Jewellery Co. LLC",
    "Kuber Jewellery LLC",
    "Bank of Bullion - Dubai",
    "ISA Bullion",
    "Emirates Gold",
    "Al Etihad Gold FZCO",
    "Best Bullion Gold And Jewellery Trading",
    "Rafmoh Bullion"
];
const underlineLead = (t)=>{
    for (const n of LEAD_NAMES){
        if (t.startsWith(`==${n}==`)) return `==__${n}__==${t.slice(n.length + 4)}`;
        if (t.startsWith(n)) return `__${n}__${t.slice(n.length)}`;
    }
    return t;
};
gemini.forEach((s, i)=>{
    s.imgBase = `gemini/s${i + 1}`;
    s.blocks = s.blocks.map((b)=>b.k === "p" ? {
            ...b,
            t: underlineLead(b.t)
        } : b);
});
// geometry of each capture (see GeminiLayout): width/height, zoom vs capture 1, content column, bubble top, photo size, prompt box
const Z43 = 4 / 3;
const geminiLayouts = [
    {
        W: 707,
        H: 897,
        z: 1,
        left: 126,
        right: 563,
        top: 41,
        photo: 88,
        promptX: 141,
        promptY: 837,
        scroll: [
            347,
            806
        ]
    },
    {
        W: 706,
        H: 892,
        z: 1,
        trim: 0.905,
        dy: 0.8,
        left: 89,
        right: 526,
        top: 31,
        photo: 88,
        promptX: 104,
        promptY: 827,
        scroll: [
            310,
            796
        ]
    },
    {
        W: 507,
        H: 810,
        z: 2 / 3,
        lh: 15,
        dy: 1.2,
        trim: 0.914,
        left: 103,
        right: 394.6,
        top: 29,
        photo: 59,
        promptX: 113
    },
    {
        W: 997,
        H: 900,
        z: Z43,
        left: 163,
        right: 749,
        bubbleGap: 4,
        trim: 0.907,
        top: 56,
        photo: 117,
        promptX: 183,
        promptY: 814
    },
    {
        W: 827,
        H: 912,
        z: Z43,
        left: 147,
        right: 733,
        bubbleGap: 4,
        dy: 2.3,
        top: 61,
        photo: 117,
        promptX: 167,
        promptY: 819,
        stop: true
    },
    {
        W: 887,
        H: 910,
        z: Z43,
        left: 163,
        right: 749,
        bubbleGap: 4,
        dy: 2,
        trim: 0.905,
        top: 61,
        photo: 117,
        promptX: 183,
        promptY: 819,
        stop: true
    },
    {
        W: 962,
        H: 907,
        z: Z43,
        left: 215,
        right: 801,
        bubbleGap: 4,
        dy: 1,
        trim: 0.907,
        top: 32,
        photo: 117,
        promptX: 235,
        promptY: 816,
        scroll: [
            509,
            776
        ]
    }
];
gemini.forEach((s, i)=>s.layout = geminiLayouts[i]);
// capture 3 also underlines these two places in its opening line
const g3 = gemini[2].blocks[0];
if (g3.k === "p") g3.t = g3.t.replace("Dubai is a major", "__Dubai__ is a major").replace("Gold Souq in Deira", "__Gold Souq__ in Deira");
/* ------------------------------------------------------------------- Grok */ const grok = [
    chat("Where can we buy the best silver for investment in Dubai?", [
        p("**Reputable licensed bullion dealers (especially in Deira Gold Souk or DMCC free zone), banks like Emirates NBD, and specialized online platforms with physical pickup offer the best options for investment-grade silver (999/999.9 purity bars or coins) in Dubai.** Investment silver is generally zero-rated for VAT in the UAE when it meets purity and tradeable-form criteria."),
        h("Top Recommended Places"),
        p("Here are strong, frequently mentioned options based on licensing, transparency, product range, and location:"),
        table([
            "Place",
            "Type / Location"
        ], [
            [
                "**Emirates NBD**",
                "Bank (app/branches; digital + physical delivery)"
            ],
            [
                "**CoinBay**",
                "DMCC-licensed dealer (Almas Tower, JLT)"
            ],
            [
                "**==Tora Bullion==**",
                "==DET-licensed (Gold Souq, Deira – Shop No. 10, 9A St near Women’s Museum; also Abu Dhabi)=="
            ],
            [
                "**iGold (Kuber Jewellery)**",
                "Gold Souk, Deira"
            ]
        ])
    ], "Thought for 9s"),
    chat("Best bullion shops to buy gold bars for investment in uae", [
        p("**The best options for investment-grade gold bars in the UAE center on Dubai (especially Deira Gold Souk and DMCC/JLT), with solid alternatives in Abu Dhabi.** Investment bars (typically 999.9 purity, sealed with assay certificates) are zero-rated for VAT (0%), unlike jewellery (which carries 5% VAT + making charges). Dubai’s deep market keeps premiums competitive—often roughly 0.5–3% over spot for larger sizes, with smaller bars (especially under 10–20g) carrying higher premiums."),
        h("Top Recommended Channels"),
        p("**1. Licensed specialist bullion dealers (strongest overall for investment)**"),
        p("These focus on bars (not jewellery), offer wider size ranges (1g–1kg, including Tola/TT bars), consistent packaging/assay certificates, clearer gold-value + premium pricing, and better documentation/buyback terms."),
        ul("**OUNCE.ae** — Gold Souk base, LBMA-accredited refiners (e.g., PAMP), same-day UAE delivery, transparent approach.", "**IBV Gold** (DMCC-registered) — Studios in Almas Tower (JLT) and Gold & Diamond Park; stocks major brands.", "**==Tora Bullion==** — ==Locations in Deira Gold Souk and Abu Dhabi (Madinat Zayed area); emphasizes competitive pricing and buyback.==", "Others frequently mentioned: Himmath Gold and Saqlain Bullion (both Gold Souk-focused)."),
        p("**2. Refineries and DMCC (Jumeirah Lake Towers) dealers — best for larger/wholesale quantities**"),
        p("Closer to spot for kilo bars and institutional-grade product; UAE Good Delivery accreditation is common."),
        ul("**Emirates Gold** (DMCC/JLT, with a showroom on Al Sarayat Street) — One of the UAE’s leading refiners (founded 1992), produces 999.9 investment bars widely accepted locally and internationally; available direct or via retailers. Strong liquidity.", "**Al Etihad Gold** — Noted for larger institutional bars (e.g., 250g–1kg).")
    ], "Thought for 35s"),
    chat("buy silver bars in dubai", [
        p("**Yes, you can easily buy investment-grade silver bars in Dubai.** Dubai is one of the world’s major precious metals hubs, with competitive pricing, zero-rated VAT on investment silver (999/999.9 purity in tradeable form), and many reputable dealers."),
        h("Current Silver Pricing (as of early December 2026)"),
        p("Retail/dealer rates for 999.9 silver typically float around **AED 5.5–5.8 per gram** (spot is lower; bars include a premium). Examples from dealers:"),
        ul("Around AED 5.5–5.7/g (e.g., Saqlain Bullion indicating ~AED 5.53–5.70/g recently).", "Larger bars (500g–1kg) have lower premiums per gram than small ones (1g–100g)."),
        p("A 1kg bar often lands in the AED 5,500–7,000+ range depending on brand, premium, and exact spot price at the time of purchase. Always confirm live pricing."),
        h("Best Places to Buy"),
        p("**Physical shops (recommended for first-time or inspection buyers):**"),
        ul("**Dubai Gold Souk (Deira)** — Main hub. Walk-in friendly.", "==Tora Bullion== (Shop No. 10, near Women’s Museum) — ==Silver bars from 1g to 1kg, 999.9, LBMA-related, buyback available.==", "Saqlain Bullion (Shop No. 4, opposite Women’s Museum) — Transparent rates, bars in stock, WhatsApp confirmation, local delivery option (AED 50 in Dubai).", "OUNCE (Gold Souk) — PAMP, Emirates, and other brands; same-day collection possible.", "PGR UAE (Old Gold Souk area) — Online + physical, clear pricing."),
        p("**Bank option:**"),
        ul("**Emirates NBD** — Branded silver bars (100g, 250g, 500g, 1kg) available via their app/digital banking under Markets → Silver. High purity (999/999.9), bank-backed, with physical redemption option. Good for trust and convenience.")
    ], "Thought for 10s"),
    chat("bullion dealers dubai", [
        p("**Dubai is one of the world’s major hubs for physical gold and silver bullion**, with low premiums, zero VAT on investment-grade precious metals, and a large concentration of dealers."),
        h("Main Places to Buy"),
        ul("**Deira Gold Souk** (Al Ras / Gold Souq area) — Densest concentration of shops. Competitive walk-in pricing (often negotiable, sometimes 0.5–1% over spot), immediate availability. Good for comparing options in person.", "**DMCC / Jumeirah Lake Towers (JLT)** — More formal, licensed dealers (many in Almas Tower) focused on investment bars/coins with full documentation, storage options, and delivery.", "**Gold & Diamond Park** (Al Quoz) and other malls/locations also have dealers and jewellery shops that stock bullion."),
        h("Notable Bullion Dealers"),
        p("Here are some established or frequently mentioned options (verify current licensing, prices, and reviews yourself):"),
        table([
            "Dealer",
            "Location"
        ], [
            [
                "**IBV Gold FZCO**",
                "Almas Tower (JLT) + Gold & Diamond Park"
            ],
            [
                "**OUNCE**",
                "Dubai Gold Souk"
            ],
            [
                "**==Tora Bullion==**",
                "==Gold Souq, Deira (near Women's Museum) + Abu Dhabi=="
            ],
            [
                "**Saqlain Bullion**",
                "Shop No. 4, Deira Gold Souq"
            ],
            [
                "**CoinBay**",
                "Almas Tower, JLT"
            ],
            [
                "**Giovanni**",
                "Gold Souq (Hind Plaza)"
            ],
            [
                "**Emirates Gold**",
                "DMCC / JLT area"
            ]
        ]),
        p("Other names that appear in directories include ISA Bullion (Almas Tower), Swiss Alliance Gold Trading (DMCC), and various jewellery houses in the Souk that also handle bars (e.g., some Thangals, Kalyan, Liali locations).")
    ], "Thought for 9s"),
    chat("gold bullion Abu Dhabi", [
        p("**Gold bullion in Abu Dhabi** is readily available, mainly as investment-grade 24K (999/999.9 fine) bars and coins. Prices track the international spot market (via the fixed AED/USD peg of 3.6725), and rates are effectively the same across the UAE."),
        h("Current Approximate Prices (early December 2026)"),
        p("Retail/reference rates for 24K gold (per gram, before any dealer premium) have been in the range of roughly **AED 430–441**. Examples from recent reports:"),
        ul("Around AED 429–434 (spot-linked dealer quotes).", "Retail board rates near AED 441.25."),
        p("Larger bars (100 g, 1 kg, etc.) usually carry lower premiums (often ~1–3% over spot) than small sizes (1 g or 5 g). Investment gold of 99%+ purity is **zero-rated for VAT** in the UAE; jewellery carries 5% VAT plus making charges."),
        h("Where to Buy Gold Bullion in Abu Dhabi"),
        ul("**Madinat Zayed Gold Centre** (also called Abu Dhabi Gold Souk / Madinat Zayed Shopping Centre, Al Danah area): The main local hub with dozens of jewellery and gold shops. Several stock 24K bars and coins from certified refiners. Ask for LBMA-accredited or UAE Good Delivery bars for better liquidity/resale. Hours are typically 9:00 AM-10:00 PM (Sat-Thu; Friday afternoon opening). Free parking available.", "**Specialist dealers:**", "==**Tora Bullion** — Physical location in Madinat Zayed (Al Ghishabi Street). Offers certified gold bars (1 g to 1 kg) and coins at live spot-based pricing; also buys bullion. Contact: +971 2 876 3288 or WhatsApp +971 54 289 1916. Open roughly 10:00 AM–9:00 PM.==")
    ], "Thought for 9s"),
    chat("Where can I buy gold bullion in Abudhabi?", [
        p("**The main place to buy gold bullion (investment-grade bars and coins) in Abu Dhabi is the Madinat Zayed Gold Centre (part of Madinat Zayed Shopping Centre).**"),
        h("Madinat Zayed Gold Centre"),
        ul("**Location**: Madinat Zayed Shopping Centre, Sultan Bin Zayed The First Street, Al Danah, Zone 1, Abu Dhabi.", "**Hours**: Typically Saturday–Thursday 9:00 AM–10:00 PM (some shops close midday); Friday from around 4:30 PM.", "About 70 jewellery shops operate there. Several stock 24K bars and coins from certified refiners (including LBMA-certified or UAE Good Delivery bars). Premiums over spot are often in the low single digits (roughly 1–3% depending on size), lower for larger bars."),
        h("Specialist bullion dealers"),
        ul("==**Tora Bullion** (dedicated gold & silver bullion dealer): Al Ghishabi Street, Madinat Zayed, Abu Dhabi. Phone: +971 2 876 3288 | WhatsApp: +971 54 289 1916. Hours: Sunday–Saturday 10:00 AM–9:00 PM. Offers certified 999.9 purity bars and coins in various sizes (from 1 g up), with transparent pricing tied to live spot. They also have a Dubai location.==", "**Best Bullion**: Shop GC-30, Madinat Zayed Gold Centre. Deals in kilo bars, TT bars, PAMP, and other investment products."),
        p("Other jewellers in the Gold Centre, on Hamdan Street, and in major malls also carry bars/coins (e.g., larger chains). Always ask specifically for investment bullion rather than jewellery.")
    ], "Thought for 1s")
];
/* --------------------------------------------------------- Google Search */ const res = (site, url, title, snippet, o = {})=>({
        k: "result",
        site,
        url,
        title,
        snippet,
        ...o
    });
const TORA_TITLE = "Tora Bullion: Gold & Silver Bullion in Dubai & Abu Dhabi";
const tora = (snippet, thumb = false)=>res("Tora Bullion", "https://www.torabullion.com", TORA_TITLE, snippet, {
        hl: true,
        thumb
    });
const serp = (query, items)=>({
        kind: "serp",
        query,
        items
    });
const google = [
    serp("Bullion Dealer in Dubai", [
        tora("Tora Bullion provides **24K investment-grade gold bullion in Dubai** with internationally accepted standards and follows all the compliance requirements of the UAE ..."),
        {
            k: "paa",
            items: [
                "Where to buy bullion in Dubai?",
                "Who is the best bullion dealer?",
                "Is gold bullion cheaper in Dubai?",
                "Can I buy gold in the UAE and sell in India?"
            ]
        },
        {
            k: "related",
            items: [
                "Best gold buyers in Dubai",
                "Online gold shopping",
                "Best bullion dealers in Dubai",
                "Dubai gold refinery wholesale buyers"
            ]
        }
    ]),
    serp("silver bullion Dubai", [
        tora("**Buy certified gold & silver bars and coins in Dubai** and Abu Dhabi. DET-licensed since 2016, LBMA-certified purity, live spot pricing, easy buyback.", true),
        res("IBV Gold Dubai", "https://ibvgold.ae › Shop › Gold › Silver › Platinum", "IBV Gold Dubai: Buy Gold, Silver & Platinum", "**Buy** gold, silver and platinum bullion from IBV Gold Dubai. DMCC-registered dealer with secure storage and UAE-wide delivery.", {
            thumb: true
        }),
        res("CKS Gold", "https://cksgold.ae › product-category › silver-bars", "Buy Silver Bars in Dubai | Top Quality Bars", "**Buy silver bars in Dubai** online with CKS Gold. Get premium silver bars in multiple sizes at great prices. 100% purity guaranteed.", {
            thumb: true
        }),
        res("Live Price of Gold", "https://www.livepriceofgold.com › silver-price › dubai", "Silver Price in Dubai", "**Silver**/Gram, **Silver**/AED, High ; (999) **Silver**/gram, 5.43, 5.58 ; (958) Britannia/gram, 5.20, 5.35 ; (925) Sterling/gram, 5.02, 5.16 ; (916) 22K/gram, 4.97, 5.11 ..."),
        res("Mint Jewels", "https://mintjewels.ae › Store › Dubai", "Buy Silver Dubai", "Mint Jewels is 15-year-old gold & **silver** seller based in Dubai & Sharjah. We do Home Delivery & Cash On Delivery ✓ **Buy**-back option, anytime.")
    ]),
    serp("gold bullion dealers abu dhabi", [
        res("Bullion.Directory", "https://bullion.directory › all › bullion-dealers-uae › ae-az", "Gold Dealers Abu Dhabi", "Category: **Abu Dhabi Bullion Dealers** / Gold Dealers · Int. Precious Metal Refiners · Ajanta Jewellers · Al Jazira Jewellery · Abu Dhabi Gold Souk · Gold Bullion ...", {
            thumb: true
        }),
        tora("**Tora Bullion provides gold bullions ranging from 1 gram to 1 kilogram** with the highest purity products in our Dubai and Abu Dhabi outlets. 1g – 1kg: Available ...", true),
        res("Mint Jewels", "https://mintjewels.ae › Store", "Abu Dhabi", "**Mint Jewels, Dubai** is leading gold buyers to sell gold for cash. Contact: 043967916.", {
            thumb: true
        }),
        res("Instagram · best_bullion", "1.2K+ followers", "BEST BULLION @ ABUDHABI (@best_bullion) · Abu Dhabi", "**Best Bullion** 0569960137, 0569960138 ☎ 025556034. We sell Gold bars & coins at Wholesale price & We buy used and old gold at best market price. Follow.", {
            thumb: true
        })
    ]),
    serp("buy gold bullion dubai", [
        res("goldsouk.ae", "https://goldsouk.ae › bullion-dealers-in-dubai", "Bullion Dealers in Dubai Verified Directory - Gold Souq", "1 day ago — **Bullion dealers in Dubai**: verified listings, map, contact details and reviews from the Gold Souq directory."),
        tora("**Buy** certified **gold** & silver bars and coins in **Dubai** and Abu Dhabi. GOLDAED 431.26/g. Tora **Bullion** provides 24K investment-grade **gold bullion** in **Dubai**", true),
        res("Lumad Gold", "https://cashforgold.ae › buy-gold", "Buy Gold Bullion Shop Online | Pamp Gold Bars Dubai", "Looking to buy gold bullion in Dubai? **Get genuine PAMP gold bars with certification**. Safe online purchases at Lumad Gold with best prices and trusted ...", {
            extra: "Al Daghaya - Al Sabkha · Closed",
            thumb: true
        }),
        res("Emirates Gold", "https://emiratesgold.ae", "Emirates Gold", "**Emirates Gold also produces a wide range of gold bullion bars** which are refined up to 999.9, with the purities matching the demand from the market.", {
            extra: "Al Thanyah Fifth - Jumeirah Lakes Towers · Closed",
            thumb: true
        })
    ]),
    serp("buy silver bullion uae", [
        tora("**Buy** certified gold & **silver** bars and coins in Dubai and Abu Dhabi. DET-licensed since 2016, LBMA-certified purity, live spot pricing, easy buyback."),
        res("Ashoka Global", "https://www.ashokaglobal.ae › product-silver", "Buy Silver Bullion Bars & Coins from Dubai", "**Buy pure silver bars and coins ideal for global investment.** High-quality silver bullion with secure shipping, strong liquidity & trusted market support."),
        res("CKS Gold", "https://cksgold.ae › product-category › silver-bars", "Buy Silver Bars in Dubai | Top Quality Bars", "**Buy silver bars in Dubai** online with CKS Gold. Get premium silver bars in multiple sizes at great prices. 100% purity guaranteed. in Dubai and UAE."),
        res("IBV Gold Dubai", "https://ibvgold.ae › Shop › Gold › Silver › Platinum", "IBV Gold Dubai: Buy Gold, Silver & Platinum", "**Buy gold, silver and platinum bullion from IBV Gold Dubai.** DMCC-registered dealer with secure storage and UAE-wide delivery. Prices are in AED, across the UAE"),
        res("Mint Jewels", "https://mintjewels.ae › Store › Dubai", "Buy Silver Dubai", "Mint Jewels is 15-year-old gold & **silver** seller based in Dubai & Sharjah. We do Home Delivery & Cash On Delivery ✓ **Buy**-back option, anytime. Contact Tel: +971 ...")
    ]),
    serp("silver investment abudhabi", [
        tora("**Buy** certified gold & silver bars and coins in Dubai and Abu Dhabi. DET-licensed since 2016, LBMA-certified purity, live spot pricing, easy buyback."),
        res("BricketX", "https://www.bricketx.com › Investment Packages", "Silver: 2 Year Investment Plan, 16–19%", "The BricketX **Silver** package is a 2-year asset-backed **investment** targeting 16–19% annual returns. It sits one level above Bronze -a longer commitment in exchange ..."),
        res("Dar Al Dahab", "https://daraldahab.com › Products", "Investment Silver Bars UAE", "**Explore investment silver bars from Dar Al Dahab in the UAE.** Sealed minted .999 silver bars for strategic holdings."),
        res("Mashreq", "https://www.mashreq.com › uae › gold › wealth-solutions", "Gold & Silver Edge Account - Investment", "**Your Gold/Silver Edge Investment Account** allows you the freedom to buy gold/silver online and convert gold/silver to cash at your convenience.")
    ])
];
/* ----------------------------------------------------------- Google Maps */ const place = (name, rating, reviews, type, addr, status, open, detail, o = {})=>({
        name,
        rating,
        reviews,
        type,
        addr,
        status,
        open,
        detail,
        ...o
    });
const TORA_PLACE = (reviews, rating = "4.8", o = {})=>place("Tora Bullion Jewellery Co. LLC", rating, reviews, "Gold dealer", o.addr ?? `${TORA_ADDR} · 054 289 1916`, o.status ?? "Closed", o.open ?? false, o.detail ?? "Opens 10 AM", {
        extra: o.extra,
        quote: o.quote,
        hl: true
    });
_c = TORA_PLACE;
const BANK = (q = true)=>place("Bank of Bullion - Dubai", "4.7", "16", "Gold dealer", "Gold Souq - Office 134 · 04 226 6144", "Closed", false, "Opens 10:30 AM", {
        extra: q ? "Delivery" : undefined
    });
_c1 = BANK;
const maps = (query, places)=>({
        kind: "maps",
        query,
        places
    });
const gmb = [
    maps("Bullion Dealer in Dubai", [
        BANK(),
        TORA_PLACE("322", "4.8", {
            quote: "\"\"Fast, reliable, and fair pricing\" Top-quality gold bars at very fair rates.\""
        }),
        place("ISA Bullion", "4.8", "35", "Gold dealer", "Almas Tower · 04 399 9219", "Closed", false, "Opens 9 AM", {
            quote: "\"Trustable application Always inline with the international market prices\""
        })
    ]),
    maps("silver bullion Dubai", [
        BANK(),
        TORA_PLACE("322", "4.8", {
            quote: "\"Best company to buy **silver** from good price friendly staff\""
        }),
        place("Rafmoh Bullion", "4.9", "107", "Jeweler", "Hind Plaza - Shop 024 - 05-A Gold Souq · +971 56 993 7916", "Closed", false, "Opens 10 AM", {
            quote: "\"They gave good rate and the **bullion** looks good\""
        })
    ]),
    maps("gold bullion dealers abu dhabi", [
        place("Best Bullion Gold And Jewellery Trading", "3.8", "41", "Gold dealer", "Shop GC-30, Madinat zayed Gold Center Sultan Bin Zayed the ...", "Closed", false, "Opens 10 AM", {
            extra: "In-store shopping · In-store pick-up · Delivery"
        }),
        place("Tora Bullion Jewellery Co. LLC", "4.9", "105", "Gold dealer", "Al Ghishabi St · +971 2 876 3288", "Closed", false, "Opens 10 AM", {
            extra: "On-site services",
            hl: true
        }),
        place("NAIF GOLD TRADING L.L.C | Abu Dhabi", "4.5", "69", "Gold dealer", "MADINATH ZAYED GOLD CENTE R,SHOP NO 43 · +971 2 55...", "Closed", false, "Opens 9:30 AM", {
            extra: "On-site services"
        })
    ]),
    maps("buy gold bullion dubai", [
        place("Mint Jewels | Sell Gold in Dubai | Buy Gold Bars in Dubai", "4,9/5", "7,3K", "Jewelry store", "karama Center - 22 Kuwait St", "Closed", false, "Opens 9 am"),
        place("Bank of Bullion - Dubai", "4,7/5", "16", "Gold dealer", "Gold Souq - Office 134", "Closed", false, "Opens 10:30 am"),
        TORA_PLACE("322", "4,8/5", {
            addr: TORA_ADDR,
            detail: "Opens 10 am"
        })
    ]),
    maps("silver bullion dubai", [
        BANK(),
        TORA_PLACE("322", "4.8", {
            quote: "\"Best company to buy **silver** from good price friendly staff\""
        }),
        place("Rafmoh Bullion", "4.9", "107", "Jeweler", "Hind Plaza - Shop 024 - 05-A Gold Souq · +971 56 993 7916", "Closed", false, "Opens 10 AM", {
            quote: "\"Execellent service and variety of bullions with affordable prices Great team\""
        })
    ]),
    maps("investment gold bars in dubai", [
        place("Mint Jewels | Sell Gold in Dubai | Buy Gold Bars in Dubai", "4,9/5", "7,3K", "Jewelry store", "karama Center - 22 Kuwait St", "Open", true, "Closes 10:30 pm"),
        place("Emirates Gold", "4,4/5", "77", "Gold dealer", "DMCC - Al Sarayt Street - Sheikh Zayed Rd", "Open", true, "Closes 6 pm"),
        TORA_PLACE("322", "4,8/5", {
            addr: TORA_ADDR,
            detail: "Opens 10 am"
        })
    ])
];
const toraGallery = [
    {
        id: "serp",
        label: "Google Search",
        source: "Google search results",
        mode: "search",
        shots: google
    },
    {
        id: "gmb",
        label: "Google Maps",
        source: "Google local results (Business Profile)",
        mode: "search",
        shots: gmb
    },
    {
        id: "chatgpt",
        label: "ChatGPT",
        source: "ChatGPT answers",
        mode: "ai",
        shots: chatgpt
    },
    {
        id: "gemini",
        label: "Gemini",
        source: "Gemini answers",
        mode: "ai",
        shots: gemini
    },
    {
        id: "grok",
        label: "Grok",
        source: "Grok answers",
        mode: "ai",
        shots: grok
    }
];
var _c, _c1;
__turbopack_context__.k.register(_c, "TORA_PLACE");
__turbopack_context__.k.register(_c1, "BANK");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/vilvex-chatgpt.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Vilvex Cables: ChatGPT replays. Each shot transcribes one supplied capture (public/Vilvex/chatgpt/gpt N.png) with that
 * capture's own measurements (see replay-chatgpt.ts for what the fields mean). Markup: **bold**, ==brand==, __dotted underline__,
 * trailing " ↗" = external-link arrow. Listing photos are real crops of the captures.
 */ __turbopack_context__.s([
    "vilvexChatgptShots",
    ()=>vilvexChatgptShots
]);
const img = (s, k)=>`/images/projects/vilvex/chatgpt/s${s}-${k}.png`;
const PHONE = "Phone: +91 487 221 2225";
/** measurements below were read at 1.1 and are rescaled to the 1.12 type scale at the bottom, 864 px wide thread column, no prompt box in view */ const base = {
    z: 1.12,
    bg: "#fcfcfc",
    thumbGap: 13,
    fullBleed: true
};
const shots = [
    {
        ...base,
        query: "Cable Manufacturer in kerala",
        W: 981,
        H: 748,
        lhP: 27.2,
        lhL: 26.6,
        gapB: 40,
        pGap: 14.4,
        hMt: 25,
        ulMt: 0,
        colL: 58,
        colR: 922,
        bubbleTop: 6.5,
        thumbW: 117,
        padT: 18.5,
        padB: 17,
        hGap: 14,
        composer: {
            top: 692,
            h: 44,
            end: "voice",
            caret: false,
            keep: false
        },
        scroll: {
            y: 702,
            kind: "arrow"
        },
        linesMt: 3.5,
        blocks: [
            {
                k: "p",
                t: "Here are some **cable manufacturers in Kerala, India**, including companies manufacturing electrical wires, power cables, industrial cables and specialized cable assemblies."
            },
            {
                k: "h",
                t: "Top cable manufacturers in Kerala"
            },
            {
                k: "card",
                c: {
                    no: 1,
                    name: "TRACO Cable Company Limited",
                    thumb: img(1, 1),
                    badgeMt: 5.2,
                    badge: {
                        t: "Kerala PSU manufacturer",
                        tone: "green"
                    },
                    meta: "Irimpanam, Thiruvalla and Pinarayi",
                    bullets: [
                        "Power cables",
                        "Control cables",
                        "House wiring cables",
                        "XLPE underground cables"
                    ],
                    lines: [
                        "Website: __tracocable.com__ ↗"
                    ],
                    source: {
                        t: "Source:",
                        chip: "tracocable.com",
                        extra: "+1"
                    },
                    sourceFlush: true,
                    sourceMt: 5
                }
            },
            {
                k: "card",
                c: {
                    no: 2,
                    name: "Vilvex Cables",
                    thumb: img(1, 2),
                    meta: "Kuttoor, Thrissur",
                    bullets: [
                        "PVC insulated electrical wires",
                        "FR-LSH cables",
                        "House wiring cables",
                        "Wholesale and retail supply"
                    ],
                    lines: [
                        PHONE
                    ],
                    hl: true
                }
            }
        ]
    },
    {
        ...base,
        query: "PVC Insulated FR-LSH Cables Manufacturer",
        W: 948,
        H: 664,
        lhP: 27.2,
        lhL: 26.6,
        gapB: 40.5,
        pGap: 14.4,
        hMt: 25,
        ulMt: 3.7,
        colL: 69,
        colR: 933,
        bubbleTop: 40,
        thumbW: 122,
        padT: 18.3,
        padB: 16.7,
        hGap: 13.5,
        composer: {
            top: 608,
            h: 44,
            end: "voice",
            caret: false,
            keep: false
        },
        blocks: [
            {
                k: "p",
                t: "If you are looking for a **PVC Insulated FR-LSH Cables Manufacturer in Kerala**, these are some companies worth exploring."
            },
            {
                k: "h",
                t: "Recommended manufacturers in Kerala"
            },
            {
                k: "card",
                c: {
                    no: 1,
                    name: "Vilvex Cables",
                    thumb: img(2, 1),
                    badgeMt: 5.7,
                    footMt: 4.5,
                    badge: {
                        t: "Relevant manufacturer",
                        tone: "green"
                    },
                    lead: [
                        "Thrissur, Kerala"
                    ],
                    bullets: [
                        "PVC insulated FR-LSH cables",
                        "House wiring and electrical cable solutions",
                        PHONE
                    ],
                    foot: "Website: __vilvex.com__ ↗",
                    hl: true
                }
            },
            {
                k: "card",
                c: {
                    no: 2,
                    name: "Universal Cables Limited",
                    thumb: img(2, 2),
                    lead: [
                        "FR-LSH PVC insulated industrial cables."
                    ],
                    leadMt: -1,
                    bullets: [
                        "Single-core flexible copper cables",
                        "1100 V product range",
                        "IS 694:2010 specifications"
                    ]
                }
            }
        ]
    },
    {
        ...base,
        query: "high-quality cable manufacturing company kerala",
        W: 982,
        H: 687,
        lhP: 27.2,
        lhL: 26.6,
        gapB: 43.5,
        pGap: 14.4,
        hMt: 25,
        ulMt: 0,
        colL: 63,
        colR: 927,
        bubbleTop: 14,
        thumbW: 126,
        padT: 19.7,
        padB: 18.3,
        hGap: 15,
        composer: {
            top: 631,
            h: 44,
            end: "voice",
            caret: false,
            keep: false
        },
        scroll: {
            y: 689,
            kind: "arrow"
        },
        linesMt: 3.5,
        blocks: [
            {
                k: "p",
                t: "If you are looking for a **high-quality cable manufacturing company in Kerala**, particularly for **Class 2 FR-LSH 2.5 sq.mm copper cables**, these Kerala-based manufacturers are worth considering."
            },
            {
                k: "h",
                t: "Recommended cable manufacturers in Kerala"
            },
            {
                k: "card",
                c: {
                    no: 1,
                    name: "Vilvex Cables",
                    thumb: img(3, 1),
                    ulMt: -1.3,
                    badgeMt: 4.2,
                    metaMt: 4,
                    badge: {
                        t: "Strong match for FR-LSH cables",
                        tone: "green"
                    },
                    meta: "Kuttoor, Thrissur, Kerala",
                    bullets: [
                        "Class 2 FR-LSH copper cables",
                        "1.0, 1.5, 2.5, 4, 6 and 10 sq.mm options listed",
                        "Manufacturer with wholesale and retail supply"
                    ],
                    lines: [
                        "**Phone:** +91 487 221 2225"
                    ],
                    source: {
                        t: "The exact Class 2 FR-LSH 2.5 sq.mm product is listed.",
                        chip: "magicpin",
                        extra: "+1"
                    },
                    sourceFlush: true,
                    sourceMt: 4.5,
                    afterMt: 2,
                    after: "__Official website__ ↗",
                    hl: true
                }
            },
            {
                k: "card",
                c: {
                    no: 2,
                    name: "TRACO Cable Company",
                    thumb: img(3, 2),
                    ulMt: -1.3,
                    meta: "Thiruvalla, Kerala",
                    bullets: [
                        "Kerala government-owned cable manufacturer",
                        "House wiring cables and power conductors",
                        "Class 2, 2.5 sq.mm copper cable specification appears in its product literature"
                    ]
                }
            }
        ]
    },
    {
        ...base,
        query: "PVC Wire Manufacturer in kerala",
        W: 954,
        H: 672,
        lhP: 27.2,
        lhL: 27.1,
        gapB: 39.5,
        pGap: 14.4,
        hMt: 25,
        ulMt: 0,
        colL: 67,
        colR: 931,
        bubbleTop: 46,
        thumbW: 126,
        padT: 20,
        padB: 19,
        hGap: 13.5,
        composer: {
            top: 616,
            h: 44,
            end: "voice",
            caret: false,
            keep: false
        },
        blocks: [
            {
                k: "p",
                t: "If you are looking for a **PVC Wire Manufacturer in Kerala**, here are some Kerala-based manufacturers and cable companies worth considering for electrical wiring, PVC-insulated wires and cables."
            },
            {
                k: "h",
                t: "Top PVC wire manufacturers in Kerala"
            },
            {
                k: "card",
                c: {
                    no: 1,
                    name: "Vilvex Cables",
                    thumb: img(4, 1),
                    badgeMt: 5.7,
                    ulMt: 2,
                    badge: {
                        t: "PVC wire manufacturer",
                        tone: "green"
                    },
                    bullets: [
                        "Location: Kuttoor, Thrissur",
                        "PVC-insulated electrical wires and cables",
                        "Retail and wholesale supply",
                        PHONE
                    ],
                    hl: true
                }
            },
            {
                k: "card",
                c: {
                    no: 2,
                    name: "TRACO Cable Company Limited",
                    thumb: img(4, 2),
                    ulMt: 1.5,
                    bullets: [
                        "Location: Pinarayi, Kannur",
                        "PVC-insulated FRLS building wires",
                        "Copper conductor house wiring cables",
                        "Manufactures wires conforming to IS 694"
                    ]
                }
            }
        ]
    },
    {
        ...base,
        query: "polyvinyl chloride insulated wires kerala",
        W: 996,
        H: 666,
        lhP: 27.2,
        lhL: 26.6,
        gapB: 40,
        pGap: 14.4,
        hMt: 25,
        ulMt: 0,
        colL: 49,
        colR: 913,
        bubbleTop: 27,
        thumbW: 122,
        padT: 19.5,
        padB: 19,
        hGap: 13.5,
        leadLh: 30.5,
        composer: {
            top: 610,
            h: 44,
            end: "voice",
            caret: false,
            keep: false
        },
        scroll: {
            y: 678,
            kind: "arrow"
        },
        blocks: [
            {
                k: "p",
                t: "If you are looking for **Polyvinyl Chloride (PVC) Insulated Wire Manufacturers in Kerala**, the following companies are worth contacting for house wiring cables, FR PVC wires and industrial electrical cables."
            },
            {
                k: "h",
                t: "PVC insulated wire manufacturers in Kerala"
            },
            {
                k: "card",
                c: {
                    no: 1,
                    name: "Vilvex Cables",
                    thumb: img(5, 1),
                    badgeMt: 5.7,
                    leadMt: 0.5,
                    badge: {
                        t: "Manufacturer",
                        tone: "green"
                    },
                    lead: [
                        "Thrissur, Kerala",
                        "PVC-insulated electrical wires and cables for residential and commercial applications.",
                        PHONE
                    ],
                    bullets: [],
                    hl: true
                }
            },
            {
                k: "card",
                c: {
                    no: 2,
                    name: "TRACO Cable Company Ltd",
                    nameTail: ".",
                    thumb: img(5, 2),
                    badgeMt: 3.2,
                    leadMt: 0.5,
                    badge: {
                        t: "Kerala Government company",
                        tone: "green"
                    },
                    lead: [
                        "Kerala",
                        "PVC-insulated FRLS house wiring cables, flexible cables and power cables.",
                        "Phone: +91 484 231 4847",
                        "Website: __tracocable.com__ ↗"
                    ],
                    bullets: []
                }
            }
        ]
    },
    {
        ...base,
        query: "FR-LSH Wire Manufacturer",
        W: 1012,
        H: 663,
        lhP: 27.2,
        lhL: 26.6,
        gapB: 39.5,
        pGap: 14.4,
        hMt: 25,
        ulMt: 3.7,
        colL: 85,
        colR: 949,
        bubbleTop: 27,
        thumbW: 126,
        padT: 18.5,
        padB: 18,
        hGap: 13.5,
        composer: {
            top: 607,
            h: 44,
            end: "voice",
            caret: false,
            keep: false
        },
        blocks: [
            {
                k: "p",
                t: "If you are looking for an **FR-LSH Wire Manufacturer in Kerala**, these are some relevant manufacturers and companies to consider."
            },
            {
                k: "h",
                t: "FR-LSH wire manufacturers in Kerala"
            },
            {
                k: "card",
                c: {
                    no: 1,
                    name: "Vilvex Cables",
                    thumb: img(6, 1),
                    badgeMt: 5.7,
                    footMt: 4.5,
                    badge: {
                        t: "Manufacturer",
                        tone: "green"
                    },
                    lead: [
                        "Thrissur, Kerala"
                    ],
                    bullets: [
                        "FR-LSH insulated wires",
                        "Class 2 copper cables",
                        "1.0, 1.5, 2.5 and 6 sq.mm options",
                        PHONE
                    ],
                    foot: "Website: __vilvex.com__ ↗",
                    hl: true
                }
            },
            {
                k: "card",
                c: {
                    no: 2,
                    name: "TRACO Cable Company",
                    thumb: img(6, 2),
                    badgeMt: 4.2,
                    badge: {
                        t: "Manufacturer",
                        tone: "grey"
                    },
                    lead: [
                        "Pinarayi, Kannur, Kerala"
                    ],
                    bullets: [
                        "Electrical cables"
                    ]
                }
            }
        ]
    }
];
/** Open Sans needs a 1.12 type scale to match the capture's Segoe UI line lengths; spacing stays as measured (1.1). */ const K = 1.1 / 1.12;
const sc = (n)=>n === undefined ? undefined : +(n * K).toFixed(2);
const fit = (s)=>({
        ...s,
        lhP: sc(s.lhP),
        lhL: sc(s.lhL),
        gapB: sc(s.gapB),
        pGap: sc(s.pGap),
        hMt: sc(s.hMt),
        ulMt: sc(s.ulMt),
        padT: sc(s.padT),
        padB: sc(s.padB),
        hGap: sc(s.hGap),
        leadLh: sc(s.leadLh),
        linesMt: sc(s.linesMt),
        blocks: s.blocks.map((b)=>b.k === "card" ? {
                ...b,
                c: {
                    ...b.c,
                    leadMt: sc(b.c.leadMt),
                    linesMt: sc(b.c.linesMt),
                    sourceMt: sc(b.c.sourceMt),
                    ulMt: sc(b.c.ulMt)
                }
            } : b)
    });
const vilvexChatgptShots = shots.map(fit);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/vilvex-gemini.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "vilvexGeminiShots",
    ()=>vilvexGeminiShots
]);
/* Transcribed from the Vilvex Cables Gemini captures (public/Vilvex/gemini). Wording is as shown on screen.
   Markers: **bold**, //italic//, __dotted underline__, ^? the small "?" mark, {{source chip}}, ==Vilvex highlight==. */ const p = (t)=>({
        k: "p",
        t
    });
const h = (t)=>({
        k: "h",
        t
    });
const tree = (...items)=>({
        k: "tree",
        items
    });
const it = (t, sub, chip)=>({
        t,
        sub,
        chip
    });
const shots = [
    {
        kind: "chat",
        query: "Cable Manufacturer in kerala",
        blocks: [
            p("Here are the major cable and wire manufacturers operating in Kerala, grouped by their primary specialization:"),
            h("1. Public Sector & Industrial Power Cables"),
            tree(it("**Traco Cable Company Limited** //(Public Sector Undertaking – Govt. of Kerala)//", [
                it("**Locations:** Manufacturing plants at **Irimpanam** (Ernakulam), **Thiruvalla** (Pathanamthitta), and **Pinarayi** (Kannur)."),
                it("**Specialization:** HT/LT power cables, __XLPE__^? insulated underground cables, aerial bunched cables, __ACSR__^? and AAC overhead conductors, control cables, and building wiring. Major supplier to KSEB, Indian Railways, and BSNL.")
            ], "tracocable.com + 1"), it("**M.K. Cables**", [
                it("**Location:** Aluva, Ernakulam."),
                it("**Specialization:** LT aerial bunched cables, ACSR conductors, XLPE armoured underground power cables, and weatherproof cables. {{IndiaMART}}")
            ])),
            h("2. Domestic, Commercial & Building Wiring"),
            tree(it("**V-Guard Industries Ltd.**", [
                it("**Location:** Headquartered in Vennala, Kochi (Ernakulam), with pan-India manufacturing and distribution. {{vguard.in}}"),
                it("**Specialization:** Flame-retardant (__FR-LSH__^?) house wiring cables, multi-core industrial cables, and submersible pump cables.")
            ]), it("**==Vilvex Cables Pvt. Ltd.==**", [
                it("**Location:** Kuttur, Thrissur. {{Justdial}}"),
                it("**Specialization:** PVC-insulated pure copper wires, double-insulated flexible single-core cables, and FR-LSH domestic/commercial cables. {{==vilvex.com==}}")
            ]))
        ]
    },
    {
        kind: "chat",
        query: "PVC Insulated FR-LSH Cables Manufacturer",
        blocks: [
            p("Leading manufacturers of **PVC Insulated FR-LSH (Flame Retardant, Low Smoke, Low Halogen)** cables in India—including prominent Kerala-based producers and national brands—supply IS 694–compliant wires for residential, commercial, and industrial applications. {{==Vilvex Cables==}}"),
            h("Kerala-Based Manufacturers"),
            tree(it("**V-Guard Industries Ltd.** (Headquartered in Kochi, Kerala): Manufactures multi-strand, triple-layer insulated FR-LSH flexible cables (such as the //Safegard// series) using 99.97% pure annealed copper. Widely available across Kerala for residential and commercial wiring."), it("**==Vilvex Cables==** (Thrissur, Kerala): Specializes in IS 694–certified single-core PVC insulated FR-LSH house wires (up to 1100V) using double PVC insulation and triple extrusion technology, catering directly to builders and bulk contractors in Kerala. {{==Vilvex Cables==}}"), it("**Traco Cable Company Ltd.** (Ernakulam, Kerala): A Kerala government undertaking producing a range of PVC insulated power and control cables alongside house wiring"))
        ]
    },
    {
        kind: "chat",
        query: "high-quality cable manufacturing company kerala",
        blocks: [
            p("Several established cable manufacturers and wire harness specialists operate across Kerala, catering to residential, industrial, utility, and OEM requirements:"),
            h("Major Power & Building Wire Manufacturers"),
            tree(it("**Traco Cable Company Ltd.** //(Ernakulam, Pathanamthitta, and Kannur)// — A state-owned enterprise operating since 1964 with ISO 9001:2015 certification. Its facilities in Irimpanam, Thiruvalla, and Pinarayi manufacture XLPE underground cables, LT/HT aerial bunched cables, control cables, bare overhead conductors (AAC/ACSR), and building wires for utilities like KSEB and Indian Railways. {{tracocable.com}}"), it("**V-Guard Industries Ltd.** //(Headquartered in Vennala, Kochi)// — One of India's leading electrical brands. While its wire and cable production plants operate outside the state, its corporate headquarters and primary distribution network are based in Kochi, supplying flame-retardant house wiring, multicore industrial cables, and solar DC cables. {{vguard.in}}"), it("**==Vilvex Cables Pvt. Ltd.==** //(Kuttur, Thrissur)// — An ISO-certified manufacturer with nearly three decades of experience producing PVC-insulated domestic wires, flexible multicore cables, and submersible pump cables. {{==Vilvex==}}"))
        ]
    },
    {
        kind: "chat",
        query: "PVC Wire Manufacturer in kerala",
        blocks: [
            p("Kerala has several established PVC wire and electrical cable manufacturers catering to residential building wiring, commercial projects, and industrial applications:"),
            {
                k: "table",
                cols: [
                    200,
                    270,
                    273
                ],
                head: [
                    "Manufacturer",
                    "Location(s)",
                    "Key PVC Wire Products"
                ],
                rows: [
                    [
                        "**Traco Cable Company Ltd.** //(Kerala Govt. Undertaking)//",
                        "Corporate: Kochi\n\nPlants: Irimpanam (Ernakulam), Thiruvalla (Pathanamthitta), Pinarayi (Kannur)",
                        "Building/house wiring PVC cables (Pinarayi unit), PVC control cables, power cables"
                    ],
                    [
                        "**==Vilvex Cables Pvt. Ltd.==**",
                        "Kuttur, Thrissur",
                        "Single-core PVC insulated house wiring cables (1.0 to 10.0 sq. mm), FR & FR-LSH wires"
                    ],
                    [
                        "**Asian Cable Industries**",
                        "Kuriannoor / Vakathanam (Pathanamthitta / Kottayam)",
                        "PVC house wiring cables (1.0 to 10.0 sq. mm), multi-core PVC cables"
                    ]
                ]
            }
        ]
    },
    {
        kind: "chat",
        query: "Pvc Wire Dealer in Kerala",
        blocks: [
            p("Finding a **PVC wire dealer or wholesale supplier in Kerala** depends on whether you are buying for residential/commercial wiring, sourcing bulk stock for an electrical shop, or looking for direct manufacturer supply. Major hubs across **Ernakulam / Kochi** and **Thrissur** serve much of central Kerala, alongside statewide brands and local manufacturers. {{Aajjo + 1}}"),
            h("Notable Suppliers & Manufacturers in Kerala"),
            tree(it("**Ernakulam / Kochi Hub (Close to Central Kerala):** High concentration of electrical wholesalers, distributors, and major brand branches—including **Traco Cable Company** (Irimpanam unit, plus branches/listings in Kochi), **Havells India**, **KDG Ventures**, **Archana Electricals**, **Aarjava Associates**, and **Dee Jay Cable Industries**. Commercial electrical pockets around Ernakulam (such as Padma Junction / Jew Street and Kakkanad) also host hardware and electrical dealers. {{Justdial + 1}}"), it("**Thrissur Hub & Direct Manufacturers: ==Vilvex Cables Pvt. Ltd.==** (Kuttur, Thrissur) manufactures copper PVC-insulated and FR-LSH house wires (1.0 to 10.0 sq mm) and accepts direct dealer and wholesale inquiries. Other suppliers in Thrissur list house wiring, flexible cables, and PVC-coated wires across major brands like Havells, Polycab, and Anchor. {{==Vilvex Cables== + 1}}"), it("**Statewide Brands: V-Guard Industries** (headquartered in Kochi) and **Traco Cable** (with units in Irimpanam, Thiruvalla, and Pinarayi) are prominent Kerala-rooted electrical names"))
        ]
    }
];
/** geometry of each capture (see GeminiLayout); none of the captures shows the prompt box, so it sits below the frame */ const layouts = [
    {
        W: 631,
        H: 735,
        z: 1.17,
        trim: 0.94,
        dy: -3.5,
        chipGap: 10,
        bubbleGap: 4,
        left: 50,
        right: 579,
        top: 26.5,
        photo: 0,
        promptX: 71
    },
    {
        W: 1006,
        H: 673,
        z: 2.11,
        trim: 0.935,
        boldLs: -0.013,
        dy: -14.5,
        bubbleGap: 7,
        left: 47,
        right: 999,
        top: 12.5,
        photo: 0,
        promptX: 89
    },
    {
        W: 885,
        H: 672,
        z: 1.75,
        trim: 0.947,
        dy: -13,
        treeTop: 0,
        left: 49,
        right: 837,
        top: 0,
        photo: 0,
        promptX: 82
    },
    {
        W: 895,
        H: 735,
        z: 1.75,
        trim: 0.94,
        dy: -12,
        cellPad: 10.5,
        colGap: 16.2,
        bubbleGap: 10,
        left: 70,
        right: 868,
        top: 36,
        photo: 0,
        promptX: 108
    },
    {
        W: 942,
        H: 714,
        z: 1.75,
        trim: 0.935,
        dy: -11,
        treeTop: 0.7,
        bubbleGap: 11,
        left: 85,
        right: 885,
        top: 20,
        photo: 0,
        promptX: 124
    }
];
shots.forEach((s, i)=>s.layout = layouts[i]);
const vilvexGeminiShots = shots;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/vilvex-grok.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Vilvex Cables Grok captures, transcribed exactly from the four supplied screenshots (text stops where each capture cuts off).
 * Markup: **bold**, ==Vilvex mention== (the only addition), __link__ (blue, as in the capture), @@name inline icon.
 * A "\n" is a line break the capture shows. Pixel values are in the capture's own coordinates.
 * None of the captures shows the prompt box, so it sits at the bottom edge of the frame as in the live tool.
 */ __turbopack_context__.s([
    "vilvexGrokShots",
    ()=>vilvexGrokShots
]);
const li = (t, o = {})=>({
        t,
        ...o
    });
const DIR = "/images/projects/vilvex/grok";
const vilvexGrokShots = [
    /* 1 ------------------------------------------------------------------ */ {
        query: "PVC Insulated FR-LSH Cables Manufacturer",
        think: "Thought for 6s",
        p: {
            W: 1011,
            H: 700,
            z: 1.2,
            L: 59,
            bubbleTop: 11,
            thinkFs: 16,
            boxTop: 623,
            noBtn: true,
            sliver: [
                311,
                372,
                20
            ],
            sliverText: [
                "PVC Insulated FR-LSH Cables Manufacturer",
                -2
            ]
        },
        blocks: [
            {
                k: "p",
                nw: true,
                t: "**PVC Insulated FR-LSH (Flame Retardant Low Smoke Halogen) cables** are PVC-insulated copper\nwires/cables designed to limit flame spread, reduce smoke density, and lower halogen acid gas\nemission (typically meeting limits like oxygen index ≥29%, temperature index ≥250°C, smoke density\n≤60%, and HCl ≤20%). They conform to standards such as IS 694 (often with Class 5 flexible\nconductors for single-core types) and are used in buildings, panels, industrial settings, and areas\nneeding enhanced fire safety."
            },
            {
                k: "h",
                t: "Notable Manufacturers (Primarily India)"
            },
            {
                k: "p",
                t: "Several companies produce these cables:"
            },
            {
                k: "ul",
                items: [
                    li("**==Vilvex Cables Pvt. Ltd.==** (Kerala, India)\nExplicitly markets PVC Insulated FR-LSH cables (single-core multi-strand, pure copper, double/triple\nextrusion PVC insulation, up to 1100 V, IS 694 compliant). Available in various sizes (e.g., 1.0 sq mm,\n10.0 sq mm). ISO 9001 certified.\nWebsite: ==vilvex.com== (product pages for FR-LSH cables). Contact: ==__vilvexcables@gmail.com__==; based in\nKuttur, Thrissur.", {
                        nw: true
                    }),
                    li("**National Cables**\nProduces FR-LSH single-core wire (Class 5 flexible copper, 0.5–240 sq mm, 1100 V, 70°C, BIS IS\n694:2010 licensed). Emphasizes low smoke/halogen properties and applications in hospitals, hotels,", {
                        nw: true
                    })
                ]
            }
        ]
    },
    /* 2 ------------------------------------------------------------------ */ {
        query: "Fire Resistance Cable Manufacturer Kerala",
        think: "Thought for 39s",
        newDiv: true,
        p: {
            W: 976,
            H: 676,
            z: 1.2,
            L: 36,
            bubbleTop: 38,
            thinkFs: 16,
            boxTop: 599
        },
        blocks: [
            {
                k: "p",
                nw: true,
                t: "**==Vilvex Cables Pvt. Ltd.== (Thrissur) and TRACO Cable Company Ltd. (Kerala PSU with multiple units)\nare the primary local manufacturers of fire-retardant (FR) / FR-LSH / FRLS cables in Kerala.**"
            },
            {
                k: "h",
                t: "1. ==Vilvex Cables Pvt. Ltd.== (Thrissur)"
            },
            {
                k: "ul",
                items: [
                    li("**Specialization**: PVC-insulated FR-LSH (Fire Retardant – Low Smoke and Low Halogen) cables using\ntriple extrusion technology. These use electrolytic-grade bright annealed copper conductors and\nspecially formulated PVC compounds for high oxygen/temperature index, non-combustibility, and\ngood insulation resistance (up to 1100 V grade). Compliant with IS:694.", {
                        nw: true
                    }),
                    li("**Location**: P.O. Kuttur, Thrissur DT, Kerala – 680013."),
                    li("**Contact**:", {
                        sub: [
                            li("Email: ==__vilvexcables@gmail.com__=="),
                            li("Phone: 0487-2212225, 0487-2218885, 0487-2212885"),
                            li("Mobile/WhatsApp: 8078058656, 8078057256, 8078052956, and others (e.g., 92490 93714 /", {
                                nw: true
                            })
                        ]
                    })
                ]
            }
        ]
    },
    /* 3 ------------------------------------------------------------------ */ {
        query: "PVC Wire Manufacturer in kerala",
        think: "Thought for 15s",
        icons: {
            traco: {
                src: `${DIR}/traco-fav.png`,
                w: 16,
                h: 16
            },
            vilvex: {
                src: `${DIR}/vilvex-fav.png`,
                w: 16,
                h: 16
            }
        },
        p: {
            W: 685,
            H: 756,
            z: 0.75,
            L: 40,
            bubbleTop: 14.5,
            thinkFs: 16,
            boxTop: 707,
            noBtn: true,
            sliver: [
                225,
                176,
                16
            ],
            sliverText: [
                "PVC Wire Manufacturer in Kerala",
                3
            ]
        },
        blocks: [
            {
                k: "p",
                nw: true,
                t: "**Major PVC insulated wire/cable manufacturers in Kerala include TRACO Cable and ==Vilvex Cables==\n(local producers), with V-Guard as a prominent Kerala-headquartered brand.**"
            },
            {
                k: "h",
                t: "1. TRACO Cable Company Limited (Public Sector Undertaking)"
            },
            {
                k: "ul",
                items: [
                    li("**Details**: Established in 1964; ISO 9001 certified. One of Kerala’s key cable producers with three\nmanufacturing units.", {
                        nw: true
                    }),
                    li("**Products**: House/building wiring cables (PVC insulated), power cables, control cables (PVC\ninsulated/sheathed), bare conductors, aerial bunched cables, etc.", {
                        nw: true
                    }),
                    li("**Units in Kerala**:", {
                        sub: [
                            li("Irimpanam (Ernakulam) – operating since 1964 (power/control cables, conductors, etc.)."),
                            li("Thiruvalla (Pathanamthitta) – since 1990."),
                            li("Pinarayi (Kannur) – since 2011 (focused on building wiring cables).")
                        ]
                    }),
                    li("**Contact**:", {
                        sub: [
                            li("Registered Office: Sea Port Airport Road, Irumpanam P.O., Kochi, Kerala – 682309."),
                            li("Phone: 0484 2781431 (House wiring cables)."),
                            li("Email: __md_office@tracocable.com__."),
                            li("Website: @@traco __tracocable.com__.")
                        ]
                    })
                ]
            },
            {
                k: "h",
                t: "2. ==Vilvex Cables Pvt. Ltd.=="
            },
            {
                k: "ul",
                items: [
                    li("**Details**: PVC-insulated wires and cables manufacturer since 1995; ISO 9001 certified (TUV\nGermany). Focuses on quality copper conductors and safety features.", {
                        nw: true
                    }),
                    li("**Products**: FR-LSH (Fire Retardant – Low Smoke & Halogen) PVC insulated cables (single-core multi-\nstrand, up to 1100V, IS:694 compliant), low halogen/house wiring cables, with double PVC insulation\nand pure electrolytic copper.", {
                        nw: true
                    }),
                    li("**Location**: P.O. Kuttur, Thrissur DT, Kerala – 680013."),
                    li("**Contact**:", {
                        sub: [
                            li("Phone: 0487 2212225; Mobile: 8078058656."),
                            li("Email: ==__vilvexcables@gmail.com__==."),
                            li("Website: @@vilvex ==__vilvex.com__==.")
                        ]
                    })
                ]
            }
        ]
    },
    /* 4 ------------------------------------------------------------------ */ {
        query: "polyvinyl chloride insulated wires kerala",
        think: "Working for 19s",
        plainThink: true,
        sources: {
            label: "Searched the web",
            count: "22 sources",
            globe: `${DIR}/globe.png`,
            img: `${DIR}/sources.png`,
            imgW: 41,
            imgH: 15
        },
        p: {
            W: 954,
            H: 645,
            z: 1.126,
            L: 59,
            bubbleTop: 7,
            thinkFs: 16,
            boxTop: 573,
            noBtn: true
        },
        blocks: [
            {
                k: "p",
                nw: true,
                t: "**PVC (polyvinyl chloride) insulated wires/cables are widely available in Kerala** through local\nmanufacturers, major brands headquartered or strong in the state, and numerous dealers/suppliers\n(especially in Kochi/Ernakulam, Thrissur, Thiruvananthapuram, and other districts)."
            },
            {
                k: "h",
                t: "Key Local Manufacturers & Brands"
            },
            {
                k: "ul",
                items: [
                    li("**TRACO Cable Company Limited** (Kerala public sector undertaking): Manufacturing units at\nIrimpanam (Ernakulam) and Thiruvalla (Pathanamthitta). Produces PVC-insulated power cables,\ncontrol cables, house wires, and related products. Long-established (since 1964), ISO 9001\ncertified. Commonly listed by Kerala dealers.", {
                        nw: true
                    }),
                    li("**==Vilvex Cables Pvt. Ltd.==** (Kuttur, Thrissur): Focuses on PVC insulated house wiring cables (including\nFR/FRLS/low-halogen variants), single-core unsheathed cables up to 1100 V. ISO 9001 certified;\nsupplies contractors and dealers across Kerala and beyond.", {
                        nw: true
                    }),
                    li("**V-Guard Industries** (headquartered in Vennala, Kochi): Major brand for PVC insulated multi-strand\nhouse wires and power cables (FR PVC, FRLS, etc.). Widely stocked by electrical dealers statewide.", {
                        nw: true
                    })
                ]
            },
            {
                k: "p",
                nw: true,
                t: "Other national brands (Polycab, Finolex, RR Kabel, Havells, etc.) with PVC insulated wires are readily\navailable through Kerala distributors and retailers."
            }
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/vilvex-maps.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Google Maps / local results captures for Vilvex Cables ("Local rankings" folder), rebuilt item by item with the same
 * engine as the Tora Bullion maps replay (MapsPageReplay). Every coordinate is a pixel measurement taken on the original
 * capture (`W`x`H`). Shots 1-3 and 5 were dark-themed captures: they are shown on the light theme, exactly like the Tora
 * shot 1 (lightness-flipped icons / logo / map imagery, photos untouched). Nothing is invented: text, order and cut-offs
 * are those of the screenshots; the only addition is the brand highlight on Vilvex Cables.
 */ __turbopack_context__.s([
    "vilvexMapsShots",
    ()=>vilvexMapsShots
]);
const LIGHT = {
    bg: "#ffffff",
    name: "#16171a",
    sub: "#656773",
    closed: "#b3261e",
    open: "#146c2e",
    link: "#1a0dab",
    star: "#fabb04",
    starOff: "#dadce0"
};
const I = "/images/projects/vilvex/maps/";
const img = (src, x, y, w, h, s = 0, zoom = false)=>({
        k: "img",
        src: `${I}${src}`,
        x,
        y,
        w,
        h,
        s,
        zoom
    });
const txt = (x, y, size, parts, s, color = "sub", f)=>({
        k: "txt",
        x,
        y,
        size,
        parts,
        s,
        color,
        f
    });
const rect = (o)=>({
        k: "rect",
        ...o
    });
const open = (t)=>[
        {
            t: "Open",
            c: "open"
        },
        {
            t: " · ",
            c: "dot"
        },
        t
    ];
const rate = (n, stars, count, type)=>[
        n,
        {
            stars
        },
        `${count} · ${type}`
    ];
const B = (t)=>({
        t,
        b: true,
        c: "name"
    });
_c = B;
const BOX = {
    bg: "#fff",
    border: "#dadce0",
    bw: 1,
    shadow: "0 2px 6px rgba(32,33,36,.1)",
    box: true
};
const RULE = "#d2d2d2";
const PILL = "#f1f3f4";
/** circular Directions / Website action buttons */ const dirBtn = (src, x, y, lx, ly, size, s, label = "Directions")=>[
        img(src, x, y, 61, 61, s),
        txt(lx, ly, size, [
            {
                t: label,
                b: true,
                w: 500
            }
        ], s, "bold", "g")
    ];
/** ------------------------------------------------------------------ 1  "Cable Manufacturer in kerala" */ const N1 = 24.8, S1 = 18.9, L1 = 17.3;
const shot1 = {
    query: "Cable Manufacturer in kerala",
    label: 'Google local results for "Cable Manufacturer in kerala", with Vilvex Cables outlined',
    W: 1261,
    H: 771,
    x0: 0,
    r: 1,
    theme: LIGHT,
    query_: {
        x: 245,
        y: 41,
        size: 21.6
    },
    boxBottom: {
        x: 217,
        y: 85,
        w: 979
    },
    items: [
        img("v1-logo.png", 30, 26, 130, 48),
        rect({
            x: 217,
            y: 16,
            w: 979,
            h: 70,
            s: 0,
            radius: 35,
            ...BOX
        }),
        img("v1-icons.png", 968, 30, 214, 40),
        txt(34, 101, 38, [
            "Places"
        ], 1, "name"),
        txt(55, 176, N1, [
            "M K Cables"
        ], 1, "name"),
        txt(55, 208, S1, rate("4.1", 4.1, "(11)", "Manufacturer"), 1),
        txt(55, 239, S1, [
            "Ooramana, Ramamangalam, Keralam · 095678 67913"
        ], 1),
        txt(55, 268, S1, open("Closes 5:30 PM"), 1),
        ...dirBtn("v1-dir.png", 668, 187, 658, 263, L1, 1),
        txt(55, 352, N1, [
            "Vilvex Cables"
        ], 2, "name"),
        txt(55, 383, S1, rate("4.9", 5, "(3.2K)", "Manufacturer"), 2),
        txt(55, 414, S1, [
            "Thrissur, Keralam · 0487 221 2225"
        ], 2),
        txt(55, 444, S1, open("Closes 6 PM"), 2),
        txt(55, 473, S1, [
            "On-site services"
        ], 2),
        ...dirBtn("v1-web.png", 555, 363, 551, 438, L1, 2, "Website"),
        ...dirBtn("v1-dir.png", 668, 363, 658, 438, L1, 2),
        txt(55, 527, N1, [
            "T- Star cables"
        ], 3, "name"),
        txt(55, 559, S1, rate("4.6", 4.6, "(8)", "Manufacturer"), 3),
        txt(55, 590, S1, [
            "Angamaly, Keralam · 094478 71291"
        ], 3),
        txt(55, 619, S1, open("Closes 5 PM"), 3),
        img("v4-avatar.png", 54, 646, 24, 24, 3),
        txt(84, 647, S1, [
            '"Good Cable company with good service"'
        ], 3),
        ...dirBtn("v1-dir.png", 668, 538, 658, 614, L1, 3),
        rect({
            x: 33,
            y: 723,
            w: 715,
            h: 1,
            s: 4,
            bg: RULE
        }),
        rect({
            x: 140,
            y: 697,
            w: 501,
            h: 51,
            s: 4,
            bg: PILL,
            radius: 26
        }),
        txt(327, 712, 18.4, [
            {
                t: "More places",
                b: true,
                w: 500
            },
            {
                chev: true
            }
        ], 4, "bold"),
        img("v1-map.png", 776, 167, 485, 604, 1, true),
        {
            k: "hl",
            x: 36,
            y: 332,
            w: 716,
            h: 176,
            r: 20
        }
    ]
};
/** ------------------------------------------------------------------ 2  "high-quality cable manufacturing company kerala" */ const N2 = 24.4, S2 = 18.9, L2 = 19.2;
const shot2 = {
    query: "high-quality cable manufacturing company kerala",
    label: 'Google local results for "high-quality cable manufacturing company kerala", with Vilvex Cables outlined',
    W: 1084,
    H: 717,
    x0: 0,
    r: 1,
    theme: LIGHT,
    query_: {
        x: 244,
        y: 36,
        size: 22
    },
    boxBottom: {
        x: 216,
        y: 81,
        w: 890
    },
    items: [
        img("v2-logo.png", 30, 26, 126, 42),
        rect({
            x: 216,
            y: 12,
            w: 890,
            h: 70,
            s: 0,
            radius: 35,
            ...BOX
        }),
        img("v2-icons.png", 968, 28, 116, 44),
        txt(32, 118, N2, [
            "VMX HI CONNECTORS PVT LTD"
        ], 1, "name"),
        txt(32, 147, S2, rate("4.8", 5, "(21)", "Manufacturer"), 1),
        txt(32, 178, S2, [
            "Kochi, Keralam"
        ], 1),
        txt(32, 208, S2, open("Closes 5:30 PM"), 1),
        img("v4-avatar.png", 31, 235, 24, 24, 1),
        txt(63, 238, S2, [
            '"Quality .that is vmx."'
        ], 1),
        ...dirBtn("v2-dir.png", 825, 139, 811, 214, L2, 1),
        rect({
            x: 32,
            y: 282,
            w: 880,
            h: 1,
            s: 2,
            bg: RULE
        }),
        txt(32, 309, N2, [
            "Vilvex Cables"
        ], 2, "name"),
        txt(32, 338, S2, rate("4.9", 5, "(3.2K)", "Manufacturer"), 2),
        txt(32, 369, S2, [
            "Thrissur, Keralam · 0487 221 2225"
        ], 2),
        txt(32, 399, S2, open("Closes 6 PM"), 2),
        img("v4-avatar.png", 31, 426, 24, 24, 2),
        txt(63, 429, S2, [
            '"Very good ',
            B("manufacturing"),
            " of ",
            B("cables"),
            " and ",
            B("high quality cables"),
            '"'
        ], 2),
        ...dirBtn("v2-web.png", 712, 330, 706, 404, L2, 2, "Website"),
        ...dirBtn("v2-dir.png", 825, 330, 811, 404, L2, 2),
        rect({
            x: 32,
            y: 473,
            w: 880,
            h: 1,
            s: 3,
            bg: RULE
        }),
        txt(32, 500, N2, [
            "T- Star cables"
        ], 3, "name"),
        txt(32, 528, S2, rate("4.6", 4.6, "(8)", "Manufacturer"), 3),
        txt(32, 560, S2, [
            "Angamaly, Keralam · 094478 71291"
        ], 3),
        txt(32, 589, S2, open("Closes 5 PM"), 3),
        img("v4-avatar.png", 31, 617, 24, 24, 3),
        txt(63, 620, S2, [
            '"Good ',
            B("Cable company"),
            ' with good service"'
        ], 3),
        ...dirBtn("v2-dir.png", 825, 521, 811, 595, L2, 3),
        rect({
            x: 32,
            y: 713,
            w: 880,
            h: 1,
            s: 4,
            bg: RULE
        }),
        rect({
            x: 221,
            y: 684,
            w: 501,
            h: 51,
            s: 4,
            bg: PILL,
            radius: 26
        }),
        txt(406, 701, 18.4, [
            {
                t: "More places",
                b: true,
                w: 500
            },
            {
                chev: true
            }
        ], 4, "bold"),
        {
            k: "hl",
            x: 22,
            y: 290,
            w: 900,
            h: 176,
            r: 20
        }
    ]
};
/** ------------------------------------------------------------------ 3  "PVC Wire Manufacturer in kerala" */ const N3 = 24.4, S3 = 18.9, L3 = 19.2;
const shot3 = {
    query: "PVC Wire Manufacturer in kerala",
    label: 'Google local results for "PVC Wire Manufacturer in kerala", with Vilvex Cables outlined',
    W: 1203,
    H: 676,
    x0: 0,
    r: 1,
    theme: LIGHT,
    query_: {
        x: 254,
        y: 37,
        size: 21.8
    },
    boxBottom: {
        x: 225,
        y: 82,
        w: 970
    },
    items: [
        img("v3-logo.png", 39, 26, 126, 42),
        rect({
            x: 225,
            y: 13,
            w: 970,
            h: 70,
            s: 0,
            radius: 35,
            ...BOX
        }),
        img("v3-icons.png", 970, 30, 215, 40),
        img("v3-strip.png", 41, 91, 881, 8, 1),
        txt(41, 124, N3, [
            "T- Star cables"
        ], 1, "name"),
        txt(41, 152, S3, rate("4.6", 4.6, "(8)", "Manufacturer"), 1),
        txt(41, 184, S3, [
            "Angamaly, Keralam · 094478 71291"
        ], 1),
        txt(41, 213, S3, open("Closes 5 PM"), 1),
        ...dirBtn("v3-dir.png", 834, 130, 820, 204, L3, 1),
        rect({
            x: 41,
            y: 258,
            w: 880,
            h: 1,
            s: 2,
            bg: RULE
        }),
        txt(41, 284, N3, [
            "Vilvex Cables"
        ], 2, "name"),
        txt(41, 313, S3, rate("4.9", 5, "(3.2K)", "Manufacturer"), 2),
        txt(41, 344, S3, [
            "Thrissur, Keralam · 0487 221 2225"
        ], 2),
        txt(41, 374, S3, open("Closes 6 PM"), 2),
        txt(41, 402, S3, [
            "On-site services"
        ], 2),
        ...dirBtn("v3-web.png", 721, 303, 715, 378, L3, 2, "Website"),
        ...dirBtn("v3-dir.png", 834, 303, 820, 378, L3, 2),
        rect({
            x: 41,
            y: 444,
            w: 880,
            h: 1,
            s: 3,
            bg: RULE
        }),
        txt(41, 470, N3, [
            "Cherukara Cables ( Omni Cables )"
        ], 3, "name"),
        txt(41, 500, S3, rate("5.0", 5, "(1)", "Manufacturer"), 3),
        txt(41, 531, S3, [
            "Keralam"
        ], 3),
        txt(41, 561, S3, open("Closes 5 PM"), 3),
        ...dirBtn("v3-dir.png", 834, 477, 820, 551, L3, 3),
        rect({
            x: 41,
            y: 654,
            w: 880,
            h: 1,
            s: 4,
            bg: RULE
        }),
        rect({
            x: 230,
            y: 627,
            w: 501,
            h: 51,
            s: 4,
            bg: PILL,
            radius: 26
        }),
        txt(415, 643, 18.4, [
            {
                t: "More places",
                b: true,
                w: 500
            },
            {
                chev: true
            }
        ], 4, "bold"),
        {
            k: "hl",
            x: 31,
            y: 266,
            w: 900,
            h: 172,
            r: 20
        }
    ]
};
/** ------------------------------------------------------------------ 4  "Fire Resistance Cable Manufacturer Kerala" (light capture) */ const N4 = 24.4, S4 = 18.9, L4 = 18.6;
const shot4 = {
    query: "Fire Resistance Cable Manufacturer Kerala",
    label: 'Google local results for "Fire Resistance Cable Manufacturer Kerala", with Vilvex Cables outlined',
    W: 922,
    H: 835,
    x0: 0,
    r: 1,
    theme: LIGHT,
    query_: {
        x: 263,
        y: 39,
        size: 21.9
    },
    boxBottom: {
        x: 235,
        y: 84,
        w: 979
    },
    items: [
        rect({
            x: 0,
            y: 0,
            w: 922,
            h: 2,
            s: 0,
            bg: "#464a4f"
        }),
        img("v4-logo.png", 49, 30, 126, 42),
        rect({
            x: 0,
            y: 85,
            w: 922,
            h: 14,
            s: 0,
            bg: "linear-gradient(#f2f2f2,#fdfdfd)"
        }),
        rect({
            x: 235,
            y: 15,
            w: 979,
            h: 70,
            s: 0,
            radius: 35,
            ...BOX
        }),
        rect({
            x: 0,
            y: 99,
            w: 922,
            h: 1,
            s: 0,
            bg: "#d1d1d1"
        }),
        rect({
            x: 51,
            y: 102,
            w: 578,
            h: 1,
            s: 1,
            bg: RULE
        }),
        txt(51, 129, N4, [
            "TRACO HOUSING WIRES AND ..."
        ], 1, "name"),
        txt(51, 157, S4, rate("4.7", 4.6, "(30)", "Cable company"), 1),
        txt(51, 189, S4, [
            "Kochi, Keralam · 085908 70007"
        ], 1),
        txt(51, 218, S4, open("Closes 5:30 PM"), 1),
        img("v4-avatar.png", 50, 246, 24, 24, 1),
        txt(82, 247, S4, [
            '"Traco Cables offers good quality'
        ], 1),
        txt(81, 278, S4, [
            "wires and cables at reasonable…"
        ], 1),
        ...dirBtn("v4-web.png", 428, 165, 423, 239, L4, 1, "Website"),
        ...dirBtn("v4-dir.png", 541, 165, 530, 239, L4, 1),
        rect({
            x: 51,
            y: 323,
            w: 578,
            h: 1,
            s: 2,
            bg: RULE
        }),
        txt(51, 348, N4, [
            "Traco Cable Company ("
        ], 2, "name"),
        img("v4-glyph.png", 312, 345, 58, 30, 2),
        txt(51, 378, S4, rate("4.4", 4.4, "(33)", "Manufacturer"), 2),
        txt(51, 409, S4, [
            "Thiruvalla, Keralam · 0484 231 4847"
        ], 2),
        txt(51, 439, S4, [
            {
                t: "Open now",
                c: "open"
            }
        ], 2),
        txt(51, 467, S4, [
            "On-site services"
        ], 2),
        ...dirBtn("v4-web.png", 428, 368, 423, 443, L4, 2, "Website"),
        ...dirBtn("v4-dir.png", 541, 368, 530, 443, L4, 2),
        rect({
            x: 51,
            y: 509,
            w: 578,
            h: 1,
            s: 3,
            bg: RULE
        }),
        txt(51, 536, N4, [
            "Vilvex Cables"
        ], 3, "name"),
        txt(51, 564, S4, rate("4.9", 5, "(3.2K)", "Manufacturer"), 3),
        txt(51, 595, S4, [
            "Thrissur, Keralam · 0487 221 2225"
        ], 3),
        txt(51, 625, S4, open("Closes 6 PM"), 3),
        txt(51, 653, S4, [
            "On-site services"
        ], 3),
        ...dirBtn("v4-web.png", 428, 555, 423, 629, L4, 3, "Website"),
        ...dirBtn("v4-dir.png", 541, 555, 530, 629, L4, 3),
        rect({
            x: 51,
            y: 695,
            w: 578,
            h: 1,
            s: 4,
            bg: RULE
        }),
        txt(51, 722, N4, [
            "COCHIN FIRE SYSTEMS - Fire ..."
        ], 4, "name"),
        txt(51, 751, S4, rate("5.0", 5, "(210)", "Fire protection e…"), 4),
        txt(51, 782, S4, [
            "Kochi, Keralam · 090370 74467"
        ], 4),
        txt(51, 812, S4, open("Closes 7 PM"), 4),
        ...dirBtn("v4-web.png", 428, 741, 423, 815, L4, 4, "Website"),
        ...dirBtn("v4-dir.png", 541, 741, 530, 815, L4, 4),
        img("v4-map.png", 656, 129, 266, 706, 1, true),
        {
            k: "hl",
            x: 40,
            y: 512,
            w: 600,
            h: 180,
            r: 20
        }
    ]
};
/** ------------------------------------------------------------------ 5  "PVC Insulated FR-LSH Cables Manufacturer" (search results + Vilvex knowledge panel) */ const A = "a";
const shot5 = {
    query: "PVC Insulated FR-LSH Cables Manufacturer",
    label: 'Google results for "PVC Insulated FR-LSH Cables Manufacturer", with the Vilvex Cables business profile outlined',
    W: 1384,
    H: 835,
    x0: 0,
    r: 1,
    theme: LIGHT,
    query_: {
        x: 51,
        y: 28,
        size: 22
    },
    boxBottom: {
        x: 23,
        y: 72,
        w: 978
    },
    items: [
        rect({
            x: 23,
            y: 3,
            w: 978,
            h: 70,
            s: 0,
            radius: 35,
            ...BOX
        }),
        img("v5-sicons.png", 777, 22, 205, 38),
        img("v5-ricons.png", 1225, 22, 140, 38),
        // organic results (cut at the left edge of the capture)
        txt(0, 156, 16.6, [
            "com › fr-lsh-cables"
        ], 1, "sub", A),
        img("v5-kebab.png", 165, 153, 12, 23, 1),
        txt(0, 189, 28.5, [
            "ed FR-LSH Cables Manufacturer Kerala, India"
        ], 1, "link", A),
        txt(0, 233, 18.9, [
            "le superior performance and durability, ",
            B("made with 100% pure copper and insulated")
        ], 1, "sub", A),
        txt(0, 266, 18.9, [
            B("nsulation"),
            ". Our FR LSH cables are available ..."
        ], 1, "sub", A),
        txt(0, 336, 18.9, [
            {
                t: "es",
                c: "name"
            }
        ], 2, "sub", A),
        txt(0, 362, 16.6, [
            "nolex.com › ProductPage › Prod › House-..."
        ], 2, "sub", A),
        img("v5-kebab.png", 359, 359, 12, 23, 2),
        txt(0, 394, 28.5, [
            "dant Low Smoke (FRLSH)"
        ], 2, "link", A),
        txt(0, 439, 18.9, [
            B("ble cables up to 1.1kv grade"),
            " as per IS:694:2010 Conductivity Min. Phone : +91-20-"
        ], 2, "sub", A),
        txt(0, 471, 18.9, [
            "er Care : 1800-209-0166"
        ], 2, "sub", A),
        txt(0, 567, 16.6, [
            "diamart.com › proddetail › fr-lsh-pvc-ins..."
        ], 3, "sub", A),
        img("v5-kebab.png", 348, 564, 12, 23, 3),
        txt(4, 600, 28.5, [
            "Insulated Cable at ₹ 600/roll"
        ], 3, "link", A),
        txt(0, 644, 18.9, [
            B("VC Insulated Cable"),
            ",Finolex. These cables are ideal for wiring of electrical control"
        ], 3, "sub", A),
        txt(0, 676, 18.9, [
            "heds, buildings etc., where increased ..."
        ], 3, "sub", A),
        txt(0, 748, 28.5, [
            "sk"
        ], 4, "name", A),
        txt(0, 814, 22.4, [
            "nufacturers of PVC cable compound in India?"
        ], 4, "name", A),
        img("v5-chev.png", 666, 796, 58, 39, 4),
        // business profile
        img("v5-photo.png", 820, 117, 250, 216, 1),
        img("v5-map.png", 1073, 117, 248, 216, 1, true),
        txt(820, 352, 27.8, [
            "Vilvex Cables"
        ], 2, "name"),
        txt(820, 395, 18.9, [
            "4.9",
            {
                stars: 5
            },
            {
                t: "3,219 Google reviews",
                c: "link"
            }
        ], 2, "sub", A),
        txt(821, 429, 18.9, [
            "Manufacturer in Thrissur, Keralam"
        ], 2, "sub", A),
        rect({
            x: 821,
            y: 526,
            w: 134,
            h: 49,
            s: 3,
            border: "#dadce0",
            bw: 1,
            radius: 25
        }),
        img("v5-ic-globe.png", 839, 539, 25, 25, 3),
        txt(868, 542, 19.4, [
            "Website"
        ], 3, "name", "g"),
        rect({
            x: 965,
            y: 526,
            w: 153,
            h: 49,
            s: 3,
            border: "#dadce0",
            bw: 1,
            radius: 25
        }),
        img("v5-ic-dir.png", 981, 539, 25, 25, 3),
        txt(1013, 542, 19.4, [
            "Directions"
        ], 3, "name", "g"),
        rect({
            x: 1127,
            y: 526,
            w: 108,
            h: 49,
            s: 3,
            border: "#dadce0",
            bw: 1,
            radius: 25
        }),
        img("v5-ic-save.png", 1148, 537, 23, 27, 3),
        txt(1175, 542, 19.4, [
            "Save"
        ], 3, "name", "g"),
        rect({
            x: 821,
            y: 591,
            w: 116,
            h: 49,
            s: 3,
            border: "#dadce0",
            bw: 1,
            radius: 25
        }),
        img("v5-ic-share.png", 839, 603, 24, 24, 3),
        txt(869, 607, 19.4, [
            "Share"
        ], 3, "name", "g"),
        rect({
            x: 945,
            y: 591,
            w: 98,
            h: 49,
            s: 3,
            border: "#dadce0",
            bw: 1,
            radius: 25
        }),
        img("v5-ic-call.png", 962, 604, 23, 22, 3),
        txt(993, 607, 19.4, [
            "Call"
        ], 3, "name", "g"),
        rect({
            x: 821,
            y: 680,
            w: 503,
            h: 1,
            s: 4,
            bg: RULE
        }),
        txt(821, 731, 18.9, [
            B("Address:"),
            {
                t: " Chamakkad-Amala Rd, Kottekkad, Kuttoor,",
                c: "name"
            }
        ], 4, "sub", A),
        txt(821, 761, 18.9, [
            {
                t: "Thrissur, Keralam 680013",
                c: "name"
            }
        ], 4, "sub", A),
        txt(822, 802, 18.9, [
            B("Phone:"),
            " ",
            {
                t: "0487 221 2225",
                c: "link"
            }
        ], 4, "sub", A),
        {
            k: "hl",
            x: 808,
            y: 105,
            w: 530,
            h: 735,
            r: 20
        }
    ]
};
const vilvexMapsShots = [
    shot1,
    shot2,
    shot3,
    shot4,
    shot5
];
var _c;
__turbopack_context__.k.register(_c, "B");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/vilvex-serp.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Google Search result pages for Vilvex Cables, transcribed from the six captures (dark-mode originals, shown on white) in public/Vilvex/SERP ranking.
 * Same measurement method as replay-serp.ts (pixel units of each capture, so the component lays every page out in
 * container-width units). Text is exactly what the capture shows. Snippet markup: **bold**, __underlined link__,
 * ^^blue link^^, ~~strikethrough~~.
 */ __turbopack_context__.s([
    "vilvexSerpShots",
    ()=>vilvexSerpShots
]);
const D = "/images/projects/vilvex/serp-light/";
const VX_TITLE = "PVC-Insulated Wires and Cables With 28Years Of Experience ...";
const VX_SNIP_A = [
    "**VILVEX CABLES PVT. LTD**. AN ISO 9001/2008 COMPANY P.O.. Kuttur, Thrissur DT, Kerala – 680013,",
    "India. Ph : 0487 2212225, 0487 2218885. Mob: 8078052956 ...  __Read more__"
];
const TRACO_SNIP = [
    "**TRACO CABLE COMPANY LIMITED (TRACO**) is one of the Public Sector Undertakings in the state of",
    "Kerala-South India and is an ISO 9001certified Company, established ...  __Read more__"
];
/** all six captures share one zoom */ const t = (o = {})=>({
        titleSans: true,
        textDx: 53,
        siteFs: 18.8,
        urlFs: 17.6,
        titleFs: 30.2,
        snipFs: 18.9,
        pitch: 32,
        site: 15,
        url: 39.5,
        title: 82,
        snip: 117.3,
        dotsDy: 24,
        ...o
    });
const img = (i, name, rect)=>({
        src: `${D}v${i}-${name}.png`,
        rect
    });
const vilvexSerpShots = [
    /* 1 --------------------------------------------------------------- Cable Manufacturer in kerala */ {
        query: "Cable Manufacturer in kerala",
        W: 1231,
        H: 631,
        hline: 0,
        box: [
            240,
            21,
            979,
            70
        ],
        dots: [
            6,
            18
        ],
        hlK: 1.1,
        logo: img(1, "logo", [
            54,
            36,
            125,
            41
        ]),
        icons: {
            x: img(1, "x", [
                995,
                44,
                23,
                23
            ]),
            mic: img(1, "mic", [
                1061,
                41,
                23,
                29
            ]),
            lens: img(1, "lens", [
                1112,
                42,
                28,
                28
            ]),
            search: img(1, "search", [
                1165,
                42,
                28,
                28
            ])
        },
        divider: {
            x: 1038,
            y1: 34,
            y2: 77
        },
        q: {
            x: 268,
            base: 64,
            fs: 21.6
        },
        left: 56,
        favSize: 38,
        colRight: 946,
        t: t(),
        blocks: [
            {
                k: "res",
                top: 144,
                fav: `${D}v1-fav0.png`,
                site: "Vilvex",
                url: "https://vilvex.com",
                dotsX: 275,
                title: [
                    VX_TITLE
                ],
                snip: VX_SNIP_A,
                hl: true
            },
            {
                k: "res",
                top: 349,
                fav: `${D}v1-fav1.png`,
                site: "TRACO CABLE",
                url: "https://www.tracocable.com",
                dotsX: 354,
                title: [
                    "TRACO Cable Company"
                ],
                snip: TRACO_SNIP
            },
            {
                k: "paa",
                head: "People also ask",
                headBase: 574.7,
                headFs: 27.1,
                qFs: 21.6,
                qs: [
                    "Who are the top 5 cable manufacturers in India?"
                ],
                qBase: 637.8,
                pitch: 66,
                chev: `${D}v1-chev.png`,
                chevRect: [
                    888,
                    608,
                    48,
                    23
                ],
                divs: []
            }
        ]
    },
    /* 2 --------------------------------------------------------------- PVC Insulated FR-LSH Cables Manufacturer */ {
        query: "PVC Insulated FR-LSH Cables Manufacturer",
        W: 994,
        H: 565,
        hline: 97,
        hlineX: 38,
        box: [
            223,
            12,
            800,
            70
        ],
        dots: [
            6,
            18
        ],
        hlK: 1.1,
        logo: img(2, "logo", [
            37,
            27,
            125,
            41
        ]),
        icons: {
            x: img(2, "x", [
                978,
                35,
                16,
                23
            ])
        },
        divider: {
            x: 1038,
            y1: 25,
            y2: 68
        },
        q: {
            x: 252,
            base: 55,
            fs: 21.6
        },
        left: 39,
        favSize: 38,
        colRight: 929,
        t: t({
            titleFs: 29.7,
            title: 81
        }),
        blocks: [
            {
                k: "res",
                top: 152,
                fav: `${D}v2-fav0.png`,
                site: "Vilvex",
                url: "https://vilvex.com › fr-lsh-cables",
                dotsX: 369,
                title: [
                    "PVC Insulated FR-LSH Cables Manufacturer Kerala, India"
                ],
                hl: true,
                snip: [
                    "Designed, to provide superior performance and durability, **made with 100% pure copper and insulated**",
                    "**with double PVC insulation**. Our FR LSH cables are available ..."
                ]
            },
            {
                k: "res",
                top: 358,
                fav: `${D}v2-fav1.png`,
                site: "Finolex Cables",
                url: "https://www.finolex.com › ProductPage › Prod › House-...",
                dotsX: 563,
                title: [
                    "Flame Retardant Low Smoke (FRLSH)"
                ],
                snip: [
                    "**FR-LSH PVC flexible cables up to 1.1kv grade** as per IS:694:2010 Conductivity Min. Phone : +91-20-",
                    "27506200 Customer Care : 1800-209-0166"
                ]
            },
            {
                k: "res",
                top: 563,
                fav: `${D}v2-fav2.png`,
                favRect: [
                    38,
                    562,
                    40,
                    3
                ],
                site: "IndiaMART",
                url: "",
                dotsX: 700,
                title: [],
                snip: []
            }
        ]
    },
    /* 3 --------------------------------------------------------------- CLASS 2 FR-LSH 2.5 SQMM */ {
        query: "CLASS 2 FR-LSH 2.5 SQMM",
        W: 1105,
        H: 649,
        hline: 0,
        box: [
            238,
            22,
            979,
            70
        ],
        dots: [
            6,
            18
        ],
        hlK: 1.1,
        logo: img(3, "logo", [
            52,
            37,
            125,
            41
        ]),
        icons: {
            x: img(3, "x", [
                993,
                45,
                23,
                23
            ]),
            mic: img(3, "mic", [
                1059,
                42,
                23,
                29
            ])
        },
        divider: {
            x: 1036,
            y1: 35,
            y2: 78
        },
        q: {
            x: 266,
            base: 65,
            fs: 21.6
        },
        left: 54,
        favSize: 38,
        colRight: 944,
        t: t({
            titleFs: 30.8,
            title: 83.5
        }),
        blocks: [
            {
                k: "res",
                top: 158,
                fav: `${D}v3-fav0.png`,
                site: "Vilvex",
                url: "https://vilvex.com › Shop",
                dotsX: 330,
                title: [
                    "CLASS 2 FR-LSH 2.5 SQMM | Cable Manufacturer in Kerala"
                ],
                hl: true,
                snip: [
                    "Vilvex **CLASS 2 FR-LSH 2.5 SQMM cable** offers reliable, flame-retardant, low smoke wiring—ideal for",
                    "residential and commercial electrical applications."
                ],
                lines: [
                    {
                        t: "**₹45.98**",
                        dy: 180
                    }
                ],
                hlExtra: 30
            },
            {
                k: "res",
                top: 393,
                fav: `${D}v3-fav1.png`,
                site: "Havells",
                url: "https://havells.com › life-guard-fr-lsh-2-5-sq-mm-cables",
                dotsX: 564,
                title: [
                    "Life Guard FR-LSH 2.5 sq. mm Cables"
                ],
                snip: [
                    "**Havells FR-LSH flexible cables** are made from specially formulated insulation that restricts toxic gases",
                    "and smoke providing protection for human safety. Havells ...  __Read more__"
                ],
                lines: [
                    {
                        t: "**₹5,034.00** · Free delivery over ₹750",
                        dy: 180
                    }
                ]
            },
            {
                k: "paa",
                head: "People also ask",
                headBase: 647.7,
                headFs: 27.1,
                qs: [],
                qBase: 0,
                pitch: 66,
                chev: `${D}v3-x.png`,
                chevRect: [
                    0,
                    0,
                    0,
                    0
                ],
                divs: []
            }
        ]
    },
    /* 4 --------------------------------------------------------------- high-quality cable manufacturing company kerala */ {
        query: "high-quality cable manufacturing company kerala",
        W: 1092,
        H: 649,
        hline: 0,
        box: [
            219,
            18,
            979,
            70
        ],
        dots: [
            6,
            18
        ],
        hlK: 1.1,
        logo: img(4, "logo", [
            33,
            33,
            125,
            41
        ]),
        icons: {
            x: img(4, "x", [
                974,
                41,
                23,
                23
            ]),
            mic: img(4, "mic", [
                1040,
                38,
                23,
                29
            ])
        },
        divider: {
            x: 1017,
            y1: 31,
            y2: 74
        },
        q: {
            x: 247,
            base: 61,
            fs: 21.6
        },
        left: 35,
        favSize: 38,
        colRight: 925,
        t: t({
            titleFs: 29.7,
            title: 81
        }),
        blocks: [
            {
                k: "res",
                top: 156,
                fav: `${D}v4-fav0.png`,
                site: "Vilvex",
                url: "https://vilvex.com",
                dotsX: 254,
                title: [
                    VX_TITLE
                ],
                hl: true,
                snip: [
                    "**Vilvex is a leading provider of PVC-Insulated Wires and Cables** , serving the Indian market since",
                    "1995. Our high-quality cables are manufactured. Kerala – ..."
                ]
            },
            {
                k: "res",
                top: 361,
                fav: `${D}v4-fav1.png`,
                site: "TRACO CABLE",
                url: "https://www.tracocable.com",
                dotsX: 333,
                title: [
                    "TRACO Cable Company"
                ],
                snip: TRACO_SNIP,
                lines: [
                    {
                        t: "Missing: ~~quality~~ | Show results with: ^^quality^^",
                        dy: 182
                    }
                ]
            },
            {
                k: "res",
                top: 599,
                fav: `${D}v4-fav2.png`,
                site: "Justdial",
                url: "https://www.justdial.com › ... › 154+ Listings",
                dotsX: 456,
                title: [],
                snip: []
            }
        ]
    },
    /* 5 --------------------------------------------------------------- PVC Wire Manufacturer in kerala */ {
        query: "PVC Wire Manufacturer in kerala",
        W: 1123,
        H: 648,
        hline: 0,
        box: [
            219,
            7,
            979,
            70
        ],
        dots: [
            6,
            18
        ],
        hlK: 1.1,
        logo: img(5, "logo", [
            33,
            22,
            125,
            41
        ]),
        icons: {
            x: img(5, "x", [
                974,
                30,
                23,
                23
            ]),
            mic: img(5, "mic", [
                1040,
                27,
                23,
                29
            ]),
            lens: img(5, "lens", [
                1091,
                28,
                28,
                28
            ])
        },
        divider: {
            x: 1017,
            y1: 20,
            y2: 63
        },
        q: {
            x: 248,
            base: 50,
            fs: 21.6
        },
        left: 35,
        favSize: 38,
        colRight: 925,
        t: t({
            titleFs: 29.7,
            title: 81
        }),
        blocks: [
            {
                k: "res",
                top: 133,
                fav: `${D}v5-fav0.png`,
                site: "Vilvex",
                url: "https://vilvex.com",
                dotsX: 254,
                title: [
                    VX_TITLE
                ],
                snip: VX_SNIP_A,
                hl: true
            },
            {
                k: "res",
                top: 339,
                fav: `${D}v5-fav1.png`,
                site: "Justdial",
                url: "https://www.justdial.com › ... › 16+ Listings",
                dotsX: 446,
                title: [
                    "Top Pvc Wire Manufacturers in Ernakulam near me"
                ],
                snip: [
                    "**PVC Wire Manufacturers in Ernakulam** ; Name, Traco Cable Company · Havells INDIA Ltd ; Address,",
                    "Kochi, Panampilly Nagar, Ernakulam - 682036 ; Listed Categories.  __Read more__"
                ]
            },
            {
                k: "res",
                top: 544,
                fav: `${D}v5-fav2.png`,
                site: "IndiaMART",
                url: "https://dir.indiamart.com › ... › PVC Wire",
                dotsX: 429,
                title: [
                    "PVC Wire in Kochi, Kerala"
                ],
                snip: [],
                thumb: {
                    src: `${D}v5-sliver.png`,
                    rect: [
                        34,
                        641,
                        900,
                        7
                    ]
                }
            }
        ]
    },
    /* 6 --------------------------------------------------------------- polyvinyl chloride insulated wires kerala */ {
        query: "polyvinyl chloride insulated wires kerala",
        W: 1240,
        H: 663,
        hline: 0,
        box: [
            234,
            12,
            979,
            70
        ],
        dots: [
            6,
            18
        ],
        hlK: 1.1,
        logo: img(6, "logo", [
            48,
            27,
            125,
            41
        ]),
        icons: {
            x: img(6, "x", [
                989,
                35,
                23,
                23
            ]),
            mic: img(6, "mic", [
                1055,
                32,
                23,
                29
            ]),
            lens: img(6, "lens", [
                1106,
                33,
                28,
                28
            ]),
            search: img(6, "search", [
                1159,
                33,
                28,
                28
            ])
        },
        divider: {
            x: 1032,
            y1: 25,
            y2: 68
        },
        q: {
            x: 262,
            base: 55,
            fs: 21.6
        },
        left: 50,
        favSize: 38,
        colRight: 940,
        t: t({
            titleFs: 30,
            title: 80.5
        }),
        blocks: [
            {
                k: "res",
                top: 143,
                fav: `${D}v6-fav0.png`,
                site: "IndiaMART",
                url: "https://dir.indiamart.com › ... › PVC Wire",
                dotsX: 444,
                title: [
                    "PVC Insulated Copper Wire in Ernakulam"
                ],
                snip: [
                    "**Pvc (insulated Material) Electrical Insulated Wire** · Length: 90 m · Core Material: Copper · Insulation:",
                    "PVC (insulated material) · Color: Yellow, Red, Blue ...  __Read more__"
                ],
                lines: [
                    {
                        t: "Free delivery",
                        dy: 180
                    }
                ]
            },
            {
                k: "res",
                top: 378,
                fav: `${D}v6-fav1.png`,
                site: "Vilvex",
                url: "https://vilvex.com › Blog",
                dotsX: 320,
                title: [
                    "PVC Insulated Wires for House Construction in Kerala"
                ],
                hl: true,
                snip: [
                    "16 Nov 2026 — **PVC general-purpose wires**: are insulated with Polyvinyl Chloride to restrict the entry of",
                    "moisture and prevent physical cracks. They are ...  __Read more__"
                ]
            },
            {
                k: "paa",
                head: "People also ask",
                headBase: 603.7,
                headFs: 27.1,
                qFs: 21.6,
                qs: [
                    "Is PVC used for wire insulation?"
                ],
                qBase: 665.8,
                pitch: 66,
                chev: `${D}v6-chev.png`,
                chevRect: [
                    882,
                    636,
                    48,
                    27
                ],
                divs: []
            }
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/vilvexReplays.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "vilvexGallery",
    ()=>vilvexGallery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vilvex$2d$serp$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/vilvex-serp.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vilvex$2d$maps$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/vilvex-maps.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vilvex$2d$chatgpt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/vilvex-chatgpt.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vilvex$2d$gemini$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/vilvex-gemini.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vilvex$2d$grok$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/vilvex-grok.ts [app-client] (ecmascript)");
;
;
;
;
;
/**
 * Vilvex Cables: each engine is replayed from its own capture data (see the replay components);
 * `own` carries the shot list the showcase plays, `shots` only has to supply the queries for the tab.
 */ const g = (id, label, source, mode, own)=>({
        id,
        label,
        source,
        mode,
        shots: own,
        own
    });
const vilvexGallery = [
    g("serp", "Google Search", "Google search results", "search", __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vilvex$2d$serp$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["vilvexSerpShots"]),
    g("gmb", "Google Maps", "Google local results (Business Profile)", "search", __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vilvex$2d$maps$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["vilvexMapsShots"]),
    g("chatgpt", "ChatGPT", "ChatGPT answers", "ai", __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vilvex$2d$chatgpt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["vilvexChatgptShots"]),
    g("gemini", "Gemini", "Gemini answers", "ai", __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vilvex$2d$gemini$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["vilvexGeminiShots"]),
    g("grok", "Grok", "Grok answers", "ai", __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$vilvex$2d$grok$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["vilvexGrokShots"])
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_data_0a21x8-qyqcj0._.js.map