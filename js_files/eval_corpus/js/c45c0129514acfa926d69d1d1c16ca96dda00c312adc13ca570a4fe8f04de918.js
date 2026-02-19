
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v7 = {

        e: 0.851860434759805,

        d: 41247,

        c: 1,

        set f(a5) {
FuzzerInjectionPoint(7);
            const v6 = %WasmArray();
FuzzerInjectionPoint(8);
        },

        b: 1,

        ...41247,

        __proto__: 0.851860434759805,

        h: 1,

        1073741824: 41247,

    };
FuzzerInjectionPoint(15);
    return v7;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v8 = f0();
FuzzerInjectionPoint(18);
const v9 = f0();
FuzzerInjectionPoint(19);
const v10 = f0();
FuzzerInjectionPoint(20);
try { v10.propertyIsEnumerable(v10); } catch (e) {}
FuzzerInjectionPoint(21);
const v12 = [v8];
FuzzerInjectionPoint(22);
const v13 = [v8,v9,v12,v12,v8];
FuzzerInjectionPoint(23);
[v13,v8,v10];
FuzzerInjectionPoint(24);
const v15 = [-2.2250738585072014e-308,784544.1845712888,-1.3386752406265575e+308,0.0,6.892076927078222,0.0,0.19940947131758235,0.0,2.4304077172865295,1.0];
FuzzerInjectionPoint(25);
try { v15.copyWithin(v9, v15); } catch (e) {}
FuzzerInjectionPoint(26);
[-1000000.0,-2.2250738585072014e-308,-1.0,0.014815088509199104,-4.0,-600444.2104927985,0.3306316574082927,0.7716491421124841];
FuzzerInjectionPoint(27);
const v18 = [-2.2250738585072014e-308,1000000000000.0,8.795961078643856,-8.731817980899756e+307,921347.9710610267,2.2250738585072014e-308];
FuzzerInjectionPoint(28);
try { v18.flat(); } catch (e) {}
FuzzerInjectionPoint(29);
[-2.220446049250313e-16,Infinity,-1.5042697452139508e+308,1000000000000.0,0.8464907803366751,4.0];
FuzzerInjectionPoint(30);
[Infinity,47.064328059221225,0.3691570635120027];
FuzzerInjectionPoint(31);
[0.0,-490.202018697846,-1.7976931348623157e+308,0.7027627289114718,1000.0];
FuzzerInjectionPoint(32);
function f24(a25) {
FuzzerInjectionPoint(33);
    const v27 = {

        d: a25,

        g: WeakMap,

        [WeakMap]: a25,

        get h() {
FuzzerInjectionPoint(38);
            a25 |= WeakMap;
FuzzerInjectionPoint(39);
            return this;
FuzzerInjectionPoint(40);
        },

        e: a25,

        ...WeakMap,

        f: WeakMap,

    };
FuzzerInjectionPoint(45);
    try { Array.isArray(f0); } catch (e) {}
FuzzerInjectionPoint(46);
    const v32 = [536870912,1979792005,-1024];
FuzzerInjectionPoint(47);
    const v33 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(48);
    const v34 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(49);
    try { v34.keys(); } catch (e) {}
FuzzerInjectionPoint(50);
    class C36 {

        2981 = v33;

        static #o(a38, a39, a40, a41) {
FuzzerInjectionPoint(53);
        }

        9 = 4294967295n;

        static 9 = v34;

        static 6 = Array;

    }
FuzzerInjectionPoint(58);
    try { new C36(); } catch (e) {}
FuzzerInjectionPoint(59);
    for (let v43 = 0; v43 < 5; v43++) {
FuzzerInjectionPoint(60);
        v32["p" + v43] = v43;
FuzzerInjectionPoint(61);
    }
FuzzerInjectionPoint(62);
    return Array;
FuzzerInjectionPoint(63);
    const v46 = C36();
FuzzerInjectionPoint(64);
    const v47 = %WasmArray();
FuzzerInjectionPoint(65);
    const v48 = v34.toSpliced(v46, v33, 4294967295n, v47);
FuzzerInjectionPoint(66);
    function F50(a52, a53, a54) {
FuzzerInjectionPoint(67);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(68);
        this.c = v48;
FuzzerInjectionPoint(69);
        this.a = 1137335585n;
FuzzerInjectionPoint(70);
    }
FuzzerInjectionPoint(71);
    F50(F50(Array, v48, v34), 4294967295n, v48);
FuzzerInjectionPoint(72);
    return v27;
FuzzerInjectionPoint(73);
}
FuzzerInjectionPoint(74);
const v57 = f24(f24);
FuzzerInjectionPoint(75);
const v58 = f24(WeakMap);
FuzzerInjectionPoint(76);
const v59 = f24(f24);
FuzzerInjectionPoint(77);
try { v59.call(v15); } catch (e) {}
FuzzerInjectionPoint(78);
function f61() {
FuzzerInjectionPoint(79);
    return v57;
FuzzerInjectionPoint(80);
}
FuzzerInjectionPoint(81);
const v63 = new Set();
FuzzerInjectionPoint(82);
v63.size /= v58;
FuzzerInjectionPoint(83);
let v64;
FuzzerInjectionPoint(84);
try { v64 = v59.o(WeakMap, WeakMap, v57, v57); } catch (e) {}
FuzzerInjectionPoint(85);
v64 ?? v64;
FuzzerInjectionPoint(86);
try { Math.cos(v13); } catch (e) {}
FuzzerInjectionPoint(87);
let v70 = v63 - f24;
FuzzerInjectionPoint(88);
v70--;
FuzzerInjectionPoint(89);
Math.round(f24);
FuzzerInjectionPoint(90);
Math.tanh(v63);
FuzzerInjectionPoint(91);
Math.cbrt(16222);
FuzzerInjectionPoint(92);
let v75 = Math.atan(v63);
FuzzerInjectionPoint(93);
v75--;
FuzzerInjectionPoint(94);
class C77 extends f24 {

    5 = f61;

    [WeakMap] = v57;

    static e;

}
FuzzerInjectionPoint(99);
new C77(v57, v59);
FuzzerInjectionPoint(100);
new C77(WeakMap, v57);
FuzzerInjectionPoint(101);
new C77(v59, v57);
FuzzerInjectionPoint(102);
class C81 extends C77 {

    static [WeakMap];

    [WeakMap] = v57;

    7;

}
FuzzerInjectionPoint(107);
const v82 = new C81();
FuzzerInjectionPoint(108);
const v83 = v82.__lookupSetter__;
FuzzerInjectionPoint(109);
v83.b = v83;
FuzzerInjectionPoint(110);
const v90 = {

    o(a85, a86, a87) {
FuzzerInjectionPoint(112);
        "-767161113" >> "-767161113";
FuzzerInjectionPoint(113);
    },

};
FuzzerInjectionPoint(115);
const v91 = new C81();
FuzzerInjectionPoint(116);
try { ("g").split(v91, 16222); } catch (e) {}
FuzzerInjectionPoint(117);
const t116 = "stringify";
FuzzerInjectionPoint(118);
t116[1] = "stringify";
FuzzerInjectionPoint(119);
const v96 = ("stringify").anchor("stringify");
FuzzerInjectionPoint(120);
const v99 = [-926.9040540719922];
FuzzerInjectionPoint(121);
try { v99.pop(); } catch (e) {}
FuzzerInjectionPoint(122);
[-576934.4303782897,1.0316715503680758e+308,-1000000000.0,-4.4213448011375393e+307,-2.2250738585072014e-308,Infinity,Infinity,2.220446049250313e-16,2.2250738585072014e-308,-1000.0];
FuzzerInjectionPoint(123);
const v102 = [679243.0110809095];
FuzzerInjectionPoint(124);
try { v102.fill(v12); } catch (e) {}
FuzzerInjectionPoint(125);
new Uint8ClampedArray(2);
FuzzerInjectionPoint(126);
undefined ?? undefined;
FuzzerInjectionPoint(127);
try { ("-5").anchor(v96); } catch (e) {}
FuzzerInjectionPoint(128);
function f112() {
FuzzerInjectionPoint(129);
    const v114 = !-0.0;
FuzzerInjectionPoint(130);
    v114 && v114;
FuzzerInjectionPoint(131);
    0.060497403807598715 ?? -0.0;
FuzzerInjectionPoint(132);
    const v119 = [11,-46062,11,8402];
FuzzerInjectionPoint(133);
    for (let v120 = 0; v120 < 5; v120++) {
FuzzerInjectionPoint(134);
        -v119[v120];
FuzzerInjectionPoint(135);
    }
FuzzerInjectionPoint(136);
    let v123 = -4294967295;
FuzzerInjectionPoint(137);
    v123++;
FuzzerInjectionPoint(138);
    let v126 = undefined;
FuzzerInjectionPoint(139);
    v123 != v123;
FuzzerInjectionPoint(140);
    v126 = v123;
FuzzerInjectionPoint(141);
}
FuzzerInjectionPoint(142);
function f129() {
FuzzerInjectionPoint(143);
    return f129;
FuzzerInjectionPoint(144);
}
FuzzerInjectionPoint(145);
try { f129(); } catch (e) {}
FuzzerInjectionPoint(146);
class C131 {

    static [f129];

    #p(a133, a134) {
FuzzerInjectionPoint(149);
        a133.#p();
FuzzerInjectionPoint(150);
        ("g").#p();
FuzzerInjectionPoint(151);
        v99.__proto__ = a134;
FuzzerInjectionPoint(152);
    }

}
FuzzerInjectionPoint(154);
const v138 = new Uint8Array(3118);
FuzzerInjectionPoint(155);
Uint8ClampedArray.d = Uint8ClampedArray;
FuzzerInjectionPoint(156);
const v141 = new Uint8ClampedArray(257);
FuzzerInjectionPoint(157);
1 >>> 1;
FuzzerInjectionPoint(158);
new Uint8ClampedArray(1);
FuzzerInjectionPoint(159);
try { Array.call(v58); } catch (e) {}
FuzzerInjectionPoint(160);
const v149 = Array();
FuzzerInjectionPoint(161);
try { v149.some(v149); } catch (e) {}
FuzzerInjectionPoint(162);
v149[1949] = Float32Array;
FuzzerInjectionPoint(163);
549187200 ^ 549187200;
FuzzerInjectionPoint(164);
const v157 = new Uint8ClampedArray(1450);
FuzzerInjectionPoint(165);
v157[643] = v157;
FuzzerInjectionPoint(166);
Array(Uint8ClampedArray);
FuzzerInjectionPoint(167);
const v160 = Array(122);
FuzzerInjectionPoint(168);
v160[40] = v160;
FuzzerInjectionPoint(169);
const v161 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(170);
const v162 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(171);
const v164 = v162.slice(3118, 1)?.constructor;
FuzzerInjectionPoint(172);
try { new v164(v141); } catch (e) {}
FuzzerInjectionPoint(173);
const v166 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(174);
const v167 = v166[1];
FuzzerInjectionPoint(175);
let v168 = -4294967295;
FuzzerInjectionPoint(176);
v168--;
FuzzerInjectionPoint(177);
function f170(a171, a172) {
FuzzerInjectionPoint(178);
    try { a171.shift(); } catch (e) {}
FuzzerInjectionPoint(179);
    a171[79] = v141;
FuzzerInjectionPoint(180);
    a171[1] = a171;
FuzzerInjectionPoint(181);
    a172 / a172;
FuzzerInjectionPoint(182);
    Object.defineProperty(a171, 82, { writable: true, enumerable: true, value: v168 });
FuzzerInjectionPoint(183);
    const v175 = {

        __proto__: v99,

        [65535n]: v59,

        ..."-5",

        get: f112,

        3: v162,

        ...v166,

    };
FuzzerInjectionPoint(191);
    v175[24] = 549187200;
FuzzerInjectionPoint(192);
    return v175;
FuzzerInjectionPoint(193);
}
FuzzerInjectionPoint(194);
const v176 = v167.length;
FuzzerInjectionPoint(195);
v176 ?? v176;
FuzzerInjectionPoint(196);
const v178 = f170(v166);
FuzzerInjectionPoint(197);
try { v178.findIndex(v178); } catch (e) {}
FuzzerInjectionPoint(198);
const v180 = f170(v160);
FuzzerInjectionPoint(199);
let v181 = /7[\cA](?<a>(?<b>(?<c>(?<d>.).).).)+/udgi;
FuzzerInjectionPoint(200);
v181 &= v181;
FuzzerInjectionPoint(201);
const v183 = {};
FuzzerInjectionPoint(202);
v183.c = v183;
FuzzerInjectionPoint(203);
new Int32Array(10, 10, v183);
FuzzerInjectionPoint(204);
const v186 = f170(v161);
FuzzerInjectionPoint(205);
const v187 = v186.slice(v180, v186);
FuzzerInjectionPoint(206);
try { v187.values(); } catch (e) {}
FuzzerInjectionPoint(207);
const v189 = f112(undefined, v138);
FuzzerInjectionPoint(208);
v189 ?? v189;
FuzzerInjectionPoint(209);
f112();
FuzzerInjectionPoint(210);
%OptimizeMaglevOnNextCall(f112);
FuzzerInjectionPoint(211);
f112();