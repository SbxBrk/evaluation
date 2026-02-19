
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = new Date();
FuzzerInjectionPoint(2);
class C8 extends Date {

    #valueOf(a10, a11, a12) {
FuzzerInjectionPoint(4);
        v7.setHours(a11, a10, this, a11);
FuzzerInjectionPoint(5);
        function F14(a16, a17, a18, a19) {
FuzzerInjectionPoint(6);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
            this.b = this;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        const v20 = new F14(this, a11, -3.5231114637534366, -5.0);
FuzzerInjectionPoint(10);
        const v21 = new F14(v20, a12, 0.4986247602329269, a12);
FuzzerInjectionPoint(11);
        new F14(this, v21, 0.4986247602329269, a12);
FuzzerInjectionPoint(12);
        return a12;
FuzzerInjectionPoint(13);
    }

    static b;

    static 8;

    [-5.0] = v7;

}
FuzzerInjectionPoint(18);
const v23 = new C8();
FuzzerInjectionPoint(19);
const v24 = new C8();
FuzzerInjectionPoint(20);
const v25 = new C8();
FuzzerInjectionPoint(21);
function F26(a28, a29) {
FuzzerInjectionPoint(22);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
    this.c = a28;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
new F26(v24, v7);
FuzzerInjectionPoint(26);
new F26(v7, v23);
FuzzerInjectionPoint(27);
new F26(v23, v23);
FuzzerInjectionPoint(28);
function f33() {
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
function F34() {
FuzzerInjectionPoint(31);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(32);
    this.g = f33;
FuzzerInjectionPoint(33);
    v7.e = f33;
FuzzerInjectionPoint(34);
    this.b = f33;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
const v36 = new C8();
FuzzerInjectionPoint(37);
const v37 = new F34();
FuzzerInjectionPoint(38);
try { v37.g(); } catch (e) {}
FuzzerInjectionPoint(39);
new F34();
FuzzerInjectionPoint(40);
const v40 = /u/mdgi;
FuzzerInjectionPoint(41);
v40.f = v40;
FuzzerInjectionPoint(42);
const v41 = v40.hasIndices;
FuzzerInjectionPoint(43);
v41 && v41;
FuzzerInjectionPoint(44);
const v43 = /UJ[x][\cZ]/mus;
FuzzerInjectionPoint(45);
const v44 = /(?:a?)*(?:a*)*(C(?:a+)*\ud808\udf45*[x\dz]1Yja(?=bbb|bb)c(?:foo)[bnca]*)/dvsg;
FuzzerInjectionPoint(46);
v44.b;
FuzzerInjectionPoint(47);
v44.dotAll = v44;
FuzzerInjectionPoint(48);
class C46 {

    n(a48, a49) {
FuzzerInjectionPoint(50);
        super.g = v44;
FuzzerInjectionPoint(51);
        try {
FuzzerInjectionPoint(52);
            new f33();
FuzzerInjectionPoint(53);
        } catch(e51) {
FuzzerInjectionPoint(54);
        }
FuzzerInjectionPoint(55);
        return a48;
FuzzerInjectionPoint(56);
    }

    static #h;

    static #g;

    static 1947099438;

    #d;

    static [v37] = v40;

}
FuzzerInjectionPoint(63);
C46[1947099438] = C46;
FuzzerInjectionPoint(64);
try { new C46(); } catch (e) {}
FuzzerInjectionPoint(65);
const v53 = new C46();
FuzzerInjectionPoint(66);
new C46();
FuzzerInjectionPoint(67);
new C46();
FuzzerInjectionPoint(68);
9.851310629093413e+307 | 9.851310629093413e+307;
FuzzerInjectionPoint(69);
const v59 = 9.851310629093413e+307 << 9.851310629093413e+307;
FuzzerInjectionPoint(70);
v59 / v59;
FuzzerInjectionPoint(71);
Int16Array.e = Int16Array;
FuzzerInjectionPoint(72);
new Int16Array(7);
FuzzerInjectionPoint(73);
const v66 = 9 >>> 9;
FuzzerInjectionPoint(74);
BigInt64Array.d = BigInt64Array;
FuzzerInjectionPoint(75);
const v68 = new BigInt64Array(9);
FuzzerInjectionPoint(76);
try { new Float32Array(f33, v36, f33); } catch (e) {}
FuzzerInjectionPoint(77);
const v72 = new Float32Array(2610);
FuzzerInjectionPoint(78);
function f73(a74, a75, a76) {
FuzzerInjectionPoint(79);
    a75 << a75;
FuzzerInjectionPoint(80);
    a76 >>> a76;
FuzzerInjectionPoint(81);
    a75 - a75;
FuzzerInjectionPoint(82);
    const v80 = a75 >> a75;
FuzzerInjectionPoint(83);
    v80 >> v80;
FuzzerInjectionPoint(84);
    a76 >>> a76;
FuzzerInjectionPoint(85);
    const v93 = {

        [-2]: v68,

        [a76](a84, a85, a86, a87) {
FuzzerInjectionPoint(88);
            v72[0] = a84;
FuzzerInjectionPoint(89);
            [0.41897850569329753,-2.2250738585072014e-308,0.9199579711645458,-2.220446049250313e-16];
FuzzerInjectionPoint(90);
            const v89 = [-2.2873815633194923,-5.390292820264504e+307];
FuzzerInjectionPoint(91);
            [-4.0];
FuzzerInjectionPoint(92);
            [a75];
FuzzerInjectionPoint(93);
            let v92;
FuzzerInjectionPoint(94);
            try { v92 = a76(a86, v72, v89, Int16Array, a75); } catch (e) {}
FuzzerInjectionPoint(95);
            return v92;
FuzzerInjectionPoint(96);
        },

        b: v66,

        h: a75,

    };
FuzzerInjectionPoint(100);
    return v93;
FuzzerInjectionPoint(101);
}
FuzzerInjectionPoint(102);
const v94 = f73(9, 9, 9);
FuzzerInjectionPoint(103);
const v95 = v94[9];
FuzzerInjectionPoint(104);
try { new v95(v95, v44, v53, v44); } catch (e) {}
FuzzerInjectionPoint(105);
v94.b;
FuzzerInjectionPoint(106);
f73(9, 2610, v68);
FuzzerInjectionPoint(107);
const v99 = f73(2610, 9, 7);
FuzzerInjectionPoint(108);
v99[7] = v99;
FuzzerInjectionPoint(109);
let v100 = -2147483648n;
FuzzerInjectionPoint(110);
v100 != v100;
FuzzerInjectionPoint(111);
-v100;
FuzzerInjectionPoint(112);
const v104 = new WeakMap();
FuzzerInjectionPoint(113);
v104.length = v100;
FuzzerInjectionPoint(114);
const v105 = /SnLa.Aa(?!bbb|bb)c*/dvgiy;
FuzzerInjectionPoint(115);
1985 >>> 1985;
FuzzerInjectionPoint(116);
1985 - 1985;
FuzzerInjectionPoint(117);
const v111 = new Uint16Array(1985);
FuzzerInjectionPoint(118);
function f113(a114, a115) {
FuzzerInjectionPoint(119);
    let v117 = Math.sqrt(1140);
FuzzerInjectionPoint(120);
    return v117--;
FuzzerInjectionPoint(121);
}
FuzzerInjectionPoint(122);
const v119 = f113();
FuzzerInjectionPoint(123);
f113(v119, v119);
FuzzerInjectionPoint(124);
const v121 = v111[1317];
FuzzerInjectionPoint(125);
-v121;
FuzzerInjectionPoint(126);
const v123 = v111.constructor;
FuzzerInjectionPoint(127);
v123.BYTES_PER_ELEMENT = v123;
FuzzerInjectionPoint(128);
let v124 = 2;
FuzzerInjectionPoint(129);
v124--;
FuzzerInjectionPoint(130);
try { Float64Array.from(v121); } catch (e) {}
FuzzerInjectionPoint(131);
const v128 = new Float64Array(v124);
FuzzerInjectionPoint(132);
v128[0] = v128;
FuzzerInjectionPoint(133);
const v129 = v128.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(134);
const v130 = v129 / v129;
FuzzerInjectionPoint(135);
v130 + v130;
FuzzerInjectionPoint(136);
const v132 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(137);
const v134 = [-1000000.0];
FuzzerInjectionPoint(138);
const v135 = [-3.514511838138425e+307,-1.7976931348623157e+308,-1.4515033196894892e+308];
FuzzerInjectionPoint(139);
let v136;
FuzzerInjectionPoint(140);
try { v136 = v135.lastIndexOf(1985); } catch (e) {}
FuzzerInjectionPoint(141);
v136 - v136;
FuzzerInjectionPoint(142);
let v138;
FuzzerInjectionPoint(143);
try { v138 = v135.splice(v135, v129); } catch (e) {}
FuzzerInjectionPoint(144);
try { v138.reduceRight(v37); } catch (e) {}
FuzzerInjectionPoint(145);
try { v138.reduce(v44); } catch (e) {}
FuzzerInjectionPoint(146);
let v141;
FuzzerInjectionPoint(147);
try { v141 = v138.includes(1985); } catch (e) {}
FuzzerInjectionPoint(148);
v43 && v141;
FuzzerInjectionPoint(149);
function f143(a144, a145, a146) {
FuzzerInjectionPoint(150);
    a144[0];
FuzzerInjectionPoint(151);
    const v148 = a144[8];
FuzzerInjectionPoint(152);
    v148 | v148;
FuzzerInjectionPoint(153);
    a146 | a146;
FuzzerInjectionPoint(154);
    v100--;
FuzzerInjectionPoint(155);
    a144[2];
FuzzerInjectionPoint(156);
    const v153 = a146 - a146;
FuzzerInjectionPoint(157);
    a146 >> a146;
FuzzerInjectionPoint(158);
    try {
FuzzerInjectionPoint(159);
        new WeakMap(v105);
FuzzerInjectionPoint(160);
    } catch(e156) {
FuzzerInjectionPoint(161);
        e156.e = e156;
FuzzerInjectionPoint(162);
    }
FuzzerInjectionPoint(163);
    const v157 = a144?.[f73];
FuzzerInjectionPoint(164);
    const v158 = v157 ?? v157;
FuzzerInjectionPoint(165);
    v158 ?? v158;
FuzzerInjectionPoint(166);
    const v160 = a146++;
FuzzerInjectionPoint(167);
    v160 - v160;
FuzzerInjectionPoint(168);
    function f162() {
FuzzerInjectionPoint(169);
        const v163 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(170);
        for (let v164 = 0; v164 < 5; v164++) {
FuzzerInjectionPoint(171);
            v164 & v164;
FuzzerInjectionPoint(172);
            const v166 = v163[v164];
FuzzerInjectionPoint(173);
            v166 != v166;
FuzzerInjectionPoint(174);
        }
FuzzerInjectionPoint(175);
        return Float32Array;
FuzzerInjectionPoint(176);
    }
FuzzerInjectionPoint(177);
    f162();
FuzzerInjectionPoint(178);
    const v169 = v160 >> v160;
FuzzerInjectionPoint(179);
    v169 ^ v169;
FuzzerInjectionPoint(180);
    v160 >>> v160;
FuzzerInjectionPoint(181);
    const v172 = {

        h: v153,

        ...v132,

        [9]: 1985,

        c: a146,

        2: a146,

        b: v135,

        ...v134,

        e: -4,

    };
FuzzerInjectionPoint(191);
    const v173 = v172[1];
FuzzerInjectionPoint(192);
    v173 / v173;
FuzzerInjectionPoint(193);
    v173 * v173;
FuzzerInjectionPoint(194);
    return -4;
FuzzerInjectionPoint(195);
}
FuzzerInjectionPoint(196);
const v176 = f143(v132, v132, -4);
FuzzerInjectionPoint(197);
v176 >> v176;
FuzzerInjectionPoint(198);
const v178 = f143(v176, f143, 1985);
FuzzerInjectionPoint(199);
v178 / v178;
FuzzerInjectionPoint(200);
v178 ^ v178;
FuzzerInjectionPoint(201);
Array.e = Array;
FuzzerInjectionPoint(202);
const v182 = f143(Array, 9, v176);
FuzzerInjectionPoint(203);
v182 | v182;
FuzzerInjectionPoint(204);
let v184 = v182 - v182;
FuzzerInjectionPoint(205);
v184++;
FuzzerInjectionPoint(206);
const v186 = v184 >>> v184;
FuzzerInjectionPoint(207);
v186 >> v186;
FuzzerInjectionPoint(208);
class C188 {

}
FuzzerInjectionPoint(210);
C188.b = C188;
FuzzerInjectionPoint(211);
C188.d = C188;
FuzzerInjectionPoint(212);
try { C188.toString(); } catch (e) {}
FuzzerInjectionPoint(213);
let v190;
FuzzerInjectionPoint(214);
try { v190 = v25.keyFor(); } catch (e) {}
FuzzerInjectionPoint(215);
v190 ?? v190;
FuzzerInjectionPoint(216);
v190 ?? v190;
FuzzerInjectionPoint(217);
let v195;
FuzzerInjectionPoint(218);
try { v195 = ("minor").normalize(); } catch (e) {}
FuzzerInjectionPoint(219);
v195[4] = v195;
FuzzerInjectionPoint(220);
v195[2] = v195;
FuzzerInjectionPoint(221);
const v197 = { execution: "async", type: "minor" };
FuzzerInjectionPoint(222);
v197.b = v197;
FuzzerInjectionPoint(223);
gc(v197);
FuzzerInjectionPoint(224);
Float32Array.e = Float32Array;
FuzzerInjectionPoint(225);
Math.acos(!8);
FuzzerInjectionPoint(226);
function f205() {
FuzzerInjectionPoint(227);
    const v210 = {

        3735770665: -663532.7850352083,

        set a(a208) {
FuzzerInjectionPoint(230);
        },

        [1]: 8,

        get a() {
FuzzerInjectionPoint(233);
            return -663532.7850352083;
FuzzerInjectionPoint(234);
        },

    };
FuzzerInjectionPoint(236);
    return v210;
FuzzerInjectionPoint(237);
}
FuzzerInjectionPoint(238);
const v211 = f205();
FuzzerInjectionPoint(239);
const v212 = f205();
FuzzerInjectionPoint(240);
function f214(a215, a216, a217) {
FuzzerInjectionPoint(241);
    const v222 = {

        n(a219, a220, a221) {
FuzzerInjectionPoint(243);
            v211.__proto__ = a216;
FuzzerInjectionPoint(244);
            return 1;
FuzzerInjectionPoint(245);
        },

        ...a217,

    };
FuzzerInjectionPoint(248);
    return v222;
FuzzerInjectionPoint(249);
}
FuzzerInjectionPoint(250);
f214(-1, v211, v212);
FuzzerInjectionPoint(251);
const v225 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x06, 0x01,

    0x05, 0x01, 0xD0, 0xC0, 0x0F, 0x06, 0x01, 0x00, 0x07, 0x01,

    0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(257);
function F227(a229, a230, a231) {
FuzzerInjectionPoint(258);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(259);
    const v232 = a231++;
FuzzerInjectionPoint(260);
    v232 >> v232;
FuzzerInjectionPoint(261);
    const v234 = [Float32Array,Float32Array];
FuzzerInjectionPoint(262);
    let v235;
FuzzerInjectionPoint(263);
    try { v235 = v234.slice(9, v190); } catch (e) {}
FuzzerInjectionPoint(264);
    try { v235.splice(v235, f73); } catch (e) {}
FuzzerInjectionPoint(265);
    v234.flat(3732);
FuzzerInjectionPoint(266);
}
FuzzerInjectionPoint(267);
function f238() {
FuzzerInjectionPoint(268);
    function f240() {
FuzzerInjectionPoint(269);
        class C245 {

            constructor(a247, a248) {
FuzzerInjectionPoint(271);
                this[16];
FuzzerInjectionPoint(272);
            }

            p(a251) {
FuzzerInjectionPoint(274);
            }

        }
FuzzerInjectionPoint(276);
        const v252 = new C245("asyncIterator", 0.9987684019330763);
FuzzerInjectionPoint(277);
        const v253 = new C245(4.0, 4.0);
FuzzerInjectionPoint(278);
        const v254 = new C245(v253, 4.0);
FuzzerInjectionPoint(279);
        new Uint32Array([536870912,4]);
FuzzerInjectionPoint(280);
        const v258 = v254?.__lookupSetter__;
FuzzerInjectionPoint(281);
        let v259;
FuzzerInjectionPoint(282);
        try { v259 = v258(v254); } catch (e) {}
FuzzerInjectionPoint(283);
        function f260(a261, a262) {
FuzzerInjectionPoint(284);
            const v275 = {

                set e(a264) {
FuzzerInjectionPoint(286);
                    while ((() => {
FuzzerInjectionPoint(287);
                            function F267(a269, a270) {
FuzzerInjectionPoint(288);
                                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(289);
                            }
FuzzerInjectionPoint(290);
                            return 0 < 4;
FuzzerInjectionPoint(291);
                        })()) {
FuzzerInjectionPoint(292);
                        const v272 = {};
FuzzerInjectionPoint(293);
                    }
FuzzerInjectionPoint(294);
                    v259?.[Uint8Array];
FuzzerInjectionPoint(295);
                    super.g = 0.9987684019330763 >= v252;
FuzzerInjectionPoint(296);
                },

            };
FuzzerInjectionPoint(298);
        }
FuzzerInjectionPoint(299);
    }
FuzzerInjectionPoint(300);
    ~(-163530867 - v105);
FuzzerInjectionPoint(301);
    try { ("nX").isWellFormed(); } catch (e) {}
FuzzerInjectionPoint(302);
    const v280 = {};
FuzzerInjectionPoint(303);
    do {
FuzzerInjectionPoint(304);
    } while ((() => {
FuzzerInjectionPoint(305);
            const v283 = 0 < 5;
FuzzerInjectionPoint(306);
            !v283;
FuzzerInjectionPoint(307);
            return v283;
FuzzerInjectionPoint(308);
        })())
FuzzerInjectionPoint(309);
}
FuzzerInjectionPoint(310);
try { v138(); } catch (e) {}
FuzzerInjectionPoint(311);
function f286(a287, a288, a289) {
FuzzerInjectionPoint(312);
}
FuzzerInjectionPoint(313);
%OptimizeFunctionOnNextCall(f286);