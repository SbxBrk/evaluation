
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return { b: "object", e: -268435456, c: "f" };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v7 = 0;
FuzzerInjectionPoint(5);
while (v7 < 10) {
FuzzerInjectionPoint(6);
    v7++;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new Uint32Array();
FuzzerInjectionPoint(9);
function F15() {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v17 = new F15();
FuzzerInjectionPoint(13);
const v18 = new F15();
FuzzerInjectionPoint(14);
const v19 = new F15();
FuzzerInjectionPoint(15);
const v23 = [];
FuzzerInjectionPoint(16);
Uint8ClampedArray.prototype = Uint8ClampedArray;
FuzzerInjectionPoint(17);
new Uint8ClampedArray(536870889);
FuzzerInjectionPoint(18);
"name" || "name";
FuzzerInjectionPoint(19);
class C30 {

    static b;

}
FuzzerInjectionPoint(22);
C30.length = C30;
FuzzerInjectionPoint(23);
for (let i32 = 0; 6 | 6, i32 < 6; i32++) {
FuzzerInjectionPoint(24);
    Uint8ClampedArray[6] = v23;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
class C40 extends F15 {

    static get PI() {
FuzzerInjectionPoint(28);
        let v42;
FuzzerInjectionPoint(29);
        try { v42 = v18.of(this, v17); } catch (e) {}
FuzzerInjectionPoint(30);
        F15 * this;
FuzzerInjectionPoint(31);
        return v42;
FuzzerInjectionPoint(32);
    }

    constructor(a45, a46, a47) {
FuzzerInjectionPoint(34);
        super();
FuzzerInjectionPoint(35);
        try { new a45(v19, a47, a47, -65536n, a47); } catch (e) {}
FuzzerInjectionPoint(36);
    }

}
FuzzerInjectionPoint(38);
const v49 = new C40(1024n, 1024n, -29708n);
FuzzerInjectionPoint(39);
function F50(a52, a53, a54, a55) {
FuzzerInjectionPoint(40);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(41);
    this.d = a54;
FuzzerInjectionPoint(42);
    this.f = a55;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
new F50(-29708n, -65536n, 1024n, v19);
FuzzerInjectionPoint(45);
const v57 = new F50(-29708n, v17, -29708n, v18);
FuzzerInjectionPoint(46);
const v58 = /(?:ab)?/mdvgy;
FuzzerInjectionPoint(47);
const v59 = /(bW)/uds;
FuzzerInjectionPoint(48);
const v60 = /05[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf](?<!a)a\s+/ug;
FuzzerInjectionPoint(49);
function f61() {
FuzzerInjectionPoint(50);
    try { v17.m(v49, F15, v17, F15, -65536n); } catch (e) {}
FuzzerInjectionPoint(51);
    Symbol = v57;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
v60[Symbol.toPrimitive] = f61;
FuzzerInjectionPoint(54);
function F66(a68) {
FuzzerInjectionPoint(55);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(56);
    function f69(a70) {
FuzzerInjectionPoint(57);
        delete this[v60];
FuzzerInjectionPoint(58);
    }
FuzzerInjectionPoint(59);
    Object.defineProperty(this, "f", { configurable: true, set: f69 });
FuzzerInjectionPoint(60);
    this.f = a68;
FuzzerInjectionPoint(61);
    this.h = v58;
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
new F66(v59);
FuzzerInjectionPoint(64);
class C75 {

}
FuzzerInjectionPoint(66);
new C75();
FuzzerInjectionPoint(67);
new C75(F15, -65536n);
FuzzerInjectionPoint(68);
new Int8Array(1347059901);
FuzzerInjectionPoint(69);
const v83 = new Uint32Array();
FuzzerInjectionPoint(70);
let v86 = new BigInt64Array(2455);
FuzzerInjectionPoint(71);
function f87() {
FuzzerInjectionPoint(72);
    return v83;
FuzzerInjectionPoint(73);
}
FuzzerInjectionPoint(74);
const v88 = f87();
FuzzerInjectionPoint(75);
f87();
FuzzerInjectionPoint(76);
%OptimizeMaglevOnNextCall(f87);
FuzzerInjectionPoint(77);
let v90 = f87();
FuzzerInjectionPoint(78);
[v86,v90,...BigInt64Array] = v88;
FuzzerInjectionPoint(79);
Date();