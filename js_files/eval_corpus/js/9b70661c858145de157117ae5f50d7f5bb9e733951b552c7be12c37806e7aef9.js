
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = f0.arguments;
FuzzerInjectionPoint(5);
const v5 = (`-131369377`).toLocaleUpperCase;
FuzzerInjectionPoint(6);
try { v5.apply(v3); } catch (e) {}
FuzzerInjectionPoint(7);