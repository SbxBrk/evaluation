
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function F1() {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    this.g = f0;
FuzzerInjectionPoint(6);
    this.e = f0;
FuzzerInjectionPoint(7);
    this.b = f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v3 = new F1();
FuzzerInjectionPoint(10);
const v4 = new F1();
FuzzerInjectionPoint(11);
try { v4.g(); } catch (e) {}
FuzzerInjectionPoint(12);
new F1();
FuzzerInjectionPoint(13);
const v7 = /u/mdgi;
FuzzerInjectionPoint(14);
v7.f = v7;
FuzzerInjectionPoint(15);
const v8 = v7.hasIndices;
FuzzerInjectionPoint(16);
v8 && v8;
FuzzerInjectionPoint(17);
/UJ[x][\cZ]/mus;
FuzzerInjectionPoint(18);
const v11 = /(?:a?)*(?:a*)*(C(?:a+)*\ud808\udf45*[x\dz]1Yja(?=bbb|bb)c(?:foo)[bnca]*)/dvsg;
FuzzerInjectionPoint(19);
v11.flags;
FuzzerInjectionPoint(20);
v11.dotAll = v11;
FuzzerInjectionPoint(21);
class C13 {

    n(a15, a16) {
FuzzerInjectionPoint(23);
        super.g = v11;
FuzzerInjectionPoint(24);
        try {
FuzzerInjectionPoint(25);
            new f0();
FuzzerInjectionPoint(26);
        } catch(e18) {
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        return a15;
FuzzerInjectionPoint(29);
    }

    static #h;

    static #g;

    static 1947099438;

    #d;

    static [v4] = v7;

}
FuzzerInjectionPoint(36);
C13[1947099438] = C13;
FuzzerInjectionPoint(37);
try { new C13(); } catch (e) {}
FuzzerInjectionPoint(38);
const v20 = new C13();
FuzzerInjectionPoint(39);
new C13();
FuzzerInjectionPoint(40);
new C13();
FuzzerInjectionPoint(41);
9.851310629093413e+307 | 9.851310629093413e+307;
FuzzerInjectionPoint(42);
const v26 = 9.851310629093413e+307 << 9.851310629093413e+307;
FuzzerInjectionPoint(43);
v26 / v26;
FuzzerInjectionPoint(44);
Int16Array.e = Int16Array;
FuzzerInjectionPoint(45);
new Int16Array(7);
FuzzerInjectionPoint(46);
9 >>> 9;
FuzzerInjectionPoint(47);
BigInt64Array.d = BigInt64Array;
FuzzerInjectionPoint(48);
const v35 = new BigInt64Array(9);
FuzzerInjectionPoint(49);
try { new Float32Array(f0, v3, f0); } catch (e) {}
FuzzerInjectionPoint(50);
const v39 = new Float32Array(2610);
FuzzerInjectionPoint(51);
function f40(a41, a42, a43) {
FuzzerInjectionPoint(52);
    a42 << a42;
FuzzerInjectionPoint(53);
    a43 >>> a43;
FuzzerInjectionPoint(54);
    a42 - a42;
FuzzerInjectionPoint(55);
    const v47 = a42 >> a42;
FuzzerInjectionPoint(56);
    v47 >> v47;
FuzzerInjectionPoint(57);
    a43 >>> a43;
FuzzerInjectionPoint(58);
    const v60 = {

        [-2]: v35,

        [a43](a51, a52, a53, a54) {
FuzzerInjectionPoint(61);
            v39[0] = a51;
FuzzerInjectionPoint(62);
            [0.41897850569329753,-2.2250738585072014e-308,0.9199579711645458,-2.220446049250313e-16];
FuzzerInjectionPoint(63);
            const v56 = [-2.2873815633194923,-5.390292820264504e+307];
FuzzerInjectionPoint(64);
            [-4.0];
FuzzerInjectionPoint(65);
            [a42];
FuzzerInjectionPoint(66);
            let v59;
FuzzerInjectionPoint(67);
            try { v59 = a43(a53, v39, v56, Int16Array, a42); } catch (e) {}
FuzzerInjectionPoint(68);
            return v59;
FuzzerInjectionPoint(69);
        },

        b: a41,

        h: a42,

    };
FuzzerInjectionPoint(73);
    return v60;
FuzzerInjectionPoint(74);
}
FuzzerInjectionPoint(75);
const v61 = f40(9, 9, 9);
FuzzerInjectionPoint(76);
const v62 = v61[9];
FuzzerInjectionPoint(77);
try { new v62(v62, v11, v20, v11); } catch (e) {}
FuzzerInjectionPoint(78);
v61.b;
FuzzerInjectionPoint(79);
const v65 = f40(9, 2610, v35);
FuzzerInjectionPoint(80);
const v66 = f40(2610, 9, 7);
FuzzerInjectionPoint(81);
v66[7] = v66;
FuzzerInjectionPoint(82);
-2147483648n != -2147483648n;
FuzzerInjectionPoint(83);
-(-2147483648n);
FuzzerInjectionPoint(84);
const v71 = new WeakMap();
FuzzerInjectionPoint(85);
v71.length = -2147483648n;
FuzzerInjectionPoint(86);
const v72 = /SnLa.Aa(?!bbb|bb)c*/dvgiy;
FuzzerInjectionPoint(87);
1985 >>> 1985;
FuzzerInjectionPoint(88);
1985 - 1985;
FuzzerInjectionPoint(89);
const v78 = new Uint16Array(1985);
FuzzerInjectionPoint(90);
const v79 = v78[1317];
FuzzerInjectionPoint(91);
-v79;
FuzzerInjectionPoint(92);
const v81 = v78.constructor;
FuzzerInjectionPoint(93);
v81.BYTES_PER_ELEMENT = v81;
FuzzerInjectionPoint(94);
let v82 = 2;
FuzzerInjectionPoint(95);
v82--;
FuzzerInjectionPoint(96);
try { Float64Array.from(v79); } catch (e) {}
FuzzerInjectionPoint(97);
const v86 = new Float64Array(v82);
FuzzerInjectionPoint(98);
v86[0] = v86;
FuzzerInjectionPoint(99);
const v87 = v86.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(100);
const v88 = v87 / v87;
FuzzerInjectionPoint(101);
v88 + v88;
FuzzerInjectionPoint(102);
const v90 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(103);
const v92 = [-1000000.0];
FuzzerInjectionPoint(104);
const v93 = [-3.514511838138425e+307,-1.7976931348623157e+308,-1.4515033196894892e+308];
FuzzerInjectionPoint(105);
let v94;
FuzzerInjectionPoint(106);
try { v94 = v93.lastIndexOf(1985); } catch (e) {}
FuzzerInjectionPoint(107);
v94 - v94;
FuzzerInjectionPoint(108);
let v96;
FuzzerInjectionPoint(109);
try { v96 = v93.splice(v93, v87); } catch (e) {}
FuzzerInjectionPoint(110);
try { v96.reduceRight(v4); } catch (e) {}
FuzzerInjectionPoint(111);
try { v96.reduce(v11); } catch (e) {}
FuzzerInjectionPoint(112);
let v99;
FuzzerInjectionPoint(113);
try { v99 = v96.includes(1985); } catch (e) {}
FuzzerInjectionPoint(114);
v99 && v99;
FuzzerInjectionPoint(115);
function f101(a102, a103, a104) {
FuzzerInjectionPoint(116);
    a102[0];
FuzzerInjectionPoint(117);
    const v106 = a102[8];
FuzzerInjectionPoint(118);
    v106 | v106;
FuzzerInjectionPoint(119);
    let v108 = a104 | a104;
FuzzerInjectionPoint(120);
    v108--;
FuzzerInjectionPoint(121);
    a102[2];
FuzzerInjectionPoint(122);
    const v111 = a104 - a104;
FuzzerInjectionPoint(123);
    a104 >> a104;
FuzzerInjectionPoint(124);
    try {
FuzzerInjectionPoint(125);
        new WeakMap(v72);
FuzzerInjectionPoint(126);
    } catch(e114) {
FuzzerInjectionPoint(127);
        e114.e = e114;
FuzzerInjectionPoint(128);
    }
FuzzerInjectionPoint(129);
    const v115 = a102?.[f40];
FuzzerInjectionPoint(130);
    const v116 = v115 ?? v115;
FuzzerInjectionPoint(131);
    v116 ?? v116;
FuzzerInjectionPoint(132);
    const v118 = a104++;
FuzzerInjectionPoint(133);
    v118 - v118;
FuzzerInjectionPoint(134);
    const v120 = v118 >> v118;
FuzzerInjectionPoint(135);
    v120 ^ v120;
FuzzerInjectionPoint(136);
    v118 >>> v118;
FuzzerInjectionPoint(137);
    const v123 = {

        h: v111,

        ...v90,

        [9]: 1985,

        c: a104,

        2: a104,

        b: v93,

        ...v92,

        e: -4,

    };
FuzzerInjectionPoint(147);
    const v124 = v123[1];
FuzzerInjectionPoint(148);
    v124 / v124;
FuzzerInjectionPoint(149);
    v124 * v124;
FuzzerInjectionPoint(150);
    return -4;
FuzzerInjectionPoint(151);
}
FuzzerInjectionPoint(152);
const v127 = f101(v90, v90, -4);
FuzzerInjectionPoint(153);
v127 >> v127;
FuzzerInjectionPoint(154);
const v129 = f101(v127, f101, 1985);
FuzzerInjectionPoint(155);
v129 / v129;
FuzzerInjectionPoint(156);
v129 ^ v129;
FuzzerInjectionPoint(157);
Array.e = Array;
FuzzerInjectionPoint(158);
const v133 = f101(Array, 9, v127);
FuzzerInjectionPoint(159);
v133 | v133;
FuzzerInjectionPoint(160);
let v135 = v133 - v133;
FuzzerInjectionPoint(161);
v135++;
FuzzerInjectionPoint(162);
const v137 = v135 >>> v135;
FuzzerInjectionPoint(163);
v137 >> v137;
FuzzerInjectionPoint(164);
class C139 {

}
FuzzerInjectionPoint(166);
C139.b = C139;
FuzzerInjectionPoint(167);
C139.d = C139;
FuzzerInjectionPoint(168);
try { C139.toString(); } catch (e) {}
FuzzerInjectionPoint(169);
let v141;
FuzzerInjectionPoint(170);
try { v141 = C139.keyFor(); } catch (e) {}
FuzzerInjectionPoint(171);
v141 ?? v141;
FuzzerInjectionPoint(172);
const v143 = v141 ?? v141;
FuzzerInjectionPoint(173);
let v146;
FuzzerInjectionPoint(174);
try { v146 = ("minor").normalize(); } catch (e) {}
FuzzerInjectionPoint(175);
v146[4] = v146;
FuzzerInjectionPoint(176);
v146[2] = v146;
FuzzerInjectionPoint(177);
const v148 = { execution: "async", type: "minor" };
FuzzerInjectionPoint(178);
v148.b = v148;
FuzzerInjectionPoint(179);
gc(v148);
FuzzerInjectionPoint(180);
Float32Array.e = Float32Array;
FuzzerInjectionPoint(181);
function F152(a154, a155, a156) {
FuzzerInjectionPoint(182);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(183);
    a154--;
FuzzerInjectionPoint(184);
    -a155;
FuzzerInjectionPoint(185);
    a155 & a155;
FuzzerInjectionPoint(186);
    const v160 = a156++;
FuzzerInjectionPoint(187);
    v160 >> v160;
FuzzerInjectionPoint(188);
    const v162 = [Float32Array,Float32Array];
FuzzerInjectionPoint(189);
    let v163;
FuzzerInjectionPoint(190);
    try { v163 = v162.slice(9, v141); } catch (e) {}
FuzzerInjectionPoint(191);
    let v164;
FuzzerInjectionPoint(192);
    try { v164 = v163.splice(v163, f40); } catch (e) {}
FuzzerInjectionPoint(193);
    try { v164.indexOf(v3); } catch (e) {}
FuzzerInjectionPoint(194);
    const v167 = v162.flat(3732).fill(a156);
FuzzerInjectionPoint(195);
    v167[1] = v167;
FuzzerInjectionPoint(196);
}
FuzzerInjectionPoint(197);
const v168 = new F152(3732, v129, 3732);
FuzzerInjectionPoint(198);
const v169 = v168?.constructor;
FuzzerInjectionPoint(199);
v169.caller = v169;
FuzzerInjectionPoint(200);
let v170;
FuzzerInjectionPoint(201);
try { v170 = new v169(v65, v61, v65); } catch (e) {}
FuzzerInjectionPoint(202);
try { v170.propertyIsEnumerable(v146); } catch (e) {}
FuzzerInjectionPoint(203);
function f172() {
FuzzerInjectionPoint(204);
    -163530867 | -163530867;
FuzzerInjectionPoint(205);
    function f175() {
FuzzerInjectionPoint(206);
        ("async").trimEnd;
FuzzerInjectionPoint(207);
        try { ("replace").fontcolor("asyncIterator"); } catch (e) {}
FuzzerInjectionPoint(208);
        class C185 {

            constructor(a187, a188) {
FuzzerInjectionPoint(210);
                this[16];
FuzzerInjectionPoint(211);
                a187 - a187;
FuzzerInjectionPoint(212);
                const v191 = this[16];
FuzzerInjectionPoint(213);
                v191 ?? v191;
FuzzerInjectionPoint(214);
                this[16] = this;
FuzzerInjectionPoint(215);
                const v193 = this[16];
FuzzerInjectionPoint(216);
                v193[16];
FuzzerInjectionPoint(217);
                v193.length = v193;
FuzzerInjectionPoint(218);
                const v195 = [0.9987684019330763,this,a188];
FuzzerInjectionPoint(219);
                let v196;
FuzzerInjectionPoint(220);
                try { v196 = v195.flatMap("FGxd"); } catch (e) {}
FuzzerInjectionPoint(221);
                v196 ?? v196;
FuzzerInjectionPoint(222);
                v195[2][3];
FuzzerInjectionPoint(223);
                ([a188,a187])[1];
FuzzerInjectionPoint(224);
                const v202 = [v87];
FuzzerInjectionPoint(225);
                let v203;
FuzzerInjectionPoint(226);
                try { v203 = v202.with(this, this); } catch (e) {}
FuzzerInjectionPoint(227);
                const v204 = v203?.forEach;
FuzzerInjectionPoint(228);
                try { new v204(Uint8Array); } catch (e) {}
FuzzerInjectionPoint(229);
                v203[0][16];
FuzzerInjectionPoint(230);
            }

            p(a209) {
FuzzerInjectionPoint(232);
            }

            static g = "asyncIterator";

            16;

        }
FuzzerInjectionPoint(236);
        try { v143.toString(); } catch (e) {}
FuzzerInjectionPoint(237);
        const v217 = new C185("asyncIterator", 0.9987684019330763);
FuzzerInjectionPoint(238);
        const v218 = new C185(4.0, 4.0);
FuzzerInjectionPoint(239);
        const v219 = new C185(v218, 4.0);
FuzzerInjectionPoint(240);
        const v220 = [536870912,4];
FuzzerInjectionPoint(241);
        const v222 = new Uint32Array(v220);
FuzzerInjectionPoint(242);
        const v223 = v219?.__lookupSetter__;
FuzzerInjectionPoint(243);
        v223.e = v223;
FuzzerInjectionPoint(244);
        let v224;
FuzzerInjectionPoint(245);
        try { v224 = v223(v219); } catch (e) {}
FuzzerInjectionPoint(246);
        function f225(a226, a227) {
FuzzerInjectionPoint(247);
            a226[16];
FuzzerInjectionPoint(248);
            a227[16] = a227;
FuzzerInjectionPoint(249);
            a226[16] = a226;
FuzzerInjectionPoint(250);
            a227[16] = a227;
FuzzerInjectionPoint(251);
            a226[16] = a226;
FuzzerInjectionPoint(252);
            const v260 = {

                a: -163530867,

                f: a226,

                set e(a230) {
FuzzerInjectionPoint(256);
                    let v231 = 0;
FuzzerInjectionPoint(257);
                    while ((() => {
FuzzerInjectionPoint(258);
                            function F237(a239, a240) {
FuzzerInjectionPoint(259);
                                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(260);
                            }
FuzzerInjectionPoint(261);
                            const v241 = F237(1e-15, 127n);
FuzzerInjectionPoint(262);
                            const v242 = new F237(4.0, -4294967295n);
FuzzerInjectionPoint(263);
                            v241.trimEnd(v241, v220, /gpy7QS?/udgiy, v242);
FuzzerInjectionPoint(264);
                            return v231 < 4;
FuzzerInjectionPoint(265);
                        })()) {
FuzzerInjectionPoint(266);
                        const v248 = Array();
FuzzerInjectionPoint(267);
                        let v249;
FuzzerInjectionPoint(268);
                        try { v249 = v248.findLast(a230, v248); } catch (e) {}
FuzzerInjectionPoint(269);
                        super.e = v249;
FuzzerInjectionPoint(270);
                        const t14 = "maxByteLength";
FuzzerInjectionPoint(271);
                        t14[Symbol.unscopables] = Array;
FuzzerInjectionPoint(272);
                        const v252 = { __proto__: v248 };
FuzzerInjectionPoint(273);
                        try { v252.some("3zg"); } catch (e) {}
FuzzerInjectionPoint(274);
                        a230?.h;
FuzzerInjectionPoint(275);
                        v231++;
FuzzerInjectionPoint(276);
                    }
FuzzerInjectionPoint(277);
                    v224?.[Uint8Array];
FuzzerInjectionPoint(278);
                    super.g = 0.9987684019330763 >= v217;
FuzzerInjectionPoint(279);
                    v222 < Uint8Array ? v222 : Uint8Array;
FuzzerInjectionPoint(280);
                },

                h: 4.0,

                [a226]: v218,

            };
FuzzerInjectionPoint(284);
            v260.f = v260;
FuzzerInjectionPoint(285);
            v260.h = v260;
FuzzerInjectionPoint(286);
            return v260;
FuzzerInjectionPoint(287);
        }
FuzzerInjectionPoint(288);
        const v261 = f225(v217, v219);
FuzzerInjectionPoint(289);
        f225(v218, C185);
FuzzerInjectionPoint(290);
        f225(Array, v261);
FuzzerInjectionPoint(291);
        return f175;
FuzzerInjectionPoint(292);
    }
FuzzerInjectionPoint(293);
    const v264 = f175.prototype;
FuzzerInjectionPoint(294);
    const v265 = [f175];
FuzzerInjectionPoint(295);
    try { v265.flat(); } catch (e) {}
FuzzerInjectionPoint(296);
    try { v265.concat(9.851310629093413e+307); } catch (e) {}
FuzzerInjectionPoint(297);
    let v269;
FuzzerInjectionPoint(298);
    try { v269 = new Uint32Array(-163530867, v264, v265); } catch (e) {}
FuzzerInjectionPoint(299);
    v269 ?? v269;
FuzzerInjectionPoint(300);
    let v271;
FuzzerInjectionPoint(301);
    try { v271 = new Uint32Array(BigInt64Array, gc, BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(302);
    let v272;
FuzzerInjectionPoint(303);
    try { v272 = v271.some(F152); } catch (e) {}
FuzzerInjectionPoint(304);
    v272 ?? v272;
FuzzerInjectionPoint(305);
    new Uint32Array();
FuzzerInjectionPoint(306);
    ~(-163530867 - v72);
FuzzerInjectionPoint(307);
    let v278;
FuzzerInjectionPoint(308);
    try { v278 = ("nX").isWellFormed(); } catch (e) {}
FuzzerInjectionPoint(309);
    v278 || v278;
FuzzerInjectionPoint(310);
    const v280 = { type: "nX" };
FuzzerInjectionPoint(311);
    let v281 = 0;
FuzzerInjectionPoint(312);
    v281 % v281;
FuzzerInjectionPoint(313);
    ~v281;
FuzzerInjectionPoint(314);
    do {
FuzzerInjectionPoint(315);
        v281++;
FuzzerInjectionPoint(316);
    } while ((() => {
FuzzerInjectionPoint(317);
            const v286 = v281 < 5;
FuzzerInjectionPoint(318);
            v286 && v286;
FuzzerInjectionPoint(319);
            !v286;
FuzzerInjectionPoint(320);
            !v286;
FuzzerInjectionPoint(321);
            return v286;
FuzzerInjectionPoint(322);
        })())
FuzzerInjectionPoint(323);
}
FuzzerInjectionPoint(324);
let v290;
FuzzerInjectionPoint(325);
try { v290 = f172(); } catch (e) {}
FuzzerInjectionPoint(326);
v290 ?? v290;
FuzzerInjectionPoint(327);
const v292 = f172.name;
FuzzerInjectionPoint(328);
try { v292.matchAll(v86); } catch (e) {}
FuzzerInjectionPoint(329);
const v294 = f172();
FuzzerInjectionPoint(330);
v294 ?? v294;
FuzzerInjectionPoint(331);
Uint8Array.prototype = Uint8Array;
FuzzerInjectionPoint(332);
new Uint8Array();
FuzzerInjectionPoint(333);
const v300 = ([,,]).pop();
FuzzerInjectionPoint(334);
v300 ?? v300;
FuzzerInjectionPoint(335);
v300 ?? v300;
FuzzerInjectionPoint(336);
f172();
FuzzerInjectionPoint(337);
%OptimizeMaglevOnNextCall(f172);
FuzzerInjectionPoint(338);
f172();