
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    a1.caller;
FuzzerInjectionPoint(3);
    return f0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = new Map();
FuzzerInjectionPoint(6);
v4.set(v4, f0);
FuzzerInjectionPoint(7);
v4.forEach(f0);
FuzzerInjectionPoint(8);