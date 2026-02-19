
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ("boolean").link()[8];
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    return a4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = f3.constructor;
FuzzerInjectionPoint(6);
try { v5(v2); } catch (e) {}
FuzzerInjectionPoint(7);