
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = Math.constructor;
FuzzerInjectionPoint(3);
    v6.freeze(a1);
FuzzerInjectionPoint(4);
    v6.seal(a1);
FuzzerInjectionPoint(5);
    return v6("flags");
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0(f0(f0, f0, f0));
FuzzerInjectionPoint(8);