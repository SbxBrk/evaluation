
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1891896088;
FuzzerInjectionPoint(2);
class C1 {

    constructor(a3) {
FuzzerInjectionPoint(4);
        ++v0;
FuzzerInjectionPoint(5);
    }

    static {
FuzzerInjectionPoint(7);
        new this(this, v0, v0);
FuzzerInjectionPoint(8);
        const v8 = Math.random();
FuzzerInjectionPoint(9);
        const v11 = Array(122);
FuzzerInjectionPoint(10);
        const v12 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(11);
        ({ __proto__: v11, ...v12 }).toLocaleString(C1, Math, v8).match(v8);
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
function f17() {
FuzzerInjectionPoint(15);
    return C1;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const t16 = f17.constructor;
FuzzerInjectionPoint(18);
const v19 = t16(C1);
FuzzerInjectionPoint(19);
function f21() {
FuzzerInjectionPoint(20);
    return undefined;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
function F22(a24, a25, a26, a27) {
FuzzerInjectionPoint(23);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
    a27(C1, f21, a27, a25, a26);
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
new F22(undefined, Uint16Array, f21, v19);