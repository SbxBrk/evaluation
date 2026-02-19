
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(?:a+)+L1t/dvs;
FuzzerInjectionPoint(2);
const v1 = /aZ(a)\1xyz?/vgi;
FuzzerInjectionPoint(3);
/h/si;
FuzzerInjectionPoint(4);
class C3 {

    set a(a5) {
FuzzerInjectionPoint(6);
        Math.abs(-1427261112);
FuzzerInjectionPoint(7);
        -1427261112 >> (-1427261112 / 268435441);
FuzzerInjectionPoint(8);
    }

    static e = v0;

    static 10;

    f = v1;

}
FuzzerInjectionPoint(13);
new C3();
FuzzerInjectionPoint(14);
const v13 = new C3();
FuzzerInjectionPoint(15);
const v14 = new C3();
FuzzerInjectionPoint(16);
let v15 = [v14];
FuzzerInjectionPoint(17);
const v16 = [v13,v15,v15,v15,v0];
FuzzerInjectionPoint(18);
[v0,v15];
FuzzerInjectionPoint(19);
v15 = v16;
FuzzerInjectionPoint(20);
%VerifyType(v13);
FuzzerInjectionPoint(21);
typeof v16 === "symbol";
FuzzerInjectionPoint(22);
function f22() {
FuzzerInjectionPoint(23);
    return v0;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
function F23() {
FuzzerInjectionPoint(26);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(27);
    this.c = 0;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
let v26 = "-6492";
FuzzerInjectionPoint(30);
[,v26,F23] = v26;
FuzzerInjectionPoint(31);
F23 += F23;
FuzzerInjectionPoint(32);
v26.toString = F23;
FuzzerInjectionPoint(33);
F23[7] = F23;
FuzzerInjectionPoint(34);
function F30(a32, a33) {
FuzzerInjectionPoint(35);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(36);
    this.g = a33;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
try { F30.apply(F23, F30); } catch (e) {}
FuzzerInjectionPoint(39);
const v35 = new F30("toString", F30);
FuzzerInjectionPoint(40);
try { v35.isPrototypeOf(v35); } catch (e) {}
FuzzerInjectionPoint(41);
async function* f37(a38, a39) {
FuzzerInjectionPoint(42);
    return a38;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
f37();
FuzzerInjectionPoint(45);
const v41 = new F30("getInt8", F23);
FuzzerInjectionPoint(46);
const v42 = new F30(v26, v41);
FuzzerInjectionPoint(47);
v42.g;
FuzzerInjectionPoint(48);
function F44() {
FuzzerInjectionPoint(49);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
const v46 = new F44();
FuzzerInjectionPoint(52);
const v47 = v46?.constructor;
FuzzerInjectionPoint(53);
try { new v47(); } catch (e) {}
FuzzerInjectionPoint(54);
class C49 {

    static {
FuzzerInjectionPoint(56);
        try { this.apply(F23, v26); } catch (e) {}
FuzzerInjectionPoint(57);
        delete F44.a;
FuzzerInjectionPoint(58);
        try {
FuzzerInjectionPoint(59);
        } catch(e53) {
FuzzerInjectionPoint(60);
        }
FuzzerInjectionPoint(61);
    }

}
FuzzerInjectionPoint(63);
const v54 = [];
FuzzerInjectionPoint(64);
C49.d = C49;
FuzzerInjectionPoint(65);
const v57 = C49.constructor;
FuzzerInjectionPoint(66);
try { v57.prototype(); } catch (e) {}
FuzzerInjectionPoint(67);
const v61 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x06, 0x01,

    0x01, 0x03, 0xCE, 0xCB, 0x02, 0x06, 0x0D, 0x01, 0x7C, 0x01,

    0x44, 0x1C, 0x56, 0x34, 0x8C, 0xEC, 0xB3, 0x1E, 0x41, 0x0B,

    0x07, 0x07, 0x01, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x09,

    0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(75);
v61.exports;
FuzzerInjectionPoint(76);
C49[1] = C49;
FuzzerInjectionPoint(77);
("d")[0];
FuzzerInjectionPoint(78);
class C66 {

}
FuzzerInjectionPoint(80);
C66.d = C66;
FuzzerInjectionPoint(81);
class C67 extends C66 {

    static ["d"];

}
FuzzerInjectionPoint(84);
Symbol.iterator;
FuzzerInjectionPoint(85);
function f70(a71, a72) {
FuzzerInjectionPoint(86);
    const v74 = ({ ...a71, e: C67, [a71]: C66 }).e;
FuzzerInjectionPoint(87);
    let v75;
FuzzerInjectionPoint(88);
    try { v75 = new v74(); } catch (e) {}
FuzzerInjectionPoint(89);
    const v76 = v75?.constructor;
FuzzerInjectionPoint(90);
    try { v76(); } catch (e) {}
FuzzerInjectionPoint(91);
}
FuzzerInjectionPoint(92);
v54.length = 0;
FuzzerInjectionPoint(93);
f37(undefined, WeakMap);
FuzzerInjectionPoint(94);
%PrepareFunctionForOptimization(f37);
FuzzerInjectionPoint(95);
f37(undefined, WeakMap);
FuzzerInjectionPoint(96);
f37(undefined, WeakMap);
FuzzerInjectionPoint(97);
%OptimizeMaglevOnNextCall(f37);
FuzzerInjectionPoint(98);
f37(undefined, WeakMap);
FuzzerInjectionPoint(99);
new WeakMap();
FuzzerInjectionPoint(100);
class C86 {

}
FuzzerInjectionPoint(102);
gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(103);
function f92() {
FuzzerInjectionPoint(104);
    function f93() {
FuzzerInjectionPoint(105);
    }
FuzzerInjectionPoint(106);
}
FuzzerInjectionPoint(107);
f70(C66);
FuzzerInjectionPoint(108);
%OptimizeMaglevOnNextCall(f70);