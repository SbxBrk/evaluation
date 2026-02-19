
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a1.g = a1;
FuzzerInjectionPoint(3);
    a2.prototype = a2;
FuzzerInjectionPoint(4);
    ({}).constructor.values(a1);
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0(f0, f0);
FuzzerInjectionPoint(8);