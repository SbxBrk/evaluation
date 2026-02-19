
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = /(?:ab)?/mdvgy;
FuzzerInjectionPoint(2);
v7.dotAll;
FuzzerInjectionPoint(3);
const v13 = /(bW)/uds;
FuzzerInjectionPoint(4);
const v14 = /05[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf](?<!a)a\s+/ug;
FuzzerInjectionPoint(5);
function F15(a17) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    delete this[v14];
FuzzerInjectionPoint(8);
    this.f = a17;
FuzzerInjectionPoint(9);
    this.h = v7;
FuzzerInjectionPoint(10);
    this.c = a17;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v19 = new F15(v13);
FuzzerInjectionPoint(13);
new F15(v13);
FuzzerInjectionPoint(14);
const v21 = new F15(v13);
FuzzerInjectionPoint(15);
class C25 {

    static p(a27, a28) {
FuzzerInjectionPoint(17);
        a28 = a27;
FuzzerInjectionPoint(18);
        return this;
FuzzerInjectionPoint(19);
    }

    static n(a30, a31) {
FuzzerInjectionPoint(21);
        class C32 extends F15 {

            [v21] = a30;

        }
FuzzerInjectionPoint(24);
        new C32();
FuzzerInjectionPoint(25);
        new C32();
FuzzerInjectionPoint(26);
        new C32();
FuzzerInjectionPoint(27);
        return v19;
FuzzerInjectionPoint(28);
    }

}
FuzzerInjectionPoint(30);
new C25();
FuzzerInjectionPoint(31);
new C25();
FuzzerInjectionPoint(32);
new Int8Array(256);
FuzzerInjectionPoint(33);
const v43 = new Uint32Array();
FuzzerInjectionPoint(34);
const v46 = new BigInt64Array();
FuzzerInjectionPoint(35);
function f47() {
FuzzerInjectionPoint(36);
    return v43;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
function f48(a49, a50, a51, a52) {
FuzzerInjectionPoint(39);
    const v53 = {};
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
let v54 = f48(256, 256, v46, v43);
FuzzerInjectionPoint(42);
f48(2455, 3127, BigInt64Array, v54);
FuzzerInjectionPoint(43);
f48(3127, 256, f48, 2455);
FuzzerInjectionPoint(44);
const v57 = f47();
FuzzerInjectionPoint(45);
f47();
FuzzerInjectionPoint(46);
const v59 = f47();
FuzzerInjectionPoint(47);
%OptimizeMaglevOnNextCall(f47);
FuzzerInjectionPoint(48);
let v60 = f47();
FuzzerInjectionPoint(49);
[v54,v60,...BigInt64Array] = v57;
FuzzerInjectionPoint(50);
new Uint32Array(v59, 2455, v60);
FuzzerInjectionPoint(51);
new Date();
FuzzerInjectionPoint(52);
new Int8Array(10);
FuzzerInjectionPoint(53);
new Int8Array(1374);
FuzzerInjectionPoint(54);
new Uint32Array(2288);
FuzzerInjectionPoint(55);
class C72 extends Date {

}
FuzzerInjectionPoint(57);
const v73 = new C72();
FuzzerInjectionPoint(58);
new C72();
FuzzerInjectionPoint(59);
try { v73.setUTCMonth(v73); } catch (e) {}
FuzzerInjectionPoint(60);
function f77() {
FuzzerInjectionPoint(61);
    new Int16Array();
FuzzerInjectionPoint(62);
    /\P{gc=Decimal_Number}abc|def|ghixabc?/mvsy.compile(-4.0);
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
f77();
FuzzerInjectionPoint(65);
f77();
FuzzerInjectionPoint(66);
%OptimizeMaglevOnNextCall(f77);
FuzzerInjectionPoint(67);
f77();