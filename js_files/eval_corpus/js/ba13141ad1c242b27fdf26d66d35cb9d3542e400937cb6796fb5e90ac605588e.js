
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v6 = {

        [f0]() {
FuzzerInjectionPoint(6);
        },

        set a(a4) {
FuzzerInjectionPoint(8);
            super[a4] = a4;
FuzzerInjectionPoint(9);
        },

        p() {
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v7 = f1();
FuzzerInjectionPoint(15);
const v8 = f1();
FuzzerInjectionPoint(16);
const v9 = f1();
FuzzerInjectionPoint(17);
function F10(a12, a13) {
FuzzerInjectionPoint(18);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
    this.g = a12;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v14 = new F10(v7, v7);
FuzzerInjectionPoint(22);
let v15 = new F10(v7, v8);
FuzzerInjectionPoint(23);
let v16 = new F10(v8, v7);
FuzzerInjectionPoint(24);
class C17 extends F10 {

    [v9] = v14;

    static get h() {
FuzzerInjectionPoint(27);
        v16 ??= v16;
FuzzerInjectionPoint(28);
    }

    constructor(a20, a21) {
FuzzerInjectionPoint(30);
        function F23(a25) {
FuzzerInjectionPoint(31);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(32);
        }
FuzzerInjectionPoint(33);
        (65535n).constructor;
FuzzerInjectionPoint(34);
        super(v7, v7);
FuzzerInjectionPoint(35);
        let v27 = typeof f1;
FuzzerInjectionPoint(36);
        ({"c":v27,"e":v27,"length":v15,...v27} = "number");
FuzzerInjectionPoint(37);
        super[this];
FuzzerInjectionPoint(38);
    }

}
FuzzerInjectionPoint(40);
const v30 = new C17(v14, v16);
FuzzerInjectionPoint(41);
const v31 = new C17(v30, v30);
FuzzerInjectionPoint(42);
new C17(v16, v31);
FuzzerInjectionPoint(43);
function F33() {
FuzzerInjectionPoint(44);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
const v36 = new F33();
FuzzerInjectionPoint(47);
new F33();
FuzzerInjectionPoint(48);
new F33();
FuzzerInjectionPoint(49);
const v39 = /Z[\011]h?/mdsgi;
FuzzerInjectionPoint(50);
const v40 = {

    apply: f0,

    construct: f1,

    defineProperty: f0,

    deleteProperty: f1,

    get: f0,

};
FuzzerInjectionPoint(57);
const v42 = new Proxy(v39, v40);
FuzzerInjectionPoint(58);
const v43 = /H(?=)a+b|c/mvsi;
FuzzerInjectionPoint(59);
v43.dotAll = v43;
FuzzerInjectionPoint(60);
const v44 = /FOZ[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]/mvsg;
FuzzerInjectionPoint(61);
v44.d = v44;
FuzzerInjectionPoint(62);
const v45 = /Ka?/mvi;
FuzzerInjectionPoint(63);
v45.sticky = v45;
FuzzerInjectionPoint(64);
const v48 = new Int8Array(256);
FuzzerInjectionPoint(65);
v48[95] = v48;
FuzzerInjectionPoint(66);
new Uint32Array(3127, v36);
FuzzerInjectionPoint(67);
const v52 = new Uint32Array(3127);
FuzzerInjectionPoint(68);
const v54 = 2455 % 2455;
FuzzerInjectionPoint(69);
v54 - v54;
FuzzerInjectionPoint(70);
const v57 = new BigInt64Array(2455);
FuzzerInjectionPoint(71);
function f58() {
FuzzerInjectionPoint(72);
    return v52;
FuzzerInjectionPoint(73);
}
FuzzerInjectionPoint(74);
function f59(a60, a61, a62, a63) {
FuzzerInjectionPoint(75);
    a62[1992];
FuzzerInjectionPoint(76);
    const v75 = {

        n(a66, a67, a68) {
FuzzerInjectionPoint(78);
        },

        get g() {
FuzzerInjectionPoint(80);
        },

        get g() {
FuzzerInjectionPoint(82);
        },

    };
FuzzerInjectionPoint(84);
    v75.c = v75;
FuzzerInjectionPoint(85);
    return v75;
FuzzerInjectionPoint(86);
}
FuzzerInjectionPoint(87);
class C76 extends f1 {

    static #d = v42;

}
FuzzerInjectionPoint(90);
let v77 = f59(256, 256, v57);
FuzzerInjectionPoint(91);
const v78 = f59(3127, 256, f59);
FuzzerInjectionPoint(92);
v78.g = v78;
FuzzerInjectionPoint(93);
const v79 = f58();
FuzzerInjectionPoint(94);
let v80;
FuzzerInjectionPoint(95);
try { v80 = v79.reverse(); } catch (e) {}
FuzzerInjectionPoint(96);
v80.findLastIndex;
FuzzerInjectionPoint(97);
const v82 = f58();
FuzzerInjectionPoint(98);
try { v82.reverse(); } catch (e) {}
FuzzerInjectionPoint(99);
%OptimizeMaglevOnNextCall(f58);
FuzzerInjectionPoint(100);
let v84 = f58();
FuzzerInjectionPoint(101);
[v77,v84,...BigInt64Array] = v79;
FuzzerInjectionPoint(102);
new Date();