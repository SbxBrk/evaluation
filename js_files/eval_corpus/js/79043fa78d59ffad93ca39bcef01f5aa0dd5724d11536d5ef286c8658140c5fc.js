
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
v0.b = v0;
FuzzerInjectionPoint(3);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(4);
    return JSON.stringify(v0);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
try { f1(); } catch (e) {}
FuzzerInjectionPoint(7);