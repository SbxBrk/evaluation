
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v4 = {

        d: a2,

        g: WeakMap,

        [WeakMap]: a2,

        get h() {
FuzzerInjectionPoint(7);
            a2 |= WeakMap;
FuzzerInjectionPoint(8);
            return this;
FuzzerInjectionPoint(9);
        },

        e: a2,

        ...WeakMap,

        f: WeakMap,

    };
FuzzerInjectionPoint(14);
    const v8 = [536870912,1979792005,-1024];
FuzzerInjectionPoint(15);
    const v9 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(16);
    const v10 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(17);
    class C11 {

        2981 = v9;

        static #o(a13, a14, a15, a16) {
FuzzerInjectionPoint(20);
        }

        9 = 4294967295n;

        static 9 = v10;

        static 6 = Array;

    }
FuzzerInjectionPoint(25);
    for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(26);
        v8["p" + v17] = v17;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    return Array;
FuzzerInjectionPoint(29);
    const v20 = C11();
FuzzerInjectionPoint(30);
    const v21 = %WasmArray();
FuzzerInjectionPoint(31);
    const v22 = v10.toSpliced(v20, v9, 4294967295n, v21);
FuzzerInjectionPoint(32);
    function F24(a26, a27, a28) {
FuzzerInjectionPoint(33);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(34);
        this.c = v22;
FuzzerInjectionPoint(35);
        this.a = 1137335585n;
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    F24(F24(Array, v22, v10), 4294967295n, v22);
FuzzerInjectionPoint(38);
    return v4;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
const v31 = f1(f1);
FuzzerInjectionPoint(41);
const v32 = f1(WeakMap);
FuzzerInjectionPoint(42);
const v33 = f1(f1);
FuzzerInjectionPoint(43);
function f34() {
FuzzerInjectionPoint(44);
    return v31;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
const v36 = new Set();
FuzzerInjectionPoint(47);
v36.size /= v32;
FuzzerInjectionPoint(48);
try { v33.o(WeakMap, WeakMap, v31, v31); } catch (e) {}
FuzzerInjectionPoint(49);
v36 - f1;
FuzzerInjectionPoint(50);
Math.round(f1);
FuzzerInjectionPoint(51);
Math.tanh(v36);
FuzzerInjectionPoint(52);
Math.cbrt(16222);
FuzzerInjectionPoint(53);
Math.atan(v36);
FuzzerInjectionPoint(54);
class C46 extends f1 {

    5 = f34;

    [WeakMap] = v31;

    static e;

}
FuzzerInjectionPoint(59);
new C46(v31, v33);
FuzzerInjectionPoint(60);
new C46(WeakMap, v31);
FuzzerInjectionPoint(61);
new C46(v33, v31);
FuzzerInjectionPoint(62);
class C50 extends C46 {

    static [WeakMap];

    [WeakMap] = v31;

    7;

}
FuzzerInjectionPoint(67);
const v51 = new C50();
FuzzerInjectionPoint(68);
v51.__lookupSetter__;
FuzzerInjectionPoint(69);
const v59 = {

    o(a54, a55, a56) {
FuzzerInjectionPoint(71);
        "-767161113" >> "-767161113";
FuzzerInjectionPoint(72);
    },

};
FuzzerInjectionPoint(74);
new C50();
FuzzerInjectionPoint(75);
("stringify").anchor("stringify");
FuzzerInjectionPoint(76);
const v67 = [-926.9040540719922];
FuzzerInjectionPoint(77);
[-576934.4303782897,1.0316715503680758e+308,-1000000000.0,-4.4213448011375393e+307,-2.2250738585072014e-308,Infinity,Infinity,2.220446049250313e-16,2.2250738585072014e-308,-1000.0];
FuzzerInjectionPoint(78);
[679243.0110809095];
FuzzerInjectionPoint(79);
new Uint8ClampedArray(2);
FuzzerInjectionPoint(80);
function f76() {
FuzzerInjectionPoint(81);
    !-0.0;
FuzzerInjectionPoint(82);
    0.060497403807598715 ?? -0.0;
FuzzerInjectionPoint(83);
    const v82 = [11,-46062,11,8402];
FuzzerInjectionPoint(84);
    for (let v83 = 0; v83 < 5; v83++) {
FuzzerInjectionPoint(85);
        v82[v83];
FuzzerInjectionPoint(86);
    }
FuzzerInjectionPoint(87);
    let v87 = undefined;
FuzzerInjectionPoint(88);
    -4294967295 != -4294967295;
FuzzerInjectionPoint(89);
    v87 = -4294967295;
FuzzerInjectionPoint(90);
}
FuzzerInjectionPoint(91);
function f90() {
FuzzerInjectionPoint(92);
    return f90;
FuzzerInjectionPoint(93);
}
FuzzerInjectionPoint(94);
class C91 {

    static [f90];

    #p(a93, a94) {
FuzzerInjectionPoint(97);
        a93.#p();
FuzzerInjectionPoint(98);
        ("g").#p();
FuzzerInjectionPoint(99);
        v67.__proto__ = a94;
FuzzerInjectionPoint(100);
    }

}
FuzzerInjectionPoint(102);
const v98 = new Uint8Array(3118);
FuzzerInjectionPoint(103);
Uint8ClampedArray.d = Uint8ClampedArray;
FuzzerInjectionPoint(104);
const v101 = new Uint8ClampedArray(257);
FuzzerInjectionPoint(105);
new Uint8ClampedArray(1);
FuzzerInjectionPoint(106);
const t105 = Array();
FuzzerInjectionPoint(107);
t105[1949] = Float32Array;
FuzzerInjectionPoint(108);
const v113 = new Uint8ClampedArray(1450);
FuzzerInjectionPoint(109);
v113[643] = v113;
FuzzerInjectionPoint(110);
Array(Uint8ClampedArray);
FuzzerInjectionPoint(111);
const v116 = Array(122);
FuzzerInjectionPoint(112);
v116[40] = v116;
FuzzerInjectionPoint(113);
const v117 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(114);
const v118 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(115);
v118.slice(3118, 1);
FuzzerInjectionPoint(116);
const v120 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(117);
const v121 = v120[1];
FuzzerInjectionPoint(118);
function f123(a124, a125) {
FuzzerInjectionPoint(119);
    a124[79] = v101;
FuzzerInjectionPoint(120);
    a124[1] = a124;
FuzzerInjectionPoint(121);
    a125 / a125;
FuzzerInjectionPoint(122);
    Object.defineProperty(a124, 82, { writable: true, enumerable: true, value: -4294967295 });
FuzzerInjectionPoint(123);
    const v127 = {

        __proto__: v67,

        [65535n]: v33,

        ..."-5",

        get: f76,

        3: v118,

        ...v120,

    };
FuzzerInjectionPoint(131);
    v127[24] = 549187200;
FuzzerInjectionPoint(132);
    return v127;
FuzzerInjectionPoint(133);
}
FuzzerInjectionPoint(134);
v121.length;
FuzzerInjectionPoint(135);
f123(v120);
FuzzerInjectionPoint(136);
const v130 = f123(v116);
FuzzerInjectionPoint(137);
let v131 = /7[\cA](?<a>(?<b>(?<c>(?<d>.).).).)+/udgi;
FuzzerInjectionPoint(138);
v131 &= v131;
FuzzerInjectionPoint(139);
new Int32Array(10, 10, {});
FuzzerInjectionPoint(140);
const v136 = f123(v117);
FuzzerInjectionPoint(141);
v136.slice(v130, v136);
FuzzerInjectionPoint(142);
f76(undefined, v98);
FuzzerInjectionPoint(143);
f76();
FuzzerInjectionPoint(144);
%OptimizeMaglevOnNextCall(f76);
FuzzerInjectionPoint(145);
f76();