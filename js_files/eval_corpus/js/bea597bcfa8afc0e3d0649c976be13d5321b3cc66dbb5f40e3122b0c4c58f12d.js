
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = 1076 / 1076;
FuzzerInjectionPoint(2);
const v5 = 1076 >> 1076;
FuzzerInjectionPoint(3);
const v6 = v5 + v5;
FuzzerInjectionPoint(4);
Int16Array.length = Int16Array;
FuzzerInjectionPoint(5);
const v8 = new Int16Array(1076);
FuzzerInjectionPoint(6);
v8[451];
FuzzerInjectionPoint(7);
v8[928];
FuzzerInjectionPoint(8);
const v12 = 2 >>> 2;
FuzzerInjectionPoint(9);
v12 + v12;
FuzzerInjectionPoint(10);
try { new BigUint64Array(v6, v6, Int16Array); } catch (e) {}
FuzzerInjectionPoint(11);
BigUint64Array.name = BigUint64Array;
FuzzerInjectionPoint(12);
const v16 = new BigUint64Array(2);
FuzzerInjectionPoint(13);
let v18 = 257 ^ 257;
FuzzerInjectionPoint(14);
const v19 = v18 | v18;
FuzzerInjectionPoint(15);
const v20 = v18--;
FuzzerInjectionPoint(16);
let v22;
FuzzerInjectionPoint(17);
try { v22 = new Int32Array(v8, v8, 2); } catch (e) {}
FuzzerInjectionPoint(18);
new Int32Array(257);
FuzzerInjectionPoint(19);
2371 + 2371;
FuzzerInjectionPoint(20);
try { new Int8Array(0.0, v18, Int8Array); } catch (e) {}
FuzzerInjectionPoint(21);
Int8Array.prototype = Int8Array;
FuzzerInjectionPoint(22);
const v28 = new Int8Array();
FuzzerInjectionPoint(23);
let v29 = 7;
FuzzerInjectionPoint(24);
const v30 = v29++;
FuzzerInjectionPoint(25);
v29 !== v29;
FuzzerInjectionPoint(26);
Uint8Array.prototype = Uint8Array;
FuzzerInjectionPoint(27);
let v33;
FuzzerInjectionPoint(28);
try { v33 = new Uint8Array(Int8Array, Int8Array, 1000000000000.0); } catch (e) {}
FuzzerInjectionPoint(29);
v33[2] = v33;
FuzzerInjectionPoint(30);
const v34 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(36);
let v35 = 459;
FuzzerInjectionPoint(37);
-v35;
FuzzerInjectionPoint(38);
const v37 = v35 / v35;
FuzzerInjectionPoint(39);
const v38 = v35++;
FuzzerInjectionPoint(40);
const v39 = v38 * v38;
FuzzerInjectionPoint(41);
const v40 = new Uint8Array();
FuzzerInjectionPoint(42);
try { v40.subarray(v18, v18); } catch (e) {}
FuzzerInjectionPoint(43);
const v42 = v40[4];
FuzzerInjectionPoint(44);
const v43 = v42 ?? v42;
FuzzerInjectionPoint(45);
const v44 = v43 ?? v43;
FuzzerInjectionPoint(46);
v44 ?? v44;
FuzzerInjectionPoint(47);
function f47(a48, a49) {
FuzzerInjectionPoint(48);
    'use strict';
FuzzerInjectionPoint(49);
    try { v43(v22, v30, v40, v30, v18); } catch (e) {}
FuzzerInjectionPoint(50);
    const v55 = new SharedArrayBuffer(16, { maxByteLength: 16 });
FuzzerInjectionPoint(51);
    new Float32Array(v55);
FuzzerInjectionPoint(52);
    return v55;
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
f47(v4, v39);
FuzzerInjectionPoint(55);
3582 >= 3582;
FuzzerInjectionPoint(56);
const v61 = new Uint32Array();
FuzzerInjectionPoint(57);
let v62;
FuzzerInjectionPoint(58);
try { v62 = v61.toReversed(); } catch (e) {}
FuzzerInjectionPoint(59);
try { v62.find(1076); } catch (e) {}
FuzzerInjectionPoint(60);
let v64;
FuzzerInjectionPoint(61);
try { v64 = v61.entries(); } catch (e) {}
FuzzerInjectionPoint(62);
let v65;
FuzzerInjectionPoint(63);
try { v65 = v64.reduce(v16); } catch (e) {}
FuzzerInjectionPoint(64);
v65 ?? v65;
FuzzerInjectionPoint(65);
Object.defineProperty(v8, "g", { value: v61 });
FuzzerInjectionPoint(66);
const v67 = new BigUint64Array(v29, 2371, 1076);
FuzzerInjectionPoint(67);
const g = BigUint64Array;
FuzzerInjectionPoint(68);
g.d = g;
FuzzerInjectionPoint(69);
-0.0 * -0.0;
FuzzerInjectionPoint(70);
const v73 = /\cj\cJ\ci\cI\ck\cK[\cZ]/mudgy;
FuzzerInjectionPoint(71);
v73.dotAll = v73;
FuzzerInjectionPoint(72);
v37[6] = f47;
FuzzerInjectionPoint(73);
v40.byteLength = v19;
FuzzerInjectionPoint(74);
v62?.[4];
FuzzerInjectionPoint(75);
for (let v75 = 0; v75 < 32; v75++) {
FuzzerInjectionPoint(76);
    v67["p" + v75] = v75;
FuzzerInjectionPoint(77);
}
FuzzerInjectionPoint(78);
const v78 = /s(?:a+)+7a{0,1}?/mudsg;
FuzzerInjectionPoint(79);
v78.hasIndices = v78;
FuzzerInjectionPoint(80);
v78.a = v78;
FuzzerInjectionPoint(81);
const v79 = /(?=a){9,10}aH0a(?!bbb|bb)cSe90/gi;
FuzzerInjectionPoint(82);
let v80;
FuzzerInjectionPoint(83);
try { v80 = v79.compile(); } catch (e) {}
FuzzerInjectionPoint(84);
v80.d = v80;
FuzzerInjectionPoint(85);
const v81 = /SnLa.Aa(?!bbb|bb)c*/dvgiy;
FuzzerInjectionPoint(86);
const v82 = v81.dotAll;
FuzzerInjectionPoint(87);
v82 && v82;
FuzzerInjectionPoint(88);
function f85() {
FuzzerInjectionPoint(89);
}
FuzzerInjectionPoint(90);
f85.e = f85;
FuzzerInjectionPoint(91);
Float32Array.f = Float32Array;
FuzzerInjectionPoint(92);
let v88;
FuzzerInjectionPoint(93);
try { v88 = new Float32Array(v81); } catch (e) {}
FuzzerInjectionPoint(94);
try { v88.fill(v43); } catch (e) {}
FuzzerInjectionPoint(95);
let v90;
FuzzerInjectionPoint(96);
try { v90 = v88.every(v35); } catch (e) {}
FuzzerInjectionPoint(97);
v90 ?? v90;
FuzzerInjectionPoint(98);
const v92 = new Float32Array();
FuzzerInjectionPoint(99);
try { v92.subarray(v81, v92); } catch (e) {}
FuzzerInjectionPoint(100);
try { new Int16Array(v44, v42, v67); } catch (e) {}
FuzzerInjectionPoint(101);
const v97 = new Int16Array();
FuzzerInjectionPoint(102);
let v99;
FuzzerInjectionPoint(103);
try { v99 = new Uint8Array(Uint8Array, Uint32Array, v67); } catch (e) {}
FuzzerInjectionPoint(104);
const v100 = /(((\xed\xa0\x80))\x02\xed\xb0\x80)/mudsiy;
FuzzerInjectionPoint(105);
v100.dotAll = v100;
FuzzerInjectionPoint(106);
let v101;
FuzzerInjectionPoint(107);
try { v101 = v100.toString(); } catch (e) {}
FuzzerInjectionPoint(108);
try { v101.blink(); } catch (e) {}
FuzzerInjectionPoint(109);
try { v101.split(v92, v5); } catch (e) {}
FuzzerInjectionPoint(110);
let v104;
FuzzerInjectionPoint(111);
try { v104 = v101.replaceAll(v34, v34); } catch (e) {}
FuzzerInjectionPoint(112);
try { v104.normalize(); } catch (e) {}
FuzzerInjectionPoint(113);
[];
FuzzerInjectionPoint(114);
const v107 = [];
FuzzerInjectionPoint(115);
let v108;
FuzzerInjectionPoint(116);
try { v108 = v107.flat(); } catch (e) {}
FuzzerInjectionPoint(117);
let v109;
FuzzerInjectionPoint(118);
try { v109 = v108.findLast(v100); } catch (e) {}
FuzzerInjectionPoint(119);
v109 ?? v109;
FuzzerInjectionPoint(120);
const v111 = [-26408];
FuzzerInjectionPoint(121);
let v112;
FuzzerInjectionPoint(122);
try { v112 = v111.keys(); } catch (e) {}
FuzzerInjectionPoint(123);
const v113 = v112?.reduce;
FuzzerInjectionPoint(124);
try { new v113(v88); } catch (e) {}
FuzzerInjectionPoint(125);
v107[10] = v111;
FuzzerInjectionPoint(126);
Uint16Array.name;
FuzzerInjectionPoint(127);
let v117;
FuzzerInjectionPoint(128);
try { v117 = new Uint16Array(v97, f85, Uint16Array); } catch (e) {}
FuzzerInjectionPoint(129);
const v118 = v117?.constructor;
FuzzerInjectionPoint(130);
try {
FuzzerInjectionPoint(131);
    v81.compile("n");
FuzzerInjectionPoint(132);
} catch(e121) {
FuzzerInjectionPoint(133);
}
FuzzerInjectionPoint(134);
try { v118(v118, v118, Int16Array); } catch (e) {}
FuzzerInjectionPoint(135);
let v123;
FuzzerInjectionPoint(136);
try { v123 = new v118(v38, v38, v100); } catch (e) {}
FuzzerInjectionPoint(137);
const v124 = v123?.constructor;
FuzzerInjectionPoint(138);
try { new v124(v99, v80, v80); } catch (e) {}
FuzzerInjectionPoint(139);
try { v123.keys(); } catch (e) {}
FuzzerInjectionPoint(140);
try {
FuzzerInjectionPoint(141);
    class C128 {

        static {
FuzzerInjectionPoint(143);
            super.f = this;
FuzzerInjectionPoint(144);
        }

    }
FuzzerInjectionPoint(146);
    const v130 = C128?.f;
FuzzerInjectionPoint(147);
    try { new v130(); } catch (e) {}
FuzzerInjectionPoint(148);
    try { new C128(); } catch (e) {}
FuzzerInjectionPoint(149);
} finally {
FuzzerInjectionPoint(150);
}
FuzzerInjectionPoint(151);
const v133 = Array();
FuzzerInjectionPoint(152);
3127 >>> 3127;
FuzzerInjectionPoint(153);
Uint32Array.prototype = Uint32Array;
FuzzerInjectionPoint(154);
const v138 = new Uint32Array();
FuzzerInjectionPoint(155);
try { v138.some(Float32Array); } catch (e) {}
FuzzerInjectionPoint(156);
let v140 = 2455;
FuzzerInjectionPoint(157);
v140 / v140;
FuzzerInjectionPoint(158);
v140--;
FuzzerInjectionPoint(159);
v140 != v140;
FuzzerInjectionPoint(160);
function f146() {
FuzzerInjectionPoint(161);
}
FuzzerInjectionPoint(162);
f146.name;
FuzzerInjectionPoint(163);
f146();
FuzzerInjectionPoint(164);
let v149 = new BigInt64Array(v140);
FuzzerInjectionPoint(165);
function f150() {
FuzzerInjectionPoint(166);
    -163530867 % -163530867;
FuzzerInjectionPoint(167);
    function f153(a154) {
FuzzerInjectionPoint(168);
        a154 >>> a154;
FuzzerInjectionPoint(169);
        a154 >> a154;
FuzzerInjectionPoint(170);
    }
FuzzerInjectionPoint(171);
    try { f153.toString(); } catch (e) {}
FuzzerInjectionPoint(172);
    let v158;
FuzzerInjectionPoint(173);
    try { v158 = v133(256); } catch (e) {}
FuzzerInjectionPoint(174);
    v158 ?? v158;
FuzzerInjectionPoint(175);
    v158 ?? v158;
FuzzerInjectionPoint(176);
    Uint8ClampedArray.prototype = Uint8ClampedArray;
FuzzerInjectionPoint(177);
    const v162 = new Uint8ClampedArray();
FuzzerInjectionPoint(178);
    const v163 = v162?.entries;
FuzzerInjectionPoint(179);
    try { new v163(); } catch (e) {}
FuzzerInjectionPoint(180);
    let v165;
FuzzerInjectionPoint(181);
    try { v165 = v162.entries(); } catch (e) {}
FuzzerInjectionPoint(182);
    const v166 = v165?.constructor;
FuzzerInjectionPoint(183);
    try { new v166(); } catch (e) {}
FuzzerInjectionPoint(184);
    let v168;
FuzzerInjectionPoint(185);
    try { v168 = v165.drop(v158); } catch (e) {}
FuzzerInjectionPoint(186);
    v168 ?? v168;
FuzzerInjectionPoint(187);
    v162.subarray();
FuzzerInjectionPoint(188);
    const v171 = f153(-163530867);
FuzzerInjectionPoint(189);
    v171 ?? v171;
FuzzerInjectionPoint(190);
    return v138;
FuzzerInjectionPoint(191);
}
FuzzerInjectionPoint(192);
try { f150(); } catch (e) {}
FuzzerInjectionPoint(193);
const v174 = f150.call;
FuzzerInjectionPoint(194);
let v175;
FuzzerInjectionPoint(195);
try { v175 = v174.apply(v174, v174); } catch (e) {}
FuzzerInjectionPoint(196);
v175 ?? v175;
FuzzerInjectionPoint(197);
v175 ?? v175;
FuzzerInjectionPoint(198);
let v178;
FuzzerInjectionPoint(199);
try { v178 = new v174(v28); } catch (e) {}
FuzzerInjectionPoint(200);
v178 ?? v178;
FuzzerInjectionPoint(201);
const v180 = v178 ?? v178;
FuzzerInjectionPoint(202);
v180 ?? v180;
FuzzerInjectionPoint(203);
function f182(a183, a184, a185, a186) {
FuzzerInjectionPoint(204);
    class C187 {

    }
FuzzerInjectionPoint(206);
    class C188 extends C187 {

    }
FuzzerInjectionPoint(208);
    const v206 = {

        get g() {
FuzzerInjectionPoint(210);
            for (let i193 = 0; i193 < 8; i193++) {
FuzzerInjectionPoint(211);
                try {
FuzzerInjectionPoint(212);
                    new g(C188);
FuzzerInjectionPoint(213);
                } catch(e200) {
FuzzerInjectionPoint(214);
                }
FuzzerInjectionPoint(215);
            }
FuzzerInjectionPoint(216);
            const v201 = Array(v73);
FuzzerInjectionPoint(217);
            v201.e = v201;
FuzzerInjectionPoint(218);
            function f202(a203, a204) {
FuzzerInjectionPoint(219);
                return {};
FuzzerInjectionPoint(220);
            }
FuzzerInjectionPoint(221);
        },

    };
FuzzerInjectionPoint(223);
}
FuzzerInjectionPoint(224);
function f207() {
FuzzerInjectionPoint(225);
}
FuzzerInjectionPoint(226);
f207.e = f207;
FuzzerInjectionPoint(227);
f207.g = f207;
FuzzerInjectionPoint(228);
try { Math.expm1(BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(229);
let v210;
FuzzerInjectionPoint(230);
try { v210 = Math.expm1(Math); } catch (e) {}
FuzzerInjectionPoint(231);
v210 * v210;
FuzzerInjectionPoint(232);
v210 << v210;
FuzzerInjectionPoint(233);
const v213 = f150();
FuzzerInjectionPoint(234);
let v214;
FuzzerInjectionPoint(235);
try { v214 = v213.entries(); } catch (e) {}
FuzzerInjectionPoint(236);
try { v214.reduce(Int16Array); } catch (e) {}
FuzzerInjectionPoint(237);
f150();
FuzzerInjectionPoint(238);
function f217(a218) {
FuzzerInjectionPoint(239);
    const v219 = {};
FuzzerInjectionPoint(240);
}
FuzzerInjectionPoint(241);
try { new f217(v140); } catch (e) {}
FuzzerInjectionPoint(242);
f217.length = f217;
FuzzerInjectionPoint(243);
%OptimizeMaglevOnNextCall(f150);
FuzzerInjectionPoint(244);
let v221 = f150();
FuzzerInjectionPoint(245);
try { v221.subarray(v221, v20); } catch (e) {}
FuzzerInjectionPoint(246);
try { v221.at(f85); } catch (e) {}
FuzzerInjectionPoint(247);
[v149,v221,...BigInt64Array] = v213;
FuzzerInjectionPoint(248);
const v225 = new Date();
FuzzerInjectionPoint(249);
let v226;
FuzzerInjectionPoint(250);
try { v226 = v225.getUTCHours(); } catch (e) {}
FuzzerInjectionPoint(251);
v226 - v226;