
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = Math.constructor;
FuzzerInjectionPoint(3);
    v6.seal(a1);
FuzzerInjectionPoint(4);
    return v6("flags");
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0(f0(f0, f0, f0));
FuzzerInjectionPoint(7);