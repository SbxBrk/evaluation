
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    try { a5.fontsize("817910589"); } catch (e) {}
FuzzerInjectionPoint(3);
    let v7;
FuzzerInjectionPoint(4);
    try { v7 = a4.replaceAll("iGA", "iGA"); } catch (e) {}
FuzzerInjectionPoint(5);
    try { v7.valueOf(); } catch (e) {}
FuzzerInjectionPoint(6);
    const v9 = {

        c: "iGA",

        d: a4,

        __proto__: a5,

        b: "then",

        ...a4,

        f: a5,

        ..."817910589",

        ...a4,

        a: a5,

        256: "iGA",

        h: "iGA",

    };
FuzzerInjectionPoint(19);
    v9[4] = v9;
FuzzerInjectionPoint(20);
    v9[1] = v9;
FuzzerInjectionPoint(21);
    return v9;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v10 = f3("iGA", "817910589");
FuzzerInjectionPoint(24);
v10.a = v10;
FuzzerInjectionPoint(25);
const v11 = f3("then", "iGA");
FuzzerInjectionPoint(26);
v11.b = v11;
FuzzerInjectionPoint(27);
const v12 = f3("iGA", "817910589");
FuzzerInjectionPoint(28);
const v13 = v12[2];
FuzzerInjectionPoint(29);
try { v13.fontsize(f3); } catch (e) {}
FuzzerInjectionPoint(30);
const v15 = [0.0,NaN,-266.94316141334946,-1.0460449604793628e+308];
FuzzerInjectionPoint(31);
const v16 = [598.138100615495,2.342919914690692e+307,334194.15150989895,3.0,Infinity,745715.2166962414,141782.71362515423,-2.0,1000000.0,-3.0];
FuzzerInjectionPoint(32);
try { v16.reduceRight(v15); } catch (e) {}
FuzzerInjectionPoint(33);
const v18 = [80.62159376583145,-0.0,52.835674231855364,1000.0,5.0,1000000000000.0,1.0,-562770.1634925159,8.335361560848021];
FuzzerInjectionPoint(34);
let v20;
FuzzerInjectionPoint(35);
try { v20 = ("d").link(v11); } catch (e) {}
FuzzerInjectionPoint(36);
try { v20.matchAll("then"); } catch (e) {}
FuzzerInjectionPoint(37);
try { v20.fontsize(v15); } catch (e) {}
FuzzerInjectionPoint(38);
("x")[0];
FuzzerInjectionPoint(39);
let v25 = "lastIndexOf";
FuzzerInjectionPoint(40);
const v26 = v25?.split;
FuzzerInjectionPoint(41);
const v27 = v26?.constructor;
FuzzerInjectionPoint(42);
let v28;
FuzzerInjectionPoint(43);
try { v28 = new v27(v12); } catch (e) {}
FuzzerInjectionPoint(44);
v28 ?? v28;
FuzzerInjectionPoint(45);
let v30;
FuzzerInjectionPoint(46);
try { v30 = new v26(v15, f3); } catch (e) {}
FuzzerInjectionPoint(47);
v30 ?? v30;
FuzzerInjectionPoint(48);
v30 ?? v30;
FuzzerInjectionPoint(49);
function f33() {
FuzzerInjectionPoint(50);
    let v34 = 1000.0;
FuzzerInjectionPoint(51);
    const v35 = v34 >>> v34;
FuzzerInjectionPoint(52);
    v35 - v35;
FuzzerInjectionPoint(53);
    v34++;
FuzzerInjectionPoint(54);
    let v38 = 4.0;
FuzzerInjectionPoint(55);
    v38--;
FuzzerInjectionPoint(56);
    let v40 = v38 % v38;
FuzzerInjectionPoint(57);
    v40--;
FuzzerInjectionPoint(58);
    v38 >>> v38;
FuzzerInjectionPoint(59);
    Number.isNaN(NaN);
FuzzerInjectionPoint(60);
    const v63 = {

        valueOf(a47, a48) {
FuzzerInjectionPoint(62);
            let {"a":v50,"d":v51,"h":v52,...v53} = a47;
FuzzerInjectionPoint(63);
            return this;
FuzzerInjectionPoint(64);
        },

        d: v34,

        h: NaN,

        get b() {
FuzzerInjectionPoint(68);
            eval || f33;
FuzzerInjectionPoint(69);
            let v58 = new WebAssembly.Global({ value: "i64", mutable: false }, 5n);
FuzzerInjectionPoint(70);
            this["valueOf"](v15);
FuzzerInjectionPoint(71);
            const v61 = this[10];
FuzzerInjectionPoint(72);
            eval(v61, v38, v61, v61, v61);
FuzzerInjectionPoint(73);
            return v34;
FuzzerInjectionPoint(74);
        },

    };
FuzzerInjectionPoint(76);
    return v63;
FuzzerInjectionPoint(77);
}
FuzzerInjectionPoint(78);
function f64(a65, a66) {
FuzzerInjectionPoint(79);
    try { a66.call(a66); } catch (e) {}
FuzzerInjectionPoint(80);
    try {
FuzzerInjectionPoint(81);
    } catch(e68) {
FuzzerInjectionPoint(82);
        Uint8ClampedArray - -5.0;
FuzzerInjectionPoint(83);
    } finally {
FuzzerInjectionPoint(84);
    }
FuzzerInjectionPoint(85);
    return a65;
FuzzerInjectionPoint(86);
}
FuzzerInjectionPoint(87);
try { f64(v20, v20); } catch (e) {}
FuzzerInjectionPoint(88);
try { f64("d", "d"); } catch (e) {}
FuzzerInjectionPoint(89);
const v74 = f64(f64, f64);
FuzzerInjectionPoint(90);
v74.length;
FuzzerInjectionPoint(91);
const v76 = v74?.apply;
FuzzerInjectionPoint(92);
let v77;
FuzzerInjectionPoint(93);
try { v77 = new v76(v16, v18); } catch (e) {}
FuzzerInjectionPoint(94);
v77 ?? v77;
FuzzerInjectionPoint(95);
const v79 = v77 ?? v77;
FuzzerInjectionPoint(96);
v79 ?? v79;
FuzzerInjectionPoint(97);
%OptimizeFunctionOnNextCall(f64);
FuzzerInjectionPoint(98);
const v81 = f33();
FuzzerInjectionPoint(99);
v81.d = v81;
FuzzerInjectionPoint(100);
const v82 = f33();
FuzzerInjectionPoint(101);
f33();
FuzzerInjectionPoint(102);
-67574788;
FuzzerInjectionPoint(103);
let v86 = 4294967295;
FuzzerInjectionPoint(104);
v86--;
FuzzerInjectionPoint(105);
v86 & v86;
FuzzerInjectionPoint(106);
let v89 = 22049;
FuzzerInjectionPoint(107);
v89++;
FuzzerInjectionPoint(108);
v89 / v89;
FuzzerInjectionPoint(109);
let v92 = 1000;
FuzzerInjectionPoint(110);
~(v92 - v92);
FuzzerInjectionPoint(111);
v92++;
FuzzerInjectionPoint(112);
const v97 = 0 - 0;
FuzzerInjectionPoint(113);
v97 >>> v97;
FuzzerInjectionPoint(114);
const v100 = new ArrayBuffer(0, ArrayBuffer);
FuzzerInjectionPoint(115);
try { v100.transferToFixedLength(); } catch (e) {}
FuzzerInjectionPoint(116);
const v102 = v100.slice;
FuzzerInjectionPoint(117);
let v103;
FuzzerInjectionPoint(118);
try { v103 = v102.bind(f64); } catch (e) {}
FuzzerInjectionPoint(119);
v103.d = v103;
FuzzerInjectionPoint(120);
let v104;
FuzzerInjectionPoint(121);
try { v104 = v103("x", v103); } catch (e) {}
FuzzerInjectionPoint(122);
const v105 = v104 ?? v104;
FuzzerInjectionPoint(123);
v105 ?? v105;
FuzzerInjectionPoint(124);
let v107;
FuzzerInjectionPoint(125);
try { v107 = v102.call(0); } catch (e) {}
FuzzerInjectionPoint(126);
v107 ?? v107;
FuzzerInjectionPoint(127);
const v109 = v107 ?? v107;
FuzzerInjectionPoint(128);
v109 ?? v109;
FuzzerInjectionPoint(129);
Int32Array.prototype;
FuzzerInjectionPoint(130);
const v113 = new Int32Array(v92);
FuzzerInjectionPoint(131);
const v114 = v113?.constructor;
FuzzerInjectionPoint(132);
let v115;
FuzzerInjectionPoint(133);
try { v115 = new v114(ArrayBuffer, v114, v114); } catch (e) {}
FuzzerInjectionPoint(134);
v115[0] = v115;
FuzzerInjectionPoint(135);
try { v115.join(v82); } catch (e) {}
FuzzerInjectionPoint(136);
let v117;
FuzzerInjectionPoint(137);
try { v117 = new v114(ArrayBuffer, v100, v113); } catch (e) {}
FuzzerInjectionPoint(138);
v117.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(139);
let v119 = 1;
FuzzerInjectionPoint(140);
v119++;
FuzzerInjectionPoint(141);
v119 << v119;
FuzzerInjectionPoint(142);
-(v119 >> v119);
FuzzerInjectionPoint(143);
let v125;
FuzzerInjectionPoint(144);
try { v125 = Int8Array(v92, v103, v103); } catch (e) {}
FuzzerInjectionPoint(145);
v125 ?? v125;
FuzzerInjectionPoint(146);
const v127 = v125 ?? v125;
FuzzerInjectionPoint(147);
v127 ?? v127;
FuzzerInjectionPoint(148);
new Int8Array(v119);
FuzzerInjectionPoint(149);
const v130 = v86.Error;
FuzzerInjectionPoint(150);
v130 ?? v130;
FuzzerInjectionPoint(151);
const v132 = v130 ?? v130;
FuzzerInjectionPoint(152);
v132 ?? v132;
FuzzerInjectionPoint(153);
const v134 = v132 ?? v132;
FuzzerInjectionPoint(154);
v134 ?? v134;
FuzzerInjectionPoint(155);
function f136() {
FuzzerInjectionPoint(156);
    typeof {} === "function";
FuzzerInjectionPoint(157);
    return "function";
FuzzerInjectionPoint(158);
}
FuzzerInjectionPoint(159);
%OptimizeMaglevOnNextCall(f136);
FuzzerInjectionPoint(160);
let v142 = 241 - 241;
FuzzerInjectionPoint(161);
v142--;
FuzzerInjectionPoint(162);
const v144 = 241 - 241;
FuzzerInjectionPoint(163);
v144 + v144;
FuzzerInjectionPoint(164);
Int32Array.e = Int32Array;
FuzzerInjectionPoint(165);
let v147;
FuzzerInjectionPoint(166);
try { v147 = new Int32Array(f64, v89, f64); } catch (e) {}
FuzzerInjectionPoint(167);
const v148 = v147[1];
FuzzerInjectionPoint(168);
v148 - v148;
FuzzerInjectionPoint(169);
v147[1] = v147;
FuzzerInjectionPoint(170);
new Int32Array(241);
FuzzerInjectionPoint(171);
WeakMap.length = WeakMap;
FuzzerInjectionPoint(172);
let v152;
FuzzerInjectionPoint(173);
try { v152 = WeakMap(); } catch (e) {}
FuzzerInjectionPoint(174);
const v153 = v152 ?? v152;
FuzzerInjectionPoint(175);
v153 ?? v153;
FuzzerInjectionPoint(176);
v152 ?? v152;
FuzzerInjectionPoint(177);
512 - 512;
FuzzerInjectionPoint(178);
const v160 = Math.asinh(512);
FuzzerInjectionPoint(179);
const v161 = v160 * v160;
FuzzerInjectionPoint(180);
constructor.d = constructor;
FuzzerInjectionPoint(181);
let v164;
FuzzerInjectionPoint(182);
try { v164 = constructor(); } catch (e) {}
FuzzerInjectionPoint(183);
const v165 = v164?.URIError;
FuzzerInjectionPoint(184);
try { new v165(v148); } catch (e) {}
FuzzerInjectionPoint(185);
let v167;
FuzzerInjectionPoint(186);
try { v167 = constructor(); } catch (e) {}
FuzzerInjectionPoint(187);
const v168 = v167?.Int16Array;
FuzzerInjectionPoint(188);
v168.g = v168;
FuzzerInjectionPoint(189);
try { new v168(v115, v113, v113); } catch (e) {}
FuzzerInjectionPoint(190);
const v170 = constructor();
FuzzerInjectionPoint(191);
const v171 = v170?.URIError;
FuzzerInjectionPoint(192);
v171.name;
FuzzerInjectionPoint(193);
let v173;
FuzzerInjectionPoint(194);
try { v173 = new v171(v161); } catch (e) {}
FuzzerInjectionPoint(195);
v173.d = v173;
FuzzerInjectionPoint(196);
v173.message = v173;
FuzzerInjectionPoint(197);
const v174 = v170.Intl;
FuzzerInjectionPoint(198);
const v175 = v174?.v8BreakIterator;
FuzzerInjectionPoint(199);
let v176;
FuzzerInjectionPoint(200);
try { v176 = new v175(); } catch (e) {}
FuzzerInjectionPoint(201);
try { v176.current(); } catch (e) {}
FuzzerInjectionPoint(202);
let v178;
FuzzerInjectionPoint(203);
try { v178 = v176.resolvedOptions(); } catch (e) {}
FuzzerInjectionPoint(204);
v178.locale = v178;
FuzzerInjectionPoint(205);
const v179 = v174?.RelativeTimeFormat;
FuzzerInjectionPoint(206);
let v180;
FuzzerInjectionPoint(207);
try { v180 = new v179(); } catch (e) {}
FuzzerInjectionPoint(208);
let v181;
FuzzerInjectionPoint(209);
try { v181 = v180.formatToParts(WeakMap, v10); } catch (e) {}
FuzzerInjectionPoint(210);
v181 ?? v181;
FuzzerInjectionPoint(211);
let v183;
FuzzerInjectionPoint(212);
try { v183 = v180.resolvedOptions(); } catch (e) {}
FuzzerInjectionPoint(213);
v183.g = v183;
FuzzerInjectionPoint(214);
for (const v184 in v15) {
FuzzerInjectionPoint(215);
    v25 = v184;
FuzzerInjectionPoint(216);
    const v185 = v184 >= v184;
FuzzerInjectionPoint(217);
    v185 || v185;
FuzzerInjectionPoint(218);
    v185 || v185;
FuzzerInjectionPoint(219);
    v185 ? v184 : v184;
FuzzerInjectionPoint(220);
}
FuzzerInjectionPoint(221);
const v189 = v174.ListFormat;
FuzzerInjectionPoint(222);
let v190;
FuzzerInjectionPoint(223);
try { v190 = new v189(); } catch (e) {}
FuzzerInjectionPoint(224);
const v191 = v190?.constructor;
FuzzerInjectionPoint(225);
try { new v191(); } catch (e) {}
FuzzerInjectionPoint(226);
let v193;
FuzzerInjectionPoint(227);
try { v193 = new v189(); } catch (e) {}
FuzzerInjectionPoint(228);
const v194 = v193?.formatToParts;
FuzzerInjectionPoint(229);
try { new v194(v11); } catch (e) {}
FuzzerInjectionPoint(230);
let v196;
FuzzerInjectionPoint(231);
try { v196 = v189.apply(WeakMap, v86); } catch (e) {}
FuzzerInjectionPoint(232);
v196 ?? v196;
FuzzerInjectionPoint(233);
const v198 = this.d8;
FuzzerInjectionPoint(234);
v198.a = v198;
FuzzerInjectionPoint(235);
v198.dom;
FuzzerInjectionPoint(236);
const v200 = v198.debugger;
FuzzerInjectionPoint(237);
try { v200.disable(); } catch (e) {}
FuzzerInjectionPoint(238);
let v202;
FuzzerInjectionPoint(239);
try { v202 = v200.disable(); } catch (e) {}
FuzzerInjectionPoint(240);
v202 ?? v202;
FuzzerInjectionPoint(241);
const v204 = v202 ?? v202;
FuzzerInjectionPoint(242);
v204 ?? v204;
FuzzerInjectionPoint(243);
const v206 = v204 ?? v204;
FuzzerInjectionPoint(244);
v206 ?? v206;
FuzzerInjectionPoint(245);
v200.enable(v152, v152, v200, v200);