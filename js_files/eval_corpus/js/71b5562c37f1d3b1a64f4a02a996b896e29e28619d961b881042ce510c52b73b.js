
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const t3 = F0.constructor;
FuzzerInjectionPoint(5);
const v5 = t3();
FuzzerInjectionPoint(6);
const v7 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(7);
const v8 = {};
FuzzerInjectionPoint(8);
v8.getOwnPropertyDescriptor = v5;
FuzzerInjectionPoint(9);
const v10 = new Proxy(v7, v8);
FuzzerInjectionPoint(10);
function f11(a12, a13, a14) {
FuzzerInjectionPoint(11);
    return ({}).constructor.freeze(a14);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
try { f11(Uint8ClampedArray, Uint8ClampedArray, v10); } catch (e) {}
FuzzerInjectionPoint(14);