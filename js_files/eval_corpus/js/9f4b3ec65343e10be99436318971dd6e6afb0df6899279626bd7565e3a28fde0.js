
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = `-131369377${a2}13634`;
FuzzerInjectionPoint(3);
    v4.replaceAll(a1, v4);
FuzzerInjectionPoint(4);
    return a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0(f0, f0);
FuzzerInjectionPoint(7);