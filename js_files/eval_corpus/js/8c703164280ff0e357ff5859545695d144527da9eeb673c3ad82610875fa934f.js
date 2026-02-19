
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[9.220672203881172,1.0,1.731437185777101e+308,-570.7028032108168,5.0,-3.0,2.0];
FuzzerInjectionPoint(2);
class C4 {

}
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    const v6 = [-268435456,12,268435439,14141,19968442,64,56122303,7];
FuzzerInjectionPoint(6);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(7);
        const v8 = v6[v7];
FuzzerInjectionPoint(8);
        v8 ^ v8;
FuzzerInjectionPoint(9);
        let v10 = v8 >> v8;
FuzzerInjectionPoint(10);
        const v11 = v10++;
FuzzerInjectionPoint(11);
        v11 - v11;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f5;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v13 = [2.2124864415633105];
FuzzerInjectionPoint(16);
const v14 = [26985.205287575605,0.25031363256923767,2.2250738585072014e-308,-1.0,-0.0,6.4416248834156455,2.220446049250313e-16,1000000000000.0];
FuzzerInjectionPoint(17);
try { v14.fill(v13); } catch (e) {}
FuzzerInjectionPoint(18);
new BigInt64Array(1893);
FuzzerInjectionPoint(19);
new Float64Array(207);
FuzzerInjectionPoint(20);
new BigInt64Array(3735);
FuzzerInjectionPoint(21);
const v25 = [6.182060365100018e+307,-7.469439756911411,-1000.0];
FuzzerInjectionPoint(22);
const v26 = [-1.0,0.2337507382820223,1000000000000.0,1.6738215695706143e+308];
FuzzerInjectionPoint(23);
v26[2];
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(25);
const v29 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x07, 0x01, 0x7E, 0x01, 0x42, 0x80, 0x20, 0x0B, 0x07,

    0x07, 0x01, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(32);
new Int8Array(255);
FuzzerInjectionPoint(33);
const v33 = [-2147483647,255];
FuzzerInjectionPoint(34);
const v34 = [-2099546332,-65536,536870912,9007199254740991,-9007199254740992,56568];
FuzzerInjectionPoint(35);
[37757,-62767,2147483649,4294967295,1];
FuzzerInjectionPoint(36);
const v37 = new WeakMap();
FuzzerInjectionPoint(37);
try { v37.set(BigInt64Array, 62088); } catch (e) {}
FuzzerInjectionPoint(38);
let v41 = -9007199254740992;
FuzzerInjectionPoint(39);
v41--;
FuzzerInjectionPoint(40);
v33[Symbol.search] = -1;
FuzzerInjectionPoint(41);
let v46 = 9007199254740990n;
FuzzerInjectionPoint(42);
v46--;
FuzzerInjectionPoint(43);
const v50 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(44);
try { v50.unshift(536870889); } catch (e) {}
FuzzerInjectionPoint(45);
const v52 = [-16787,-1098236850];
FuzzerInjectionPoint(46);
const v53 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(47);
function F54(a56, a57) {
FuzzerInjectionPoint(48);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(49);
    try { a57.findLast(536870889); } catch (e) {}
FuzzerInjectionPoint(50);
    this.f = a56;
FuzzerInjectionPoint(51);
    this.g = a56;
FuzzerInjectionPoint(52);
    arguments[1];
FuzzerInjectionPoint(53);
    let v62;
FuzzerInjectionPoint(54);
    try { v62 = a56(-65535n, -903579474n, arguments, arguments, a56); } catch (e) {}
FuzzerInjectionPoint(55);
    a57 ** v62;
FuzzerInjectionPoint(56);
    try { v62["setUint16"](-65535n, v41, a56); } catch (e) {}
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
try { F54(536870889, 1893); } catch (e) {}
FuzzerInjectionPoint(59);
const v67 = new F54(v50, v50);
FuzzerInjectionPoint(60);
new Float64Array(4096, 4096, 4096);
FuzzerInjectionPoint(61);
const v73 = new BigInt64Array();
FuzzerInjectionPoint(62);
const v77 = new Int32Array();
FuzzerInjectionPoint(63);
function f78(a79, a80, a81) {
FuzzerInjectionPoint(64);
    a79 ?? a79;
FuzzerInjectionPoint(65);
    a80 ?? a80;
FuzzerInjectionPoint(66);
    a81 ?? a81;
FuzzerInjectionPoint(67);
    const v91 = {

        [a79](a86, a87) {
FuzzerInjectionPoint(69);
        },

        p(a89, a90) {
FuzzerInjectionPoint(71);
            return a81;
FuzzerInjectionPoint(72);
        },

        f: a80,

        [4]: a81,

        __proto__: v73,

        d: a81,

        ...v77,

        b: a80,

        10000: 85,

        10: 1172,

        [0]: 1172,

        c: Int32Array,

    };
FuzzerInjectionPoint(84);
}
FuzzerInjectionPoint(85);
f78.g = f78;
FuzzerInjectionPoint(86);
f78();
FuzzerInjectionPoint(87);
-207.33561035990272 & -207.33561035990272;
FuzzerInjectionPoint(88);
const v97 = [v50,1e-15,0.7445986454425726,v52,-207.33561035990272];
FuzzerInjectionPoint(89);
[v67,v52,v97,-207.33561035990272,v53];
FuzzerInjectionPoint(90);
/[^(?:a?)+]/usi;
FuzzerInjectionPoint(91);
const v101 = /(sa\sc)/v;
FuzzerInjectionPoint(92);
v101[2] = -256n;
FuzzerInjectionPoint(93);
/E[\111]*/g;
FuzzerInjectionPoint(94);
4 === 4;
FuzzerInjectionPoint(95);
let v105 = 2;
FuzzerInjectionPoint(96);
v105--;
FuzzerInjectionPoint(97);
[-903579474n,v105,-903579474n];
FuzzerInjectionPoint(98);
async function f108(a109, a110) {
FuzzerInjectionPoint(99);
    a109 / a109;
FuzzerInjectionPoint(100);
    a110.lastIndex;
FuzzerInjectionPoint(101);
    const v113 = a110[2];
FuzzerInjectionPoint(102);
    let v114;
FuzzerInjectionPoint(103);
    try { v114 = v113.p(); } catch (e) {}
FuzzerInjectionPoint(104);
    const v116 = Symbol.iterator;
FuzzerInjectionPoint(105);
    const v118 = v116.description;
FuzzerInjectionPoint(106);
    Symbol.for(v118);
FuzzerInjectionPoint(107);
    const v137 = {

        [v116]() {
FuzzerInjectionPoint(109);
            let v121 = 10;
FuzzerInjectionPoint(110);
            const v127 = {

                next() {
FuzzerInjectionPoint(112);
                    v121--;
FuzzerInjectionPoint(113);
                    const v125 = v121 == 0;
FuzzerInjectionPoint(114);
                    return { done: v125, value: v121 };
FuzzerInjectionPoint(115);
                },

            };
FuzzerInjectionPoint(117);
            class C128 {

            }
FuzzerInjectionPoint(119);
            C128.__proto__;
FuzzerInjectionPoint(120);
            0 < 9;
FuzzerInjectionPoint(121);
            class C133 {

            }
FuzzerInjectionPoint(123);
            const v134 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));
FuzzerInjectionPoint(129);
            v134.exports[2042];
FuzzerInjectionPoint(130);
            return v127;
FuzzerInjectionPoint(131);
        },

    };
FuzzerInjectionPoint(133);
    v137.h = v137;
FuzzerInjectionPoint(134);
    function f138() {
FuzzerInjectionPoint(135);
        function f141(a142, a143, a144) {
FuzzerInjectionPoint(136);
            const v168 = {

                c: -1,

                __proto__: a142,

                b: a143,

                [a142]: -6,

                c: f141,

                4294967295: v26,

                c: v114,

                h: v34,

                [a144](a146, a147, a148) {
FuzzerInjectionPoint(146);
                    const v151 = new Set();
FuzzerInjectionPoint(147);
                    class C152 {

                        [Set] = -1000000000000.0;

                        p(a154, a155) {
FuzzerInjectionPoint(150);
                            const t4 = {};
FuzzerInjectionPoint(151);
                            t4.h = this;
FuzzerInjectionPoint(152);
                            const v157 = {};
FuzzerInjectionPoint(153);
                            v157.h = this;
FuzzerInjectionPoint(154);
                            v157.c = this;
FuzzerInjectionPoint(155);
                            const v158 = {};
FuzzerInjectionPoint(156);
                            v158.h = this;
FuzzerInjectionPoint(157);
                            v158.c = this;
FuzzerInjectionPoint(158);
                            v158.a = a155;
FuzzerInjectionPoint(159);
                            const v159 = {};
FuzzerInjectionPoint(160);
                            v159.h = this;
FuzzerInjectionPoint(161);
                            v159.c = this;
FuzzerInjectionPoint(162);
                            v159.d = this;
FuzzerInjectionPoint(163);
                            return v151;
FuzzerInjectionPoint(164);
                        }

                        o(a161) {
FuzzerInjectionPoint(166);
                            v118[this] **= a161;
FuzzerInjectionPoint(167);
                        }

                        #n(a163, a164) {
FuzzerInjectionPoint(169);
                            super[a163];
FuzzerInjectionPoint(170);
                            delete a163?.[this];
FuzzerInjectionPoint(171);
                            return 207;
FuzzerInjectionPoint(172);
                        }

                    }
FuzzerInjectionPoint(174);
                    try { C152(); } catch (e) {}
FuzzerInjectionPoint(175);
                },

            };
FuzzerInjectionPoint(177);
            const v170 = /abc?/musg;
FuzzerInjectionPoint(178);
            const v171 = /W/dsgi;
FuzzerInjectionPoint(179);
            function f172(a173, a174) {
FuzzerInjectionPoint(180);
                a173.flags;
FuzzerInjectionPoint(181);
                a173.flags;
FuzzerInjectionPoint(182);
                a173.dotAll = a173;
FuzzerInjectionPoint(183);
                const v180 = {

                    105: a173,

                    ...v171,

                    __proto__: v171,

                    p(a178) {
FuzzerInjectionPoint(188);
                        super.d ||= a178;
FuzzerInjectionPoint(189);
                        return a173;
FuzzerInjectionPoint(190);
                    },

                };
FuzzerInjectionPoint(192);
                v180[105];
FuzzerInjectionPoint(193);
                function F182(a184, a185, a186) {
FuzzerInjectionPoint(194);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(195);
                    a186 ?? a186;
FuzzerInjectionPoint(196);
                    const v188 = a185.dotAll;
FuzzerInjectionPoint(197);
                    v188 && v188;
FuzzerInjectionPoint(198);
                    this.f = a184;
FuzzerInjectionPoint(199);
                }
FuzzerInjectionPoint(200);
                new F182(v171, v171);
FuzzerInjectionPoint(201);
                const v191 = new F182(v170, a174, v170);
FuzzerInjectionPoint(202);
                v191.c = v191;
FuzzerInjectionPoint(203);
                v191.f;
FuzzerInjectionPoint(204);
            }
FuzzerInjectionPoint(205);
            Object.defineProperty(f172, "dotAll", { writable: true, enumerable: true, value: 1 });
FuzzerInjectionPoint(206);
            return v168;
FuzzerInjectionPoint(207);
        }
FuzzerInjectionPoint(208);
        v101.sticky = v114;
FuzzerInjectionPoint(209);
        const v193 = 4 && v137;
FuzzerInjectionPoint(210);
        v193.e = v193;
FuzzerInjectionPoint(211);
    }
FuzzerInjectionPoint(212);
    v137.then = f138;
FuzzerInjectionPoint(213);
    await v137;
FuzzerInjectionPoint(214);
}
FuzzerInjectionPoint(215);
f108(10n, v101);
FuzzerInjectionPoint(216);
v97.h = [-9,64694,1,64243,9223372036854775807,-9223372036854775808,-536870912,10,-34285,-757774000];
FuzzerInjectionPoint(217);
function f197() {
FuzzerInjectionPoint(218);
    return { 8: -2147483649, ..."5vs9K", ..."5vs9K" };
FuzzerInjectionPoint(219);
}
FuzzerInjectionPoint(220);
const v201 = {};
FuzzerInjectionPoint(221);
v201.e = v201;
FuzzerInjectionPoint(222);
const v202 = [];
FuzzerInjectionPoint(223);
function f206(a207) {
FuzzerInjectionPoint(224);
    a207--;
FuzzerInjectionPoint(225);
    const v244 = {

        maxByteLength: 536870889,

        get e() {
FuzzerInjectionPoint(228);
            function f210(a211) {
FuzzerInjectionPoint(229);
                function f213(a214) {
FuzzerInjectionPoint(230);
                    for (let v215 = 0; v215 < 32; v215++) {
FuzzerInjectionPoint(231);
                        this["p" + v215] = v215;
FuzzerInjectionPoint(232);
                    }
FuzzerInjectionPoint(233);
                }
FuzzerInjectionPoint(234);
                this.onmessage = f213;
FuzzerInjectionPoint(235);
                const v218 = %WasmStruct();
FuzzerInjectionPoint(236);
            }
FuzzerInjectionPoint(237);
            const v221 = [a207];
FuzzerInjectionPoint(238);
            new Worker(f210, { arguments: v221, type: "function" });
FuzzerInjectionPoint(239);
            return f197;
FuzzerInjectionPoint(240);
        },

        valueOf(a225) {
FuzzerInjectionPoint(242);
            %VerifyType(v202);
FuzzerInjectionPoint(243);
            const v226 = a225(a207, a207, Infinity, a225, -520.4720784109506);
FuzzerInjectionPoint(244);
            v202[this] = a207;
FuzzerInjectionPoint(245);
            v226?.[8];
FuzzerInjectionPoint(246);
            return -353980.3709317227;
FuzzerInjectionPoint(247);
        },

        get a() {
FuzzerInjectionPoint(249);
            const v229 = [a207];
FuzzerInjectionPoint(250);
            v97[83.05891337575599];
FuzzerInjectionPoint(251);
            try {
FuzzerInjectionPoint(252);
            const t0 = -0.0;
FuzzerInjectionPoint(253);
            t0(f197, f197);
FuzzerInjectionPoint(254);
            } catch (e) {}
FuzzerInjectionPoint(255);
            function f235(a236) {
FuzzerInjectionPoint(256);
                a236 + a236;
FuzzerInjectionPoint(257);
                const v240 = {

                    f: a236,

                    [-4294967295](a239) {
FuzzerInjectionPoint(260);
                    },

                };
FuzzerInjectionPoint(262);
                v240[357646032] = v240;
FuzzerInjectionPoint(263);
                v240.h = v240;
FuzzerInjectionPoint(264);
                v240[5] = v240;
FuzzerInjectionPoint(265);
            }
FuzzerInjectionPoint(266);
            f235(-4294967295);
FuzzerInjectionPoint(267);
            [[-353980.3709317227,v202,Infinity,v229],v229];
FuzzerInjectionPoint(268);
            return v25;
FuzzerInjectionPoint(269);
        },

        ...v202,

        4147777986: a207,

    };
FuzzerInjectionPoint(273);
    v244[4147777986] = v244;
FuzzerInjectionPoint(274);
    return v244;
FuzzerInjectionPoint(275);
}
FuzzerInjectionPoint(276);
const v245 = f206?.constructor;
FuzzerInjectionPoint(277);
try { new v245(-520.4720784109506); } catch (e) {}
FuzzerInjectionPoint(278);
const v247 = f206(-520.4720784109506);
FuzzerInjectionPoint(279);
v247[4147777986] = v247;
FuzzerInjectionPoint(280);
const v248 = f206(-353980.3709317227);
FuzzerInjectionPoint(281);
v248[4147777986] = v248;
FuzzerInjectionPoint(282);
const v249 = f206(Infinity);
FuzzerInjectionPoint(283);
v249[4147777986] = v249;
FuzzerInjectionPoint(284);
function F250(a252, a253) {
FuzzerInjectionPoint(285);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(286);
}
FuzzerInjectionPoint(287);
F250.caller = F250;
FuzzerInjectionPoint(288);
class C254 extends F250 {

}
FuzzerInjectionPoint(290);
C254.length;
FuzzerInjectionPoint(291);
for (let v256 = 0; v256 < 5; v256++) {
FuzzerInjectionPoint(292);
    const v258 = "p" + v256;
FuzzerInjectionPoint(293);
    v258[1];
FuzzerInjectionPoint(294);
    C254[v258] = v256;
FuzzerInjectionPoint(295);
}
FuzzerInjectionPoint(296);
function f260() {
FuzzerInjectionPoint(297);
    return Infinity;
FuzzerInjectionPoint(298);
}
FuzzerInjectionPoint(299);
class C261 {

    g;

    static [v249] = v247;

    c;

}
FuzzerInjectionPoint(304);
new C261();
FuzzerInjectionPoint(305);
new C261();
FuzzerInjectionPoint(306);
new C261();
FuzzerInjectionPoint(307);
gc();
FuzzerInjectionPoint(308);
[-9223372036854775808,19011];
FuzzerInjectionPoint(309);
[-1,-9223372036854775808,-64993];
FuzzerInjectionPoint(310);
[22786,47082,628668877,-4096,-1626751508,8,65536,64,1];
FuzzerInjectionPoint(311);
let v271;
FuzzerInjectionPoint(312);
try { v271 = flags.apply(); } catch (e) {}
FuzzerInjectionPoint(313);
v271 ?? v271;
FuzzerInjectionPoint(314);
const v274 = Symbol?.__lookupSetter__;
FuzzerInjectionPoint(315);
try { new v274(Symbol); } catch (e) {}
FuzzerInjectionPoint(316);
Symbol(10);
FuzzerInjectionPoint(317);
const v280 = new BigInt64Array(v247);
FuzzerInjectionPoint(318);
try { v280.entries(); } catch (e) {}
FuzzerInjectionPoint(319);
const v282 = v280[7];
FuzzerInjectionPoint(320);
v282 ?? v282;