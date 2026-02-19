
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /[x]/vgiy;
FuzzerInjectionPoint(2);
const v1 = v0.source;
FuzzerInjectionPoint(3);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const t5 = F2.constructor;
FuzzerInjectionPoint(7);
const v8 = t5(v1, v1);
FuzzerInjectionPoint(8);
try { v8(v8, v8, v0, v8); } catch (e) {}
FuzzerInjectionPoint(9);