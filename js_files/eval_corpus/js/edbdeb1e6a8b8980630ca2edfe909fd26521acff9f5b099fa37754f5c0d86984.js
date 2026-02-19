
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v1 = [-3.0,-6.218482968113619,0.938887202212197,-2.220446049250313e-16,1e-15,-1000000.0,-8.35733901240246,2.2250738585072014e-308,-3.0];
FuzzerInjectionPoint(3);
const v2 = [-Infinity,532.9570037247408,39.40085944333305,1e-15,-0.0,-1000.0,1e-15,-2.2250738585072014e-308,-459063.8853420996,3.0];
FuzzerInjectionPoint(4);
const v3 = [-1000.0,-7.048116617507024e+306,-7.3001687924732845,0.9314247967618631,-1.59719906547014e+308,-2.220446049250313e-16,-3.0,-4.808213834350143];
FuzzerInjectionPoint(5);
class C4 {

    [v1] = v2;

    static #p(a6) {
FuzzerInjectionPoint(8);
        const v7 = {};
FuzzerInjectionPoint(9);
        const v9 = new Proxy(a6, v7);
FuzzerInjectionPoint(10);
        v7.#p(this, v7, v9, v3, v7);
FuzzerInjectionPoint(11);
        return v7;
FuzzerInjectionPoint(12);
    }

    static #c;

}
FuzzerInjectionPoint(15);
C4.length;
FuzzerInjectionPoint(16);
const v12 = new C4();
FuzzerInjectionPoint(17);
const v13 = v12?.constructor;
FuzzerInjectionPoint(18);
try { new v13(); } catch (e) {}
FuzzerInjectionPoint(19);
const v15 = new C4();
FuzzerInjectionPoint(20);
const v16 = v15?.propertyIsEnumerable;
FuzzerInjectionPoint(21);
let v17;
FuzzerInjectionPoint(22);
try { v17 = new v16(v15); } catch (e) {}
FuzzerInjectionPoint(23);
v17 ?? v17;
FuzzerInjectionPoint(24);
const v19 = new C4();
FuzzerInjectionPoint(25);
const v20 = v19?.constructor;
FuzzerInjectionPoint(26);
try { new v20(); } catch (e) {}
FuzzerInjectionPoint(27);
const v22 = v19?.constructor;
FuzzerInjectionPoint(28);
try { new v22(); } catch (e) {}
FuzzerInjectionPoint(29);
let v24;
FuzzerInjectionPoint(30);
try { v24 = new v22(); } catch (e) {}
FuzzerInjectionPoint(31);
const v25 = v24?.constructor;
FuzzerInjectionPoint(32);
try { new v25(); } catch (e) {}
FuzzerInjectionPoint(33);
new Map();
FuzzerInjectionPoint(34);
let v29 = 4096;
FuzzerInjectionPoint(35);
v29++;
FuzzerInjectionPoint(36);
new Float32Array(v29);
FuzzerInjectionPoint(37);
2 * 2;
FuzzerInjectionPoint(38);
Int32Array.g = Int32Array;
FuzzerInjectionPoint(39);
const v36 = new Int32Array(2);
FuzzerInjectionPoint(40);
v36[1] = v36;
FuzzerInjectionPoint(41);
new Int16Array(3222);
FuzzerInjectionPoint(42);
-6n ^ -6n;
FuzzerInjectionPoint(43);
~6;
FuzzerInjectionPoint(44);
-6;
FuzzerInjectionPoint(45);
const v47 = 6 - 6;
FuzzerInjectionPoint(46);
v47 >> v47;
FuzzerInjectionPoint(47);
let v49 = 65535;
FuzzerInjectionPoint(48);
v49++;
FuzzerInjectionPoint(49);
v49 ^ v49;
FuzzerInjectionPoint(50);
function f52() {
FuzzerInjectionPoint(51);
    let v55 = "n";
FuzzerInjectionPoint(52);
    v55[0] = v55;
FuzzerInjectionPoint(53);
    v55.link(1073741823);
FuzzerInjectionPoint(54);
    const v61 = {

        [55000](a58) {
FuzzerInjectionPoint(56);
            const v59 = %WasmStruct();
FuzzerInjectionPoint(57);
            v59[84] = v59;
FuzzerInjectionPoint(58);
            v55 &= v55;
FuzzerInjectionPoint(59);
            55000 instanceof a58;
FuzzerInjectionPoint(60);
            return a58;
FuzzerInjectionPoint(61);
        },

        c: v55,

    };
FuzzerInjectionPoint(64);
    v61[55000] = v61;
FuzzerInjectionPoint(65);
    return v61;
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
f52.arguments;
FuzzerInjectionPoint(68);
const v63 = f52();
FuzzerInjectionPoint(69);
v63[55000] = v63;
FuzzerInjectionPoint(70);
f52.d = f52;
FuzzerInjectionPoint(71);
const v64 = [f52];
FuzzerInjectionPoint(72);
v64[0] = v64;
FuzzerInjectionPoint(73);
try { v64.reduceRight(f52); } catch (e) {}
FuzzerInjectionPoint(74);
const v66 = [v64,f52,f52,v63];
FuzzerInjectionPoint(75);
[v66,v63,f52];
FuzzerInjectionPoint(76);
const v70 = 0.6999560135022361 >> 0.6999560135022361;
FuzzerInjectionPoint(77);
let v71 = v70 / v70;
FuzzerInjectionPoint(78);
v71--;
FuzzerInjectionPoint(79);
Set.length = Set;
FuzzerInjectionPoint(80);
function f74() {
FuzzerInjectionPoint(81);
}
FuzzerInjectionPoint(82);
function f75() {
FuzzerInjectionPoint(83);
    return f74;
FuzzerInjectionPoint(84);
}
FuzzerInjectionPoint(85);
f75.arguments = f75;
FuzzerInjectionPoint(86);
f75.prototype = f75;
FuzzerInjectionPoint(87);
const v76 = [f74];
FuzzerInjectionPoint(88);
[f74,f74,f74];
FuzzerInjectionPoint(89);
class C78 extends f75 {

    static 268435441 = v76;

    get h() {
FuzzerInjectionPoint(92);
        const v80 = %WasmArray();
FuzzerInjectionPoint(93);
        Math.asin(f74);
FuzzerInjectionPoint(94);
        Math.clz32();
FuzzerInjectionPoint(95);
        Math.cosh(13);
FuzzerInjectionPoint(96);
    }

}
FuzzerInjectionPoint(98);
C78.prototype = C78;
FuzzerInjectionPoint(99);
const v86 = new C78();
FuzzerInjectionPoint(100);
v86.caller;
FuzzerInjectionPoint(101);
v86.length = v86;
FuzzerInjectionPoint(102);
let v88 = 256;
FuzzerInjectionPoint(103);
const v89 = v88--;
FuzzerInjectionPoint(104);
v89 === v89;
FuzzerInjectionPoint(105);
Int8Array.d = Int8Array;
FuzzerInjectionPoint(106);
const v92 = Int8Array.name;
FuzzerInjectionPoint(107);
try { v92.blink(); } catch (e) {}
FuzzerInjectionPoint(108);
new Int8Array(f74);
FuzzerInjectionPoint(109);
3127 - 3127;
FuzzerInjectionPoint(110);
const v98 = new Uint32Array(3127);
FuzzerInjectionPoint(111);
let v99 = 2455;
FuzzerInjectionPoint(112);
v99--;
FuzzerInjectionPoint(113);
let v102 = new BigInt64Array();
FuzzerInjectionPoint(114);
try { v102.entries(); } catch (e) {}
FuzzerInjectionPoint(115);
function f104() {
FuzzerInjectionPoint(116);
    return v98;
FuzzerInjectionPoint(117);
}
FuzzerInjectionPoint(118);
function f105(a106, a107, a108, a109) {
FuzzerInjectionPoint(119);
    a106 & a106;
FuzzerInjectionPoint(120);
    try { a109.entries(); } catch (e) {}
FuzzerInjectionPoint(121);
    a106 / a106;
FuzzerInjectionPoint(122);
    const v113 = {};
FuzzerInjectionPoint(123);
    return a109;
FuzzerInjectionPoint(124);
}
FuzzerInjectionPoint(125);
const v114 = f105(v99, 3127, BigInt64Array, v102);
FuzzerInjectionPoint(126);
try { v114.reduce(v0); } catch (e) {}
FuzzerInjectionPoint(127);
const v116 = v114?.entries;
FuzzerInjectionPoint(128);
try { v116.toString(); } catch (e) {}
FuzzerInjectionPoint(129);
let v118;
FuzzerInjectionPoint(130);
try { v118 = new v116(); } catch (e) {}
FuzzerInjectionPoint(131);
v118 ?? v118;
FuzzerInjectionPoint(132);
f105 / f105;
FuzzerInjectionPoint(133);
const v121 = f104();
FuzzerInjectionPoint(134);
try { v121.findIndex(v3); } catch (e) {}
FuzzerInjectionPoint(135);
%PrepareFunctionForOptimization(f104);
FuzzerInjectionPoint(136);
const v123 = f104();
FuzzerInjectionPoint(137);
const v124 = v123?.constructor;
FuzzerInjectionPoint(138);
try { new v124(v15, v123, v15); } catch (e) {}
FuzzerInjectionPoint(139);
let v126;
FuzzerInjectionPoint(140);
try { v126 = v123.subarray(-5.771959226483423, -5.771959226483423); } catch (e) {}
FuzzerInjectionPoint(141);
try { v126.join(v76); } catch (e) {}
FuzzerInjectionPoint(142);
f104()[389];
FuzzerInjectionPoint(143);
let v130 = f104();
FuzzerInjectionPoint(144);
[v102,v130,...BigInt64Array] = v121;
FuzzerInjectionPoint(145);
try { Date.parse(Date); } catch (e) {}
FuzzerInjectionPoint(146);
let v133;
FuzzerInjectionPoint(147);
try { v133 = new Date(v66); } catch (e) {}
FuzzerInjectionPoint(148);
try { v133.setFullYear(Map, -6n, v102); } catch (e) {}
FuzzerInjectionPoint(149);
-(1073741823 << 1073741823);
FuzzerInjectionPoint(150);
const v138 = 1073741823 != 1073741823;
FuzzerInjectionPoint(151);
v138 || v138;
FuzzerInjectionPoint(152);
const v140 = !v138;
FuzzerInjectionPoint(153);
v140 && v140;
FuzzerInjectionPoint(154);
536870889 >>> 536870889;
FuzzerInjectionPoint(155);
try { new BigUint64Array(1e-15, BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(156);
Symbol.for(Symbol.isConcatSpreadable.description);
FuzzerInjectionPoint(157);
Symbol.species;
FuzzerInjectionPoint(158);
BigUint64Array[Symbol] = BigUint64Array;
FuzzerInjectionPoint(159);
~185;
FuzzerInjectionPoint(160);
Uint8Array.d = Uint8Array;
FuzzerInjectionPoint(161);
(185)[79];
FuzzerInjectionPoint(162);
const v160 = [];
FuzzerInjectionPoint(163);
let v161;
FuzzerInjectionPoint(164);
try { v161 = v160.forEach(v76); } catch (e) {}
FuzzerInjectionPoint(165);
v161 ?? v161;
FuzzerInjectionPoint(166);
v160.copyWithin();
FuzzerInjectionPoint(167);
const v164 = [];
FuzzerInjectionPoint(168);
try { v164.toReversed(); } catch (e) {}
FuzzerInjectionPoint(169);
const v166 = [];
FuzzerInjectionPoint(170);
try { v166.reduceRight(v126); } catch (e) {}
FuzzerInjectionPoint(171);
try { v166.reduce(v166); } catch (e) {}
FuzzerInjectionPoint(172);
v166[Symbol] = 185;
FuzzerInjectionPoint(173);
const v171 = v166.concat(BigUint64Array).includes();
FuzzerInjectionPoint(174);
v171 && v171;
FuzzerInjectionPoint(175);
const v173 = [185,v166];
FuzzerInjectionPoint(176);
let v174;
FuzzerInjectionPoint(177);
try { v174 = v173.sort(v171); } catch (e) {}
FuzzerInjectionPoint(178);
v174 ?? v174;
FuzzerInjectionPoint(179);
function f176() {
FuzzerInjectionPoint(180);
    const v177 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(181);
    v177[1] = v177;
FuzzerInjectionPoint(182);
    let v178;
FuzzerInjectionPoint(183);
    try { v178 = v177.every(v164); } catch (e) {}
FuzzerInjectionPoint(184);
    v178 ?? v178;
FuzzerInjectionPoint(185);
    for (let v180 = 0; v180 < 32; v180++) {
FuzzerInjectionPoint(186);
        v180 - v180;
FuzzerInjectionPoint(187);
        const v182 = v180 + v180;
FuzzerInjectionPoint(188);
        v182 + v182;
FuzzerInjectionPoint(189);
        v180 >> v180;
FuzzerInjectionPoint(190);
        try { ("p").valueOf(); } catch (e) {}
FuzzerInjectionPoint(191);
        const t190 = "p";
FuzzerInjectionPoint(192);
        t190.g = "p";
FuzzerInjectionPoint(193);
        Symbol["p" + v180] = v180;
FuzzerInjectionPoint(194);
    }
FuzzerInjectionPoint(195);
    for (let v188 = 0; v188 < 5; v188++) {
FuzzerInjectionPoint(196);
        let v189 = v188 & v188;
FuzzerInjectionPoint(197);
        v189--;
FuzzerInjectionPoint(198);
        const v191 = v177[v188];
FuzzerInjectionPoint(199);
        -v191;
FuzzerInjectionPoint(200);
        const v193 = v191 > v191;
FuzzerInjectionPoint(201);
        v193 && v193;
FuzzerInjectionPoint(202);
        v191 >> v191;
FuzzerInjectionPoint(203);
        let v196 = v191 * v191;
FuzzerInjectionPoint(204);
        v196--;
FuzzerInjectionPoint(205);
        v191 != v191;
FuzzerInjectionPoint(206);
    }
FuzzerInjectionPoint(207);
    const v201 = undefined ?? undefined;
FuzzerInjectionPoint(208);
    v201 ?? v201;
FuzzerInjectionPoint(209);
    undefined ?? undefined;
FuzzerInjectionPoint(210);
    const v205 = -4294967295 != -4294967295;
FuzzerInjectionPoint(211);
    v205 || v205;
FuzzerInjectionPoint(212);
    undefined ?? undefined;
FuzzerInjectionPoint(213);
    return f176;
FuzzerInjectionPoint(214);
}
FuzzerInjectionPoint(215);
f176.d = f176;
FuzzerInjectionPoint(216);
f176();
FuzzerInjectionPoint(217);
f176();
FuzzerInjectionPoint(218);
%OptimizeMaglevOnNextCall(f176);
FuzzerInjectionPoint(219);
const v210 = f176();
FuzzerInjectionPoint(220);
try { v210(); } catch (e) {}
FuzzerInjectionPoint(221);
function f212() {
FuzzerInjectionPoint(222);
}
FuzzerInjectionPoint(223);
f212.caller = f212;
FuzzerInjectionPoint(224);
let v213;
FuzzerInjectionPoint(225);
try { v213 = v210(); } catch (e) {}
FuzzerInjectionPoint(226);
const v214 = v213();
FuzzerInjectionPoint(227);
let v215;
FuzzerInjectionPoint(228);
try { v215 = new v214(); } catch (e) {}
FuzzerInjectionPoint(229);
try { v215(); } catch (e) {}