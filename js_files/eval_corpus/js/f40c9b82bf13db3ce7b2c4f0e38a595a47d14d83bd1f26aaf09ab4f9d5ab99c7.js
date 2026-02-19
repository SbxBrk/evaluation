
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [41093,536870912,268435456,-4,1606204286,-714986977,268435456];
FuzzerInjectionPoint(2);
const v1 = [-4,2,5,-1162855314,-33808,-9007199254740991,65536,7];
FuzzerInjectionPoint(3);
const v2 = [-37086,256,536870888,-9007199254740991,-8];
FuzzerInjectionPoint(4);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
    const v11 = {

        c: v0,

        ...v2,

        get e() {
FuzzerInjectionPoint(9);
            return "flat";
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return v11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v12 = f6("object", "flat", "flat");
FuzzerInjectionPoint(15);
const v13 = f6(v12, "10", "10");
FuzzerInjectionPoint(16);
const v14 = f6(v13, "flat", "10");
FuzzerInjectionPoint(17);
function F15(a17, a18) {
FuzzerInjectionPoint(18);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
new F15("object", v14);
FuzzerInjectionPoint(21);
new F15("flat", v12);
FuzzerInjectionPoint(22);
new F15("object", v13);
FuzzerInjectionPoint(23);
function f23(a24) {
FuzzerInjectionPoint(24);
    const v26 = {

        get h() {
FuzzerInjectionPoint(26);
            return f23;
FuzzerInjectionPoint(27);
        },

    };
FuzzerInjectionPoint(29);
    const v28 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(30);
    const v29 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(31);
    class C30 {

        2981 = v28;

        static #o(a32, a33, a34, a35) {
FuzzerInjectionPoint(34);
        }

        static 9 = v29;

    }
FuzzerInjectionPoint(37);
    for (let v36 = 0; v36 < 5; v36++) {
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    return Array;
FuzzerInjectionPoint(40);
    const v37 = C30();
FuzzerInjectionPoint(41);
    const v38 = %WasmArray();
FuzzerInjectionPoint(42);
    v29.toSpliced(v37);
FuzzerInjectionPoint(43);
    function F40(a42, a43, a44) {
FuzzerInjectionPoint(44);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    return F40;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
const v45 = f23(f23);
FuzzerInjectionPoint(49);
const v46 = f23(WeakMap);
FuzzerInjectionPoint(50);
const v47 = f23(f23);
FuzzerInjectionPoint(51);
function f48() {
FuzzerInjectionPoint(52);
    return f48;
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
const v50 = new Set("flat");
FuzzerInjectionPoint(55);
v50.size /= v46;
FuzzerInjectionPoint(56);
try { v47.o(WeakMap, WeakMap, v45, v45); } catch (e) {}
FuzzerInjectionPoint(57);
v50 - f23;
FuzzerInjectionPoint(58);
Math.round(f23);
FuzzerInjectionPoint(59);
Math.tanh(v50);
FuzzerInjectionPoint(60);
Math.cbrt(16222);
FuzzerInjectionPoint(61);
Math.atan(v50);
FuzzerInjectionPoint(62);
class C59 extends f23 {

    5 = "flat";

    [WeakMap] = v45;

    static e;

}
FuzzerInjectionPoint(67);
new C59(v45, v47);
FuzzerInjectionPoint(68);
new C59(WeakMap, v45);
FuzzerInjectionPoint(69);
new C59(v47, v45);
FuzzerInjectionPoint(70);
class C63 extends C59 {

    static [WeakMap];

    [WeakMap] = v45;

    7;

}
FuzzerInjectionPoint(75);
const v64 = new C63();
FuzzerInjectionPoint(76);
v64.__lookupSetter__;
FuzzerInjectionPoint(77);
const v70 = {

    o(a67, a68, a69) {
FuzzerInjectionPoint(79);
        return C59;
FuzzerInjectionPoint(80);
    },

};
FuzzerInjectionPoint(82);
new C63();
FuzzerInjectionPoint(83);
("stringify").anchor("stringify");
FuzzerInjectionPoint(84);
const v75 = [-926.9040540719922];
FuzzerInjectionPoint(85);
[-576934.4303782897,1.0316715503680758e+308,-1000000000.0,-4.4213448011375393e+307,-2.2250738585072014e-308,Infinity,Infinity,2.220446049250313e-16,2.2250738585072014e-308,-1000.0];
FuzzerInjectionPoint(86);
[679243.0110809095];
FuzzerInjectionPoint(87);
new Uint8ClampedArray(2);
FuzzerInjectionPoint(88);
function f82() {
FuzzerInjectionPoint(89);
}
FuzzerInjectionPoint(90);
function f84() {
FuzzerInjectionPoint(91);
    return C59;
FuzzerInjectionPoint(92);
}
FuzzerInjectionPoint(93);
class C85 {

    static [f84];

    #p(a87, a88) {
FuzzerInjectionPoint(96);
        a87.#p();
FuzzerInjectionPoint(97);
        ("g").#p();
FuzzerInjectionPoint(98);
        v75.__proto__ = a88;
FuzzerInjectionPoint(99);
    }

}
FuzzerInjectionPoint(101);
const v92 = new Uint8Array(3118);
FuzzerInjectionPoint(102);
Uint8ClampedArray.d = Uint8ClampedArray;
FuzzerInjectionPoint(103);
const v94 = new Uint8ClampedArray(257);
FuzzerInjectionPoint(104);
new Uint8ClampedArray(1);
FuzzerInjectionPoint(105);
const t104 = Array();
FuzzerInjectionPoint(106);
t104[1949] = Float32Array;
FuzzerInjectionPoint(107);
const v101 = new Uint8ClampedArray(1450);
FuzzerInjectionPoint(108);
v101[643] = v101;
FuzzerInjectionPoint(109);
Array(Uint8ClampedArray);
FuzzerInjectionPoint(110);
const v103 = Array(f82);
FuzzerInjectionPoint(111);
v1[40] = v103;
FuzzerInjectionPoint(112);
const v104 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(113);
const v105 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(114);
v105.slice(3118, 1);
FuzzerInjectionPoint(115);
const v107 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(116);
const v108 = v107[1];
FuzzerInjectionPoint(117);
function f109(a110, a111) {
FuzzerInjectionPoint(118);
    f84[79] = v94;
FuzzerInjectionPoint(119);
    return { __proto__: v107, 3: v105 };
FuzzerInjectionPoint(120);
}
FuzzerInjectionPoint(121);
v108.length;
FuzzerInjectionPoint(122);
f109(v107);
FuzzerInjectionPoint(123);
const v115 = f109(v103);
FuzzerInjectionPoint(124);
let v116 = /7[\cA](?<a>(?<b>(?<c>(?<d>.).).).)+/udgi;
FuzzerInjectionPoint(125);
v116 &= v116;
FuzzerInjectionPoint(126);
f109(v104).slice(v115);
FuzzerInjectionPoint(127);
f82(undefined, v92);