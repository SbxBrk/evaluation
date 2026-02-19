
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static #e;

    get a() {
FuzzerInjectionPoint(4);
        const t3 = "bigint";
FuzzerInjectionPoint(5);
        t3.d = new.target;
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
            super.setUint32();
FuzzerInjectionPoint(8);
        } catch(e7) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return new.target;
FuzzerInjectionPoint(11);
    }

    #h;

    static #b;

    static 15 = "bigint";

}
FuzzerInjectionPoint(16);
const v8 = new C3();
FuzzerInjectionPoint(17);
const v9 = new C3();
FuzzerInjectionPoint(18);
new Uint8Array(1141);
FuzzerInjectionPoint(19);
new Uint32Array(215);
FuzzerInjectionPoint(20);
new Uint16Array(138);
FuzzerInjectionPoint(21);
const v19 = new C3();
FuzzerInjectionPoint(22);
function F20(a22, a23, a24, a25) {
FuzzerInjectionPoint(23);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
    this.f = "bigint";
FuzzerInjectionPoint(25);
    this.e = a23;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
new F20(v8, C3, v8, v8, v9, "bigint");
FuzzerInjectionPoint(28);
const v27 = new F20(v9, v19, v9, F20);
FuzzerInjectionPoint(29);
v27.constructor;
FuzzerInjectionPoint(30);
function f30() {
FuzzerInjectionPoint(31);
    const v32 = new Uint32Array(151);
FuzzerInjectionPoint(32);
    v32[8];
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f30();
FuzzerInjectionPoint(35);
%OptimizeMaglevOnNextCall(f30);
FuzzerInjectionPoint(36);
new F20(v8, v19, C3, v27);
FuzzerInjectionPoint(37);
function f36() {
FuzzerInjectionPoint(38);
    return v9;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
try { Math.round(Math); } catch (e) {}
FuzzerInjectionPoint(41);
const v44 = new Uint16Array(255);
FuzzerInjectionPoint(42);
new Int8Array(v44);
FuzzerInjectionPoint(43);
const v47 = [-9.281820383163979,-844.3088521549797,2.0,-2.220446049250313e-16,0.6395567114098742];
FuzzerInjectionPoint(44);
function f48() {
FuzzerInjectionPoint(45);
    return v47;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
const v49 = f48?.type;
FuzzerInjectionPoint(48);
let v50;
FuzzerInjectionPoint(49);
try { v50 = new v49(); } catch (e) {}
FuzzerInjectionPoint(50);
v50 ?? v50;
FuzzerInjectionPoint(51);
new BigInt64Array(1073741824);
FuzzerInjectionPoint(52);
function F56(a58, a59) {
FuzzerInjectionPoint(53);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(54);
    try { this.constructor(); } catch (e) {}
FuzzerInjectionPoint(55);
    a58[5];
FuzzerInjectionPoint(56);
    a58.split;
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
WeakMap.constructor;