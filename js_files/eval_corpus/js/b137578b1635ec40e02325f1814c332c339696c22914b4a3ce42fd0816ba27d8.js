
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
F2.constructor = eval;
FuzzerInjectionPoint(5);
const v8 = F2.constructor;
FuzzerInjectionPoint(6);
try { v8("0x"); } catch (e) {}
FuzzerInjectionPoint(7);