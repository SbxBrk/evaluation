
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = /Xo\u0060/musi;
FuzzerInjectionPoint(5);
const v4 = f0.constructor;
FuzzerInjectionPoint(6);
try { v4(v3, f0); } catch (e) {}
FuzzerInjectionPoint(7);